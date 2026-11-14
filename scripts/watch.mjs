/* Keeps crystalWall-release/ in step with the source while you edit.
 *
 *   npm run watch
 *
 * Builds once, then watches the files the extension is made of and rebuilds on
 * every save. Ctrl+C stops it; crystalWall-release/ is left with the last
 * successful build.
 *
 * Watched: app.js, styles.css, index.html, manifest.json, README.release.md
 * and anything under assets/. Ignored: crystalWall-release/ itself (the output),
 * node_modules/, backups/,
 * .git/ and editor scratch files, so a rebuild cannot trigger itself.
 */
import { watch } from "node:fs";
import path from "node:path";
import { build, releaseDir, root } from "./build.mjs";

const WATCHED_FILES = new Set(["app.js", "styles.css", "index.html", "manifest.json", "README.release.md", "LICENSE"]);
const WATCHED_DIRS = new Set(["assets"]);
const IGNORED = /(^|[\\/])(crystalWall-release|release|node_modules|backups|\.git|\.freebuff)([\\/]|$)/;
const DEBOUNCE_MS = 150;

let timer = null;
let building = false;
let queued = false;

async function rebuild(reason) {
  if (building) {
    queued = true;
    return;
  }
  building = true;
  const started = Date.now();
  try {
    const time = new Date().toLocaleTimeString();
    console.log(`\n[${time}] ${reason}`);
    await build();
    console.log(`Done in ${Date.now() - started} ms. Watching for changes …`);
  } catch (error) {
    console.error("Build failed (crystalWall-release/ keeps the previous build):", error.message);
  } finally {
    building = false;
    if (queued) {
      queued = false;
      schedule("change while building");
    }
  }
}

function schedule(reason) {
  clearTimeout(timer);
  timer = setTimeout(() => rebuild(reason), DEBOUNCE_MS);
}

function relevant(filename) {
  if (!filename) return false;
  const relative = path.relative(root, path.resolve(root, filename));
  if (!relative || relative.startsWith("..")) return false;
  if (IGNORED.test(relative)) return false;
  const [first] = relative.split(/[\\/]/);
  if (WATCHED_FILES.has(relative)) return true;
  if (WATCHED_DIRS.has(first)) return true;
  return false;
}

function startWatching() {
  try {
    /* Recursive watching of the project root covers assets/ subfolders and
       works on Windows and macOS (Linux only supports it on newer kernels). */
    const watcher = watch(root, { recursive: true }, (_event, filename) => {
      if (relevant(filename)) schedule(`changed: ${filename}`);
    });
    watcher.on("error", (error) => console.error("Watcher error:", error.message));
    return watcher;
  } catch (error) {
    /* Fallback for platforms without recursive watch. */
    const watchers = [];
    for (const name of WATCHED_FILES) {
      const file = path.join(root, name);
      try {
        watchers.push(watch(file, () => schedule(`changed: ${name}`)));
      } catch {
        /* File may not exist yet. */
      }
    }
    for (const name of WATCHED_DIRS) {
      try {
        watchers.push(watch(path.join(root, name), { recursive: true }, (_event, filename) => {
          if (filename) schedule(`changed: assets/${filename}`);
        }));
      } catch {
        /* Missing folder is fine. */
      }
    }
    if (!watchers.length) {
      console.error("Could not start a watcher on this system:", error.message);
      process.exitCode = 1;
    }
    return { close: () => watchers.forEach((item) => item.close()) };
  }
}

console.log(`Source: ${root}`);
console.log(`Output: ${releaseDir}`);
await build();
const watcher = startWatching();
console.log("\nWatching app.js, styles.css, index.html, manifest.json, README.release.md, LICENSE and assets/ - Ctrl+C to stop.");

process.on("SIGINT", () => {
  watcher.close();
  console.log("\nStopped. crystalWall-release/ holds the last build.");
  process.exit(0);
});
