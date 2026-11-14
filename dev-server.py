#!/usr/bin/env python3
"""Local preview server for Crystal Wall.

Two jobs:

* No cache headers. `python -m http.server` sends none, so Chrome is free to
  reuse a cached app.js/styles.css after an edit and a reload can keep running
  the old script. Every response here is marked no-store and conditional
  requests are ignored, so each reload reads the files on disk.
* Live reload. A small EventSource snippet is injected into the served
  index.html (the file on disk is untouched) and a watcher thread tells every
  open tab to reload as soon as an .html/.js/.css file in the folder changes.

    python dev-server.py [port]      # default port 8123
"""

import http.server
import pathlib
import queue
import sys
import threading
import time
import urllib.parse

DEFAULT_PORT = 8123
ROOT = pathlib.Path(__file__).resolve().parent
WATCH_SUFFIXES = {".html", ".js", ".css"}
POLL_SECONDS = 0.4
SKIP_DIRS = {"backups", "node_modules", ".git"}

subscribers = []
subscribers_lock = threading.Lock()

LIVE_RELOAD_SNIPPET = """    <script>
      /* Injected by dev-server.py: reload the tab when a file on disk changes,
         then put the settings panel back the way it was — same section, same
         scroll positions — so a save does not lose your place. */
      (() => {
        if (!window.EventSource) return;
        const STATE_KEY = "crystalwall:live-reload-state";
        const dialog = () => document.querySelector("#wallpaper-dialog");
        const panel = () => document.querySelector(".settings-content");

        const scrollers = () =>
          [...document.querySelectorAll("[data-theme-grid-scroll], .wallpaper-scroll-grid")].filter((el) => el.id);

        const groups = () => [...document.querySelectorAll(".settings-content details")];

        const capture = () => {
          const box = dialog();
          const content = panel();
          if (!box || !content) return null;
          const open = box.hasAttribute("open") || box.style.display === "grid";
          const tab = document.querySelector(".settings-nav-item.is-active");
          const grids = scrollers()
            .filter((el) => el.scrollTop > 0)
            .map((el) => [el.id, Math.round(el.scrollTop)]);
          /* Keyed by data-settings-group, so the saved state still lands on
             the right group if the panel's markup is reordered. */
          const expanded = {};
          for (const group of groups()) {
            const key = group.dataset.settingsGroup;
            if (key) expanded[key] = group.open;
          }
          return { open, tab: tab ? tab.id : null, panel: Math.round(content.scrollTop), grids, expanded };
        };

        const applyGroups = (state) => {
          if (!state.expanded) return;
          for (const [key, open] of Object.entries(state.expanded)) {
            const group = document.querySelector(`.settings-content details[data-settings-group="${key}"]`);
            if (group && group.open !== open) group.open = open;
          }
        };

        const applyScroll = (state) => {
          applyGroups(state);
          const content = panel();
          if (content && state.panel) content.scrollTop = state.panel;
          for (const [id, top] of state.grids || []) {
            const el = document.getElementById(id);
            if (el) el.scrollTop = top;
          }
        };

        /* The settings button awaits the wallpaper and music libraries before it
           opens, so the section has to be picked after the panel is really up
           — clicking it first would be overridden by the default section. */
        const onceOpen = (callback) => {
          const started = Date.now();
          const step = () => {
            const box = dialog();
            if (box && box.hasAttribute("open")) return callback();
            if (Date.now() - started < 3000) requestAnimationFrame(step);
          };
          step();
        };

        const restore = (state) => {
          const box = dialog();
          const toggle = document.querySelector("#settings-toggle");
          if (!box || !toggle) return;
          /* Collapsed groups are restored even with the panel shut, so opening
             it later still shows the groups you left in place. */
          if (!state.open) {
            applyGroups(state);
            return;
          }
          if (!box.hasAttribute("open")) toggle.click();
          onceOpen(() => {
            const tab = state.tab && document.getElementById(state.tab);
            if (tab && !tab.classList.contains("is-active")) tab.click();
            /* The panel animates in and the grids measure their rows after
               that, so land the groups and the scroll once the layout has
               settled. */
            requestAnimationFrame(() => requestAnimationFrame(() => applyScroll(state)));
            setTimeout(() => applyScroll(state), 200);
            setTimeout(() => applyScroll(state), 500);
          });
        };

        try {
          const saved = sessionStorage.getItem(STATE_KEY);
          if (saved) {
            sessionStorage.removeItem(STATE_KEY);
            restore(JSON.parse(saved));
          }
        } catch (error) {
          /* No saved state, or it is not valid JSON: straight into the reload. */
        }

        const source = new EventSource("/__reload");
        source.addEventListener("reload", () => {
          try {
            const state = capture();
            if (state) sessionStorage.setItem(STATE_KEY, JSON.stringify(state));
          } catch (error) {
            /* Private-mode storage failures just mean a plain reload. */
          }
          source.close();
          location.reload();
        });
      })();
    </script>
"""


