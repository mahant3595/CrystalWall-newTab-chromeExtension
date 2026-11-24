# Crystal Wall — New Tab dashboard

A Chrome new-tab extension (Manifest V3, plain HTML/CSS/JS) with a calm glass dashboard over your own wallpaper: clock, search, quick links, focus timer, weather, quotes, music and themes. The folder loads as-is for development; `npm run build` produces a minified copy in `crystalWall-release/` to share.

## Install

1. Open `chrome://extensions`.
2. Turn on **Developer mode**.
3. Choose **Load unpacked** and select this folder.
4. Open a new tab.

There is no build step for development: `index.html`, `app.js` and `styles.css` are the app. To hand the extension to someone else, build the release folder (below).

## What's on the new tab

- **Clock and date** — 12/24-hour format and an optional weekday.
- **Search** — Google search with live suggestions (Google, then DuckDuckGo fallback) plus locally cached and recent queries shown instantly.
- **Quick links** — shortcut tiles with favicons; add, rename and reorder them.
- **Focus timer** — 25/45/60-minute presets with a progress ring and play/pause.
- **Weather** — Open-Meteo conditions, optional local weather with your browser's location permission, or a manually searched place, with units and a two-day forecast.
- **Greeting and quotes** — custom greeting text, quote title/subtitle, font style and size.
- **Custom quotes** — Settings → Quotes also holds a library of your own lines in `stillroom-custom-quotes` (up to 20, each with an optional author). A new tab shows one of them, picked at random, as the main quote with the author after an em dash, and the main quote field above becomes the fallback used while the library is empty. Rows are added with **Add a quote** and removed individually, edits repaint the page straight away, the list travels in a backup and through the sync folder, and **Reset all quotes** empties the library along with the three text fields.
- **Ambient music** — bundled tracks with a loop option and a sound toggle.
- **Notes** — a small pad on the new tab for a thought, a list or a reminder. It moves, resizes, hides and fades like every other widget, has its own Zen row, and is saved in `stillroom-notes`. It is **off by default** (`defaultHidden` on its widget definition) so a new profile opens without it; switching it on in Settings → Widgets stores `visible: true` like any other widget.
- **Keyboard shortcuts** — `Ctrl/Cmd+K` opens the command palette (settings panels, wallpapers, themes, quick links) and `/` jumps to search, `Alt+Z` toggles Zen view, and the arrow keys step between quick links once one has focus. Shortcuts are ignored while typing in a field or while settings is open. Settings → **Shortcuts** is a cheat-sheet listing them, styled as key caps, followed by **Your shortcuts**: a recorder that captures a combination (Ctrl, Alt or ⌘ plus a key — Shift alone is refused so typing is never caught) and binds it to one of twenty actions, chosen from a grouped dropdown built from the same action map: focus search, Zen view, open settings, any of the nine settings panels (Wallpaper, Themes, Music, Quotes, Time & Weather, Widgets, Zen view, Shortcuts, Backup), show or hide the clock, weather card, quick access bar, focus timer or notes pad, start or pause and reset the focus timer, toggle ambient sound, and switch °C/°F or 12h/24h. The dropdown is a listbox rather than a native select, so the actions are grouped by where you are when you reach for them, the current one carries a tick, and the arrow keys, Home/End, Enter and Escape work on it. Built-ins (`Ctrl+K`, `Ctrl/Cmd+K`, `Alt+Z`) are reserved and duplicates are refused, and combinations Chrome itself takes (`Ctrl+T`, `Ctrl+W`, `Ctrl+Shift+T`, `F5`, `Alt+F4`…) are refused with an explanation rather than saved as dead bindings; bindings live in `stillroom-custom-shortcuts`, so they travel in a backup or the sync folder, and each row has Edit and Remove buttons. Edit opens the row in place: its key caps become a button that records a different combination, the action dropdown moves into the row so the action can be swapped, and Save replaces that binding where it stands — no remove-and-add cycle — with Cancel leaving it untouched and a combination already bound elsewhere refused.
- **Backup** — Settings → Backup writes every setting, shortcut, theme, widget layout, stored wallpaper, photo and music track into one `.json` file, and imports it again on another profile or after reinstalling. The file is a copy of the extension's storage (localStorage settings plus the IndexedDB stores, with images and audio carried as base64), so it stays valid as settings are added. The file is named after its contents — `crystal-wall-backup-2026-11-14_13-settings_3-wallpapers_1-photo_1-track.json`, or `…_no-media.json` for a settings-only export — so a folder of backups is legible without opening them, and the same list is repeated in the status line after saving. Picking a file to import first shows a summary line — settings count, wallpapers, photo widgets, music tracks and the date it was exported — and the confirmation repeats whether uploaded media is in it. The panel shows when the last backup was taken and, after a month without one, a toast reminds you once a week. A **Folder sync** block moves the same payload between profiles without any account: **Choose folder** (File System Access API; the handle is kept in IndexedDB `stillroom-folder-sync`, since a directory handle cannot live in localStorage), then **Sync push** writes `crystal-wall-sync.json` there and **Sync pull** reads the file back, reloading the page. Both directions **merge** instead of copying: every setting a profile writes is stamped in `stillroom-sync-stamps`, those stamps travel in the file, and a sync takes whichever side touched a value since the last exchange — so two profiles changing different settings both keep their edit. A value nobody changed keeps its existing agreement, and only a value both profiles changed needs a winner, which is the newer stamp. Removing a setting leaves a tombstone so a deletion travels like an edit, and wallpapers, photos and music merge by adding each side's uploads to the other (a removal travels only when the file carries that store). **Sync push** settles a tie in this profile's favour and **Sync pull** in the folder's; that is the only difference between them. Ticking **Auto sync** goes further: while a new tab is open, every four seconds the tab merges whenever either side moved — a newer `savedAt` or changed contents in the folder, or a setting edited here since the last exchange — and otherwise does nothing. Two short fingerprints (`stillroom-folder-sync-hash` for this profile, `stillroom-folder-sync-seen` for the file) keep that comparison across reloads, so a change made in another session is still picked up. Both profiles keep auto sync ticked and the folder becomes the shared copy. The file carries the whole payload — settings, custom themes, wallpapers, photos and music — controlled by the **Include wallpapers, photos and music** box, and the status line names the folder, the last sync time and the size written. Permission is re-requested from the click that uses the folder, so Chrome's grant can expire without breaking the next sync.  Unticking **Include wallpapers, photos and music** skips the `wallpapers`, `music-tracks` and `photo-images` stores for a tiny settings-only file — roughly 980 KB versus 3 KB with one uploaded image — and resets the wallpaper and music pointers in the copied preferences to the bundled ones, so an import does not point at media that isn't in the file. Every destructive step can be taken back once: deleting a wallpaper, photo widget, music track or custom theme, importing a backup, and a manual merge with the folder each leave a snapshot behind, and the panel shows an **Undo last change** row naming what it would restore. Undo writes the deleted records, the settings that pointed at them and the previous storage back, then reloads. Snapshots live in their own database (`stillroom-undo`, a single record that each new action replaces), so it is one step rather than a history; background auto-sync deliberately leaves no step, because the folder still holds the copy it merged from.
- **Zen view** — the eye button in the corner fades the page down to what you keep. Clock and search stay by default; everything else (quick links, weather note, greeting, timer, the sound and settings buttons) fades away until you press Escape or the eye again. Settings → Zen view decides what stays, and lists one row per floating widget you have switched on — the weather card and every photo or video widget you add — so each can be kept or made to fade separately.

