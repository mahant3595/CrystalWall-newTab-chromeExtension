# CRYSTALWALL NOTCH – Complete Browser Extension Settings Reference

This document describes the settings implemented by the Crystal Wall browser new-tab extension in the repository. It is based on the current root source in `index.html`, `app.js`, and `styles.css`; it does not describe proposed settings or changes for CrystalWall Notch.

## Table of contents

1. [Global settings navigation and controls](#1-global-settings-navigation-and-controls)
2. [Wallpaper](#2-wallpaper)
3. [Themes](#3-themes)
4. [Music](#4-music)
5. [Quotes](#5-quotes)
6. [Time & Weather](#6-time--weather)
7. [Widgets](#7-widgets)
8. [Performance](#8-performance)
9. [Zen view](#9-zen-view)
10. [Shortcuts](#10-shortcuts)
11. [Backup](#11-backup)
12. [About](#12-about)
13. [Shared widget controls and edit behavior](#13-shared-widget-controls-and-edit-behavior)
14. [Storage and browser-specific migration notes](#14-storage-and-browser-specific-migration-notes)
15. [Completeness checklist](#15-completeness-checklist)

---

## 1. Global settings navigation and controls

The settings dialog is opened and closed by the gear/header button. The sidebar preserves this original order:

1. Wallpaper
2. Themes
3. Music
4. Quotes
5. Time & Weather
6. Widgets
7. Performance
8. Zen view
9. Shortcuts
10. Backup
11. About

### Settings search

- **Setting name:** Find a widget or setting
- **Category / section:** Global settings header
- **Purpose:** Finds a widget or setting label and jumps directly to the matching row and expanded dropdown.
- **Options:** Free text.
- **Default:** Empty.
- **Behaviour:** As text is typed, results list matching widget names or setting labels. Up/down moves the result selection, Enter opens it, and Escape closes results. Clear (`×`) clears the query.
- **Dependencies:** Matches dynamically scan widget rows; live widgets, such as photo/video widgets, must exist to appear.
- **Visibility:** Always shown at the top of the settings dialog.
- **Storage:** No saved setting state; it only holds transient input.
- **Application:** Immediate navigation only; no confirmation.
- **Technical:** Implemented by `#settings-widget-filter`, `#settings-widget-results`, and `#settings-widget-find-clear`.

### Close settings

- **Setting name:** Close settings
- **Category / section:** Global settings header
- **Options:** Close button (`×`).
- **Default:** N/A.
- **Behaviour:** Closes the modal. Unsaved staged edits follow the feature-specific staged-edit rule; the normal settings controls save immediately.
- **Storage:** No value.
- **Application:** Immediate.

---

## 2. Wallpaper

### Wallpaper reset

- **Setting name:** Reset
- **Category / section:** Wallpaper / top actions
- **Purpose:** Starts a confirmation reset of wallpaper selection and order.
- **Behaviour:** Opens “Reset settings?”; `No` cancels, `Yes, reset` performs the reset. The confirmation can optionally include “Also delete uploaded files” for wallpaper reset.
- **Dependencies:** Reset scope is wallpaper selection/order and uploaded wallpaper data only.
- **Storage:** Resets wallpaper/library and rotation state as implemented by the wallpaper reset handler.
- **Application:** Requires confirmation.

### System wallpapers

- **Setting name:** System wallpapers
- **Category / section:** Wallpaper library
- **Purpose:** Displays the bundled wallpaper choices.
- **Options:** The wallpapers bundled in `assets/` and the included system wallpaper set in source.
- **Default:** The extension's first/default system wallpaper when no saved applied wallpaper exists.
- **Behaviour:** Selecting a card applies it as the active wallpaper. Clicking an existing/system card can open its wallpaper editor or apply behavior through the card action.
- **Dependencies:** Performance settings can affect live video behavior.
- **Storage:** Wallpaper records and preferences are stored in the `stillroom-wallpapers` IndexedDB database. Applied wallpaper state is stored in the `wallpapers`/`preferences` stores.
- **Application:** Immediate when applied; staged if Apply mode is enabled.
- **Browser-specific:** Desktop folder uploads and browser downloads do not need a direct Chrome equivalent.

### Your wallpapers

- **Setting name:** Your wallpapers
- **Category / section:** Wallpaper library
- **Purpose:** Displays user-uploaded or fetched images, GIFs and videos.
- **Options:** Any cards in the user's library.
- **Default:** Empty.
- **Behaviour:** Cards can be applied, previewed, edited, reset or deleted.
- **Storage:** Media records and blobs are in IndexedDB; normal setting strings remain in localStorage.
- **Application:** Immediate or staged according to wallpaper Apply mode.

### Upload image

- **Setting name:** Upload image
- **Category / section:** Your wallpapers
- **Purpose:** Adds an image or GIF from the device.
- **Options:** Native file picker; accepted: `image/*,.gif`.
- **Default:** N/A.
- **Behaviour:** Reads, scales and stores the image; GIF remains animated rather than re-encoded. Invalid unreadable files show an error.
- **Storage:** IndexedDB `stillroom-wallpapers`, store `wallpapers` or preferences, as blob/data record.
- **Application:** Immediate after successful import.

### Upload video

- **Setting name:** Upload video
- **Category / section:** Your wallpapers
- **Purpose:** Adds a local video or GIF.
- **Options:** Native file picker; accepted: `video/*,image/gif,.gif`.
- **Default:** N/A.
- **Behaviour:** Stores the media; GIF remains as GIF. Video size is subject to IndexedDB/browser capacity.
- **Storage:** IndexedDB wallpaper store as media record.
- **Application:** Immediate after successful import.

### Image or video URL

- **Setting name:** Image or video URL
- **Category / section:** Your wallpapers
- **Purpose:** Imports media from a web URL.
- **Options:** Valid URL; fetch or pasted image/video is supported.
- **Default:** Empty.
- **Behaviour:** Fetch validates and imports the URL. Protected or signed media may fail and open fetch help with the source page/media address.
- **Dependencies:** Network access and source CORS/protection determine success.
- **Storage:** Imported result in IndexedDB; source/address may be retained in the wallpaper record.
- **Application:** Immediate after successful fetch.

### Paste image

- **Setting name:** Paste image
- **Category / section:** Your wallpapers
- **Purpose:** Adds an image from the clipboard.
- **Options:** Clipboard image content.
- **Default:** N/A.
- **Behaviour:** Reads clipboard image data and imports it.
- **Dependencies:** Browser clipboard permission/content.
- **Storage:** IndexedDB.
- **Application:** Immediate.
- **Browser-specific:** Requires desktop Chrome clipboard APIs/permission.

### Random wallpaper on each new tab

- **Setting name:** Show random wallpaper on each new tab
- **Category / section:** Wallpaper / New tab wallpaper rotation
- **Purpose:** Chooses a fresh scene when a new tab opens.
- **Options:** On, Off.
- **Default:** Off.
- **Exact change:** On uses a random wallpaper from the configured list when one exists, or all stored wallpapers otherwise. A random choice avoids repeating the immediately previous wallpaper when alternatives exist. Off returns to the last manually/applied wallpaper.
- **Storage:** IndexedDB preferences key `wallpaper-rotation` object: `{ enabled, ids, lastId }`.
- **Application:** Immediate.

### Create rotation list

- **Setting name:** Create list
- **Category / section:** Wallpaper / New tab wallpaper rotation
- **Purpose:** Defines exactly which wallpapers may be chosen by random rotation.
- **Options:** Multi-select of available stored/system wallpapers.
- **Default:** No list; with rotation on, all wallpapers are eligible.
- **Behaviour:** Save list stores selected IDs. If the list is empty, the clear/empty state means no restriction and all stored wallpapers may be used when rotation is on.
- **Storage:** IndexedDB preference `wallpaper-rotation`.
- **Application:** Requires Save list; Cancel closes the picker.

### Clear rotation list

- **Setting name:** Clear list
- **Category / section:** Wallpaper / New tab wallpaper rotation
- **Purpose:** Removes restriction and empties the selected rotation list.
- **Options:** N/A.
- **Default:** N/A.
- **Behaviour:** When already empty, it reports that no wallpapers are in rotation.
- **Storage:** Updates `wallpaper-rotation`.
- **Application:** Immediate after click.

### Rotation list items

- **Setting name:** Individual wallpaper remove button
- **Category / section:** Wallpaper / New tab wallpaper rotation
- **Purpose:** Removes one wallpaper from the configured rotation list.
- **Behaviour:** Immediate removal and storage update.
- **Storage:** IndexedDB `wallpaper-rotation.ids`.

### Swap wallpapers at sunset

- **Setting name:** Swap wallpapers at sunset
- **Category / section:** Wallpaper / Day and night
- **Purpose:** Uses a wallpaper-specific night image between sunset and sunrise.
- **Options:** On, Off.
- **Default:** On. The global switch is persisted only as `"on"`/`"off"` and is initialized as enabled unless `"off"` is found.
- **Behaviour:** For a wallpaper with a night version, switches to its night media at local sunset/sunrise. Off keeps the day image.
- **Dependencies:** Location weather/sunrise-sunset times or fallback time logic, and a night media assigned to the wallpaper.
- **Storage:** `stillroom-night-wallpaper` in localStorage is `"on"`/`"off"`; wallpaper night media itself belongs to the wallpaper record.
- **Application:** Immediate.

### Wallpaper editor controls

These controls appear in the wallpaper preview/editor for selected wallpapers.

#### Wallpaper name

- **Setting name:** Wallpaper name
- **Purpose:** Sets display name.
- **Options:** Text, maximum not directly stated by source; name storage/preview uses 24 characters in some fields and default “Untitled wallpaper”.
- **Default:** Existing generated/system name or “Untitled wallpaper”.
- **Behaviour:** Editing immediately updates `editingWallpaper.name`; saving persists.
- **Storage:** Wallpaper record in IndexedDB.
- **Application:** Staged with Apply/Done unless live Apply mode saves it immediately.

#### Zoom

- **Setting name:** Zoom
- **Options:** 1.000× to 2.500×, step 0.005.
- **Default:** 1.015×.
- **Behaviour:** Live preview scales the wallpaper.
- **Storage:** Wallpaper record `zoom`.
- **Application:** Staged unless live Apply mode enabled.

#### Rotation

- **Setting name:** Rotation
- **Options:** Rotate left/right by 90°, yielding 0°, 90°, 180°, 270°.
- **Default:** 0°.
- **Behaviour:** Rotates the preview and active wallpaper.
- **Storage:** Wallpaper record `rotation`.
- **Application:** Staged unless live Apply mode enabled.

#### Position

- **Setting name:** Adjust to frame
- **Purpose:** Resets and supports pan adjustment for the selected wallpaper.
- **Default:** Centered.
- **Behaviour:** `Adjust to frame` resets pan/position to the frame.
- **Storage:** Wallpaper record `panX`, `panY`.

#### Brightness

- **Setting name:** Brightness
- **Options:** 40%–160%, step 1%.
- **Default:** 100%.
- **Behaviour:** Adjusts wallpaper brightness.
- **Storage:** Wallpaper record `brightness`.
- **Application:** Staged unless live Apply mode enabled.

#### Weekly day

- **Setting name:** Weekly day
- **Purpose:** Applies this wallpaper every week on a selected weekday.
- **Options:** Not set or Sunday–Saturday.
- **Default:** Not set.
- **Behaviour:** The selected day becomes a recurring assignment; other wallpaper assignments for that day are replaced.
- **Storage:** `stillroom-wallpaper-weekdays` in localStorage as an array of wallpaper IDs indexed by weekday.
- **Application:** Staged/live according to Apply mode.

#### Night version

- **Setting name:** Night version
- **Purpose:** Assign an image or video to this wallpaper's night half.
- **Options:** Choose image/video, preview night, remove.
- **Default:** Not set.
- **Behaviour:** Choose stores a local night media; Preview Night toggles the preview; Remove deletes the night media from this wallpaper.
- **Storage:** Wallpaper record `nightDataUrl`, `nightType`.
- **Application:** Staged/live according to Apply mode.
- **Visibility:** Shown only for wallpapers whose editor supports the day/night feature.

#### Day & night together

- **Setting name:** Day & night together
- **Purpose:** Blends a day and night image/video across the screen by time of day.
- **Options:** On, Off.
- **Default:** Off.
- **Dependencies:** Requires a night version and is fully active at High/Very high. Night can still swap whole at sunset in Balanced.
- **Storage:** Wallpaper record `nightBlend`.
- **Application:** Staged/live according to Apply mode.

#### Blend split

- **Setting name:** Split
- **Options:** Vertical — night left/day right; Horizontal — night top/day bottom; Diagonal — night left/day right.
- **Default:** Vertical.
- **Behaviour:** Changes the clipping/split geometry of the night and day layers.
- **Storage:** Wallpaper record `nightSplit`.
- **Visibility:** Enabled only when Day & night together is on.

#### Night takes over

- **Setting name:** Night takes over
- **Options:** Two `<input type="time">` values at 15-minute steps: blend starts and night fully in.
- **Default:** Source default is evening start 18:30, evening end 20:30.
- **Behaviour:** Interpolates the split from start to end.
- **Storage:** Wallpaper record `nightBlendHours` if present, otherwise global `stillroom-night-blend-hours`.

#### Day returns

- **Setting name:** Day returns
- **Options:** Two time values at 15-minute steps: day starts returning and day fully back.
- **Default:** Morning start 05:30, morning end 07:30.
- **Behaviour:** Interpolates back toward day.
- **Storage:** Same keys as Night takes over.

#### Apply button

- **Setting name:** Apply button
- **Purpose:** Controls staged wallpaper editing.
- **Options:** On, Off.
- **Default:** Off at High/Very high; always shown and effectively required at Low/Balanced.
- **Behaviour:** At Low/Balanced it is always available. High/Very high show it only if enabled. With it off, allowed changes save live. With on, changes preview until Apply/Done.
- **Storage:** `stillroom-apply-button` = `"on"`/`"off"`.
- **Visibility:** High/Very high only for optional control; Low/Balanced always show Apply behavior.

#### Wallpaper editor action buttons

- **Delete:** Confirms deletion; permanently removes uploaded wallpaper.
- **Reset image:** Restores its image adjustments/defaults.
- **Done:** Keeps staged edits and closes. At live mode, Done is also available.
- **Set as default:** Applies and makes the selected wallpaper the default/new-tab result.
- **Apply:** Stages/flushes the preview and saves changes; shown based on Apply mode.

---

## 3. Themes

### Night theme

- **Setting name:** Night theme enable
- **Options:** On, Off.
- **Default:** Off.
- **Purpose:** Shows another theme during the wallpaper night half.
- **Storage:** `stillroom-night-theme` and `stillroom-night-theme-day`.

### Theme at night

- **Setting name:** Theme at night
- **Options:** Any available system or imported user theme.
- **Default:** No selection until enabled; when enabled, it uses the first available valid choice.
- **Dependencies:** Night theme enable must be on.
- **Visibility:** Hidden/disabled unless night theme is on.
- **Storage:** `stillroom-night-theme`.
- **Behaviour:** At night, selecting a theme changes `nightThemeId`; editing it can leave the active night theme in place.

### Reset theme order

- **Setting name:** Reset order
- **Purpose:** Restores system and user theme lists to default order.
- **Options:** Reset button.
- **Default:** Disabled when no custom theme order exists.
- **Storage:** `stillroom-theme-order`.
- **Application:** Immediate after click.

### Clear all theme customizations

- **Setting name:** Reset
- **Purpose:** Clears all saved theme overrides/customizations.
- **Options:** Reset button plus confirmation dialog.
- **Dependencies:** Confirmation; reset scope is themes only.
- **Storage:** Removes/rewrites `stillroom-theme-overrides` and theme-related keys according to reset implementation.
- **Application:** Requires confirmation.

### Theme selection

The system theme cards are radio choices. The actual order is:

1. Default
2. Dark contrast
3. Dark neon red
4. Dark neon
5. iOS
6. iOS Dark
7. iOS Glass
8. Dracula
9. Nord
10. Material You
11. Gruvbox
12. Solarized
13. Tokyo Night
14. Glassmorphism
15. Manga
16. Anime

For each theme card:

- **Setting name:** Theme choice
- **Options:** The 16 names above.
- **Default:** Default.
- **Purpose:** Immediately changes the UI palette, surface style and component presentation.
- **Dependencies:** Some theme-specific editors appear only while that theme is active/being edited.
- **Storage:** `stillroom-theme` stores active theme ID; custom values use `stillroom-theme-overrides`; weekday assignments use `stillroom-theme-weekdays`; night selection uses night keys.
- **Application:** Immediate. While a night theme is active, a card click changes the night theme rather than the day theme.

### Theme card customize

- **Setting name:** Customize [theme]
- **Purpose:** Opens the theme editor for that theme.
- **Options:** Pencil icon.
- **Default:** N/A.
- **Storage:** No direct setting; opens staged/preview state.
- **Application:** Edits preview according to Apply mode.

### Theme card reset

- **Setting name:** Reset [theme] customizations
- **Purpose:** Removes overrides for that individual theme.
- **Options:** Reset icon.
- **Default:** Disabled until the theme has overrides.
- **Storage:** Theme override object entry for the theme.

### Your themes

#### Import theme

- **Setting name:** Import theme
- **Options:** JSON file, `application/json,.json`.
- **Default:** Empty/no user themes.
- **Purpose:** Imports a user theme definition/palette.
- **Storage:** `stillroom-user-themes`.
- **Behaviour:** Valid JSON themes are added; invalid imports show an error.

#### Download example

- **Setting name:** Download example
- **Purpose:** Downloads an example theme JSON file.
- **Storage:** No setting state.
- **Application:** Browser download, not confirmation.

### Glass window

#### Glass tint

- **Setting name:** Glass tint
- **Options:** Native color picker; reset button returns to theme glass.
- **Default:** Theme default (`Theme default` output).
- **Storage:** Theme override `glassTint`; clearing removes override.

#### Glass light temperature

- **Setting name:** Light
- **Options:** Normal, Warm, Cool.
- **Default:** Normal/theme behavior.
- **Storage:** Theme override `glassLight`.
- **Application:** Immediate preview/save as per theme editor mode.

#### Blur depth

- **Setting name:** Blur depth
- **Options:** 0–60, step 2.
- **Default:** Theme default.
- **Storage:** Theme override `glassBlur`.
- **Dependencies:** Final result also depends on Performance → Blur and glass.

### Theme editor controls

#### Weekly day

- **Setting name:** Weekly day
- **Options:** Not set or selected weekday.
- **Default:** Not set.
- **Purpose:** Automatically apply this theme every week on a weekday.
- **Storage:** `stillroom-theme-weekdays`.

#### Monochrome wallpaper

- **Setting name:** Monochrome wallpaper
- **Options:** On/Off.
- **Default:** On.
- **Visibility:** Manga theme editor only.
- **Storage:** `stillroom-manga-look.mono`.

#### Screentone dots

- **Setting name:** Screentone dots
- **Options:** On/Off.
- **Default:** On.
- **Visibility:** Manga theme editor only.
- **Storage:** `stillroom-manga-look.dots`.

#### Paper wash

- **Setting name:** Paper wash
- **Options:** On/Off.
- **Default:** On.
- **Visibility:** Manga theme editor only.
- **Storage:** `stillroom-manga-look.wash`.

#### Daylight palette

- **Setting name:** Daylight palette
- **Options:** On/Off.
- **Default:** Off.
- **Visibility:** Anime theme editor only.
- **Storage:** `stillroom-anime-day` = `"1"`/`"0"`.

#### Neon colour

- **Setting name:** Neon colour
- **Options:** Native color picker, reset to theme neon.
- **Default:** `#00D9FF` for current Dark neon UI/editor.
- **Visibility:** Dark neon theme editor.
- **Storage:** Theme override `neonColor`.

#### Saved neons

- **Setting name:** Saved neons
- **Options:** Up to 8 saved hex swatches plus `+` to save current neon.
- **Default:** None.
- **Storage:** `stillroom-neon-swatches` as array of hex strings.
- **Behaviour:** Selecting a swatch sets neon; `+` saves current valid hex; duplicate/limit rules prevent extra entries.

#### Font colour

- **Setting name:** Font colour
- **Options:** Native color picker or reset to theme font.
- **Default:** Theme default.
- **Storage:** Theme override `fontColor`.

#### Widget colour

- **Setting name:** Widget colour
- **Options:** Native color picker or reset to theme widget.
- **Default:** Theme default.
- **Storage:** Theme override `widgetColor`.

#### Widget shadow

- **Setting name:** Widget shadow
- **Options:** 0–100%, step 5.
- **Default:** Theme default.
- **Storage:** Theme override `shadow`.

#### Widget transparency

- **Setting name:** Widget transparency
- **Options:** 0–100%, step 5.
- **Default:** Theme default; clear means use each widget's own transparency.
- **Storage:** Theme override `widgetTransparency`.

#### Widget blur

- **Setting name:** Widget blur
- **Options:** 0–100%, step 5.
- **Default:** Theme default; clear means use each widget's own blur.
- **Storage:** Theme override `widgetBlur`.

#### Text outline

- **Setting name:** Text outline
- **Options:** 0–100%, step 5.
- **Default:** 40%.
- **Storage:** Theme override `outlineStrength`.

#### Text halo

- **Setting name:** Text halo
- **Options:** 0–100%, step 5.
- **Default:** 100%.
- **Storage:** Theme override `haloStrength`.

#### Soft white scrim

- **Setting name:** Soft white scrim
- **Options:** On/Off.
- **Default:** Off.
- **Storage:** Theme override `scrim`.

#### Scrim strength

- **Setting name:** Scrim strength
- **Options:** 0–100%, step 5.
- **Default:** 100%.
- **Visibility:** Shown only when Soft white scrim is on.
- **Storage:** Theme override `scrimStrength`.

#### Theme Apply button

- **Setting name:** Apply button
- **Options:** On/Off.
- **Default:** Off in High/Very high; Low/Balanced always use staged behavior.
- **Storage:** Shared `stillroom-apply-button`.
- **Behaviour:** Controls whether theme editor changes wait for Apply/Done.

#### Theme editor footer

- **Use theme defaults:** Removes/stages theme defaults.
- **Apply:** Saves staged theme edits.
- **Done:** Applies/saves and closes.
- **Close:** Closes editor and follow staged behavior.

---

## 4. Music

Music state is stored primarily in the `stillroom-wallpapers` IndexedDB database:

- Store `music-tracks`: uploaded tracks as records.
- Store `preferences`, key `music-settings`: default track ID, volume and loop.

### Upload music

- **Setting name:** Upload music
- **Options:** `audio/*,.mp3,.m4a,.aac,.wav,.ogg,.oga,.flac,.opus`.
- **Default:** N/A.
- **Behaviour:** Reject unsupported files; otherwise stores a named track, default name is the file name minus extension.
- **Storage:** IndexedDB `music-tracks` Blob record.
- **Application:** Immediate.

### Volume

- **Setting name:** Volume
- **Options:** 0–100%, step 1.
- **Default:** 50%.
- **Behaviour:** Live preview changes player and rain gain.
- **Storage:** IndexedDB preference `music-settings.volume`.
- **Application:** Input preview immediate; persisted on change.

### Repeat track

- **Setting name:** Repeat track
- **Options:** On/Off.
- **Default:** On.
- **Behaviour:** Sets the HTML Audio player's loop and custom-rain loop behavior.
- **Storage:** IndexedDB preference `music-settings.loop`.
- **Application:** Immediate.

### Track name

- **Setting name:** Track name
- **Options:** Free text for uploaded tracks; built-in Rain is read-only.
- **Default:** Uploaded file name minus extension; Rain track is “Rain”.
- **Behaviour:** Changing a name and leaving the field saves it.
- **Storage:** Track record `name`.

### Play/Pause

- **Setting name:** Play/Pause
- **Options:** Play or Pause.
- **Default:** No track active.
- **Behaviour:** Custom tracks use the audio element; built-in Rain uses generated Web Audio noise.
- **Dependencies:** Built-in Rain uses `AudioContext`; custom tracks use uploaded blobs.
- **Storage:** Playback is transient.

### Set default/Default

- **Setting name:** Set default / Default
- **Options:** Default is disabled for the currently selected track.
- **Default:** Built-in Rain.
- **Behaviour:** The header/sound button uses this track. The built-in Rain fallback is used if a deleted track was default.
- **Storage:** `music-settings.defaultId`.

### Delete track

- **Setting name:** Delete
- **Options:** Per uploaded track only.
- **Purpose:** Removes uploaded track and revokes its object URL.
- **Behaviour:** If deleted track was default, falls back to Rain.
- **Storage:** IndexedDB `music-tracks`.
- **Application:** Immediate, with undo capture for restore support.

### Reset music settings

- **Setting name:** Reset
- **Purpose:** Resets volume to 50%, repeat on, and default track to Rain.
- **Options:** Confirmation optional delete uploaded music checkbox.
- **Storage:** IndexedDB preferences and optionally clears `music-tracks`.
- **Application:** Requires confirmation.

---

## 5. Quotes

### Main quote

- **Setting name:** Main quote
- **Options:** Text, maximum 100 characters.
- **Default:** `Make today yours`.
- **Behaviour:** Input preview updates immediately; change/blur trims to length and saves.
- **Dependencies:** When custom quote list is non-empty, the page headline uses a custom quote; this remains fallback when the list is empty.
- **Storage:** `stillroom-quotes.title` in localStorage.

### Supporting quote

- **Setting name:** Supporting quote
- **Options:** Text, maximum 160 characters.
- **Default:** `A little space to think, wherever you are`.
- **Behaviour:** Input preview and save on change/blur.
- **Storage:** `stillroom-quotes.subtitle`.

### Quote font style

- **Setting name:** Font style
- **Options:** Default; Handwritten; Casual script; Rounded sans; Clean sans; Elegant serif; Playful; Monospace; Bold display; Modern sans; Geometric sans; Condensed sans; Humanist sans; Grotesque; Book serif; Classic serif; Garamond; Slab serif; Fashion serif; Typewriter; Console.
- **Default:** Default.
- **Storage:** `stillroom-quote-font`; default removes the key or stores no value.
- **Behaviour:** Applies immediately and supports individual/reset-all reset.

### Quote text size

- **Setting name:** Text size
- **Options:** 60–180%, step 5.
- **Default:** 100%.
- **Storage:** `stillroom-quote-size`; 100 removes the key.
- **Behaviour:** Applies immediately.

### Reset individual quote setting

- **Setting name:** Reset
- **Options:** Per Main quote, Supporting quote, Font style and Text size.
- **Behaviour:** Restores only that quote field.

### Reset all quotes

- **Setting name:** Reset all quotes
- **Behaviour:** Resets main/supporting text, quote font and quote size. Source confirmation behavior is shared settings confirmation.

### Custom quotes

- **Setting name:** Custom quotes library
- **Purpose:** Adds one or more quote/author pairs that replace random headline quote while the list has entries.
- **Options:** Add quote; maximum 20; each text maximum 100 characters; author maximum 40 characters.
- **Default:** Empty list.
- **Behaviour:** Add creates an empty row; text/author edits save and immediately repaint a selected/new quote; Remove removes the row. With no custom entries, fallback Main quote is used.
- **Storage:** `stillroom-custom-quotes` JSON array.
- **Application:** Immediate.

---

## 6. Time & Weather

### Local weather icon

- **Setting name:** Local weather icon / Use location for weather
- **Options:** On, Off.
- **Default:** Off.
- **Purpose:** Enables browser geolocation/Open-Meteo weather lookup.
- **Exact change:** On requests location or geolocation permission, fetches weather and updates the status/current location. Off clears weather cache and returns to weather-inspired/static icon.
- **Storage:** `stillroom-location-weather-enabled` = `"true"` or absent; cache `stillroom-weather-cache`.
- **Application:** Immediate.
- **Browser-specific:** Requires Chrome geolocation/permission APIs and network access.

### Weather card

- **Setting name:** Weather card visibility
- **Options:** On/Off.
- **Default:** Source-specific widget default exists; determine from widget defaults/runtime, not guaranteed in markup. Turning on automatically enables location weather.
- **Purpose:** Shows movable weather card with temperature and forecast.
- **Storage:** Widget state in `stillroom-widgets`.

Weather card nested settings:

- **Transparency:** 0–100%, step 5, default 0.
- **Blur:** 0–100%, step 5, default 50.
- **Widget colour:** Native color, default `#FFFFFF`; reset clears override.
- **Font colour:** Native color, default `#FFFFFF`; reset clears override.
- **Outline:** 0–100%, step 5, default 0.
- **Halo:** 0–100%, step 5, default 0.
- **Font style:** Shared 21-option font list, default system/theme.
- **Temperature unit:** Toggle C/F.
- **Tomorrow forecast:** On/Off, default On.
- **Day after tomorrow:** On/Off, default On.
- **Hourly weather & sun times:** On/Off, default Off.
- **Widget reset/stack/lock:** Shared controls.

Temperature unit behavior: C or F; C is default. Changes API request units and refreshes weather. Storage `stillroom-temperature-unit`.

### Clock

- **Setting name:** Time / Show clock
- **Options:** Visibility toggle.
- **Default:** Visible in normal widget default state.
- **Nested:** Font colour (`#FFFFFF`, reset); transparency 0–100 default 0; blur 0–100 default 0; outline 0–100 default 40 (markup output 38% due implementation format); halo 0–100 default 100; shared font style; text size 60–180 default 100; toggle time format.
- **Time format:** 24h or 12h, default 24h. Storage `stillroom-time-format`.
- **Storage:** Text/widget values in `stillroom-widgets`; format in dedicated key.

### Date

- **Setting name:** Date / Show date
- **Options:** Visibility toggle.
- **Nested:** Font colour; transparency default 0; blur default 0; outline default 40 (38% display); halo default 100; font style; text size 60–180 default 100; Show weekday.
- **Show weekday:** On/Off, default On.
- **Storage:** Widget state plus `stillroom-date-weekday`.

### Weather note

- **Setting name:** Weather note / Show weather note
- **Purpose:** Weather line under the clock.
- **Nested:** Font colour; transparency 0; blur 0; outline 40 (38% display); halo 100; font style; text size 60–180, default 100.
- **Storage:** `stillroom-widgets`.

### Manual location

- **Setting name:** Set a location manually
- **Options:** Search city/place/PIN; use my location.
- **Purpose:** Overrides automatic geolocation.
- **Behaviour:** Search queries a geocoding endpoint, presents results, and stores the chosen place. Use my location clears manual override and uses browser location.
- **Dependencies:** Only used if location weather is enabled or status may say to enable it.
- **Storage:** `stillroom-manual-location` JSON `{ name, shortName, label, latitude, longitude }`; removal is performed if manual location is cleared.
- **Application:** Immediate after search result selection.

### Forecast toggles

- **Tomorrow:** Off/On, default On.
- **Day after:** Off/On, default On.
- **Behaviour:** Hides the corresponding card; if both off, entire forecast list hides.
- **Storage:** `stillroom-forecast-days` JSON `{ tomorrow, after }`.

### Hourly weather & sun times

- **Options:** On/Off, default Off.
- **Purpose:** Adds hourly strip/sunrise-sunset line to weather card.
- **Storage:** `stillroom-weather-hourly`.

### Time & weather reset

- **Setting name:** Reset
- **Purpose:** Resets time/weather settings.
- **Options:** Confirmation.
- **Scope:** Time/weather/location/forecast settings.

---

## 7. Widgets

### Layout presets

#### Layout name

- **Setting name:** Layout name
- **Options:** Text, maximum 32 characters.
- **Default:** If left blank, `Layout N`, where N is next list index.
- **Purpose:** Names a saved arrangement.
- **Storage:** `stillroom-widget-presets`.

#### Save layout

- **Setting name:** Save layout
- **Purpose:** Saves visibility, position, size and stacking for existing widgets.
- **Options:** Button; limit 12 layouts.
- **Behaviour:** Widgets added after save keep their own state.
- **Storage:** Preset JSON in `stillroom-widget-presets`.

#### Apply layout

- **Setting name:** Apply
- **Purpose:** Restores saved visibility, position, size and stacking.
- **Behaviour:** Scales from saved viewport to current; widgets absent from preset keep their own state.

#### Delete layout

- **Setting name:** Delete
- **Purpose:** Deletes one saved layout.
- **Storage:** Updates preset array.
- **Application:** Immediate.

### Right-click menu on widgets

- **Setting name:** Right-click menu on widgets
- **Options:** On/Off.
- **Default:** On.
- **Storage:** `stillroom-widget-rightclick`.
- **Behaviour:** When off, context-menu editing/removal is unavailable, but settings/keyboard alternatives remain.

### Lock widget layout

- **Setting name:** Lock widget layout
- **Options:** On/Off.
- **Default:** Off.
- **Storage:** `stillroom-widget-lock`.
- **Behaviour:** Locks all movement/resize/stack changes. Hiding, stacking and reset controls may remain available.

### Settings card appearance

- **Transparency:** 0–100%, step 5, default 0.
- **Blur:** 0–100%, step 5, default 50.
- **Purpose:** Changes only the settings dialog card, not widgets underneath.
- **Storage:** `stillroom-settings-card` JSON.
- **Behaviour:** Transparency/blur preview live; change release persists.

### Edit widgets

- **Setting name:** Edit widgets
- **Purpose:** Closes settings and enters global widget drag/resize mode.
- **Options:** Drag hand, resize edges/corners, Done/Cancel.
- **Storage:** `stillroom-widgets`, `stillroom-widget-ref`.
- **Application:** Position changes save live; Done confirms edit session, Cancel discards.

### Widget visibility and appearance

The complete fixed widget list in original Widgets order:

1. Search bar
2. Quick access bar
3. Focus timer
4. Greeting
5. Add photo widget
6. Add video widget
7. Notes
8. Countdown
9. To-do list
10. World clock
11. Most visited & bookmarks

For each fixed widget, common controls from Shared Widget Controls apply. The following subsections add unique settings.

### Search bar

- **Visibility toggle:** On/Off.
- **Transparency:** 0–100%, default 0.
- **Blur:** 0–100%, default 50.
- **Widget colour:** Native color, default `#FFFFFF`, reset clears override.
- **Storage:** Widget state `stillroom-widgets`.
- **Default visibility:** Visible.

### Quick access bar

- **Visibility toggle:** On/Off.
- **Transparency:** 0–100%, default 0.
- **Blur:** 0–100%, default 50.
- **Widget colour:** Native color, default `#FFFFFF`, reset clears override.
- **Links shown:** 1–12, step 1, default 4.
- **Tile size:** 72–160 px, step 4, default 112 px.
- **Sites:** Custom ordered list with label, URL, optional custom icon.
- **Add website:** Opens add/edit fields; URL accepts HTTP/HTTPS.
- **Clear icon cache:** Removes downloaded site icons and refetches.
- **Default links:** YouTube, Google, Pinterest, Steam.
- **Storage:** `stillroom-quick-links`, `stillroom-quick-links-count`, `stillroom-quick-links-size`.

### Focus timer

- **Visibility toggle:** On/Off.
- **Alert when a session ends:** On/Off, default On.
- **Alert behavior:** Plays chime and Chrome notification when timer ends, including background tabs. Permission is requested when the timer starts.
- **Font colour:** default `#FFFFFF`.
- **Text transparency:** 0–100 default 0.
- **Text blur:** 0–100 default 0.
- **Outline:** 0–100 default 40 (38% display).
- **Halo:** 0–100 default 100.
- **Font style:** Shared list.
- **Text size:** 60–180 default 100.
- **Focus length:** 25m, 45m or 60m, default 25m.
- **Storage:** Alert `stillroom-focus-alert`, duration `stillroom-focus-duration`; state `stillroom-widgets`.
- **Behaviour:** Selecting length stops current timer, clears DONE state and starts configured length on next start.

### Greeting

- **Visibility toggle:** On/Off.
- **Font colour:** default `#FFFFFF`.
- **Text transparency:** 0–100 default 0.
- **Text blur:** 0–100 default 0.
- **Outline:** 0–100 default 40 (38% display).
- **Halo:** 0–100 default 100.
- **Greeting text:** Maximum 40 characters.
- **Default:** Empty, which uses automatic Good morning/afternoon/evening.
- **Font style:** Shared list.
- **Text size:** 60–180 default 100.
- **Storage:** `stillroom-greeting-custom`, `stillroom-greeting-font`, `stillroom-greeting-size`, and widget state.

### Add photo widget

- **Setting name:** Add photo widget
- **Options:** Button “Add photo widget”.
- **Purpose:** Creates a photo widget.
- **Source choices:** Stored wallpapers or local file.
- **Defaults:** New photo widgets start visible, portrait orientation, and 200×200? Source exact default uses portrait and registry-generated natural size, not a fixed pixel setting. Mark no fixed size.
- **Storage:** Widget state and blob/image data in IndexedDB `photo-images`; selection/media remains in widget state.

### Add video widget

- **Setting name:** Add video widget
- **Options:** Add video widget.
- **Purpose:** Creates a video widget.
- **Source choices:** Stored wallpapers or local file.
- **Limit:** Local video must be ≤ 200 MB.
- **Storage:** Video blob in IndexedDB; widget state in localStorage.

### Notes

- **Visibility toggle:** On/Off, default hidden.
- **Transparency:** 0–100 default 0.
- **Blur:** 0–100 default 50.
- **Widget colour:** default `#FFFFFF`, reset.
- **Font colour:** default `#FFFFFF`, reset.
- **Outline:** 0–100 default 0.
- **Halo:** 0–100 default 0.
- **Font style:** Shared list.
- **Notes content:** Free text in widget; no maxlength stated.
- **Storage:** `stillroom-notes` and widget state.
- **Application:** Immediate, auto-save input.

### Countdown

- **Visibility toggle:** On/Off, default hidden.
- **Label:** Maximum 24, default “Countdown”.
- **Date:** HTML date.
- **Font colour:** default `#FFFFFF`.
- **Outline:** 0–100 default 0.
- **Halo:** 0–100 default 0.
- **Font style:** Shared list.
- **Behaviour:** Counts days to date; at zero says today; past dates continue counting days since.
- **Storage:** `stillroom-countdown` JSON `{ label, date }`.
- **Application:** Input label/date immediate; date change saves on change.

### To-do list

- **Visibility toggle:** On/Off, default hidden.
- **Untick everything each day:** On/Off, default Off.
- **Behaviour:** Turning on prevents current ticks from immediately resetting; first new-day detection unticks them.
- **Font colour:** default `#FFFFFF`.
- **Outline:** 0–100 default 0.
- **Halo:** 0–100 default 0.
- **Font style:** Shared list.
- **Clear done tasks:** Disabled when no done tasks.
- **Add task:** Up to 40 tasks; each maximum 120 characters.
- **Task controls:** Checkbox done, text, remove.
- **Storage:** `stillroom-todo` JSON; daily stamp `stillroom-todo-reset-day`.

### World clock

- **Visibility toggle:** On/Off, default hidden.
- **Cities:** 2–4; default London, New York, Tokyo.
- **Available city options:** New York, Los Angeles, Chicago, Toronto, Mexico City, São Paulo, London, Paris, Berlin, Madrid, Rome, Istanbul, Dubai, Mumbai, Singapore, Hong Kong, Seoul, Tokyo, Sydney, Auckland, Cape Town.
- **Add city:** Up to 4, duplicate prevention.
- **Remove city:** Where at least 2 remain.
- **Font colour:** default `#FFFFFF`.
- **Outline/Halo:** 0–100 defaults 0.
- **Font style:** Shared list.
- **Time format:** Uses main 12h/24h setting.
- **Storage:** `stillroom-world-clock` JSON array.

### Most visited & bookmarks

- **Visibility toggle:** On/Off, default hidden.
- **Fill the tiles from:** Most visited sites or A bookmark folder.
- **Default source:** Most visited.
- **Bookmark folder:** Folder dropdown, full bookmark-tree path, first eight bookmark entries.
- **Limit:** Maximum eight tiles.
- **Behaviour:** Top source uses Chrome topSites; bookmark source uses Chrome bookmarks. Clicking tile opens in current tab.
- **Storage:** `stillroom-recent-source`, `stillroom-recent-folder`.
- **Browser-specific:** Chrome `topSites`, `bookmarks`; desktop equivalent required.

### Widget reset

Every widget dropdown (except Add photo/video) ends with a reset icon:

- **Purpose:** Resets that widget to defaults.
- **Behaviour:** Regular widget reset immediate. Photo/video/reset-to-default confirmation is requested because media may be irreplaceable.
- **Storage:** Updates `stillroom-widgets` and media state as applicable.

### Stacking

Injected in every widget dropdown except Add photo/video:

- **Options:** Bring to front, Send to back.
- **Storage:** Widget state `z`.
- **Dependencies:** Layout lock disables stacking; right-click off only affects alternate access.

### Per-widget lock

Injected in every widget dropdown except Add photo/video:

- **Options:** On/Off.
- **Default:** Off.
- **Storage:** Widget state `locked`.
- **Behaviour:** Combined with global lock; locked widget cannot move/resize/stack through mouse or keyboard.

### Dynamic photo/video widget controls

For each dynamically created Photo N or Video N:

- **Visibility toggle:** On/Off.
- **Name:** Maximum 24 characters.
- **Transparency:** 0–100 default 0.
- **Blur:** 0–100 default 50.
- **Widget colour:** default `#FFFFFF`.
- **Orientation:** Portrait or Landscape, default Portrait for new widgets.
- **Media:** Upload or Delete photo/video.
- **Remove widget:** Deletes the widget (and confirms/reset behavior for media).
- **Stacking and lock:** Shared injected controls.
- **Storage:** Widget state plus IndexedDB image/video blobs.

---

## 8. Performance

### Performance level

- **Setting name:** Performance level
- **Options:** Low, Balanced, High, Very high.
- **Default:** High.
- **Storage:** `stillroom-performance` JSON `{ tier, features }`.
- **Application:** Immediate.

#### Low

- Pins live video wallpaper off, video widgets off, video previews off, blur off, motion off, glow off, ultra off, live library clips off, extra animations off, day/night blend off.
- Pause media defaults on.
- Applies low cost: still wallpaper, no blur, no motion.

#### Balanced

- Keeps wallpaper video allowed, but pins video widgets off, video previews off, Ultra off, live library clips off, extra animations off, day/night blend off.
- Blur/motion/glow can remain user-controlled.
- Pause media defaults on.

#### High

- Every feature is switchable.
- Heavy features start on.
- Extra animations starts off.
- Ultra is pinned off.
- Pause media defaults off.

#### Very high

- Every heavy feature starts/pins on.
- Extra animations on.
- Ultra on.
- Pause media defaults off.

### Suggested tier

- **Setting name:** Suggested for this device / Use suggested
- **Purpose:** Suggestion calculated from cores, memory, reduced-motion, data saver, battery and measured FPS.
- **Options:** Suggestion only; Use `<tier>` button.
- **Default:** N/A.
- **Behaviour:** Applying suggestion changes tier.
- **Storage:** No separate stored suggestion.

### Apply button

- **Setting name:** Apply button
- **Options:** On/Off.
- **Default:** Off.
- **Visibility:** High and Very high only.
- **Purpose:** Keeps an Apply button in wallpaper/theme editors instead of live-save.
- **Storage:** `stillroom-apply-button`.

### Pause media when not needed

- **Setting name:** Pause media when not needed
- **Options:** On/Off.
- **Default:** On for Low/Balanced, Off for High/Very high.
- **Behaviour:** In hidden tabs, pauses live wallpaper, GIF/live cards and video widgets. Video widgets may also pause while covered.
- **Dependencies:** Explicit user value overrides tier default. If removed, it follows tier default.
- **Storage:** `stillroom-pause-media`.

### Individual performance features

The following options are rendered in two groups:

#### Video playback

- Live video wallpaper
- Video widgets
- Video previews while editing
- Live wallpaper previews (GIF/video in stored library)

#### Glass, motion and glow

- Blur and glass
- Animations
- Glow and shadows
- Ultra effects
- Extra animations
- Ambient effects
- Day & night blend

For unlocked features:

- **Options:** On/Off.
- **Defaults:** Video wallpaper On; video widgets On; video previews On; blur On; motion On; glow On; Ultra On; live library clips On; extra animations Off; ambient Off; day/night blend On.
- **Storage:** `stillroom-performance.features`.
- **Behaviour:** Change applies immediately. Locked features show “Pinned off,” “Included,” or “Very high only” and are disabled.

### Restore level defaults

- **Setting name:** Restore `<tier>` defaults
- **Purpose:** Removes hand edits from the selected tier.
- **Storage:** Rewrites performance feature object to defaults.

### Performance reset

- **Setting name:** Reset
- **Purpose:** Returns to High and every stock feature state plus level default pause behavior.
- **Storage:** Resets `stillroom-performance` and removes/rewrites pause preference.

---

## 9. Zen view

### Zen reset

- **Setting name:** Reset
- **Purpose:** Restores the stock Zen keep list.
- **Storage:** `stillroom-zen.keep`.

### Static Zen keep controls

The Zen view keeps only selected items. Defaults:

| Setting | Default |
|---|---:|
| Clock and date | On |
| Search | On |
| Quick links | Off |
| Weather note | Off |
| Greeting | Off |
| Focus timer | Off |
| Sound and settings buttons | Off |

- **Options:** On/Off for each.
- **Purpose:** Determines what remains visible after entering Zen view.
- **Behaviour:** Eye button or Escape leaves/restores; wallpaper always stays; eye itself always stays.
- **Storage:** `stillroom-zen.keep`.

### Floating widget Zen controls

- **Setting name:** Each currently visible floating widget
- **Options:** On/Off per photo/video/card/widget.
- **Default:** Off for floating cards unless an old migration had a legacy “widgets” boolean.
- **Behaviour:** Dynamically generated rows appear for visible floating widgets.
- **Storage:** `stillroom-zen.keep[widgetId]` or legacy migration field.

---

## 10. Shortcuts

### Built-in cheat sheet

The built-in shortcut list is informational and not editable:

- Ctrl/Cmd + K: command palette
- `/`: focus search
- Alt+Z: toggle Zen
- Left/Right: move between quick links when focused
- Enter: open focused quick link
- Escape: leave search or Zen

No persisted setting exists for these built-in mappings.

### Custom shortcut action

- **Setting name:** Action
- **Options:** The action dropdown contains:
  - Focus the search box
  - Turn Zen view on or off
  - Open settings
  - Open each settings panel: Wallpaper, Themes, Music, Quotes, Time & Weather, Widgets, Zen view, Shortcuts, Backup
  - Show/hide Clock, Weather card, Quick access bar, Focus timer
  - Toggle timer, reset timer, toggle sound, temperature unit, time format
- **Default:** Focus the search box.
- **Storage:** Combo/action pairs in `stillroom-custom-shortcuts`.

### Press keys

- **Setting name:** Press keys…
- **Options:** Key combination.
- **Requirements:** At least Ctrl, Alt or Cmd/Meta modifier. Shift alone is not enough.
- **Behaviour:** Captures a valid combination. Rejects built-in combinations, Chrome-owned combinations, function-key-only combinations and duplicates.
- **Application:** Recording is staged until Add or Save.

### Add

- **Setting name:** Add
- **Behaviour:** Saves the pending combination/action pair.
- **Default:** Disabled until a valid recording exists.

### Custom shortcut row controls

- **Edit:** Reopens recorded combination/action for editing.
- **Remove:** Deletes binding.
- **Save:** Keeps edited combo/action.
- **Cancel:** Discards edit.
- **Storage:** `stillroom-custom-shortcuts` JSON array.

---

## 11. Backup

### Include uploaded media (export)

- **Setting name:** Include uploaded media
- **Options:** On/Off.
- **Default:** On.
- **Purpose:** Includes wallpapers and music in export.
- **Behaviour:** Off keeps file small but still exports settings; photo/video widget images remain included.
- **Storage:** Transient export checkbox, no preference key.

### Folder sync: Include wallpapers and music

- **Setting name:** Include wallpapers and music
- **Options:** On/Off.
- **Default:** On.
- **Purpose:** Controls media in each sync operation.
- **Behaviour:** Off sends settings only, but photo/video widget images remain.
- **Storage:** Transient per-sync checkbox.

### Choose folder

- **Setting name:** Choose folder
- **Purpose:** Uses browser File System Access to choose a local sync folder.
- **Options:** Folder picker.
- **Browser-specific:** Chrome/Edge File System Access API; permission and handle are not serializable.
- **Storage:** Folder name `stillroom-folder-name`; file handle held in IndexedDB and browser permission context.

### Sync push

- **Setting name:** Sync push
- **Purpose:** Writes setup to chosen folder.
- **Options:** Manual button.
- **Behaviour:** Uses merge semantics and selected media option.
- **Application:** Immediate.

### Sync pull

- **Setting name:** Sync pull
- **Purpose:** Imports/merges setup from chosen folder.
- **Options:** Manual button.
- **Behaviour:** Both directions merge changed settings rather than replace all local state.

### Auto sync

- **Setting name:** Auto sync
- **Options:** On/Off.
- **Default:** Off.
- **Purpose:** Polls/merges with the folder while the new tab is open.
- **Storage:** `stillroom-folder-auto` = `"on"`/absent; sync stamps/hash/seen keys are metadata.
- **Browser-specific:** Requires folder permission and browser support.

### Export everything

- **Setting name:** Export everything
- **Purpose:** Downloads one JSON Crystal Wall backup.
- **Options:** Includes settings by default; media controlled by Include uploaded media.
- **Storage:** Backup JSON contains localStorage and known IndexedDB database stores.
- **Application:** Browser download; may require confirmation for very large export.

### Import a backup

- **Setting name:** Import a backup
- **Purpose:** Imports a JSON backup.
- **Options:** `.json` file.
- **Behaviour:** Restores localStorage and IndexedDB stores; may show undo state.
- **Storage:** Writes all included keys/stores.
- **Application:** Import confirmation/summary is feature-specific.

### Undo last change

- **Setting name:** Undo available / Undo last change
- **Purpose:** Restores state captured before relevant destructive/import operations.
- **Options:** Visible only when undo state exists.
- **Storage:** Undo state in memory/IndexedDB backup capture.

### Backup status/last backup

- **Setting name:** Status and Last backup
- **Purpose:** Shows folder status, export/import result and last backup timestamp.
- **Options:** Informational.
- **Storage:** `stillroom-last-backup`, `stillroom-backup-nudge`.

---

## 12. About

The About category has no mutable setting, but includes informational controls:

- **Version:** Read from `chrome.runtime.getManifest().version`.
- **Website link:** Opens the configured Crystal Wall site in a new tab.
- **License:** Informational copy about © 2026 Crystal Wall, all rights reserved.

Browser-specific migration note: `chrome.runtime` and manifest version have no direct Windows desktop equivalent; map to application version/build metadata.

---

## 13. Shared widget controls and edit behavior

### Common widget controls

All visible widget rows can contain these controls:

- **Visibility switch:** Updates widget state immediately.
- **Triangle:** Opens/closes widget-specific settings.
- **Lock this widget:** On/Off, default Off.
- **Stacking:** Bring to front / Send to back.
- **Reset:** Returns widget to stock defaults.
- **Widget transparency:** 0–100%, step 5.
- **Widget blur:** 0–100%, step 5.
- **Widget colour:** Hex native color or reset.
- **Font colour:** Hex native color or reset.
- **Text transparency:** 0–100%, step 5.
- **Text blur:** 0–100%, step 5.
- **Outline:** 0–100%, step 5.
- **Halo:** 0–100%, step 5.
- **Font style:** Shared local font choice list.
- **Text size:** 60–180%, step 5.

### Widget state storage

- Primary JSON key: `stillroom-widgets`
- Layout reference: `stillroom-widget-ref`
- Migration/version: `stillroom-widget-layout-version`
- Presets: `stillroom-widget-presets`
- Dynamic photo/video media: IndexedDB stores

The saved widget object contains visibility, x/y, width/height, transparency, blur, widget/text color, text transparency/blur/outline/halo, font, text size, z-index and locked state.

### Move/resize/stack behavior

- Drag hand moves widget.
- Resize grips resize.
- Keyboard: Alt+arrow moves 10 px, Alt+Shift+arrow resizes 10 px, Alt+PageUp/PageDown changes stack.
- Changes save locally immediately unless staged at the editor feature level.

### Right-click edit popup

When right-click is enabled, widgets can expose:

- Move/resize/lock controls
- Transparency preview slider
- Blur preview slider
- Apply
- Remove
- Stacking actions

Popup sliders preview live. Apply closes and saves the staged state; Remove hides/removes as the widget type requires.

### Shared font choices

All widget/font settings use the same font list:

Default; Handwritten; Casual script; Rounded sans; Clean sans; Elegant serif; Playful; Monospace; Bold display; Modern sans; Geometric sans; Condensed sans; Humanist sans; Grotesque; Book serif; Classic serif; Garamond; Slab serif; Fashion serif; Typewriter; Console.

### Shared reset confirmations

Settings reset, wallpaper delete, media-widget reset/delete and theme reset actions use confirmation dialogs where they can remove data or uploaded media.

---

## 14. Storage and browser-specific migration notes

### General storage

- Normal settings use `window.localStorage`; keys are mostly prefixed `stillroom-` or legacy `wallpaper-rotation`.
- Large media (wallpapers, photos, videos, music) use IndexedDB.
- Browser backup/export copies localStorage as plain strings and indexed databases with blobs/base64 encoded.
- Folder sync merges localStorage-like settings and media as available.

### Desktop equivalents

Browser-specific features that need desktop equivalents:

- Chrome `topSites` and `bookmarks` APIs.
- Chrome notifications and notification permission.
- Browser geolocation.
- Open-Meteo/network access.
- File System Access folder handles and sync permission.
- Chrome clipboard paste.
- Chrome runtime manifest/version.
- Chrome local tab/window behavior and Chrome-owned shortcuts.
- Native downloadable JSON backup and import are portable.
- IndexedDB/localStorage can become Windows app settings/database equivalents.

### Settings not present in a desktop shell but physically available

- Custom Chrome/Windows key combinations differ; built-in Chrome shortcut reservations do not map directly.
- Browser profile isolation and folder sync are browser concepts.
- Extension `topSites`, bookmarks and notification APIs need Windows/Edge-specific replacements.

---

## 15. Completeness checklist

- [x] Inspected the settings sidebar and original category order.
- [x] Documented Wallpaper, its nested wallpaper editor and day/night controls.
- [x] Documented Themes, theme cards, user themes, glass controls and theme editor controls.
- [x] Documented Music, volume, repeat, track selection and track management.
- [x] Documented Quotes, both fixed fields, font/size and custom quote library.
- [x] Documented Time & Weather, geolocation/manual location, forecast/hourly controls and all nested widgets.
- [x] Documented Widgets, layout presets, global switches, fixed widgets and dynamic photo/video widgets.
- [x] Documented Performance tier, feature switches, pause behavior and suggestions.
- [x] Documented Zen view static and dynamic keep controls.
- [x] Documented built-in/custom shortcuts.
- [x] Documented backup export/import/folder sync/undo.
- [x] Documented About/version/site/license controls.
- [x] Documented shared font, widget, reset, stacking, lock and storage behavior.
- [x] Preserved original setting/category order.
- [x] Reported browser-specific APIs that need desktop equivalents.

### Inspection limitations

No setting was omitted from static source/UI inspection. The source may expose additional dynamically generated values, and the exact live default of a dynamic media/widget can depend on runtime viewport and natural layout. The root `index.html`, `app.js`, and source UI were inspected directly; no live browser interaction was required to establish the controls and handlers in this reference.