def snapshot():
    state = {}
    for path in ROOT.rglob("*"):
        if path.suffix not in WATCH_SUFFIXES or not path.is_file():
            continue
        if SKIP_DIRS.intersection(path.relative_to(ROOT).parts):
            continue
        try:
            stat = path.stat()
        except OSError:
            continue
        state[str(path)] = (stat.st_mtime_ns, stat.st_size)
    return state


def watch_for_changes():
    previous = snapshot()
    while True:
        time.sleep(POLL_SECONDS)
        current = snapshot()
        if current == previous:
            continue
        previous = current
        with subscribers_lock:
            listeners = list(subscribers)
        for listener in listeners:
            listener.put("reload")


class NoCacheHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0")
        self.send_header("Pragma", "no-cache")
        self.send_header("Expires", "0")
        super().end_headers()

    def send_head(self):
        # Drop the validators so a stale copy can never answer with a bare 304.
        for header in ("If-Modified-Since", "If-None-Match"):
            if header in self.headers:
                del self.headers[header]
        return super().send_head()

    def handle_one_request(self):
        # A reload or a closed tab drops its socket mid-read; that is routine
        # here, so it should not spill a traceback into the console.
        try:
            super().handle_one_request()
        except (ConnectionAbortedError, ConnectionResetError):
            self.close_connection = True

    def do_GET(self):
        path = urllib.parse.urlsplit(self.path).path
        if path == "/__reload":
            return self.stream_reloads()
        if path in ("/", "/index.html"):
            if self.send_index():
                return
        return super().do_GET()

    def send_index(self):
        try:
            html = (ROOT / "index.html").read_text(encoding="utf-8")
        except OSError:
            return False
        html = html.replace("</body>", LIVE_RELOAD_SNIPPET + "</body>", 1) if "</body>" in html else html + LIVE_RELOAD_SNIPPET
        payload = html.encode("utf-8")
        self.send_response(200)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(payload)))
        self.end_headers()
        self.wfile.write(payload)
        return True

    def stream_reloads(self):
        self.send_response(200)
        self.send_header("Content-Type", "text/event-stream")
        self.send_header("Connection", "keep-alive")
        self.end_headers()
        listener = queue.Queue()
        with subscribers_lock:
            subscribers.append(listener)
        try:
            self.wfile.write(b": connected\n\n")
            self.wfile.flush()
            while True:
                try:
                    listener.get(timeout=10)
                except queue.Empty:
                    self.wfile.write(b": ping\n\n")
                    self.wfile.flush()
                    continue
                self.wfile.write(b"event: reload\ndata: 1\n\n")
                self.wfile.flush()
        except (BrokenPipeError, ConnectionResetError, OSError):
            pass
        finally:
            with subscribers_lock:
                if listener in subscribers:
                    subscribers.remove(listener)


def main():
    port = int(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_PORT
    threading.Thread(target=watch_for_changes, name="file-watcher", daemon=True).start()
    handler = lambda *args, **kwargs: NoCacheHandler(*args, directory=str(ROOT), **kwargs)
    http.server.ThreadingHTTPServer.allow_reuse_address = True
    with http.server.ThreadingHTTPServer(("127.0.0.1", port), handler) as httpd:
        print(f"Crystal Wall preview: http://127.0.0.1:{port}/index.html (no-cache, live reload)", flush=True)
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__ == "__main__":
    main()