A live (video) wallpaper only plays while the tab is in view: switching to another tab, minimizing the window or moving to another virtual desktop pauses the video, and returning resumes it, so nothing keeps decoding behind a window you cannot see. Every widget can be moved, resized, hidden, and given its own transparency and blur; the text widgets add transparency, blur, outline, halo and colour. Dragging any of those sliders previews the widget live and saves on release — the settings panel's own slider values are only rebuilt once, when you let go, so the thumb never fights an input being rewritten under it. Right-click a widget for its quick menu. Text and time widgets (Time, Date, Weather note, Focus timer, Greeting) also have their own font colour, outline, halo strength, transparency and blur, each with a reset. The halo is the faint contrasting glow behind faded text; its slider scales the automatic amount down to nothing (0) or leaves it fully adaptive (100). The Quick access bar carries three settings of its own in Settings → Widgets: a **Links shown** count (1–12), a **Tile size** slider (72–160 px) that scales each tile and its mark — width and height together, since the tile's height is 0.9× its width, and the list of sites itself — the four presets until you edit it, with a Name and an Address per row, a **Remove** button beside each, a hand at the left of each row that reorders the list when dragged — or when focused and moved with the arrow keys — and **Add a website** at the end (an address typed without a scheme gets `https://`). The bar draws the first *count* sites that have a usable address, the widget box is refitted to the tiles after either slider moves, and the list, count and size live in `stillroom-quick-links`, `stillroom-quick-links-count` and `stillroom-quick-links-size`, so they travel in a backup and through the sync folder. Each tile shows the site's real favicon, taken from the site's own `/favicon.ico` and, when that is missing, its `/apple-touch-icon.png` — never a third-party icon service, so the only server that learns which links you keep is the one the link points at. An icon is fetched once and kept as a data URL in its own database (`stillroom-favicons`, one record per site, pruned after 90 days), so later tabs paint the bar from disk without asking the network again, and a site that had neither file is remembered as a miss for three days instead of being re-asked on every tab; that database is a local cache and is deliberately not part of a backup or the sync folder. Until an image arrives, or when the site has neither, the tile keeps its old mark. A row's badge is also a button: pick an image and it becomes that site's tile icon. The picture is drawn down to 96 px in a canvas and kept as a PNG data URL on the link itself in `stillroom-quick-links`, so it travels with the name and address, and **Clear icon** beside Remove goes back to the site's own icon. **Clear icon cache** at the foot of the list forgets every downloaded icon — the records, then the in-memory copy — and redraws the bar, which fetches them all again; pictures chosen by hand stay, because they are not cache. Each row also prints where its tile's picture came from and how old it is — "Icon saved 3 days ago", "No icon on that site (checked just now)", or "Using your own picture" — with a **Refresh** button that forgets that one site's record and fetches it again.

## Themes

Themes are split into two collapsible sections, the way wallpapers are: **System themes** (the fourteen included looks) and **Your themes** (files you import). Each card carries a live miniature and edit/reset buttons, and imported ones add a delete button. Both lists show two rows of cards — four at a time — and scroll for the rest, so the settings panel stays short as themes accumulate.

Each card has a small hand at the left of its action row, the same control the wallpaper grid uses: hold and drag it to drop the card in a new slot, click it to glide that theme to the front — every card slides into its new slot over 180 ms instead of snapping, the same shuffle the wallpaper grid uses — or focus it and press the arrow keys to nudge it one place. The order is stored per list in `stillroom-theme-order`, so it survives restarts, and a deleted imported theme is dropped from it. Both lists scroll inside their group, and once one reaches its end the wheel carries on to the settings panel, so scrolling past the last system theme brings your own themes into view. **Reset order** in the Themes header puts the system list back in its shipped order, returns imported cards to the order they were imported in, clears the saved order and greys itself out until you rearrange again.

Fourteen built-in themes:

| Theme | Look |
| --- | --- |
| Default | Transparent glass over the wallpaper |
| Dark contrast | Pitch-black solid surfaces with crisp white borders |
| Dark neon red | Black glass with glowing red accents |
| Dark neon | Black glass with a neon glow in the colour you choose |
| iOS | Bright frosted glass, soft corners, filled blue controls |
| iOS Dark | Flat OLED black, hairline edges, outlined controls |
| iOS Glass | Liquid glass over the wallpaper: pill shapes, deep blur, soft highlights |
| Dracula | Neon purple-and-pink glow on plum glass. |
| Nord | Flat arctic steel: square corners, frost accents, no glow. |
| Material You | Tonal lavender, large radii, flat filled surfaces. |
| Gruvbox | Warm retro terminal: square blocks, hard shadows, bold caps. |
| Solarized | Cool technical teal: thin lines, light type, wide caps. |
| Tokyo Night | Neon midnight blue: pill shapes, hairline glow, airy caps. |
| Glassmorphism | Neutral frosted glass: milky panes, bright rims, pill controls. |

The settings panel is themed too: its card takes the theme's own dialog colour, corner radius and rim, and the sidebar is tinted from the same palette (`--neon-rgb` for Dark neon, the lavender rim for Dracula, and so on), so switching theme changes the panel as much as the page. **iOS Glass** and **Glassmorphism** go further and make the card a real glass pane — a see-through milky body, a bright rim and a frosted sidebar with its own backdrop blur — and a touch of that sheen and an extra 10px of frost stay even when the card's transparency slider is pushed to 100%. Dragging the **Settings card** transparency or blur slider previews the card and its sheen as you move and saves when you let go. Imported themes marked `"style": "glass"` get the same treatment.

**Dark neon** carries a **Neon colour** picker at the top of its customization window: that one hex relights the glow, the border hairlines, the timer ring, the focused search bar and the accent buttons. Clearing it returns the theme to its stock cyan.

**Saved neons** sit directly under that picker: press the dashed **+** to keep the colour the picker currently holds, click a round swatch to relight the theme with it, and hover a swatch to reveal a small cross that forgets it. Up to eight are kept (in `stillroom-neon-swatches`), so the colours you like are one click away instead of a trip through the picker.

The pencil on a theme card opens that theme's own customization window over the settings panel — the theme list steps aside, the way the wallpaper preview does, so the controls are never buried below fourteen cards. Imported themes use the same window, so font colour, widget colour, transparency, blur, outline, halo and scrim all work on them too. A full-size live mock of the new tab sits at the top of the window — the real wallpaper, clock, date, search bar, shortcuts with their icons, weather card, focus ring, greeting and quote, dressed in the theme being edited — and every change paints immediately on the page, on the mock and on the theme cards. A slider being dragged repaints the page and the mock as it moves, then saves and redraws the fourteen theme cards once when you let go:

- **Font colour** — clock, date, greeting, search text, quick links and timer text.
- **Widget colour** — tints search, tiles, weather, media cards and the notes pad at each theme's transparency, so every widget with a glass surface follows the colour you pick. Each of those widgets also has a **Widget colour** row of its own in its Settings → Widgets dropdown: pick a colour there and that one surface takes it while the others keep the theme's, stored with the widget's other settings in `stillroom-widgets`; **Reset** beside the swatch hands it back to the theme colour.
- **Widget shadow** — 0–100 strength for the glass surfaces.
- **Apply to new tab** — the theme editor's mock is a live preview: drag a control and it updates there. **Apply**, at the top right of the editor, commits the changes, saves them and, when you were customizing a theme you were not using, makes it the active theme so the new tab shows exactly what the mock showed; a toast names the theme it applied. While a control is being dragged only the page and the mock repaint, with the settings rows and the fourteen theme cards waiting for the release, so the preview keeps up with the pointer.
- **Widget transparency / blur** — applies to every glass surface at once for that theme; unset means each widget follows its own slider. These two are about the glass only: the clock, date, greeting, weather note and timer keep their lettering sharp unless their own text sliders say otherwise.
- **Text outline** — 0–100 strength for the hairline that keeps text readable while it fades; it is drawn on solid text too, deepening as the fill goes.
- **Text halo** — 0–100 strength for the faint contrasting glow behind faded text; 100% leaves it fully adaptive to the wallpaper. Widgets without their own halo setting follow this.
- **Soft white scrim** — an optional wallpaper veil with its own strength slider.

Every colour field in the app (theme font, widget and neon colours, glass tint, and each text widget's font colour) opens the same built-in picker instead of Chrome's: a saturation/brightness square, a hue strip, a hex box, and a tick to keep the colour or a cross to drop it. The knob follows the pointer directly and the page previews the colour live, without saving until you confirm; Escape or a click outside cancels and puts the old colour back. Confirmed colours collect in a **recent colours** row under the picker (newest first, eight kept in `stillroom-recent-colours`), and clicking a chip applies that colour straight away. When a video wallpaper is playing, the theme cards and the customization mock borrow a still frame of it as their background instead of falling back to the shipped wallpaper, so the previews match what is behind the panel.

The two glass themes add a **Glass window** panel under their cards: a tint colour, a 0–60px blur depth and a **Light** switch (Normal, Warm, Cool), each stored per theme. Normal is the default white glass; Warm and Cool only change the rim light and the glow behind the page, not the colour of the text. The reset icon returns that theme to its own glass.

Customizations are stored per theme in `stillroom-theme-overrides`. The reset icon on a card clears that theme alone; the section Reset clears every theme and returns to Default.

### Your themes

**Your themes** imports a JSON file (one theme object, or an array of them) and adds a card of its own. A theme file names four colours and a few shape choices:

```json
{
  "name": "Moss",
  "background": "#0f1a12",
  "surface": "#16241a",
  "text": "#eaf7ee",
  "accent": "#57e389",
  "border": "#2f4436",
  "radius": 18,
  "blur": 12,
  "style": "glass",
  "font": "serif"
}
```

Only `name`, `background`, `surface`, `text` and `accent` are required. `border` defaults to a mix of surface and text, `radius` is 0–40px for search, tiles and widgets, `blur` is 0–40px of backdrop blur, `style` is `solid` or `glass`, and `font` is one of `system`, `serif`, `mono` or `rounded`. The theme's darker/lighter tones (date and greeting colour, muted copy, icon ink) are derived from the accent, so a single accent colour stays consistent.

The **Download example** button writes the JSON above to `crystal-wall-theme.json` as a starting point. Imported themes live in `stillroom-user-themes` and get their stylesheet generated from those validated values — nothing in a theme file is injected as raw CSS. Up to 24 fit, and the bin on a card deletes that theme (falling back to Default if it was the active one).

Text fading stays legible: the fill fades and blurs while a slim outline stays behind, and the outline's halo strength is measured against the wallpaper colour behind each widget (WCAG contrast), so white text needs no help and darker or mid-tone colours get a stronger edge. Both the theme's and a widget's halo slider scale that automatic amount.

## Wallpapers

Open Settings to browse bundled system wallpapers and your uploaded ones in separate collapsible sections. Drag the hand control to reposition a wallpaper, click it to move it to the top, or reorder with the arrow keys. `assets/wallpaper.jpg` is the default on a fresh install. Image and video uploads are stored locally in the browser.

You can import direct image or video URLs and page URLs that expose an Open Graph or Twitter image/video address. If a site blocks access or hides media behind sign-in or scripts, a help popup explains the issue and shows any address found. You can paste a copied image with the Paste image button or Ctrl+V, or upload a file. Rotation can show a random wallpaper on each new tab.

Resetting Wallpaper or Music offers to delete that section's uploaded files; this cannot be undone.

## Privacy and permissions

- Everything runs locally in the new tab. Settings, wallpapers, media and theme customizations stay in this browser's storage.
- `host_permissions` for HTTP/HTTPS are used to follow redirects across domains when importing a wallpaper or media URL, because Chrome does not report the final host before the redirect resolves.
- `clipboardRead`/`clipboardWrite` are used for the paste-image button and copying addresses.
- Location weather is **off by default**. When enabled, your browser's location permission is used and Open-Meteo receives the coordinates to return local conditions. Weather is cached locally for 30 minutes.
- Other network calls: Google/DuckDuckGo suggestions, Open-Meteo geocoding, BigDataCloud/Nominatim/Photon for place names, and IP-based lookups only when those fallbacks are needed. No analytics or tracking is included.

## Project layout

```
index.html      Markup: dashboard, widgets layer, settings dialog
app.js          Behaviour: clock, search, weather, widgets, themes, storage
styles.css      Base styles, per-theme blocks, theme previews, editor
manifest.json   MV3 manifest (new tab override)
assets/         Bundled wallpapers and icons
scripts/        build.mjs - minifies the app into crystalWall-release/
crystalWall-release/   generated by the build: the loadable, minified extension
```

Conventions worth knowing when editing:

- Settings panels hide and show through the `show*Library()` functions.
- Zen view toggles `is-zen` plus `zen-hide-*` classes on `<body>` for the page chrome; floating widgets instead carry a `data-zen-hidden` flag driven by the live widget registry (`WIDGET_DEFS`), so widgets added later are covered without re-applying anything. Hidden pieces fade via `opacity` and `visibility` (never `display`), which keeps their layout space stable and drops them out of the tab order. The keep list is stored in `stillroom-zen`; whether Zen is on is deliberately not persisted.
- Reset flows go through `requestSettingsReset`.
- Theme glass, colours and accents are CSS variables on `[data-theme]`; per-theme customizations live in `stillroom-theme-overrides` and are applied by `applyThemeCustomization()`.
- Text and time widgets are listed in `TEXT_WIDGET_IDS`; their fade, blur and outline are painted by `applyTextWidgetEffect()`, with the halo strength coming from the widget's `textHalo` or the theme's `haloStrength`.

## Accessibility

- The settings dialog keeps focus inside its panel and closes with Escape.
- Zen view is a labelled toggle (`aria-pressed`) whose only exit is the eye button — always visible — or Escape; it never traps focus.
- The theme picker is a radio group: Tab reaches the selected card, and the arrow keys (plus Home/End) move the selection like a native radio group.
- Controls are labelled, toggles expose `role="switch"` and their state, and the toast region is announced politely.

## Building a shareable release

```
npm install
npm run build     # once
npm run watch     # keep crystalWall-release/ in step while editing
```

`npm run watch` builds once, then rebuilds whenever `app.js`, `styles.css`, `index.html`, `manifest.json`, `README.release.md`, `LICENSE` or anything in `assets/` changes (around 0.2–0.3 s each), and ignores `crystalWall-release/`, `node_modules/`, `backups/` and `.git/` so a build cannot retrigger itself. A failed build leaves the previous `crystalWall-release/` in place and prints the error. Ctrl+C stops it.

`scripts/build.mjs` wipes and rewrites `crystalWall-release/`, which **is** the extension folder — `manifest.json` sits at its root:

```
crystalWall-release/
  manifest.json
  index.html     minified by html-minifier-terser
  app.js         minified by esbuild, then obfuscated
  styles.css     minified by esbuild
  assets/        bundled wallpapers and icons
  README.md      rendered from README.release.md, with the version filled in
  LICENSE        copied from the source (proprietary, all rights reserved)
```

No source maps, no dev server, no installer: only what the browser needs, plus the README and LICENSE so the shared folder explains itself. `README.release.md` is the template for the shared README — it is written for the person installing the extension, not for whoever maintains the code, and `{{version}}` is replaced with the version from `manifest.json` at build time. Edit that file, not `crystalWall-release/README.md` (which is overwritten on every build). `index.html` is minified by html-minifier-terser, and `app.js` is then obfuscated with javascript-obfuscator — strings are collected into a rotated base64 array, the control flow is flattened into a state machine, and identifiers are renamed to hexadecimal. `selfDefending` and `debugProtection` are deliberately off: they rely on `new Function`, which Manifest V3's CSP refuses.

The result is not encryption. It makes the release copy genuinely unpleasant to read and trace, but anyone who loads the extension can decode the string array at runtime or step through it in the debugger — browser JavaScript can never be made unreadable. If you hit a bug that only appears in `crystalWall-release/`, build a plain minified copy to debug:

```
CW_SKIP_OBFUSCATE=1 npm run build    # Git Bash
```

Obfuscation costs about 3–4 s of build time and roughly 300 KB of file size (228 KB minified → ~520 KB); a new tab renders about 20 ms later (142 ms vs 122 ms to `DOMContentLoaded`, median of five runs).

`crystalWall-release/` is git-ignored here: it is build output, published from its own repository. That repository lives *inside* the folder, so `manifest.json` sits at its root and a fresh clone can be loaded with **Load unpacked** as-is.

The build clears the folder entry by entry and never removes `.git`, so the published repository survives every rebuild:

```
cd crystalWall-release
git init -b main
git remote add origin https://github.com/<you>/<public-repo>.git
git add . && git commit -m "Crystal Wall 1.3.0"
git push -u origin main
```

Run those `git` commands *inside* `crystalWall-release/`, not in the project root: git config is per-repository, and the root repo already has its own `origin`.

To share it, zip `crystalWall-release/`. The other person then:

1. opens `chrome://extensions` (or `edge://extensions`),
2. turns on **Developer mode**,
3. clicks **Load unpacked** and picks the unzipped `crystalWall-release` folder,
4. opens a new tab.

Chrome has refused to load unpacked extensions from the command line since version 137, so those four clicks are the install; there is no script that can do them.

## Development checks

There are no automated tests. Serve the folder with the bundled preview server and open it in a browser:

```
python dev-server.py
```

Open <http://127.0.0.1:8123/index.html>. `dev-server.py` wraps Python's `http.server` with two conveniences:

- **No caching.** Every response carries `Cache-Control: no-store` and conditional requests are ignored, so a plain reload always runs the current `app.js` and `styles.css` instead of a cached copy.
- **Live reload.** The server injects a tiny `EventSource` snippet into the `index.html` it serves (the file on disk is untouched) and watches the folder's `.html`, `.js` and `.css` files; saving any of them reloads every open tab. `backups/` is not watched. The snippet also remembers where you were — if Settings is open it reopens on the same section with the panel and list scroll positions restored, and the expanded/collapsed state of every group (System themes, Your themes, the wallpaper groups) is carried over too, so a save does not lose your place. Groups are keyed by their `data-settings-group` attribute in `index.html`, so reordering the panel cannot restore the wrong state.

Pass a port to move it (`python dev-server.py 9000`). Run `node --check app.js` after editing the script and check the browser console before committing.
