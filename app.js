// DOM Elements
const clockElement = document.querySelector("#clock");
const dateElement = document.querySelector("#date");
// The clock/date widgets hold drag chrome as children, so the visible text
// lives in an inner span that updateClock() rewrites every second.
const clockTextElement = document.querySelector("#clock-text") || clockElement;
// 12-hour format puts a small AM/PM marker beside the time instead of letting
// the clock text wrap onto a second line.
const clockMeridiemElement = document.querySelector("#clock-meridiem");
const dateTextElement = document.querySelector("#date-text") || dateElement;
const weatherIcon = document.querySelector("#weather-icon");
const greetingElement = document.querySelector("#greeting");
const timerDisplay = document.querySelector("#timer-display");
const timerProgress = document.querySelector("#timer-progress");
const timerLabel = document.querySelector("#timer-label");
const timerToggle = document.querySelector("#timer-toggle");
const timerEditButton = document.querySelector("#timer-edit");
const timerEditor = document.querySelector("#timer-editor");
const timerMinutesInput = document.querySelector("#timer-minutes");
const timerSecondsInput = document.querySelector("#timer-seconds");
const toastElement = document.querySelector("#toast");

const wallpaperDialog = document.querySelector("#wallpaper-dialog");
const wallpaperLibrary = document.querySelector("#wallpaper-library");
const wallpaperEditor = document.querySelector("#wallpaper-editor");
const systemWallpaperGrid = document.querySelector("#system-wallpaper-grid");
const userWallpaperGrid = document.querySelector("#user-wallpaper-grid");
const wallpaperPreview = document.querySelector("#wallpaper-preview");
const wallpaperPreviewInner = document.querySelector("#wallpaper-preview-inner");
const wallpaperImageUpload = document.querySelector("#wallpaper-upload-image");
const wallpaperVideoUpload = document.querySelector("#wallpaper-upload-video");
const wallpaperNotice = document.querySelector("#wallpaper-notice");
let wallpaperNoticeTimeout = null;
const wallpaperZoom = document.querySelector("#wallpaper-zoom");
const wallpaperBrightness = document.querySelector("#wallpaper-brightness");
const wallpaperZoomValue = document.querySelector("#wallpaper-zoom-value");
const wallpaperRotationValue = document.querySelector("#wallpaper-rotation-value");
const wallpaperRotationChoice = document.querySelector("#wallpaper-rotation-choice");
const wallpaperBrightnessValue = document.querySelector("#wallpaper-brightness-value");
const wallpaperDeleteButton = document.querySelector("#wallpaper-delete");
const wallpaperDeleteConfirm = document.querySelector("#wallpaper-delete-confirm");
const wallpaperNameInput = document.querySelector("#wallpaper-name-input");
const settingsResetConfirm = document.querySelector("#settings-reset-confirm");
const settingsResetBackdrop = document.querySelector("#settings-reset-backdrop");
const settingsResetCopy = document.querySelector("#settings-reset-copy");
const settingsResetNoButton = document.querySelector("#settings-reset-no");
const settingsResetYesButton = document.querySelector("#settings-reset-yes");
const settingsResetDeleteOption = document.querySelector("#settings-reset-delete-option");
const settingsResetDeleteUploads = document.querySelector("#settings-reset-delete-uploads");
const settingsResetDeleteLabel = document.querySelector("#settings-reset-delete-label");
const wallpaperContextMenu = document.querySelector("#wallpaper-context-menu");
const wallpaperUrlForm = document.querySelector("#wallpaper-url-fetch");
const wallpaperUrlInput = document.querySelector("#wallpaper-url");
const wallpaperUrlFetchButton = document.querySelector("#wallpaper-url-fetch-button");
const wallpaperPasteImageButton = document.querySelector("#wallpaper-paste-image");
const mediaFetchHelp = document.querySelector("#media-fetch-help");
const mediaFetchHelpCard = mediaFetchHelp.querySelector(".media-fetch-help-card");
const mediaFetchHelpMessage = document.querySelector("#media-fetch-help-message");
const mediaFetchPageUrl = document.querySelector("#media-fetch-page-url");
const mediaFetchMediaAddressSection = document.querySelector("#media-fetch-media-address-section");
const mediaFetchMediaUrl = document.querySelector("#media-fetch-media-url");
let pendingSettingsReset = null;
let settingsResetTrigger = null;
const wallpaperSettingsTab = document.querySelector("#wallpaper-settings-tab");
const musicSettingsTab = document.querySelector("#music-settings-tab");
const quotesSettingsTab = document.querySelector("#quotes-settings-tab");
const musicLibrary = document.querySelector("#music-library");
const quotesLibrary = document.querySelector("#quotes-library");
const musicUpload = document.querySelector("#music-upload");
const musicTrackList = document.querySelector("#music-track-list");
const musicPlayer = document.querySelector("#custom-music-player");
const musicVolume = document.querySelector("#music-volume");
const musicVolumeValue = document.querySelector("#music-volume-value");
const musicLoop = document.querySelector("#music-loop");
const locationWeatherToggle = document.querySelector("#location-weather-toggle");
const locationWeatherStatus = document.querySelector("#location-weather-status");
const locationCurrent = document.querySelector("#location-current");
const locationCurrentName = document.querySelector("#location-current-name");
const locationCurrentDetail = document.querySelector("#location-current-detail");
const manualLocationForm = document.querySelector("#manual-location-form");
const manualLocationInput = document.querySelector("#manual-location-input");
const manualLocationSearch = document.querySelector("#manual-location-search");
const manualLocationAuto = document.querySelector("#manual-location-auto");
const manualLocationStatus = document.querySelector("#manual-location-status");
const manualLocationResults = document.querySelector("#manual-location-results");
const timeWeatherSettingsTab = document.querySelector("#time-weather-settings-tab");
const timeWeatherLibrary = document.querySelector("#time-weather-library");
const widgetsSettingsTab = document.querySelector("#widgets-settings-tab");
const widgetsLibrary = document.querySelector("#widgets-library");
const themesSettingsTab = document.querySelector("#themes-settings-tab");
const themesLibrary = document.querySelector("#themes-library");
const zenToggle = document.querySelector("#zen-toggle");
const zenSettingsTab = document.querySelector("#zen-settings-tab");
const zenLibrary = document.querySelector("#zen-library");
const zenKeepList = document.querySelector("#zen-keep-list");
const shortcutsSettingsTab = document.querySelector("#shortcuts-settings-tab");
const shortcutsLibrary = document.querySelector("#shortcuts-library");
const backupSettingsTab = document.querySelector("#backup-settings-tab");
const backupLibrary = document.querySelector("#backup-library");

/* The published landing page. Change this one line when the site moves: the
   About panel reads both the link and the address it prints from it. */
const SITE_URL = "https://crystalwall.vercel.app";
const aboutSettingsTab = document.querySelector("#about-settings-tab");
const aboutLibrary = document.querySelector("#about-library");
const aboutSiteLink = document.querySelector("#about-site-link");
const aboutSiteUrl = document.querySelector("#about-site-url");
const aboutVersion = document.querySelector("#about-version");
const performanceLibrary = document.querySelector("#performance-library");
const performanceFeatureList = document.querySelector("#performance-feature-list");
const performanceSuggestion = document.querySelector("#performance-suggestion");
const performanceFootnote = document.querySelector("#performance-footnote");
const performanceAdjustment = document.querySelector("#performance-adjustment");
const performanceSettingsTab = document.querySelector("#performance-settings-tab");
const backupExportButton = document.querySelector("#backup-export");
const backupImportButton = document.querySelector("#backup-import");
const backupFileInput = document.querySelector("#backup-file");
const backupIncludeMedia = document.querySelector("#backup-include-media");
const backupStatus = document.querySelector("#backup-status");
const backupSummary = document.querySelector("#backup-summary");
const backupLast = document.querySelector("#backup-last");
const backupMediaCost = document.querySelector("#backup-media-cost");
const backupMediaConfirm = document.querySelector("#backup-media-confirm");
const backupMediaConfirmCopy = document.querySelector("#backup-media-confirm-copy");
const backupMediaContinue = document.querySelector("#backup-media-continue");
const backupMediaCancel = document.querySelector("#backup-media-cancel");
const quoteDefaults = {
  title: "Make today yours",
  subtitle: "A little space to think, wherever you are"
};
const quoteElements = {
  title: document.querySelector("#quote-title"),
  subtitle: document.querySelector("#quote-subtitle")
};
const quoteInputs = {
  title: document.querySelector("#quote-title-input"),
  subtitle: document.querySelector("#quote-subtitle-input")
};
wallpaperNameInput.addEventListener("input", () => {
  if (editingWallpaper) {
    editingWallpaper.name = wallpaperNameInput.value.trim() || "Untitled wallpaper";
  }
});

// Force close the dialog at the very top of the script
window.addEventListener('DOMContentLoaded', () => {
  if (wallpaperDialog) {
    wallpaperDialog.close();
    wallpaperDialog.removeAttribute('open');
    wallpaperDialog.style.display = 'none';
  }
});


// --- Display preferences (theme, temperature unit, time format, weekday) ---
const themeStorageKey = "stillroom-theme";
const temperatureUnitStorageKey = "stillroom-temperature-unit";
const timeFormatStorageKey = "stillroom-time-format";
const dateWeekdayStorageKey = "stillroom-date-weekday";

/* Themes. "default" is the original transparent-glass look; the rest are
   recoloured by the [data-theme="…"] blocks in styles.css. The colours here
   are the glass JavaScript paints inline on the widgets and on the settings
   card, since those surfaces are styled from code rather than CSS. */
const themePresets = {
  default: {
    label: "Default",
    light: false,
    fontColor: "#ffffff",
    widget: [15, 27, 32], widgetAlpha: 0.42,
    mediaAlpha: 0.14,
    search: [219, 237, 238], searchAlpha: 0.2,
    shortcut: [226, 241, 242], shortcutAlpha: 0.12,
    dialog: [19, 35, 40], dialogAlpha: 0.96
  },
  contrast: {
    label: "Dark contrast",
    light: false,
    fontColor: "#ffffff",
    widget: [0, 0, 0], widgetAlpha: 0.94,
    mediaAlpha: 0.2,
    search: [0, 0, 0], searchAlpha: 0.92,
    shortcut: [8, 8, 8], shortcutAlpha: 0.86,
    dialog: [0, 0, 0], dialogAlpha: 1
  },
  "neon-red": {
    label: "Dark neon red",
    light: false,
    fontColor: "#ffffff",
    widget: [24, 3, 9], widgetAlpha: 0.86,
    mediaAlpha: 0.18,
    search: [26, 3, 10], searchAlpha: 0.86,
    shortcut: [32, 4, 12], shortcutAlpha: 0.82,
    dialog: [14, 2, 6], dialogAlpha: 0.97
  },
  neon: {
    label: "Dark neon",
    light: false,
    fontColor: "#ffffff",
    widget: [8, 12, 18], widgetAlpha: 0.86,
    mediaAlpha: 0.18,
    search: [10, 15, 21], searchAlpha: 0.86,
    shortcut: [13, 19, 26], shortcutAlpha: 0.82,
    dialog: [6, 9, 13], dialogAlpha: 0.97
  },
  ios: {
    label: "iOS",
    light: true,
    fontColor: "#0b1c22",
    widget: [255, 255, 255], widgetAlpha: 0.88,
    mediaAlpha: 0.58,
    search: [255, 255, 255], searchAlpha: 0.9,
    shortcut: [255, 255, 255], shortcutAlpha: 0.82,
    dialog: [246, 247, 250], dialogAlpha: 0.97
  },
  "ios-dark": {
    label: "iOS Dark",
    light: false,
    fontColor: "#f5f9ff",
    widget: [14, 14, 17], widgetAlpha: 0.9,
    mediaAlpha: 0.28,
    search: [22, 22, 26], searchAlpha: 0.94,
    shortcut: [24, 24, 28], shortcutAlpha: 0.9,
    dialog: [28, 28, 30], dialogAlpha: 0.97
  },
  "ios-glass": {
    label: "iOS Glass",
    light: false,
    fontColor: "#f2f7ff",
    widget: [255, 255, 255], widgetAlpha: 0.13,
    mediaAlpha: 0.3,
    search: [255, 255, 255], searchAlpha: 0.16,
    shortcut: [255, 255, 255], shortcutAlpha: 0.12,
    dialog: [16, 22, 32], dialogAlpha: 0.55, glass: true
  },
  dracula: {
    label: "Dracula",
    light: false,
    fontColor: "#f8f8f2",
    widget: [33, 34, 45], widgetAlpha: 0.84,
    mediaAlpha: 0.26,
    search: [33, 34, 45], searchAlpha: 0.86,
    shortcut: [40, 42, 54], shortcutAlpha: 0.74,
    dialog: [33, 34, 44], dialogAlpha: 0.97
  },
  nord: {
    label: "Nord",
    light: false,
    fontColor: "#eceff4",
    widget: [59, 66, 82], widgetAlpha: 0.9,
    mediaAlpha: 0.34,
    search: [59, 66, 82], searchAlpha: 0.94,
    shortcut: [67, 76, 94], shortcutAlpha: 0.9,
    dialog: [36, 41, 51], dialogAlpha: 0.97
  },
  material: {
    label: "Material You",
    light: false,
    fontColor: "#e6e1e5",
    widget: [43, 41, 48], widgetAlpha: 0.96,
    mediaAlpha: 0.3,
    search: [43, 41, 48], searchAlpha: 0.98,
    shortcut: [49, 47, 55], shortcutAlpha: 0.94,
    dialog: [28, 27, 31], dialogAlpha: 0.97
  },
  gruvbox: {
    label: "Gruvbox",
    light: false,
    fontColor: "#ebdbb2",
    widget: [40, 40, 40], widgetAlpha: 0.94,
    mediaAlpha: 0.3,
    search: [50, 48, 47], searchAlpha: 0.95,
    shortcut: [60, 56, 54], shortcutAlpha: 0.92,
    dialog: [29, 32, 33], dialogAlpha: 0.98
  },
  solarized: {
    label: "Solarized",
    light: false,
    fontColor: "#eee8d5",
    widget: [7, 54, 66], widgetAlpha: 0.9,
    mediaAlpha: 0.26,
    search: [7, 54, 66], searchAlpha: 0.92,
    shortcut: [7, 54, 66], shortcutAlpha: 0.88,
    dialog: [0, 43, 54], dialogAlpha: 0.98
  },
  tokyo: {
    label: "Tokyo Night",
    light: false,
    fontColor: "#c0caf5",
    widget: [36, 40, 59], widgetAlpha: 0.84,
    mediaAlpha: 0.3,
    search: [30, 32, 46], searchAlpha: 0.88,
    shortcut: [36, 40, 59], shortcutAlpha: 0.82,
    dialog: [22, 22, 30], dialogAlpha: 0.97
  },
  glassmorphism: {
    label: "Glassmorphism",
    light: false,
    fontColor: "#f7f9fc",
    widget: [255, 255, 255], widgetAlpha: 0.16,
    mediaAlpha: 0.34,
    search: [255, 255, 255], searchAlpha: 0.2,
    shortcut: [255, 255, 255], shortcutAlpha: 0.15,
    dialog: [24, 27, 33], dialogAlpha: 0.58, glass: true
  },
  /* Ink on paper: the wallpaper goes monochrome behind screentone dots, and
     every surface is a white panel with an ink border and an offset shadow. */
  manga: {
    label: "Manga",
    light: true,
    fontColor: "#111111",
    widget: [255, 255, 255], widgetAlpha: 0.96,
    mediaAlpha: 0.9,
    search: [255, 255, 255], searchAlpha: 0.98,
    shortcut: [255, 255, 255], shortcutAlpha: 0.96,
    dialog: [251, 250, 247], dialogAlpha: 1
  },
  /* Neon cel shading: a deep indigo page, dark panes with a pink-to-cyan
     gradient rim, and Sakuga VFX for the motion (assets/sakuga/). */
  anime: {
    label: "Anime",
    light: false,
    fontColor: "#eaf2ff",
    widget: [13, 18, 44], widgetAlpha: 0.82,
    mediaAlpha: 0.72,
    search: [13, 18, 44], searchAlpha: 0.88,
    shortcut: [16, 22, 50], shortcutAlpha: 0.82,
    dialog: [11, 15, 38], dialogAlpha: 1
  }
};

let themeId = "default";
let temperatureUnit = "c"; // "c" | "f"
let timeFormat = "24h";    // "24h" | "12h"
let dateWeekday = true;    // show the weekday in the date line

try {
  const storedTheme = localStorage.getItem(themeStorageKey);
  if (storedTheme === "light") themeId = "ios"; // legacy full-page light theme
  else if (themePresets[storedTheme]) themeId = storedTheme;
} catch (error) {
  console.error("Couldn't read the theme preference:", error);
}

function themePreset() {
  return themePresets[themeId] || themePresets.default;
}

/* Per-theme customizations. Each theme keeps its own optional font colour,
   widget colour and widget shadow; the theme editor edits the theme it was
   opened from and every change paints immediately. */
const themeOverridesStorageKey = "stillroom-theme-overrides";

/* ---------- user themes: JSON palettes you can import ---------- */

const userThemesStorageKey = "stillroom-user-themes";
const userThemeLimit = 24;
const userThemeFonts = {
  system: 'system-ui, -apple-system, "Segoe UI", sans-serif',
  serif: 'Georgia, "Times New Roman", serif',
  mono: '"JetBrains Mono", "SFMono-Regular", Consolas, monospace',
  rounded: '"SF Pro Rounded", "Nunito", "Segoe UI", sans-serif'
};
let userThemes = [];

function normalizeUserHex(value) {
  if (typeof value !== "string") return "";
  const trimmed = value.trim().toLowerCase();
  if (/^#[0-9a-f]{6}$/.test(trimmed)) return trimmed;
  if (/^#[0-9a-f]{3}$/.test(trimmed)) {
    return `#${trimmed[1]}${trimmed[1]}${trimmed[2]}${trimmed[2]}${trimmed[3]}${trimmed[3]}`;
  }
  return "";
}

function mixHex(from, to, amount) {
  const a = hexToRgb(from);
  const b = hexToRgb(to);
  if (!a || !b) return from;
  return rgbToHex(a.map((value, index) => Math.round(value + (b[index] - value) * amount)));
}

function userThemeLuminance(hex) {
  const rgb = hexToRgb(hex);
  if (!rgb) return 0;
  const [r, g, b] = rgb.map((value) => {
    const channel = value / 255;
    return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/* A theme file only ever contributes validated colours, numbers and one of
   four font keywords, so nothing from it can reach the page as raw CSS. */
function normalizeUserTheme(raw) {
  if (!raw || typeof raw !== "object") return null;
  const name = typeof raw.name === "string" ? raw.name.trim().slice(0, 40) : "";
  const background = normalizeUserHex(raw.background);
  const surface = normalizeUserHex(raw.surface);
  const text = normalizeUserHex(raw.text);
  const accent = normalizeUserHex(raw.accent);
  if (!name || !background || !surface || !text || !accent) return null;
  const style = raw.style === "glass" ? "glass" : "solid";
  const font = Object.prototype.hasOwnProperty.call(userThemeFonts, raw.font) ? raw.font : "system";
  const radius = Number(raw.radius);
  const blur = Number(raw.blur);
  const id = typeof raw.id === "string" && /^user-[a-z0-9-]{4,40}$/.test(raw.id)
    ? raw.id
    : `user-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;
  return {
    id,
    name,
    background,
    surface,
    text,
    accent,
    border: normalizeUserHex(raw.border) || mixHex(surface, text, 0.22),
    radius: Number.isFinite(radius) ? clampVal(Math.round(radius), 0, 40) : 14,
    blur: Number.isFinite(blur) ? clampVal(Math.round(blur), 0, 40) : (style === "glass" ? 10 : 0),
    style,
    font
  };
}

function registerUserTheme(theme) {
  const surfaceRgb = hexToRgb(theme.surface);
  const glassy = theme.style === "glass";
  themePresets[theme.id] = {
    label: theme.name,
    light: userThemeLuminance(theme.background) > 0.55,
    fontColor: theme.text,
    widget: surfaceRgb, widgetAlpha: glassy ? 0.5 : 0.9,
    mediaAlpha: glassy ? 0.22 : 0.28,
    search: surfaceRgb, searchAlpha: glassy ? 0.5 : 0.92,
    shortcut: surfaceRgb, shortcutAlpha: glassy ? 0.45 : 0.86,
    dialog: hexToRgb(mixHex(theme.surface, glassy ? "#ffffff" : "#000000", glassy ? 0.12 : 0.4)),
    dialogAlpha: glassy ? 0.6 : 0.97,
    glass: glassy,
    user: true
  };
}

function userThemeCss() {
  return userThemes.map((theme) => {
    const sel = `[data-theme="${theme.id}"]`;
    const surface = hexToRgb(theme.surface).join(", ");
    const accent = hexToRgb(theme.accent).join(", ");
    const bg = hexToRgb(theme.background).join(", ");
    const accentText = mixHex(theme.accent, "#ffffff", 0.58);
    const accentBright = mixHex(theme.accent, "#ffffff", 0.28);
    const accentInk = userThemeLuminance(theme.accent) > 0.5 ? "#0b0f14" : "#ffffff";
    const muted = mixHex(theme.text, theme.background, 0.34);
    const glassy = theme.style === "glass";
    const miniRadius = Math.max(2, Math.round(theme.radius * 0.5));
    const glassRule = glassy
      ? `${sel} .search, ${sel} .shortcut, ${sel} .app-widget, ${sel} .glass-icon, ${sel} .timer-ring { backdrop-filter: blur(${theme.blur}px) saturate(150%); }`
      : "";
    return [
      `${sel} { color-scheme: ${userThemeLuminance(theme.background) > 0.55 ? "light" : "dark"}; --white: ${theme.text}; --glass: rgba(${surface}, ${glassy ? 0.42 : 0.92}); --glass-border: ${theme.border}; --accent-rgb: ${accent}; --accent-bright: ${accentBright}; --accent-ink: ${accentInk}; --accent-text: ${accentText}; --theme-font-color: ${theme.text}; }`,
      `${sel} .new-tab { background: ${theme.background}; font-family: ${userThemeFonts[theme.font]}; }`,
      `${sel} .shade { background: linear-gradient(180deg, rgba(${bg}, .38), rgba(${bg}, .1) 42%, rgba(${bg}, .62)); }`,
      `${sel} .date { color: ${accentText}; letter-spacing: .18em; }`,
      `${sel} .welcome h1 { color: ${accentText}; }`,
      `${sel} .welcome p { color: ${muted}; }`,
      `${sel} .weather-copy span { color: ${muted}; }`,
      `${sel} .search { border-radius: ${theme.radius}px; border-color: ${theme.border}; }`,
      `${sel} .search:focus-within { border-color: ${theme.accent}; box-shadow: 0 0 0 3px rgba(${accent}, .24); }`,
      `${sel} .search input::placeholder { color: ${muted}; }`,
      `${sel} .shortcut { border-radius: ${theme.radius}px; border-color: ${theme.border}; }`,
      `${sel} .shortcut:hover { border-color: ${theme.accent}; }`,
      `${sel} .app-widget { border-radius: ${theme.radius}px; --w-border: ${theme.border}; --w-text: ${theme.text}; --w-muted: ${muted}; --w-surface: rgba(${accent}, .12); }`,
      `${sel} .glass-icon { border-color: ${theme.border}; }`,
      `${sel} .timer-track { stroke: ${theme.border}; }`,
      `${sel} .timer-progress { stroke: ${theme.accent}; }`,
      `${sel} .timer-label { color: ${muted}; }`,
      `${sel} .timer-button { border-color: transparent; background: ${theme.accent}; color: ${accentInk}; }`,
      `${sel} .reset-button, ${sel} .timer-edit-button { border-color: ${theme.border}; }`,
      `${sel} .settings-nav-item.is-active { border-color: ${theme.accent}; background: rgba(${accent}, .18); color: ${accentText}; }`,
      `${sel} .toggle-switch input:checked { border-color: ${theme.accent}; background: ${theme.accent}; }`,
      `${sel} .wallpaper-action.primary, ${sel} .timer-editor > button, ${sel} .widget-edit-popup-actions .is-primary, ${sel} .widget-segmented .option-setting-button.is-active { border-color: transparent; background: ${theme.accent}; color: ${accentInk}; }`,
      `${sel} input[type="range"] { accent-color: ${theme.accent}; }`,
      `${sel} .theme-choice.is-active { border-color: ${theme.accent}; box-shadow: inset 0 0 0 1px rgba(${accent}, .5); }`,
      `${sel} .theme-choice-check { color: ${theme.accent}; }`,
      `${sel} .mini-search { border-color: ${theme.border}; border-radius: ${miniRadius}px; background: rgba(${surface}, ${glassy ? 0.42 : 0.8}); }`,
      `${sel} .mini-tiles i { border-color: ${theme.border}; border-radius: ${miniRadius}px; background: rgba(${surface}, ${glassy ? 0.52 : 0.86}); }`,
      `${sel} .mini-widget { border-color: ${theme.border}; background: rgba(${surface}, .88); }`,
      glassRule
    ].filter(Boolean).join("\n");
  }).join("\n");
}

function syncUserThemeStyles() {
  let style = document.querySelector("#user-theme-styles");
  if (!style) {
    style = document.createElement("style");
    style.id = "user-theme-styles";
    document.head.append(style);
  }
  style.textContent = userThemeCss();
}

function saveUserThemes() {
  try {
    localStorage.setItem(userThemesStorageKey, JSON.stringify(userThemes));
  } catch (error) {
    console.error("Couldn't save your themes:", error);
  }
}

try {
  const storedUserThemes = JSON.parse(localStorage.getItem(userThemesStorageKey) || "[]");
  if (Array.isArray(storedUserThemes)) {
    for (const raw of storedUserThemes.slice(0, userThemeLimit)) {
      const theme = normalizeUserTheme(raw);
      if (!theme || themePresets[theme.id]) continue;
      userThemes.push(theme);
      registerUserTheme(theme);
    }
  }
} catch (error) {
  console.error("Couldn't read your themes:", error);
}
syncUserThemeStyles();

/* The stored theme was read before the imported themes existed, so a user
   theme saved earlier was dropped and the page fell back to `default` on
   every reload — taking that theme's customizations with it. Read the
   preference again now that every theme is registered. */
try {
  const storedThemeAfterImport = localStorage.getItem(themeStorageKey);
  if (storedThemeAfterImport === "light") themeId = "ios";
  else if (themePresets[storedThemeAfterImport]) themeId = storedThemeAfterImport;
} catch (error) {
  console.error("Couldn't read the theme preference:", error);
}

const themeOverrideKeys = ["fontColor", "widgetColor", "shadow", "scrim", "scrimStrength", "widgetTransparency", "widgetBlur", "outlineStrength", "haloStrength", "glassTint", "glassBlur", "glassLight", "neonColor"];
let themeOverrides = {};
/* The glass themes throw their rim light in one of three temperatures. */
const glassLightModes = {
  normal: "255, 255, 255",
  warm: "255, 186, 120",
  cool: "120, 190, 255"
};
let themeEditorTheme = null;
let themeMockClock = null;

try {
  const storedOverrides = JSON.parse(localStorage.getItem(themeOverridesStorageKey) || "{}");
  if (storedOverrides && typeof storedOverrides === "object") {
    for (const theme of Object.keys(themePresets)) {
      const values = storedOverrides[theme];
      if (!values || typeof values !== "object") continue;
      const entry = {};
      if (/^#[0-9a-f]{6}$/i.test(values.fontColor)) entry.fontColor = values.fontColor.toLowerCase();
      if (/^#[0-9a-f]{6}$/i.test(values.widgetColor)) entry.widgetColor = values.widgetColor.toLowerCase();
      if (Number.isFinite(values.shadow)) entry.shadow = Math.min(100, Math.max(0, Math.round(values.shadow)));
      if (values.scrim === true) entry.scrim = true;
      if (Number.isFinite(values.scrimStrength)) entry.scrimStrength = Math.min(100, Math.max(0, Math.round(values.scrimStrength)));
      if (Number.isFinite(values.widgetTransparency)) entry.widgetTransparency = Math.min(100, Math.max(0, Math.round(values.widgetTransparency)));
      if (Number.isFinite(values.widgetBlur)) entry.widgetBlur = Math.min(100, Math.max(0, Math.round(values.widgetBlur)));
      if (Number.isFinite(values.outlineStrength)) entry.outlineStrength = Math.min(100, Math.max(0, Math.round(values.outlineStrength)));
      if (Number.isFinite(values.haloStrength)) entry.haloStrength = Math.min(100, Math.max(0, Math.round(values.haloStrength)));
      if (/^#[0-9a-f]{6}$/i.test(values.glassTint)) entry.glassTint = values.glassTint.toLowerCase();
      if (Number.isFinite(values.glassBlur)) entry.glassBlur = Math.min(60, Math.max(0, Math.round(values.glassBlur)));
      if (values.glassLight === "warm" || values.glassLight === "cool") entry.glassLight = values.glassLight;
      if (/^#[0-9a-f]{6}$/i.test(values.neonColor)) entry.neonColor = values.neonColor.toLowerCase();
      if (Object.keys(entry).length) themeOverrides[theme] = entry;
    }
  }
} catch (error) {
  console.error("Couldn't read the theme customizations:", error);
}

function themeOverride(theme) {
  return themeOverrides[theme || themeId] || {};
}

function hasThemeOverrides(theme) {
  return themeOverrideKeys.some((key) => themeOverride(theme)[key] !== undefined);
}

function saveThemeOverrides() {
  try {
    localStorage.setItem(themeOverridesStorageKey, JSON.stringify(themeOverrides));
  } catch (error) {
    console.error("Couldn't save the theme customizations:", error);
  }
}

function hexToRgb(hex) {
  const match = typeof hex === "string" ? /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex.trim()) : null;
  return match ? [parseInt(match[1], 16), parseInt(match[2], 16), parseInt(match[3], 16)] : null;
}

function rgbToHex(rgb) {
  return `#${rgb.map((value) => clampVal(Math.round(value), 0, 255).toString(16).padStart(2, "0")).join("")}`;
}

/* The Dark neon theme takes one colour and derives everything from it: the
   raw neon, a brighter version for emphasis, a pale tint that stays legible
   as text, and a muted tone for labels. */
const neonDefaultColour = "#00d9ff";
function neonPalette(hex) {
  const rgb = hexToRgb(hex) || hexToRgb(neonDefaultColour);
  const lift = (amount) => rgbToHex(rgb.map((value) => Math.round(value + (255 - value) * amount)));
  return {
    rgb: rgb.join(", "),
    bright: lift(0.3),
    text: lift(0.62),
    muted: lift(0.45)
  };
}

function applyNeonPalette(style, hex) {
  const palette = neonPalette(hex);
  style.setProperty("--neon-rgb", palette.rgb);
  style.setProperty("--neon-bright", palette.bright);
  style.setProperty("--neon-text", palette.text);
  style.setProperty("--neon-muted", palette.muted);
  style.setProperty("--accent-rgb", palette.rgb);
  style.setProperty("--accent-bright", palette.bright);
  style.setProperty("--accent-text", palette.text);
}

/* 0-100 shadow strength, easing all the way out to nothing at 0. */
function themeShadowCss(strength) {
  const value = Number(strength);
  if (!Number.isFinite(value)) return "";
  const amount = clampVal(value, 0, 100);
  const offset = 4 + amount * 0.28;
  const blur = 10 + amount * 0.62;
  const alpha = 0.05 + amount * 0.0044;
  return `0 ${offset.toFixed(1)}px ${blur.toFixed(1)}px rgba(0, 0, 0, ${alpha.toFixed(3)})`;
}

/* Every floating surface that is not the settings card itself — the theme
   editor and wallpaper preview panels, the image pickers, the command palette,
   the right-click menus, the search dropdown, the toasts — takes its surface
   from the active theme, so opening one never drops back to the default look.
   The colours are written to :root as custom properties, once per theme. */
function applyPopupTheme() {
  const root = document.documentElement.style;
  const preset = themePresets[themeId];
  let background = "rgba(19, 35, 40, 0.96)";
  let text = "#ffffff";
  let border = "rgba(255, 255, 255, .18)";
  let light = false;

  if (preset) {
    const dialog = Array.isArray(preset.dialog) ? preset.dialog : [19, 35, 40];
    const alpha = Number.isFinite(preset.dialogAlpha) ? preset.dialogAlpha : 0.96;
    background = `rgba(${dialog[0]}, ${dialog[1]}, ${dialog[2]}, ${alpha.toFixed(2)})`;
    text = typeof preset.fontColor === "string" ? preset.fontColor : "#ffffff";
    light = Boolean(preset.light);
    border = light ? "rgba(16, 42, 50, .14)" : "rgba(255, 255, 255, .18)";
  } else {
    const user = userThemes.find((theme) => theme.id === themeId);
    if (user) {
      const surface = hexToRgb(user.surface) || [19, 35, 40];
      const glassy = user.style === "glass";
      background = `rgba(${surface.join(", ")}, ${glassy ? 0.66 : 0.96})`;
      text = user.text || "#ffffff";
      light = userThemeLuminance(user.background) > 0.55;
      border = user.border || (light ? "rgba(16, 42, 50, .14)" : "rgba(255, 255, 255, .18)");
    }
  }

  /* Small menus and toasts keep a see-through surface even where the theme's
     dialog colour is nearly solid; the big panels take the full value. */
  const softBackground = background.replace(/,\s*([\d.]+)\)$/, (_, alpha) => `, ${Number(Math.min(Number(alpha), 0.8).toFixed(2))})`);
  root.setProperty("--popup-bg", background);
  root.setProperty("--popup-bg-soft", softBackground);
  root.setProperty("--popup-border", border);
  root.setProperty("--popup-text", text);
  root.setProperty("--popup-muted", light ? "rgba(20, 45, 55, .62)" : "rgba(255, 255, 255, .62)");
  root.setProperty("--popup-soft", light ? "rgba(16, 42, 50, .06)" : "rgba(255, 255, 255, .08)");
  root.setProperty("--popup-soft-border", light ? "rgba(16, 42, 50, .14)" : "rgba(255, 255, 255, .18)");
  root.setProperty("--popup-veil", light ? "rgba(70, 90, 110, .38)" : "rgba(5, 13, 17, .6)");
}

function applyThemeCustomization(options = {}) {
  const override = themeOverride(themeId);
  const root = document.documentElement.style;
  if (override.fontColor) root.setProperty("--theme-font-color", override.fontColor);
  else root.removeProperty("--theme-font-color");
  document.documentElement.toggleAttribute("data-font-custom", Boolean(override.fontColor));
  // Glass themes read their tint and blur depth from these two variables, so
  // one slider retints every glass surface at once.
  const tint = hexToRgb(override.glassTint);
  if (tint) root.setProperty("--glass-tint", tint.join(", "));
  else root.removeProperty("--glass-tint");
  if (themeId === "neon") applyNeonPalette(root, override.neonColor);
  else {
    ["--neon-rgb", "--neon-bright", "--neon-text", "--neon-muted", "--accent-rgb", "--accent-bright", "--accent-text"].forEach((name) => root.removeProperty(name));
  }
  // "Normal" is the default light: white glass, no warm or cool cast.
  const lightMode = glassLightModes[override.glassLight] ? override.glassLight : "normal";
  root.setProperty("--glass-light-rgb", glassLightModes[lightMode]);
  document.documentElement.dataset.glassLight = lightMode;
  if (Number.isFinite(override.glassBlur)) root.setProperty("--glass-blur", `${override.glassBlur}px`);
  else root.removeProperty("--glass-blur");
  // The soft scrim is opt-in per theme; its strength fades the shared layer.
  const scrimOn = override.scrim === true;
  const scrimStrength = Number.isFinite(override.scrimStrength) ? override.scrimStrength : 100;
  root.setProperty(
    "--scrim-opacity",
    scrimOn ? String(Number((clampVal(scrimStrength, 0, 100) / 100).toFixed(2))) : "0"
  );
  // Popups and menus follow the same theme as the page behind them.
  applyPopupTheme();
  // Widget colour + shadow are painted by applyWidgetBackgrounds().
  applyWidgetBackgrounds();
  // The widget outline sliders show the theme's value until one is set. While
  // a theme control is being dragged that rebuild is skipped: it walks every
  // settings row and is what made the preview feel sticky.
  if (widgetState && !options.quiet) syncWidgetsSettingsUI();
}
try {
  if (localStorage.getItem(temperatureUnitStorageKey) === "f") temperatureUnit = "f";
} catch (error) {
  console.error("Couldn't read the temperature unit:", error);
}
try {
  if (localStorage.getItem(timeFormatStorageKey) === "12h") timeFormat = "12h";
} catch (error) {
  console.error("Couldn't read the time format:", error);
}
try {
  if (localStorage.getItem(dateWeekdayStorageKey) === "off") dateWeekday = false;
} catch (error) {
  console.error("Couldn't read the weekday preference:", error);
}
const greetingCustomStorageKey = "stillroom-greeting-custom";
let greetingCustom = "";
try {
  greetingCustom = localStorage.getItem(greetingCustomStorageKey) || "";
} catch (error) {
  console.error("Couldn't read the greeting text:", error);
}

/* Greeting + quote text appearance: user-pickable font and size. The font
   list is local stacks only (no network) so a pick renders instantly. */
const greetingFontStorageKey = "stillroom-greeting-font";
const greetingSizeStorageKey = "stillroom-greeting-size";
const quoteFontStorageKey = "stillroom-quote-font";
const quoteSizeStorageKey = "stillroom-quote-size";
let greetingFont = "";
let greetingSize = 100;
let quoteFont = "";
let quoteSize = 100;

const textFontChoices = [
  { value: "", label: "Default" },
  { value: "'Kaushan Script', 'Segoe Script', cursive", label: "Handwritten" },
  { value: "'Segoe Script', 'Bradley Hand', cursive", label: "Casual script" },
  { value: "'Trebuchet MS', 'Segoe UI', sans-serif", label: "Rounded sans" },
  { value: "'Segoe UI', Arial, sans-serif", label: "Clean sans" },
  { value: "Georgia, 'Times New Roman', serif", label: "Elegant serif" },
  { value: "'Comic Sans MS', 'Segoe Print', cursive", label: "Playful" },
  { value: "'Cascadia Mono', Consolas, monospace", label: "Monospace" },
  { value: "Impact, 'Arial Black', sans-serif", label: "Bold display" },
  { value: "'Segoe UI Variable Display', 'Segoe UI', system-ui, sans-serif", label: "Modern sans" },
  { value: "'Century Gothic', 'Futura', 'Avenir Next', 'Trebuchet MS', sans-serif", label: "Geometric sans" },
  { value: "'Bahnschrift', 'Arial Narrow', 'Segoe UI', sans-serif", label: "Condensed sans" },
  { value: "'Corbel', 'Calibri', 'Gill Sans', sans-serif", label: "Humanist sans" },
  { value: "'Franklin Gothic Medium', 'Helvetica Neue', 'Segoe UI', sans-serif", label: "Grotesque" },
  { value: "'Cambria', 'Constantia', Georgia, serif", label: "Book serif" },
  { value: "'Palatino Linotype', 'Book Antiqua', Palatino, serif", label: "Classic serif" },
  { value: "Garamond, 'EB Garamond', 'Apple Garamond', serif", label: "Garamond" },
  { value: "'Rockwell', 'Bookman Old Style', 'Roboto Slab', serif", label: "Slab serif" },
  { value: "Didot, 'Bodoni MT', 'Playfair Display', serif", label: "Fashion serif" },
  { value: "'Courier New', Courier, monospace", label: "Typewriter" },
  { value: "'Lucida Console', 'Andale Mono', 'Cascadia Mono', monospace", label: "Console" }
];

function isTextFontChoice(value) {
  return textFontChoices.some((choice) => choice.value === value);
}

function clampTextSize(value) {
  const size = Math.round(Number(value));
  return Number.isFinite(size) ? Math.min(180, Math.max(60, size)) : 100;
}

try {
  const savedGreetingFont = localStorage.getItem(greetingFontStorageKey) || "";
  if (isTextFontChoice(savedGreetingFont)) greetingFont = savedGreetingFont;
  greetingSize = clampTextSize(localStorage.getItem(greetingSizeStorageKey) || 100);
  const savedQuoteFont = localStorage.getItem(quoteFontStorageKey) || "";
  if (isTextFontChoice(savedQuoteFont)) quoteFont = savedQuoteFont;
  quoteSize = clampTextSize(localStorage.getItem(quoteSizeStorageKey) || 100);
} catch (error) {
  console.error("Couldn't read the greeting/quote text settings:", error);
}
applyTextAppearance();
/* Widgets-section preferences. They load up here because parts of the page
   (weather card rendering) run before the widget module is reached. */
const widgetRightclickStorageKey = "stillroom-widget-rightclick";
const widgetLockStorageKey = "stillroom-widget-lock";
const settingsCardStorageKey = "stillroom-settings-card";
const forecastStorageKey = "stillroom-forecast-days";
const hourlyWeatherStorageKey = "stillroom-weather-hourly";
let widgetRightclickEnabled = true;
/* One switch for the whole layer; each widget also carries its own lock in
   its saved state. Either one stops dragging and resizing, while hiding,
   stacking and reset keep working. */
let widgetLayoutLocked = false;
let settingsCardAppearance = { transparency: 0, blur: 50 };
let forecastDays = { tomorrow: true, after: true };
/* The hourly strip and the sunrise/sunset line are opt-in: the card stays
   exactly as it was until the toggle in its settings is switched on. */
let hourlyWeatherEnabled = false;
try {
  hourlyWeatherEnabled = localStorage.getItem(hourlyWeatherStorageKey) === "on";
} catch (error) {
  console.error("Couldn't read the hourly weather preference:", error);
}
try {
  if (localStorage.getItem(widgetRightclickStorageKey) === "off") widgetRightclickEnabled = false;
} catch (error) {
  console.error("Couldn't read the right-click preference:", error);
}
try {
  widgetLayoutLocked = localStorage.getItem(widgetLockStorageKey) === "on";
} catch (error) {
  console.error("Couldn't read the layout lock:", error);
}
try {
  const savedAppearance = JSON.parse(localStorage.getItem(settingsCardStorageKey) || "null");
  if (savedAppearance && typeof savedAppearance === "object") {
    if (Number.isFinite(savedAppearance.transparency)) settingsCardAppearance.transparency = savedAppearance.transparency;
    if (Number.isFinite(savedAppearance.blur)) settingsCardAppearance.blur = savedAppearance.blur;
  }
} catch (error) {
  console.error("Couldn't read the settings card appearance:", error);
}
try {
  const savedForecast = JSON.parse(localStorage.getItem(forecastStorageKey) || "null");
  if (savedForecast && typeof savedForecast === "object") {
    if (typeof savedForecast.tomorrow === "boolean") forecastDays.tomorrow = savedForecast.tomorrow;
    if (typeof savedForecast.after === "boolean") forecastDays.after = savedForecast.after;
  }
} catch (error) {
  console.error("Couldn't read the forecast preference:", error);
}

/* ---------- Performance profile ----------

   One setting decides how much the page is allowed to do. Low pins the costly
   work off — live video, blur and motion — and shows those switches pale and
   disabled. High is the page as it has always been: everything on and every
   switch in the user's hands. Very high pins everything on, including the
   live preview clips, for machines that never drop frames. */
const performanceStorageKey = "stillroom-performance";
const PERFORMANCE_TIERS = ["low", "balanced", "high", "very-high"];
const PERFORMANCE_TIER_NAMES = { low: "Low", balanced: "Balanced", high: "High", "very-high": "Very high" };
/* The feature list is rendered in these groups; every feature names one below. */
const PERFORMANCE_FEATURE_GROUPS = [
  { id: "video", label: "Video playback" },
  { id: "effects", label: "Glass, motion and glow" }
];
const PERFORMANCE_FEATURES = [
  { id: "videoWallpaper", group: "video", label: "Live video wallpaper", short: "live wallpaper", cost: "GPU", desc: "Plays a video wallpaper. Off holds it on a still frame." },
  { id: "videoWidgets", group: "video", label: "Video widgets", short: "video widgets", cost: "GPU", desc: "Loops video widgets. Off shows their first frame only." },
  { id: "videoPreviews", group: "video", label: "Video previews while editing", short: "editor previews", cost: "GPU", desc: "The preview window in the wallpaper editor plays the clip." },
  { id: "blur", group: "effects", label: "Blur and glass", short: "blur", cost: "GPU", desc: "Frosted panels and widgets. Off paints every surface flat." },
  { id: "motion", group: "effects", label: "Animations", short: "animation", cost: "CPU", desc: "Entrance, hover and panel transitions." },
  { id: "glow", group: "effects", label: "Glow and shadows", short: "glow", cost: "CPU", desc: "Text halos, outlines and drop shadows." },
  { id: "ultra", group: "effects", label: "Ultra effects", short: "Ultra effects", cost: "GPU", only: "very-high", desc: "Deeper glass, sharper live theme previews, richer hover lift and a slow ambient drift on photo wallpapers." },
  { id: "libraryVideo", group: "video", label: "Live wallpaper previews", short: "live library clips", cost: "GPU", desc: "Play videos and animate GIFs inside the stored-wallpaper cards. Turn off to keep those cards as still frames." },
  { id: "animations", group: "effects", label: "Extra animations", short: "extra animations", cost: "CPU", desc: "Cards and panels pop in, quick links spring further, and values like the clock swap with a short slide instead of appearing at once." },
  { id: "ambient", group: "effects", label: "Ambient effects", short: "ambient effects", cost: "CPU", desc: "Idle sparkles drifting off the clock on the Anime theme. Off keeps the theme still between your own actions, and the effects pause whenever the tab is in the background." },
  { id: "blendWallpaper", group: "effects", label: "Day & night blend", short: "day/night blend", cost: "GPU", desc: "Shares the screen between a wallpaper's day and night images — still, GIF or video day sides — moving the split edge from evening to night and sweeping it back in the morning on your own clock. The hours are editable in the wallpaper editor beside the blend switch." }
];
const DEFAULT_PERFORMANCE_FEATURES = {
  videoWallpaper: true,
  videoWidgets: true,
  videoPreviews: true,
  blur: true,
  motion: true,
  glow: true,
  ultra: true,
  libraryVideo: true,
  animations: false,
  ambient: false,
  blendWallpaper: true
};
/* A lock is the value the level pins a feature to; an absent lock leaves it to
   the user's own switch. */
const PERFORMANCE_LOCKS = {
  low: {
    videoWallpaper: "off",
    videoWidgets: "off",
    videoPreviews: "off",
    blur: "off",
    motion: "off",
    glow: "off",
    ultra: "off",
    libraryVideo: "off",
    animations: "off",
    blendWallpaper: "off"
  },
  /* Balanced keeps the page looking rich and allows the one clip that matters —
     the wallpaper — while the busy decoders (video widgets, editor previews,
     stored clips) hold a still frame. */
  balanced: {
    videoWidgets: "off",
    videoPreviews: "off",
    ultra: "off",
    libraryVideo: "off",
    animations: "off",
    blendWallpaper: "off"
  },
  /* High allows the one clip a card actually shows: a stored card only decodes
     while the wallpaper panel is open and the card is on screen. */
  high: { ultra: "off" },
  "very-high": {
    videoWallpaper: "on",
    videoWidgets: "on",
    videoPreviews: "on",
    blur: "on",
    motion: "on",
    glow: "on",
    ultra: "on",
    animations: "on",
    blendWallpaper: "on"
  }
};
const perfSettings = (() => {
  const settings = { tier: "high", features: { ...DEFAULT_PERFORMANCE_FEATURES } };
  try {
    const saved = JSON.parse(localStorage.getItem(performanceStorageKey) || "null");
    if (saved && PERFORMANCE_TIERS.includes(saved.tier)) settings.tier = saved.tier;
    if (saved && saved.features && typeof saved.features === "object") {
      for (const feature of PERFORMANCE_FEATURES) {
        if (typeof saved.features[feature.id] === "boolean") settings.features[feature.id] = saved.features[feature.id];
      }
    }
  } catch (error) {
    console.error("Couldn't read the performance profile:", error);
  }
  return settings;
})();

function performanceFeature(id) {
  const locks = PERFORMANCE_LOCKS[perfSettings.tier] || {};
  if (Object.prototype.hasOwnProperty.call(locks, id)) return locks[id] === "on";
  return perfSettings.features[id] !== false;
}

/* What a level would resolve a feature to if you picked it: its lock, or the
   default that level starts from. Lets the panel describe a switch before it
   is made. */
function featureForTier(tier, id) {
  const locks = PERFORMANCE_LOCKS[tier] || {};
  if (Object.prototype.hasOwnProperty.call(locks, id)) return locks[id] === "on";
  return DEFAULT_PERFORMANCE_FEATURES[id] !== false;
}

/* Heavy media does not need to decode when nobody can see it. The extra pause
   is a preference of its own rather than a tier lock: it starts on at Low and
   Balanced, where every frame counts, and off at High and Very high, where the
   page is expected to look as it always has. Picking a level while the switch
   is untouched moves the default with it. */
const pauseMediaStorageKey = "stillroom-pause-media";
const performancePauseToggle = document.querySelector("#performance-pause-toggle");
let mediaPauseFrame = null;

function defaultPauseMediaForTier(tier) {
  return tier === "low" || tier === "balanced";
}

function pauseMediaEnabled() {
  try {
    const saved = localStorage.getItem(pauseMediaStorageKey);
    if (saved === "on") return true;
    if (saved === "off") return false;
  } catch (error) { /* an unreadable store simply follows the level */ }
  return defaultPauseMediaForTier(perfSettings.tier);
}

function joinWords(items) {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

/* What picking another level would actually switch, in the page's own words. */
function describeTierChange(fromTier, toTier) {
  const off = [];
  const on = [];
  for (const feature of PERFORMANCE_FEATURES) {
    const from = featureForTier(fromTier, feature.id);
    const to = featureForTier(toTier, feature.id);
    if (from && !to) off.push(feature.short);
    else if (!from && to) on.push(feature.short);
  }
  const parts = [];
  if (off.length) parts.push(`turns off ${joinWords(off)}`);
  if (on.length) parts.push(`turns on ${joinWords(on)}`);
  return parts.join(" and ");
}

/* How far the chosen level has drifted from its own stock switches. Pinned
   features never count: the level decides those, not you. */
function countTierChanges(tier = perfSettings.tier) {
  const locks = PERFORMANCE_LOCKS[tier] || {};
  return PERFORMANCE_FEATURES.filter((feature) => {
    if (Object.prototype.hasOwnProperty.call(locks, feature.id)) return false;
    return (perfSettings.features[feature.id] !== false) !== (DEFAULT_PERFORMANCE_FEATURES[feature.id] !== false);
  }).length;
}

/* The three root classes are the page-wide switches: no motion pass, no
   backdrop blur, no glows. They go on before the first paint so a Low page
   never flashes an animation it is about to drop. */
function syncPerformanceRootClasses() {
  const root = document.documentElement;
  root.dataset.perf = perfSettings.tier;
  root.classList.toggle("perf-no-motion", !performanceFeature("motion"));
  root.classList.toggle("perf-no-blur", !performanceFeature("blur"));
  root.classList.toggle("perf-no-glow", !performanceFeature("glow"));
  root.classList.toggle("perf-ultra", performanceFeature("ultra"));
  root.classList.toggle("perf-animations", performanceFeature("animations"));
}
syncPerformanceRootClasses();

/* A small repaint animation for values that swap in place: the time format,
   the temperature unit, the weekday switch. Ordinary motion settings leave it
   instant, and so does the OS reduced-motion preference.

   It only slides and fades. Scaling the text was the rough part: every frame
   of a scaled glyph run has to be re-rasterised, which is exactly the kind of
   work a fade cannot hide. A 3D translate keeps the element on its own layer
   for the duration, so the fade runs on the compositor. */
function animateSwap(element, distance = 6) {
  if (!element || !performanceFeature("motion")) return;
  if (typeof element.animate !== "function") return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  /* Holding the shortcut key can start a second swap before the first ends;
     two animations on one element fight over the same properties. */
  if (element._swapAnimation) element._swapAnimation.cancel();
  element.style.willChange = "opacity, transform";
  const animation = element.animate(
    [
      { opacity: 0, transform: `translate3d(0, ${distance}px, 0)` },
      { opacity: 1, transform: "translate3d(0, 0, 0)" }
    ],
    { duration: 240, easing: "cubic-bezier(.22, .61, .36, 1)" }
  );
  element._swapAnimation = animation;
  const settle = () => {
    if (element._swapAnimation !== animation) return; // a newer swap owns it
    element._swapAnimation = null;
    element.style.willChange = "";
  };
  animation.addEventListener("finish", settle);
  animation.addEventListener("cancel", settle);
}

function updateClock() {
  const now = new Date();
  const timeParts = new Intl.DateTimeFormat(undefined, {
    hour: "numeric",
    minute: "2-digit",
    hour12: timeFormat === "12h"
  }).formatToParts(now);
  let timeText = "";
  let meridiem = "";
  for (const part of timeParts) {
    if (part.type === "dayPeriod") meridiem = part.value;
    else timeText += part.value;
  }
  clockTextElement.textContent = timeText.trim();
  if (clockMeridiemElement) {
    clockMeridiemElement.textContent = meridiem;
    clockMeridiemElement.hidden = !meridiem;
  }
  const dateOptions = { month: "long", day: "numeric", year: "numeric" };
  if (dateWeekday) dateOptions.weekday = "long";
  dateTextElement.textContent = new Intl.DateTimeFormat(undefined, dateOptions).format(now);

  updateGreeting();
}

/* A custom greeting written in the widget settings replaces the automatic
   time-of-day one; clearing the field brings the automatic text back. */
function updateGreeting() {
  const hour = new Date().getHours();
  greetingElement.textContent = greetingCustom
    || (hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening");
}

updateClock();
window.setInterval(updateClock, 1000);

// Variation selector-16 (U+FE0F) keeps every symbol on the colourful emoji
// font: glyphs such as ☁, ❄ and ⛈ default to a monochrome text drawing.
const EMOJI_VS16 = "\uFE0F";
const weatherSymbols = [
  [[0], `☀${EMOJI_VS16}`, "Clear"],
  [[1, 2], `⛅${EMOJI_VS16}`, "Partly cloudy"],
  [[3], `☁${EMOJI_VS16}`, "Cloudy"],
  [[45, 48], `🌫${EMOJI_VS16}`, "Foggy"],
  [[51, 53, 55, 56, 57], `🌦${EMOJI_VS16}`, "Drizzle"],
  [[61, 63, 65, 66, 67, 80, 81, 82], `🌧${EMOJI_VS16}`, "Rain"],
  [[71, 73, 75, 77, 85, 86], `❄${EMOJI_VS16}`, "Snow"],
  [[95, 96, 99], `⛈${EMOJI_VS16}`, "Thunderstorms"]
];

// Extra state for the weather card widget. Declared up here (before any weather
// init runs) so renderWeatherBar() can never hit a temporal-dead-zone error.
let weatherPlaceName = "";
let weatherSnapshot = null;

function findWeatherSymbol(weatherCode) {
  return weatherSymbols.find(([codes]) => codes.includes(weatherCode)) || null;
}

function updateWeatherIcon(weatherCode) {
  const weather = findWeatherSymbol(weatherCode);
  if (!weather) throw new Error(`Unsupported weather code: ${weatherCode}`);
  weatherIcon.textContent = weather[1];
  weatherIcon.title = weather[2];
  weatherIcon.parentElement.setAttribute("aria-label", `Current local weather: ${weather[2]}`);
}

function setLocationWeatherStatus(message) {
  locationWeatherStatus.textContent = message;
}

// --- Manual location support ---

const manualLocationStorageKey = "stillroom-manual-location";
let manualLocation = null;

try {
  const storedManualLocation = JSON.parse(localStorage.getItem(manualLocationStorageKey) || "null");
  if (storedManualLocation
    && typeof storedManualLocation.name === "string"
    && Number.isFinite(storedManualLocation.latitude)
    && Number.isFinite(storedManualLocation.longitude)) {
    manualLocation = storedManualLocation;
  }
} catch (error) {
  console.error("Couldn't load the manual location:", error);
}

function formatCoordinates(latitude, longitude) {
  const lat = `${Math.abs(latitude).toFixed(2)}° ${latitude >= 0 ? "N" : "S"}`;
  const lon = `${Math.abs(longitude).toFixed(2)}° ${longitude >= 0 ? "E" : "W"}`;
  return `${lat}, ${lon}`;
}

function showLocationDisplay(name, detail) {
  locationCurrent.hidden = false;
  locationCurrentName.textContent = name;
  locationCurrentDetail.textContent = detail || "";
  if (name && name !== "—") {
    weatherPlaceName = name;
    renderWeatherBar();
  }
}

function hideLocationDisplay() {
  locationCurrent.hidden = true;
  locationCurrentName.textContent = "—";
  locationCurrentDetail.textContent = "";
}

async function reverseGeocodeLocation(latitude, longitude) {
  // Try BigDataCloud first, then OpenStreetMap Nominatim as a fallback.
  const sources = [
    async () => {
      const endpoint = new URL("https://api.bigdatacloud.net/data/reverse-geocode-client");
      endpoint.search = new URLSearchParams({
        latitude: String(latitude),
        longitude: String(longitude),
        localityLanguage: "en"
      }).toString();
      const response = await fetch(endpoint);
      if (!response.ok) throw new Error(`status ${response.status}`);
      const data = await response.json();
      const name = data.city || data.locality || data.principalSubdivision || null;
      const detail = [data.principalSubdivision, data.countryName].filter(Boolean).join(", ");
      if (!name) throw new Error("no place name");
      return { name, detail };
    },
    async () => {
      const endpoint = new URL("https://nominatim.openstreetmap.org/reverse");
      endpoint.search = new URLSearchParams({
        lat: String(latitude),
        lon: String(longitude),
        format: "jsonv2",
        zoom: "12"
      }).toString();
      const response = await fetch(endpoint, { headers: { "Accept-Language": "en" } });
      if (!response.ok) throw new Error(`status ${response.status}`);
      const data = await response.json();
      const address = data.address || {};
      const name = address.city || address.town || address.village || address.hamlet
        || address.suburb || address.county || address.state || null;
      if (!name) throw new Error("no place name");
      const detail = [address.state, address.country].filter(Boolean).join(", ");
      return { name, detail };
    }
  ];

  for (const source of sources) {
    try {
      return await source();
    } catch {
      // Try the next source.
    }
  }
  throw new Error("no reverse geocoder responded.");
}

async function describeDetectedLocation(latitude, longitude, knownName = null, precise = false) {
  // Show the coordinates right away, then upgrade to a place name when possible.
  showLocationDisplay(formatCoordinates(latitude, longitude), "Detected from your device");
  if (knownName) {
    // A known name at this point came from the IP lookup, which is only
    // city-level, so label it honestly instead of implying it is exact.
    showLocationDisplay(knownName, "Approximate location from your network");
    return;
  }
  try {
    const place = await reverseGeocodeLocation(latitude, longitude);
    if (!locationWeatherToggle.checked || manualLocation) return;
    showLocationDisplay(
      place.name,
      precise ? "Your exact location" : (place.detail || "Detected from your device")
    );
  } catch {
    // Keep the coordinate display if the lookup doesn't work out.
  }
}

function showManualLocation() {
  if (!manualLocation) return;
  const shortName = manualLocation.shortName || manualLocation.name;
  let label = manualLocation.label || manualLocation.name;
  // Strip the leading short name from the label so it isn't repeated on the card.
  if (shortName && label.toLowerCase().startsWith(shortName.toLowerCase() + ",")) {
    label = label.slice(shortName.length + 1).trim();
  }
  const detail = label && label.toLowerCase() !== String(shortName).toLowerCase()
    ? label
    : "Location you chose";
  showLocationDisplay(shortName, detail);
}

function persistManualLocation() {
  try {
    if (manualLocation) localStorage.setItem(manualLocationStorageKey, JSON.stringify(manualLocation));
    else localStorage.removeItem(manualLocationStorageKey);
    return true;
  } catch (error) {
    console.error("Couldn't save the manual location:", error);
    return false;
  }
}

async function loadWeatherForCoordinates(latitude, longitude) {
  const endpoint = new URL("https://api.open-meteo.com/v1/forecast");
  endpoint.search = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current: "weather_code,temperature_2m,wind_speed_10m",
    daily: "weather_code,temperature_2m_max,sunrise,sunset",
    hourly: "weather_code,temperature_2m",
    forecast_days: "3",
    timezone: "auto",
    temperature_unit: temperatureUnit === "f" ? "fahrenheit" : "celsius",
    wind_speed_unit: "kmh"
  }).toString();
  const response = await fetch(endpoint);
  if (!response.ok) throw new Error(`Weather request failed with status ${response.status}`);
  const data = await response.json();
  const current = data.current || {};
  const weatherCode = current.weather_code;
  if (!Number.isInteger(weatherCode)) throw new Error("Weather response did not include a valid condition");
  updateWeatherIcon(weatherCode);

  const daily = data.daily || {};
  const codes = Array.isArray(daily.weather_code) ? daily.weather_code : [];
  const highs = Array.isArray(daily.temperature_2m_max) ? daily.temperature_2m_max : [];
  /* The next few hours after the current one, the same request as the rest. */
  const hourlyTimes = Array.isArray(data.hourly && data.hourly.time) ? data.hourly.time : [];
  const hourlyCodes = Array.isArray(data.hourly && data.hourly.weather_code) ? data.hourly.weather_code : [];
  const hourlyTemps = Array.isArray(data.hourly && data.hourly.temperature_2m) ? data.hourly.temperature_2m : [];
  const anchorTime = String(current.time || hourlyTimes[0] || "");
  const hourly = [];
  for (let index = 0; index < hourlyTimes.length; index += 1) {
    if (anchorTime && String(hourlyTimes[index]) <= anchorTime) continue;
    hourly.push({ time: hourlyTimes[index], code: Number(hourlyCodes[index]), temp: Number(hourlyTemps[index]) });
    if (hourly.length >= 8) break;
  }
  weatherSnapshot = {
    latitude,
    longitude,
    weatherCode,
    temperature: Number(current.temperature_2m),
    windSpeed: Number(current.wind_speed_10m),
    // daily[0] = today, [1] = tomorrow, [2] = the day after.
    forecast: [0, 1, 2].map((index) => ({
      code: Number(codes[index]),
      max: Number(highs[index])
    })),
    hourly,
    /* Local sunrise/sunset strings for today; the day/night wallpaper pair
       swaps on them, and the panel needs no second request. */
    sunrise: Array.isArray(daily.sunrise) ? daily.sunrise[0] : "",
    sunset: Array.isArray(daily.sunset) ? daily.sunset[0] : "",
    unit: temperatureUnit,
    savedAt: Date.now()
  };
  localStorage.setItem("stillroom-weather-cache", JSON.stringify(weatherSnapshot));
  renderWeatherBar();
  /* Sunrise and sunset just arrived, so a day/night pair can swap now. */
  syncNightWallpaper();
  setLocationWeatherStatus(`Showing local weather: ${weatherIcon.title}.`);
}

async function updateWeatherFromLocation(showPermissionHelp = false) {
  if (!locationWeatherToggle.checked) return;

  // A manually chosen location always takes priority over device geolocation.
  if (manualLocation) {
    showManualLocation();
    try {
      await loadWeatherForCoordinates(manualLocation.latitude, manualLocation.longitude);
      setLocationWeatherStatus(`Showing weather for ${manualLocation.name}: ${weatherIcon.title}.`);
    } catch (error) {
      setLocationWeatherStatus(`Couldn't load weather for ${manualLocation.name}: ${error.message}`);
    }
    return;
  }

  hideLocationDisplay();

  let cachedWeather;
  try {
    cachedWeather = JSON.parse(localStorage.getItem("stillroom-weather-cache") || "null");
  } catch {
    cachedWeather = null;
  }

  const cacheIsFresh = cachedWeather
    && Number.isInteger(cachedWeather.weatherCode)
    && weatherSymbols.some(([codes]) => codes.includes(cachedWeather.weatherCode))
    && Number.isFinite(cachedWeather.savedAt)
    && Date.now() - cachedWeather.savedAt < 30 * 60 * 1000;
  if (cacheIsFresh) {
    updateWeatherIcon(cachedWeather.weatherCode);
    // Restore the cached snapshot so the weather card shows data right away.
    weatherSnapshot = cachedWeather;
    renderWeatherBar();
    setLocationWeatherStatus(`Showing local weather: ${weatherIcon.title}.`);
    // Describe the location from the cached coordinates so the display isn't empty.
    if (Number.isFinite(cachedWeather.latitude) && Number.isFinite(cachedWeather.longitude)) {
      describeDetectedLocation(cachedWeather.latitude, cachedWeather.longitude);
    }
  }

  // Try precise browser geolocation first; fall back to an IP lookup so the
  // location still resolves even when Chrome blocks the geolocation prompt.
  let detected = null;
  if (showPermissionHelp) setLocationWeatherStatus("Getting your exact location…");
  try {
    detected = await requestBrowserGeolocation(showPermissionHelp);
  } catch {
    detected = null;
  }

  if (!detected) {
    if (!locationWeatherToggle.checked) return;
    if (cacheIsFresh && !showPermissionHelp) return;
    // The IP lookup is only city-level, so say so instead of implying precision.
    setLocationWeatherStatus(showPermissionHelp
      ? "Exact location unavailable. Estimating from your network…"
      : "Location is blocked by Chrome. Estimating from your network…");
    try {
      detected = await detectLocationFromIP();
    } catch (error) {
      if (locationWeatherToggle.checked) {
        setLocationWeatherStatus(`Couldn't find your location: ${error.message}`);
      }
      return;
    }
  }

  if (!locationWeatherToggle.checked || manualLocation) return;
  const { latitude, longitude } = detected;
  describeDetectedLocation(latitude, longitude, detected.name, detected.precise === true);
  try {
    await loadWeatherForCoordinates(latitude, longitude);
    if (detected.name) {
      setLocationWeatherStatus(`Showing weather for ${detected.name}: ${weatherIcon.title}.`);
    }
  } catch (error) {
    setLocationWeatherStatus(`Couldn't load local weather: ${error.message}`);
  }
}

// Wrap the callback-based Geolocation API in a promise that resolves with
// coordinates, or null when it is unavailable/denied/errors out.
//
// We deliberately ask for a HIGH-ACCURACY, non-cached fix. The old settings
// (enableHighAccuracy:false + a 30-minute cache) handed back Chrome's coarse
// network position, which lands on the nearest city instead of the user's
// actual address. maximumAge:0 forces a fresh fix every time.
function requestBrowserGeolocation(showPermissionHelp = false) {
  return new Promise((resolve) => {
    if (!navigator.geolocation) {
      if (showPermissionHelp) showToast("Location isn't available in this browser.");
      resolve(null);
      return;
    }

    const requestFix = () => {
      navigator.geolocation.getCurrentPosition(
        ({ coords }) => resolve({
          latitude: coords.latitude,
          longitude: coords.longitude,
          name: null,
          precise: true,
          accuracy: coords.accuracy
        }),
        (error) => {
          if (showPermissionHelp) {
            if (error.code === error.PERMISSION_DENIED) {
              showToast("Location is off for Crystal Wall. Turn it on in Chrome settings, then press Use my location again.");
            } else if (error.code === error.TIMEOUT) {
              showToast("Location timed out. Check your device's location services, then try again.");
            } else {
              showToast("Couldn't get an exact location, so we'll approximate it from your network.");
            }
          }
          resolve(null);
        },
        { enableHighAccuracy: true, maximumAge: 0, timeout: 15000 }
      );
    };

    // Tell "will prompt" apart from "already blocked" so we can guide the user
    // instead of silently dropping to a city-level estimate.
    let permissionQuery = null;
    try {
      permissionQuery = navigator.permissions && navigator.permissions.query
        ? navigator.permissions.query({ name: "geolocation" })
        : null;
    } catch {
      permissionQuery = null;
    }

    if (!permissionQuery) {
      requestFix();
      return;
    }

    permissionQuery
      .then((status) => {
        if (!locationWeatherToggle.checked) {
          resolve(null);
          return;
        }
        if (status && status.state === "denied") {
          if (showPermissionHelp) {
            showToast("Location is off for Crystal Wall. Turn it on in Chrome settings, then press Use my location again.");
          }
          resolve(null);
          return;
        }
        if (status && status.state === "prompt" && showPermissionHelp) {
          setLocationWeatherStatus("Allow the location prompt to get your exact position…");
        }
        requestFix();
      })
      .catch(() => requestFix());
  });
}

// Estimate a location from the public internet using IP-based geolocation.
// These services need no API key and work even when the geolocation prompt is
// blocked, which is common for Chrome extension new-tab pages.
async function detectLocationFromIP() {
  const sources = [
    {
      url: "https://ipwho.is/",
      parse: (data) => {
        if (!data || data.success === false) return null;
        const latitude = Number(data.latitude);
        const longitude = Number(data.longitude);
        if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return null;
        const name = [data.city, data.region].filter(Boolean).join(", ") || data.country || null;
        return { latitude, longitude, name };
      }
    },
    {
      url: "https://ipapi.co/json/",
      parse: (data) => {
        const latitude = Number(data && data.latitude);
        const longitude = Number(data && data.longitude);
        if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return null;
        const name = [data.city, data.region].filter(Boolean).join(", ") || data.country_name || null;
        return { latitude, longitude, name };
      }
    },
    {
      url: "https://ipwhois.app/json/",
      parse: (data) => {
        const latitude = Number(data && data.latitude);
        const longitude = Number(data && data.longitude);
        if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return null;
        const name = [data.city, data.region].filter(Boolean).join(", ") || data.country || null;
        return { latitude, longitude, name };
      }
    }
  ];

  for (const source of sources) {
    try {
      const response = await fetch(source.url);
      if (!response.ok) continue;
      const result = source.parse(await response.json());
      if (result && result.latitude && result.longitude) return result;
    } catch {
      // Try the next source.
    }
  }
  throw new Error("no location service responded.");
}

const locationWeatherStorageKey = "stillroom-location-weather-enabled";
try {
  locationWeatherToggle.checked = localStorage.getItem(locationWeatherStorageKey) === "true";
} catch (error) {
  console.error("Couldn't read the location weather preference:", error);
}
setLocationWeatherStatus(locationWeatherToggle.checked
  ? "Location weather is on."
  : "Location weather is off.");
if (locationWeatherToggle.checked) updateWeatherFromLocation();

// --- Manual location search and selection ---

// --- Multi-source geocoding ---
// OpenStreetMap's Nominatim and Photon know about small localities that the
// Open-Meteo geocoder misses, so we prefer them and fall back as needed.

// Detect postal/PIN-code style queries (4–6 digits, spaces or hyphens allowed)
// so users can search by PIN code as well as by city or place name.
function normalizePostalQuery(query) {
  const compact = String(query || "").trim().replace(/[\s-]/g, "");
  return /^\d{4,6}$/.test(compact) ? compact : null;
}

// Rank results so genuine populated places and postal codes surface first,
// while roads, buildings and individual POIs sink to the bottom.
function scoreLocation(place, postalQuery) {
  const kind = String(place.kind || "").toLowerCase();
  const postcodeDigits = String(place.postcode || "").replace(/\D/g, "");
  let score = 0;

  if (postalQuery) {
    if (postcodeDigits && postcodeDigits === postalQuery) score += 120;
    if (kind.includes("postcode") || kind.includes("postal")) score += 90;
    if (kind.includes("city") || kind.includes("town")) score += 40;
  }

  if (kind.includes("city") || kind.includes("town")) score += 40;
  else if (["village", "hamlet", "suburb", "neighbourhood", "neighborhood", "locality", "quarter", "residential"]
    .some((token) => kind.includes(token))) score += 30;
  else if (kind.includes("postcode") || kind.includes("postal")) score += 25;
  else if (["administrative", "boundary", "county", "state", "district", "region"]
    .some((token) => kind.includes(token))) score += 15;
  else if (["highway", "road", "street", "path", "footway"]
    .some((token) => kind.includes(token))) score -= 25;
  else if (["building", "house", "amenity", "shop", "office", "poi"]
    .some((token) => kind.includes(token))) score -= 35;

  return score;
}

async function searchLocationsNominatim(query) {
  const endpoint = new URL("https://nominatim.openstreetmap.org/search");
  endpoint.search = new URLSearchParams({
    q: query,
    format: "jsonv2",
    limit: "8",
    addressdetails: "1"
  }).toString();
  const response = await fetch(endpoint, { headers: { "Accept-Language": "en" } });
  if (!response.ok) throw new Error(`Search failed with status ${response.status}`);
  const data = await response.json();
  if (!Array.isArray(data)) return [];
  return data.map((item) => {
    const address = item.address || {};
    const shortName = item.name
      || address.city || address.town || address.village || address.hamlet
      || address.suburb || address.neighbourhood || address.postcode
      || (item.display_name ? item.display_name.split(",")[0].trim() : "Unknown");
    const detail = item.display_name && item.display_name !== shortName ? item.display_name : "";
    return {
      name: shortName,
      label: detail || shortName,
      latitude: Number(item.lat),
      longitude: Number(item.lon),
      kind: `${item.class || ""} ${item.type || ""}`.trim(),
      postcode: address.postcode || ""
    };
  }).filter((place) => Number.isFinite(place.latitude) && Number.isFinite(place.longitude));
}

async function searchLocationsPhoton(query) {
  const endpoint = new URL("https://photon.komoot.io/api/");
  endpoint.search = new URLSearchParams({ q: query, limit: "6" }).toString();
  const response = await fetch(endpoint);
  if (!response.ok) throw new Error(`Search failed with status ${response.status}`);
  const data = await response.json();
  if (!data || !Array.isArray(data.features)) return [];
  return data.features.map((feature) => {
    const props = feature.properties || {};
    const coords = feature.geometry && feature.geometry.coordinates;
    const shortName = props.name
      || props.city || props.postcode || props.street
      || "Unknown";
    const detail = [props.name, props.postcode, props.city, props.state, props.country]
      .filter((part, index, all) => part && all.indexOf(part) === index)
      .join(", ");
    return {
      name: shortName,
      label: detail || shortName,
      latitude: Number(coords && coords[1]),
      longitude: Number(coords && coords[0]),
      kind: String(props.type || props.osm_value || ""),
      postcode: props.postcode || ""
    };
  }).filter((place) => Number.isFinite(place.latitude) && Number.isFinite(place.longitude));
}

async function searchLocationsOpenMeteo(query) {
  const endpoint = new URL("https://geocoding-api.open-meteo.com/v1/search");
  endpoint.search = new URLSearchParams({
    name: query, count: "6", language: "en", format: "json"
  }).toString();
  const response = await fetch(endpoint);
  if (!response.ok) throw new Error(`Search failed with status ${response.status}`);
  const data = await response.json();
  if (!Array.isArray(data.results)) return [];
  return data.results.map((item) => ({
    name: item.name,
    label: [item.name, item.admin1, item.country].filter(Boolean).join(", "),
    latitude: Number(item.latitude),
    longitude: Number(item.longitude),
    kind: String(item.type || ""),
    postcode: item.postcode || ""
  })).filter((place) => Number.isFinite(place.latitude) && Number.isFinite(place.longitude));
}

// Query every source, merge + de-duplicate, then rank so real places and PIN
// codes come first. We deliberately hit all sources (not just the first) so a
// postal code or small locality is far more likely to be represented.
async function searchLocations(query) {
  const postal = normalizePostalQuery(query);
  const sources = [searchLocationsNominatim, searchLocationsPhoton, searchLocationsOpenMeteo];
  const merged = [];
  const seen = new Set();
  let anySuccess = false;

  for (const source of sources) {
    try {
      const results = await source(query);
      anySuccess = true;
      for (const place of results) {
        const key = `${place.name.toLowerCase()}|${place.latitude.toFixed(3)}|${place.longitude.toFixed(3)}`;
        if (seen.has(key)) continue;
        seen.add(key);
        merged.push(place);
      }
    } catch {
      // Try the next source.
    }
  }

  if (!anySuccess) throw new Error("Couldn't reach any location service.");

  const ranked = merged
    .map((place) => ({ place, score: scoreLocation(place, postal) }))
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.place);

  return ranked.slice(0, 8);
}

function formatPlace(place) {
  if (!place) return "";
  if (place.label && place.label !== place.name) return place.label;
  return place.name;
}


function setManualLocationStatus(message) {
  manualLocationStatus.textContent = message;
  manualLocationStatus.hidden = !message;
}

function renderLocationResults(results, query) {
  manualLocationResults.replaceChildren();
  if (results.length === 0) {
    setManualLocationStatus(`No places found for "${query}". Try a city, area, or PIN code.`);
    return;
  }
  setManualLocationStatus("");
  for (const place of results) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "location-result";
    const name = document.createElement("span");
    name.className = "location-result-name";
    name.textContent = formatPlace(place);
    const coords = document.createElement("small");
    coords.className = "location-result-coords";
    coords.textContent = formatCoordinates(Number(place.latitude), Number(place.longitude));
    button.append(name, coords);
    button.addEventListener("click", () => {
      manualLocation = {
        shortName: place.name,
        name: place.name,
        label: formatPlace(place),
        latitude: Number(place.latitude),
        longitude: Number(place.longitude)
      };
      if (!persistManualLocation()) {
        manualLocation = null;
        setManualLocationStatus("Couldn't save that location.");
        return;
      }
      manualLocationResults.replaceChildren();
      manualLocationInput.value = "";
      setManualLocationStatus("");
      showManualLocation();
      if (locationWeatherToggle.checked) {
        updateWeatherFromLocation();
      } else {
        showToast(`Location set to ${manualLocation.name}. Turn on the weather to use it.`);
      }
    });
    manualLocationResults.append(button);
  }
}

manualLocationForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const query = manualLocationInput.value.trim();
  if (!query) {
    manualLocationInput.focus();
    return;
  }
  manualLocationSearch.disabled = true;
  setManualLocationStatus(`Searching for "${query}"…`);
  try {
    const results = await searchLocations(query);
    renderLocationResults(results, query);
  } catch (error) {
    setManualLocationStatus(`Couldn't search for that place: ${error.message}`);
  } finally {
    manualLocationSearch.disabled = false;
  }
});

manualLocationAuto.addEventListener("click", async () => {
  manualLocation = null;
  persistManualLocation();
  manualLocationResults.replaceChildren();
  manualLocationInput.value = "";
  hideLocationDisplay();

  // "Use my location" should always leave the user looking at a real location,
  // so turn the weather on if it was off.
  if (!locationWeatherToggle.checked) {
    if (!setLocationWeatherEnabled(true, false, false)) return;
  }

  setManualLocationStatus("Finding your location…");
  showToast("Finding your location…");
  await updateWeatherFromLocation(true);
  setManualLocationStatus("");
});

// ... (existing code before search form submit)

document.querySelector("#search-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const query = document.querySelector("#search-input").value.trim();
  if (!query) {
    document.querySelector("#search-input").focus();
    return;
  }

  try {
    await saveRecentSearch(query);
  } catch (error) {
    console.error("Error saving recent search:", error);
  }
  window.location.assign(`https://www.google.com/search?q=${encodeURIComponent(query)}`);
});

// --- Search History Logic ---

async function saveRecentSearch(query) {
  const db = await openSearchDatabase();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction("history", "readwrite");
    const store = transaction.objectStore("history");

    // Use the query as the key to avoid duplicates
    store.put({ id: query, query: query, timestamp: Date.now() });

    transaction.oncomplete = async () => {
      // Cap history to 10 items
      const all = await getRecentSearches();
      if (all.length > 10) {
        const toDelete = all.slice(10);
        const deleteTx = db.transaction("history", "readwrite");
        const deleteStore = deleteTx.objectStore("history");
        toDelete.forEach(item => deleteStore.delete(item.id));
      }
      resolve();
    };
    transaction.onerror = () => reject(transaction.error);
  });
}

async function getRecentSearches() {
  const db = await openSearchDatabase();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction("history", "readonly");
    const store = transaction.objectStore("history");
    const request = store.getAll();

    request.onsuccess = () => {
      const results = request.result.sort((a, b) => b.timestamp - a.timestamp);
      resolve(results);
    };
    request.onerror = () => reject(request.error);
  });
}

function openSearchDatabase() {
  return new Promise((resolve, reject) => {
    const request = window.indexedDB.open("stillroom-search-history", 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains("history")) {
        db.createObjectStore("history", { keyPath: "id" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

// --- Search Suggestions Logic ---


const searchInput = document.querySelector("#search-input");
const suggestionsContainer = document.querySelector("#search-suggestions");
let suggestionFocusIndex = -1;
let debounceTimer = null;
let textBeforeRightArrow = ""; // Store original text when Right arrow is pressed
let recentSearchesCache = [];
let suggestionRequestId = 0;
let suggestionAbortController = null;
const suggestionCache = new Map();
// Signature of whatever is currently in the dropdown, so we skip redundant DOM rebuilds.
let lastSuggestionSignature = "";

async function fetchSuggestions(query, signal) {
  if (!query) return [];

  const language = navigator.language || "en";
  const encoded = encodeURIComponent(query);
  /* Google first. If it is unreachable (offline, blocked, rate-limited) the
     next source gets a turn — DuckDuckGo returns the same [query, [items]]
     shape. A source that fails stays silent: an unreachable suggestion
     source should never throw red errors into the console. */
  const sources = [
    `https://suggestqueries.google.com/complete/search?client=chrome&hl=${encodeURIComponent(language)}&q=${encoded}`,
    `https://suggestqueries.google.com/complete/search?client=firefox&hl=${encodeURIComponent(language)}&q=${encoded}`,
    `https://duckduckgo.com/ac/?type=list&q=${encoded}`
  ];

  for (const url of sources) {
    try {
      const response = await fetch(url, { signal });
      if (!response.ok) continue;
      const data = await response.json();
      if (!Array.isArray(data) || !Array.isArray(data[1])) continue;
      /* Take the suggestions as they come. They don't have to literally
         start with the typed words (search engines reword and complete
         mid-sentence), and demanding that prefix used to leave the
         dropdown empty. */
      const suggestions = [...new Set(data[1]
        .filter((suggestion) => typeof suggestion === "string")
        .map((suggestion) => suggestion.trim())
        .filter(Boolean))]
        .slice(0, 8);
      if (suggestions.length > 0) return suggestions;
    } catch (error) {
      if (error.name === "AbortError") return [];
      // This source failed — quietly try the next one.
    }
  }
  return [];
}

function getCachedSuggestions(query) {
  const normalizedQuery = query.toLowerCase();
  const exactMatch = suggestionCache.get(normalizedQuery);
  if (exactMatch && exactMatch.length > 0) return exactMatch;

  // Prefix-overlap scan over cached keys. Uses a Set for de-duping (instead of
  // the old O(n²) .some() scan) and bails out as soon as we have enough.
  const matches = [];
  const seen = new Set();
  for (const [cachedQuery, cachedSuggestions] of suggestionCache) {
    if (!cachedQuery.startsWith(normalizedQuery) && !normalizedQuery.startsWith(cachedQuery)) continue;
    for (const suggestion of cachedSuggestions) {
      const lower = suggestion.toLowerCase();
      if (!lower.startsWith(normalizedQuery) || seen.has(lower)) continue;
      seen.add(lower);
      matches.push(suggestion);
      if (matches.length >= 8) return matches;
    }
  }
  return matches;
}

function renderSuggestions(query, googleSuggestions = []) {
  suggestionFocusIndex = -1;

  if (!query) {
    lastSuggestionSignature = "";
    suggestionsContainer.innerHTML = "";
    suggestionsContainer.hidden = true;
    return;
  }

  const normalizedQuery = query.toLowerCase();
  const combinedSuggestions = [];

  recentSearchesCache.forEach((item) => {
    const recentQuery = item.query.trim().replace(/\s+/g, " ");
    if (recentQuery.toLowerCase().startsWith(normalizedQuery)) {
      combinedSuggestions.push({ text: item.query, isRecent: true });
    }
  });

  googleSuggestions.forEach((text) => {
    if (!combinedSuggestions.some((suggestion) => suggestion.text.toLowerCase() === text.toLowerCase())) {
      combinedSuggestions.push({ text, isRecent: false });
    }
  });

  // Nothing found (offline, or no match at all): show no dropdown instead of
  // a lone "Search for …" row — pressing Enter still runs the search.
  if (combinedSuggestions.length === 0) {
    lastSuggestionSignature = "";
    suggestionsContainer.innerHTML = "";
    suggestionsContainer.hidden = true;
    suggestionFocusIndex = -1;
    return;
  }

  // If the exact same rows are already on screen, keep them (avoids the flicker
  // and cost of rebuilding the dropdown on every keystroke).
  const signature = `${normalizedQuery} ${combinedSuggestions
    .map((suggestion) => `${suggestion.isRecent ? "1" : "0"}:${suggestion.text}`)
    .join("")}`;
  if (signature === lastSuggestionSignature && !suggestionsContainer.hidden) {
    updateFocus();
    return;
  }
  lastSuggestionSignature = signature;

  suggestionsContainer.innerHTML = "";

  combinedSuggestions.forEach((suggestion, index) => {
    const item = document.createElement("div");
    item.className = "suggestion-item";
    const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    icon.setAttribute("viewBox", "0 0 24 24");
    icon.setAttribute("aria-hidden", "true");
    if (suggestion.isRecent) icon.classList.add("recent-icon");

    const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    circle.setAttribute("cx", suggestion.isRecent ? "11" : "10.8");
    circle.setAttribute("cy", suggestion.isRecent ? "11" : "10.8");
    circle.setAttribute("r", suggestion.isRecent ? "8" : "6.8");
    icon.appendChild(circle);
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", suggestion.isRecent ? "m21 21-4.3-4.3" : "m16 16 4.4 4.4");
    icon.appendChild(path);

    const label = document.createElement("span");
    label.textContent = suggestion.text;
    item.dataset.query = suggestion.query || suggestion.text;
    item.append(icon, label);
    item.addEventListener("click", () => {
      searchInput.value = item.dataset.query;
      document.querySelector("#search-form").dispatchEvent(new Event("submit"));
    });
    suggestionsContainer.appendChild(item);
  });

  suggestionsContainer.hidden = false;
}

function updateFocus() {
  const items = suggestionsContainer.querySelectorAll(".suggestion-item");
  items.forEach((item, index) => {
    item.classList.toggle("is-selected", index === suggestionFocusIndex);
  });
}

searchInput.addEventListener("input", () => {
  const query = searchInput.value.trim().replace(/\s+/g, " ");

  clearTimeout(debounceTimer);
  suggestionRequestId += 1;
  const requestId = suggestionRequestId;
  if (suggestionAbortController) {
    suggestionAbortController.abort();
    suggestionAbortController = null;
  }

  renderSuggestions(query, getCachedSuggestions(query));
  if (query.length < 2) return;

  // We already fetched this exact string before — no need to hit the network again.
  const exactCached = suggestionCache.get(query.toLowerCase());
  if (Array.isArray(exactCached) && exactCached.length > 0) return;

  debounceTimer = window.setTimeout(async () => {
    const controller = new AbortController();
    suggestionAbortController = controller;
    const googleSuggestions = await fetchSuggestions(query, controller.signal);
    if (requestId !== suggestionRequestId
      || searchInput.value.trim().replace(/\s+/g, " ") !== query) return;

    const cacheKey = query.toLowerCase();
    if (suggestionCache.size >= 80 && !suggestionCache.has(cacheKey)) {
      suggestionCache.delete(suggestionCache.keys().next().value);
    }
    suggestionCache.set(cacheKey, googleSuggestions);
    renderSuggestions(query, googleSuggestions);
  }, 110);
});

getRecentSearches()
  .then((searches) => {
    recentSearchesCache = searches.slice(0, 10);
    const query = searchInput.value.trim();
    if (query) {
      renderSuggestions(query, getCachedSuggestions(query));
    }
  })
  .catch((error) => console.error("Error loading recent searches:", error));

searchInput.addEventListener("keydown", (e) => {
  const items = suggestionsContainer.querySelectorAll(".suggestion-item");
  if (items.length === 0) return;

  if (e.key === "ArrowDown") {
    e.preventDefault();
    suggestionFocusIndex = (suggestionFocusIndex + 1) % items.length;
    updateFocus();
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    suggestionFocusIndex = (suggestionFocusIndex - 1 + items.length) % items.length;
    updateFocus();
  } else if (e.key === "ArrowRight") {
    if (suggestionFocusIndex !== -1) {
      e.preventDefault();
      textBeforeRightArrow = searchInput.value;
      searchInput.value = items[suggestionFocusIndex].dataset.query;
    }
  } else if (e.key === "ArrowLeft") {
    if (suggestionFocusIndex !== -1) {
      e.preventDefault();
      if (textBeforeRightArrow) {
        searchInput.value = textBeforeRightArrow;
      }
      suggestionFocusIndex = -1;
      updateFocus();
    }
  } else if (e.key === "Enter" && suggestionFocusIndex !== -1) {
    e.preventDefault();
    searchInput.value = items[suggestionFocusIndex].dataset.query;
    document.querySelector("#search-form").dispatchEvent(new Event("submit"));
  } else if (e.key === "Escape") {
    suggestionsContainer.hidden = true;
  }
});

document.addEventListener("click", (e) => {
  if (!e.target.closest(".search-wrapper")) {
    suggestionsContainer.hidden = true;
    suggestionFocusIndex = -1;
  }
});

// ... (rest of existing code)

const timerStorageKey = "stillroom-focus-duration";
const defaultTimerDuration = 25 * 60;
let configuredTimerDuration = defaultTimerDuration;
try {
  const storedDuration = Number(window.localStorage.getItem(timerStorageKey));
  if (Number.isInteger(storedDuration) && storedDuration > 0 && storedDuration <= 999 * 60 + 59) {
    configuredTimerDuration = storedDuration;
  }
} catch (error) {
  console.error("Couldn't load the saved focus duration:", error);
}

let remainingSeconds = configuredTimerDuration;
let timerInterval = null;
/* The session is stored as an end time rather than a leftover count, so closing
   the tab does not stop the clock and a throttled background timer cannot
   drift behind the wall clock. */
let timerEndsAt = 0;
const timerStateKey = "stillroom-timer-state";

/* Completion feedback: a chime, a system notification and a visible DONE
   state. The tab is usually in the background by then, so the alert has to
   work without the user looking at it. The switch lives in the focus timer's
   settings dropdown and is stored like any other setting. */
const focusAlertStorageKey = "stillroom-focus-alert";
let focusAlertEnabled = true;
try {
  focusAlertEnabled = localStorage.getItem(focusAlertStorageKey) !== "off";
} catch (error) {
  console.error("Couldn't read the focus alert preference:", error);
}
const baseDocumentTitle = document.title;
let focusChimeContext = null;

function syncFocusAlertUI() {
  const toggle = document.querySelector("#focus-alert-toggle");
  if (toggle) toggle.checked = focusAlertEnabled;
}

function setFocusAlertEnabled(enabled) {
  focusAlertEnabled = Boolean(enabled);
  try {
    localStorage.setItem(focusAlertStorageKey, focusAlertEnabled ? "on" : "off");
  } catch (error) {
    console.error("Couldn't save the focus alert preference:", error);
  }
  syncFocusAlertUI();
  showToast(focusAlertEnabled ? "Focus alerts on" : "Focus alerts off");
}

/* The chime needs an audio context unlocked by a click, so starting a session
   primes it; if the context is still asleep when the session ends, resuming it
   in the completion handler is the best that can be done. */
function primeFocusChime() {
  if (!focusAlertEnabled) return;
  try {
    const Context = window.AudioContext || window.webkitAudioContext;
    if (!Context) return;
    if (!focusChimeContext || focusChimeContext.state === "closed") focusChimeContext = new Context();
    if (focusChimeContext.state === "suspended") focusChimeContext.resume().catch(() => {});
  } catch (error) {
    /* No chime; the toast and notification still arrive. */
  }
}

function playFocusChime() {
  if (!focusAlertEnabled) return;
  const context = focusChimeContext;
  if (!context || context.state === "closed" || typeof context.createOscillator !== "function") return;
  const schedule = () => {
    try {
      const start = context.currentTime + 0.03;
      [784, 988, 1319].forEach((frequency, index) => {
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        const noteStart = start + index * 0.19;
        oscillator.type = "sine";
        oscillator.frequency.value = frequency;
        gain.gain.setValueAtTime(0.0001, noteStart);
        gain.gain.exponentialRampToValueAtTime(0.14, noteStart + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, noteStart + 0.62);
        oscillator.connect(gain).connect(context.destination);
        oscillator.start(noteStart);
        oscillator.stop(noteStart + 0.65);
      });
    } catch (error) {
      /* Audio is a bonus; never let it break the completion path. */
    }
  };
  if (context.state === "suspended") context.resume().then(schedule).catch(() => {});
  else schedule();
}

/* DONE stays on the card until the next session starts: a background tab that
   finished ten minutes ago should still say so when it is opened. */
function setFocusDone(done) {
  const widget = document.querySelector(".focus-widget");
  if (widget) widget.classList.toggle("is-done", done);
  if (timerLabel) timerLabel.textContent = done ? "DONE" : "FOCUS";
  document.title = done ? "Focus session done — Crystal Wall" : baseDocumentTitle;
  if (done && timerProgress) timerProgress.style.strokeDashoffset = "0";
}

function requestFocusNotificationPermission() {
  if (!focusAlertEnabled || typeof Notification !== "function") return;
  if (Notification.permission !== "default") return;
  try {
    Notification.requestPermission().catch(() => {});
  } catch (error) {
    /* Notifications stay optional. */
  }
}

function saveTimerState() {
  try {
    localStorage.setItem(timerStateKey, JSON.stringify({
      duration: configuredTimerDuration,
      remaining: remainingSeconds,
      endsAt: timerInterval !== null ? timerEndsAt : 0
    }));
  } catch (error) {
    console.error("Couldn't save the focus timer state:", error);
  }
}

function clearTimerState() {
  try { localStorage.removeItem(timerStateKey); } catch (error) { /* nothing to clear */ }
}

function notifyFocusComplete() {
  setFocusDone(true);
  /* One beat for the finished session; the Anime theme listens for it. */
  document.dispatchEvent(new CustomEvent("focuscomplete"));
  showToast("Focus session complete. Nice work!");
  playFocusChime();
  if (!focusAlertEnabled) return;
  if (typeof Notification !== "function" || Notification.permission !== "granted") return;
  try {
    const notification = new Notification("Focus session complete", {
      body: `${Math.max(1, Math.round(configuredTimerDuration / 60))} minutes of focus done. Take a breath.`,
      tag: "crystal-wall-focus",
      silent: true
    });
    notification.onclick = () => {
      try { window.focus(); } catch (error) { /* the browser may refuse */ }
      notification.close();
    };
  } catch (error) {
    /* The page still has the toast and the chime if the system refuses. */
  }
}

/* Bring back a session that outlived its tab. Returns true when it is still
   running and should resume. */
function restoreTimerState() {
  let stored = null;
  try { stored = JSON.parse(localStorage.getItem(timerStateKey) || "null"); } catch { stored = null; }
  if (!stored || !Number.isFinite(Number(stored.remaining))) return false;
  if (Number.isInteger(stored.duration) && stored.duration > 0 && stored.duration <= 999 * 60 + 59) {
    configuredTimerDuration = stored.duration;
  }
  const endsAt = Number(stored.endsAt) || 0;
  if (endsAt > Date.now()) {
    timerEndsAt = endsAt;
    remainingSeconds = Math.max(1, Math.ceil((endsAt - Date.now()) / 1000));
    return true;
  }
  if (endsAt > 0) {
    /* It ran out while no tab was open: say so once, then forget it. */
    remainingSeconds = 0;
    clearTimerState();
    notifyFocusComplete();
    return false;
  }
  remainingSeconds = clampVal(Math.round(Number(stored.remaining)), 0, configuredTimerDuration);
  return false;
}
const circumference = 2 * Math.PI * 54;
timerProgress.style.strokeDasharray = String(circumference);

function renderTimer() {
  const minutes = Math.floor(remainingSeconds / 60);
  const seconds = remainingSeconds % 60;
  timerDisplay.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  timerProgress.style.strokeDashoffset = String(circumference * (1 - remainingSeconds / configuredTimerDuration));
}

function stopTimer() {
  if (timerInterval !== null) window.clearInterval(timerInterval);
  timerInterval = null;
  timerToggle.classList.remove("is-running");
  timerToggle.setAttribute("aria-label", "Start focus timer");
  timerToggle.title = "Start focus timer";
}

/* Recomputed from the end time on every tick, so a throttled or paused tab
   never falls behind the wall clock. */
function tickTimer() {
  remainingSeconds = Math.max(0, Math.round((timerEndsAt - Date.now()) / 1000));
  renderTimer();
  if (remainingSeconds > 0) return;
  stopTimer();
  clearTimerState();
  notifyFocusComplete();
}

function startTimer() {
  timerToggle.classList.add("is-running");
  timerToggle.setAttribute("aria-label", "Pause focus timer");
  timerToggle.title = "Pause focus timer";
  if (timerInterval !== null) window.clearInterval(timerInterval);
  timerInterval = window.setInterval(tickTimer, 250);
  saveTimerState();
}

if (restoreTimerState()) startTimer();
renderTimer();
syncFocusMinutesUI();
syncFocusAlertUI();

timerToggle.addEventListener("click", () => {
  if (timerInterval !== null) {
    stopTimer();
    timerToggle.setAttribute("aria-label", "Resume focus timer");
    timerToggle.title = "Resume focus timer";
    saveTimerState();
    return;
  }
  if (remainingSeconds <= 0) {
    remainingSeconds = configuredTimerDuration;
    renderTimer();
  }
  setFocusDone(false);
  primeFocusChime();
  requestFocusNotificationPermission();
  timerEndsAt = Date.now() + remainingSeconds * 1000;
  startTimer();
});

timerEditButton.addEventListener("click", () => {
  timerEditor.hidden = !timerEditor.hidden;
  if (!timerEditor.hidden) {
    timerMinutesInput.value = String(Math.floor(configuredTimerDuration / 60));
    timerSecondsInput.value = String(configuredTimerDuration % 60);
    timerMinutesInput.focus();
  }
});

document.querySelector("#timer-editor-cancel").addEventListener("click", () => {
  timerEditor.hidden = true;
});

timerEditor.addEventListener("submit", (event) => {
  event.preventDefault();
  const minutes = Number(timerMinutesInput.value);
  const seconds = Number(timerSecondsInput.value);
  if (!Number.isInteger(minutes) || minutes < 0 || minutes > 999
    || !Number.isInteger(seconds) || seconds < 0 || seconds > 59) {
    showToast("Enter minutes from 0–999 and seconds from 0–59");
    return;
  }
  const duration = minutes * 60 + seconds;
  if (duration <= 0) {
    showToast("Timer duration must be at least one second");
    return;
  }

  stopTimer();
  configuredTimerDuration = duration;
  remainingSeconds = duration;
  try {
    window.localStorage.setItem(timerStorageKey, String(duration));
  } catch (error) {
    console.error("Couldn't save the focus duration:", error);
    showToast("Timer updated, but couldn't save it for next time");
  }
  setFocusDone(false);
  renderTimer();
  timerEndsAt = 0;
  saveTimerState();
  timerEditor.hidden = true;
});

document.querySelector("#timer-reset").addEventListener("click", () => {
  stopTimer();
  remainingSeconds = configuredTimerDuration;
  timerEndsAt = 0;
  setFocusDone(false);
  renderTimer();
  saveTimerState();
});

const quoteStorageKey = "stillroom-quotes";
let currentQuotes = { ...quoteDefaults };
try {
  const storedQuotes = JSON.parse(window.localStorage.getItem(quoteStorageKey) || "{}");
  for (const key of Object.keys(quoteDefaults)) {
    if (typeof storedQuotes[key] === "string") {
      currentQuotes[key] = storedQuotes[key].slice(0, quoteInputs[key].maxLength);
    }
  }
} catch (error) {
  console.error("Couldn't load saved quotes:", error);
}

function renderQuotes() {
  for (const key of Object.keys(quoteDefaults)) {
    quoteInputs[key].value = currentQuotes[key];
    quoteElements[key].textContent = currentQuotes[key];
  }
}

function saveQuotes() {
  try {
    window.localStorage.setItem(quoteStorageKey, JSON.stringify(currentQuotes));
    return true;
  } catch (error) {
    console.error("Couldn't save quotes:", error);
    showToast("Couldn't save your quote changes");
    return false;
  }
}

function setLocationWeatherEnabled(enabled, showPermissionHelp = false, previousValue = !enabled) {
  locationWeatherToggle.checked = enabled;
  try {
    if (enabled) localStorage.setItem(locationWeatherStorageKey, "true");
    else {
      localStorage.removeItem(locationWeatherStorageKey);
      localStorage.removeItem("stillroom-weather-cache");
    }
  } catch (error) {
    locationWeatherToggle.checked = previousValue;
    console.error("Couldn't save the location weather preference:", error);
    showToast("Couldn't save your location weather setting");
    return false;
  }

  if (!enabled) {
    weatherIcon.textContent = `☀${EMOJI_VS16}`;
    weatherIcon.removeAttribute("title");
    weatherIcon.parentElement.setAttribute("aria-label", "A little weather-inspired note");
    setLocationWeatherStatus("Location weather is off.");
    hideLocationDisplay();
    weatherSnapshot = null;
    renderWeatherBar();
  } else {
    setLocationWeatherStatus("Location weather is on. Checking permission…");
    if (manualLocation) showManualLocation();
    updateWeatherFromLocation(showPermissionHelp);
  }
  return true;
}

locationWeatherToggle.addEventListener("change", () => {
  setLocationWeatherEnabled(locationWeatherToggle.checked, true, !locationWeatherToggle.checked);
});

for (const key of Object.keys(quoteDefaults)) {
  quoteInputs[key].addEventListener("input", () => {
    quoteElements[key].textContent = quoteInputs[key].value;
  });
  quoteInputs[key].addEventListener("change", () => {
    currentQuotes[key] = quoteInputs[key].value.trim().slice(0, quoteInputs[key].maxLength);
    quoteInputs[key].value = currentQuotes[key];
    quoteElements[key].textContent = currentQuotes[key];
    saveQuotes();
    /* With a custom quote library the headline on the page is one of those, so
       typing here edits the fallback and the page returns to the library. */
    if (key === "title" && customQuotes.length) paintCustomQuote();
  });
}

document.querySelectorAll(".quote-reset").forEach((button) => {
  button.addEventListener("click", () => {
    const key = button.dataset.quoteReset;
    if (key === "font") {
      setQuoteFont("");
      return;
    }
    if (key === "size") {
      setQuoteSize(100);
      return;
    }
    if (!Object.hasOwn(quoteDefaults, key)) return;
    currentQuotes[key] = quoteDefaults[key];
    quoteInputs[key].value = quoteDefaults[key];
    quoteElements[key].textContent = quoteDefaults[key];
    saveQuotes();
    if (key === "title" && customQuotes.length) paintCustomQuote();
  });
});
/* ==================== Custom quotes ==================== */

/* A small library of the user's own lines. It lives in its own key so the three
   editable messages stay exactly as they were; when the list has something in
   it, a new tab shows one of these as the main quote and the main quote field
   becomes the fallback for an empty list. */
const customQuotesStorageKey = "stillroom-custom-quotes";
const customQuotesMaxCount = 20;
const customQuoteListElement = document.querySelector("#custom-quote-list");
const customQuoteEmptyElement = document.querySelector("#custom-quote-empty");
const customQuoteAddButton = document.querySelector("#custom-quote-add");

function readCustomQuotes() {
  let stored = null;
  try {
    stored = JSON.parse(localStorage.getItem(customQuotesStorageKey) || "null");
  } catch (error) {
    stored = null;
  }
  if (!Array.isArray(stored)) return [];
  const seen = new Set();
  const quotes = [];
  for (const entry of stored) {
    if (!entry || typeof entry !== "object") continue;
    const text = typeof entry.text === "string" ? entry.text.trim().slice(0, 100) : "";
    if (!text) continue;
    let id = typeof entry.id === "string" && entry.id ? entry.id.slice(0, 40) : "";
    if (!id || seen.has(id)) id = `quote-${Date.now().toString(36)}-${quotes.length}`;
    seen.add(id);
    quotes.push({ id, text, author: typeof entry.author === "string" ? entry.author.trim().slice(0, 40) : "" });
    if (quotes.length >= customQuotesMaxCount) break;
  }
  return quotes;
}

let customQuotes = readCustomQuotes();

function saveCustomQuotes() {
  try {
    localStorage.setItem(customQuotesStorageKey, JSON.stringify(customQuotes));
    return true;
  } catch (error) {
    console.error("Couldn't save your quotes:", error);
    showToast("Couldn't save your quotes");
    return false;
  }
}

function customQuoteText(quote) {
  const text = quote.text.trim();
  const author = (quote.author || "").trim();
  return author ? `${text} — ${author}` : text;
}

/* Shown as the page's main quote. Called on load and whenever the library
   changes, so an edit is visible straight away instead of next time. */
function paintCustomQuote(preferredId) {
  if (!customQuotes.length) {
    quoteElements.title.textContent = currentQuotes.title;
    return;
  }
  const preferred = preferredId ? customQuotes.find((quote) => quote.id === preferredId) : null;
  const quote = preferred || customQuotes[Math.floor(Math.random() * customQuotes.length)];
  quoteElements.title.textContent = customQuoteText(quote);
}

function customQuoteRow(quote) {
  const row = document.createElement("div");
  row.className = "quote-custom-row";
  row.dataset.customQuote = quote.id;

  const text = document.createElement("input");
  text.className = "quote-custom-text";
  text.type = "text";
  text.maxLength = 100;
  text.placeholder = "Quote";
  text.value = quote.text;
  text.setAttribute("aria-label", "Quote text");
  text.dataset.customQuoteText = quote.id;

  const author = document.createElement("input");
  author.className = "quote-custom-author";
  author.type = "text";
  author.maxLength = 40;
  author.placeholder = "Author (optional)";
  author.value = quote.author;
  author.setAttribute("aria-label", "Quote author");
  author.dataset.customQuoteAuthor = quote.id;

  const remove = document.createElement("button");
  remove.className = "wallpaper-action secondary quote-custom-remove";
  remove.type = "button";
  remove.textContent = "Remove";
  remove.dataset.customQuoteRemove = quote.id;

  row.append(text, author, remove);
  return row;
}

function renderCustomQuotes() {
  if (!customQuoteListElement) return;
  customQuoteListElement.replaceChildren(...customQuotes.map(customQuoteRow));
  if (customQuoteEmptyElement) customQuoteEmptyElement.hidden = customQuotes.length > 0;
  if (customQuoteAddButton) customQuoteAddButton.disabled = customQuotes.length >= customQuotesMaxCount;
}

function updateCustomQuote(id, field, value) {
  const quote = customQuotes.find((item) => item.id === id);
  if (!quote) return;
  if (field === "text") quote.text = value.slice(0, 100);
  else quote.author = value.slice(0, 40);
  saveCustomQuotes();
  paintCustomQuote(id);
}

function addCustomQuote() {
  if (customQuotes.length >= customQuotesMaxCount) {
    showToast(`${customQuotesMaxCount} quotes is the most this list holds`);
    return;
  }
  const id = `quote-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
  customQuotes.push({ id, text: "", author: "" });
  saveCustomQuotes();
  renderCustomQuotes();
  const field = document.querySelector(`[data-custom-quote-text="${id}"]`);
  if (field) field.focus();
}

function removeCustomQuote(id) {
  customQuotes = customQuotes.filter((quote) => quote.id !== id);
  saveCustomQuotes();
  renderCustomQuotes();
  paintCustomQuote();
}

if (customQuoteListElement && !customQuoteListElement.dataset.wired) {
  customQuoteListElement.dataset.wired = "1";
  customQuoteListElement.addEventListener("input", (event) => {
    const text = event.target.closest("[data-custom-quote-text]");
    if (text) updateCustomQuote(text.dataset.customQuoteText, "text", text.value);
    const author = event.target.closest("[data-custom-quote-author]");
    if (author) updateCustomQuote(author.dataset.customQuoteAuthor, "author", author.value);
  });
  customQuoteListElement.addEventListener("click", (event) => {
    const remove = event.target.closest("[data-custom-quote-remove]");
    if (remove) removeCustomQuote(remove.dataset.customQuoteRemove);
  });
}

if (customQuoteAddButton) {
  customQuoteAddButton.addEventListener("click", addCustomQuote);
}

renderQuotes();
renderCustomQuotes();
paintCustomQuote();

function showToast(message) {
  toastElement.textContent = message;
  toastElement.classList.add("is-visible");
  window.setTimeout(() => toastElement.classList.remove("is-visible"), 2400);
}

function showWallpaperNotice(message, timeout = 5000) {
  window.clearTimeout(wallpaperNoticeTimeout);
  wallpaperNotice.textContent = message;
  wallpaperNotice.hidden = false;
  wallpaperNoticeTimeout = timeout === null
    ? null
    : window.setTimeout(() => {
      wallpaperNotice.hidden = true;
      wallpaperNotice.textContent = "";
      wallpaperNoticeTimeout = null;
    }, timeout);
}

function clearWallpaperNotice() {
  window.clearTimeout(wallpaperNoticeTimeout);
  wallpaperNoticeTimeout = null;
  wallpaperNotice.hidden = true;
  wallpaperNotice.textContent = "";
}

function showMediaFetchHelp(message, pageUrl, mediaUrl = "") {
  mediaFetchHelpMessage.textContent = message;
  mediaFetchPageUrl.value = pageUrl;
  mediaFetchMediaUrl.value = mediaUrl;
  mediaFetchMediaAddressSection.hidden = !mediaUrl;
  mediaFetchHelp.hidden = false;
  mediaFetchHelpCard.focus();
}

async function copyMediaAddress(input, label) {
  try {
    await navigator.clipboard.writeText(input.value);
    showToast(`${label} copied`);
  } catch (error) {
    input.focus();
    input.select();
    showWallpaperNotice(`Couldn't copy the address: ${error.message}. Select it and press Ctrl+C.`);
  }
}

const wallpaperDatabaseName = "stillroom-wallpapers";
const builtinWallpaperId = "builtin-default";
const systemWallpaperPresets = [
  { id: builtinWallpaperId, name: "Wallpaper", imageUrl: "assets/wallpaper.jpg" },
  { id: "builtin-spiderman", name: "Spiderman", imageUrl: "assets/spiderman.jpg" },
  { id: "builtin-shinchan-pool", name: "Shinchan Pool", imageUrl: "assets/shinchan-pool.jpg" },
  { id: "builtin-japanese-arch", name: "Japanese Arch", imageUrl: "assets/japanese_arch.jpg" },
  { id: "builtin-green-house", name: "Green House", imageUrl: "assets/green-house.jpg" },
  { id: "builtin-ghost-rider", name: "Ghost Rider", imageUrl: "assets/ghostRider.jpg" },
  { id: "builtin-doom", name: "Doom", imageUrl: "assets/doom.jpg" },
  { id: "builtin-anime-girl-rain", name: "Anime Girl Rain", imageUrl: "assets/animeGirl-rain.jpg" },
  { id: "builtin-anime-boy-bus", name: "Anime Boy Bus", imageUrl: "assets/animeBoy-bus.jpg" },
  { id: "builtin-loki", name: "Loki", imageUrl: "assets/loki.jpg" },
  { id: "builtin-black-hole", name: "Black Hole", imageUrl: "assets/black-hole.jpg" },
  { id: "builtin-dark-crown", name: "Dark Crown", imageUrl: "assets/dark-crown.jpg" }
].map((wallpaper) => ({
  ...wallpaper,
  zoom: 1.015,
  rotation: 0,
  brightness: 100,
  isBuiltin: true
}));
const builtinWallpaper = systemWallpaperPresets[0];
let savedWallpapers = [];
let defaultWallpaperId = builtinWallpaperId;
let activeWallpaperId = builtinWallpaperId;
let editingWallpaper = null;
let systemWallpaperOrder = systemWallpaperPresets.map((wallpaper) => wallpaper.id);
let userWallpaperOrder = [];
let draggedWallpaper = null;
let suppressReorderClick = false;
const wallpaperReorderAnimationDuration = 180;

// New tab wallpaper rotation
const wallpaperRotationStorageKey = "wallpaper-rotation";
const rotationToggle = document.querySelector("#wallpaper-rotation-toggle");
const rotationCreateButton = document.querySelector("#wallpaper-rotation-create");
const rotationClearButton = document.querySelector("#wallpaper-rotation-clear");
const rotationList = document.querySelector("#wallpaper-rotation-list");
const rotationEmptyMessage = document.querySelector("#wallpaper-rotation-empty");
const rotationPicker = document.querySelector("#rotation-picker");
const rotationPickerGrid = document.querySelector("#rotation-picker-grid");
const rotationPickerEmpty = document.querySelector("#rotation-picker-empty");
let rotationEnabled = false;
let rotationWallpaperIds = [];
let rotationLastWallpaperId = null;

function openWallpaperDatabase() {
  return new Promise((resolve, reject) => {
    const request = window.indexedDB.open(wallpaperDatabaseName, 3);
    request.onupgradeneeded = () => {
      const database = request.result;
      if (!database.objectStoreNames.contains("wallpapers")) {
        database.createObjectStore("wallpapers", { keyPath: "id" });
      }
      if (!database.objectStoreNames.contains("preferences")) {
        database.createObjectStore("preferences", { keyPath: "key" });
      }
      if (!database.objectStoreNames.contains("music-tracks")) {
        database.createObjectStore("music-tracks", { keyPath: "id" });
      }
      if (!database.objectStoreNames.contains("photo-images")) {
        database.createObjectStore("photo-images", { keyPath: "id" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error("Could not open wallpaper storage."));
    request.onblocked = () => reject(new Error("Wallpaper storage is blocked by another open tab."));
  });
}

const wallpaperDatabase = openWallpaperDatabase();

function readWallpaperLibrary() {
  return wallpaperDatabase.then((database) => new Promise((resolve, reject) => {
    const transaction = database.transaction(["wallpapers", "preferences"], "readonly");
    const wallpapersRequest = transaction.objectStore("wallpapers").getAll();
    const settingsRequest = transaction.objectStore("preferences").get("wallpaper-settings");
    transaction.oncomplete = () => resolve({
      wallpapers: wallpapersRequest.result,
      settings: settingsRequest.result
    });
    transaction.onerror = () => reject(transaction.error || new Error("Could not read saved wallpapers."));
    transaction.onabort = () => reject(transaction.error || new Error("Reading saved wallpapers was interrupted."));
  }));
}

function saveWallpaper(record, settings) {
  return wallpaperDatabase.then((database) => new Promise((resolve, reject) => {
    const transaction = database.transaction(["wallpapers", "preferences"], "readwrite");
    transaction.objectStore("wallpapers").put(record);
    transaction.objectStore("preferences").put({
      key: "wallpaper-settings",
      activeId: settings.activeId,
      defaultId: settings.defaultId,
      systemOrder: systemWallpaperOrder,
      userOrder: userWallpaperOrder
    });
    transaction.oncomplete = resolve;
    transaction.onerror = () => reject(transaction.error || new Error("Could not save wallpaper settings."));
    transaction.onabort = () => reject(transaction.error || new Error("Saving wallpaper settings was interrupted."));
  }));
}

function saveWallpaperOrder() {
  return wallpaperDatabase.then((database) => new Promise((resolve, reject) => {
    const transaction = database.transaction("preferences", "readwrite");
    transaction.objectStore("preferences").put({
      key: "wallpaper-settings",
      activeId: activeWallpaperId,
      defaultId: defaultWallpaperId,
      systemOrder: systemWallpaperOrder,
      userOrder: userWallpaperOrder
    });
    transaction.oncomplete = resolve;
    transaction.onerror = () => reject(transaction.error || new Error("Could not save wallpaper order."));
    transaction.onabort = () => reject(transaction.error || new Error("Saving wallpaper order was interrupted."));
  }));
}

function resetWallpaperSettings(removeUploadedWallpapers) {
  return wallpaperDatabase.then((database) => new Promise((resolve, reject) => {
    const transaction = database.transaction(["wallpapers", "preferences"], "readwrite");
    const wallpapers = transaction.objectStore("wallpapers");
    const savedRecords = wallpapers.getAll();
    savedRecords.onsuccess = () => {
      for (const record of savedRecords.result) {
        const isSystemWallpaper = systemWallpaperPresets.some((preset) => preset.id === record.id);
        if (isSystemWallpaper || removeUploadedWallpapers) wallpapers.delete(record.id);
      }
      transaction.objectStore("preferences").put({
        key: "wallpaper-settings",
        activeId: builtinWallpaperId,
        defaultId: builtinWallpaperId,
        systemOrder: systemWallpaperPresets.map((wallpaper) => wallpaper.id),
        userOrder: removeUploadedWallpapers ? [] : userWallpaperOrder
      });
      transaction.objectStore("preferences").delete(wallpaperRotationStorageKey);
    };
    transaction.oncomplete = resolve;
    transaction.onerror = () => reject(transaction.error || new Error("Could not reset wallpaper settings."));
    transaction.onabort = () => reject(transaction.error || new Error("Resetting wallpaper settings was interrupted."));
  }));
}

function saveUploadedWallpaper(record) {
  return wallpaperDatabase.then((database) => new Promise((resolve, reject) => {
    const transaction = database.transaction("wallpapers", "readwrite");
    transaction.objectStore("wallpapers").add(record);
    transaction.oncomplete = resolve;
    transaction.onerror = () => reject(transaction.error || new Error("Could not save the uploaded wallpaper."));
    transaction.onabort = () => reject(transaction.error || new Error("Saving the uploaded wallpaper was interrupted."));
  }));
}

async function deleteSavedWallpaper(id, settings) {
  await captureUndoState({ label: "Removed a wallpaper", stores: [{ store: "wallpapers", ids: [id] }] });
  return wallpaperDatabase.then((database) => new Promise((resolve, reject) => {
    const transaction = database.transaction(["wallpapers", "preferences"], "readwrite");
    transaction.objectStore("wallpapers").delete(id);
    transaction.objectStore("preferences").put({
      key: "wallpaper-settings",
      activeId: settings.activeId,
      defaultId: settings.defaultId,
      systemOrder: systemWallpaperOrder,
      userOrder: userWallpaperOrder
    });
    transaction.oncomplete = resolve;
    transaction.onerror = () => reject(transaction.error || new Error("Could not delete the wallpaper."));
    transaction.onabort = () => reject(transaction.error || new Error("Deleting the wallpaper was interrupted."));
  }));
}

function readWallpaperRotation() {
  return wallpaperDatabase.then((database) => new Promise((resolve, reject) => {
    const transaction = database.transaction("preferences", "readonly");
    const request = transaction.objectStore("preferences").get(wallpaperRotationStorageKey);
    transaction.oncomplete = () => resolve(request.result || null);
    transaction.onerror = () => reject(transaction.error || new Error("Could not read wallpaper rotation."));
    transaction.onabort = () => reject(transaction.error || new Error("Reading wallpaper rotation was interrupted."));
  }));
}

function saveWallpaperRotation() {
  return wallpaperDatabase.then((database) => new Promise((resolve, reject) => {
    const transaction = database.transaction("preferences", "readwrite");
    transaction.objectStore("preferences").put({
      key: wallpaperRotationStorageKey,
      enabled: rotationEnabled,
      ids: [...rotationWallpaperIds],
      lastId: rotationLastWallpaperId
    });
    transaction.oncomplete = resolve;
    transaction.onerror = () => reject(transaction.error || new Error("Could not save wallpaper rotation."));
    transaction.onabort = () => reject(transaction.error || new Error("Saving wallpaper rotation was interrupted."));
  }));
}

function resetWallpaperRotation() {
  rotationEnabled = false;
  rotationWallpaperIds = [];
  rotationLastWallpaperId = null;
  return saveWallpaperRotation();
}

const builtinRainTrack = {
  id: "builtin-rain",
  name: "Rain",
  createdAt: 0,
  isBuiltin: true
};
let savedMusicTracks = [];
let defaultMusicId = builtinRainTrack.id;
let activeMusicTrackId = null;
let musicVolumeLevel = 0.5;
const musicTrackUrls = new Map();

function readMusicLibrary() {
  return wallpaperDatabase.then((database) => new Promise((resolve, reject) => {
    const transaction = database.transaction(["music-tracks", "preferences"], "readonly");
    const tracksRequest = transaction.objectStore("music-tracks").getAll();
    const settingsRequest = transaction.objectStore("preferences").get("music-settings");
    transaction.oncomplete = () => resolve({
      tracks: tracksRequest.result,
      settings: settingsRequest.result
    });
    transaction.onerror = () => reject(transaction.error || new Error("Could not read saved music."));
    transaction.onabort = () => reject(transaction.error || new Error("Reading saved music was interrupted."));
  }));
}

function saveMusicTrack(track) {
  return wallpaperDatabase.then((database) => new Promise((resolve, reject) => {
    const transaction = database.transaction("music-tracks", "readwrite");
    transaction.objectStore("music-tracks").put(track);
    transaction.oncomplete = resolve;
    transaction.onerror = () => reject(transaction.error || new Error("Could not save the music track."));
    transaction.onabort = () => reject(transaction.error || new Error("Saving the music track was interrupted."));
  }));
}

function saveMusicSettings() {
  return wallpaperDatabase.then((database) => new Promise((resolve, reject) => {
    const transaction = database.transaction("preferences", "readwrite");
    transaction.objectStore("preferences").put({
      key: "music-settings",
      defaultId: defaultMusicId,
      volume: musicVolumeLevel,
      loop: musicLoop.checked
    });
    transaction.oncomplete = resolve;
    transaction.onerror = () => reject(transaction.error || new Error("Could not save music settings."));
    transaction.onabort = () => reject(transaction.error || new Error("Saving music settings was interrupted."));
  }));
}

function resetMusicSettings(removeUploadedMusic) {
  return wallpaperDatabase.then((database) => new Promise((resolve, reject) => {
    const transaction = database.transaction(["music-tracks", "preferences"], "readwrite");
    const tracks = transaction.objectStore("music-tracks");
    if (removeUploadedMusic) tracks.clear();
    transaction.objectStore("preferences").put({
      key: "music-settings",
      defaultId: builtinRainTrack.id,
      volume: 0.5,
      loop: true
    });
    transaction.oncomplete = resolve;
    transaction.onerror = () => reject(transaction.error || new Error("Could not reset music settings."));
    transaction.onabort = () => reject(transaction.error || new Error("Resetting music settings was interrupted."));
  }));
}

async function deleteMusicTrack(id) {
  await captureUndoState({ label: "Removed a music track", stores: [{ store: "music-tracks", ids: [id] }] });
  return wallpaperDatabase.then((database) => new Promise((resolve, reject) => {
    const transaction = database.transaction(["music-tracks", "preferences"], "readwrite");
    transaction.objectStore("music-tracks").delete(id);
    transaction.objectStore("preferences").put({
      key: "music-settings",
      defaultId: defaultMusicId,
      volume: musicVolumeLevel,
      loop: musicLoop.checked
    });
    transaction.oncomplete = resolve;
    transaction.onerror = () => reject(transaction.error || new Error("Could not delete the music track."));
    transaction.onabort = () => reject(transaction.error || new Error("Deleting the music track was interrupted."));
  }));
}

async function stopAmbientSound() {
  if (noiseSource) noiseSource.stop();
  if (audioContext) await audioContext.close();
  audioContext = null;
  noiseSource = null;
  noiseFilter = null;
  noiseGain = null;
}

function updateSoundToggle(isPlaying, label) {
  soundToggle.setAttribute("aria-pressed", String(isPlaying));
  soundToggle.setAttribute("aria-label", label);
  soundToggle.title = label;
}

function renderMusicTracks() {
  musicTrackList.replaceChildren();
  const tracks = [builtinRainTrack, ...savedMusicTracks]
    .sort((first, second) => Number(second.isBuiltin) - Number(first.isBuiltin) || second.createdAt - first.createdAt);
  for (const track of tracks) {
    const row = document.createElement("div");
    row.className = "music-track";
    if (track.id === defaultMusicId) row.classList.add("is-default");

    const nameInput = document.createElement("input");
    nameInput.className = "music-track-name";
    nameInput.type = "text";
    nameInput.value = track.name;
    nameInput.setAttribute("aria-label", `Name for ${track.name}`);
    nameInput.readOnly = track.isBuiltin;
    if (!track.isBuiltin) {
      nameInput.addEventListener("change", async () => {
        const updatedTrack = { ...track, name: nameInput.value.trim() || "Untitled track" };
        try {
          await saveMusicTrack(updatedTrack);
          savedMusicTracks = savedMusicTracks.map((item) => item.id === track.id ? updatedTrack : item);
          renderMusicTracks();
        } catch (error) {
          showWallpaperNotice(`Couldn't rename track: ${error.message}`);
        }
      });
    }

    const trackActions = document.createElement("div");
    trackActions.className = "music-track-actions";
    const playButton = document.createElement("button");
    playButton.className = "wallpaper-action secondary";
    playButton.type = "button";
    const isPlaying = track.isBuiltin
      ? activeMusicTrackId === track.id && audioContext?.state === "running"
      : activeMusicTrackId === track.id && !musicPlayer.paused;
    playButton.textContent = isPlaying ? "Pause" : "Play";
    playButton.setAttribute("aria-label", `${playButton.textContent} ${track.name}`);
    playButton.addEventListener("click", async () => {
      try {
        const currentlyPlaying = track.isBuiltin
          ? activeMusicTrackId === track.id && audioContext?.state === "running"
          : activeMusicTrackId === track.id && !musicPlayer.paused;
        if (currentlyPlaying) {
          if (track.isBuiltin) await stopAmbientSound();
          else musicPlayer.pause();
          activeMusicTrackId = null;
          updateSoundToggle(false, "Toggle ambient sound");
          renderMusicTracks();
          return;
        }
        if (track.isBuiltin) await playAmbientRain();
        else await playMusicTrack(track);
      } catch (error) {
        showToast(`Couldn't play track: ${error.message}`);
      }
    });

    const defaultButton = document.createElement("button");
    defaultButton.className = "wallpaper-action secondary";
    defaultButton.type = "button";
    defaultButton.textContent = track.id === defaultMusicId ? "Default" : "Set default";
    defaultButton.disabled = track.id === defaultMusicId;
    defaultButton.addEventListener("click", async () => {
      const previousDefaultId = defaultMusicId;
      defaultMusicId = track.id;
      try {
        await saveMusicSettings();
        renderMusicTracks();
        showToast("Default music updated");
      } catch (error) {
        defaultMusicId = previousDefaultId;
        showToast(`Couldn't save music settings: ${error.message}`);
      }
    });

    trackActions.append(playButton, defaultButton);
    if (!track.isBuiltin) {
        const deleteButton = document.createElement("button");
        deleteButton.className = "wallpaper-action danger";
        deleteButton.type = "button";
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", async () => {
          const previousDefaultId = defaultMusicId;
          if (defaultMusicId === track.id) defaultMusicId = builtinRainTrack.id;
          try {
            if (activeMusicTrackId === track.id) {
              musicPlayer.pause();
              musicPlayer.removeAttribute("src");
              musicPlayer.load();
              activeMusicTrackId = null;
              updateSoundToggle(false, "Toggle ambient sound");
            }
            await deleteMusicTrack(track.id);
            savedMusicTracks = savedMusicTracks.filter((item) => item.id !== track.id);
            const objectUrl = musicTrackUrls.get(track.id);
            if (objectUrl) URL.revokeObjectURL(objectUrl);
            musicTrackUrls.delete(track.id);
            renderMusicTracks();
            showToast("Music track deleted");
          } catch (error) {
            defaultMusicId = previousDefaultId;
            showToast(`Couldn't delete track: ${error.message}`);
          }
        });
        trackActions.append(deleteButton);
    }
    row.append(nameInput, trackActions);
    if (track.id === defaultMusicId) {
        const badge = document.createElement("span");
        badge.className = "music-track-badge";
        badge.textContent = track.isBuiltin ? "Built-in • used by sound button" : "Used by sound button";
      row.append(badge);
    }
    musicTrackList.append(row);
  }
}

async function playMusicTrack(track) {
  await stopAmbientSound();
  musicPlayer.pause();
  activeMusicTrackId = null;
  updateSoundToggle(false, "Toggle ambient sound");
  let objectUrl = musicTrackUrls.get(track.id);
  if (!objectUrl) {
    objectUrl = URL.createObjectURL(track.blob);
    musicTrackUrls.set(track.id, objectUrl);
  }
  if (musicPlayer.src !== objectUrl) musicPlayer.src = objectUrl;
  musicPlayer.volume = musicVolumeLevel;
  musicPlayer.loop = musicLoop.checked;
  await musicPlayer.play();
  activeMusicTrackId = track.id;
  updateSoundToggle(true, "Stop custom music");
  renderMusicTracks();
}

async function playAmbientRain() {
  if (typeof window.AudioContext !== "function") {
    throw new Error("Ambient sound isn't supported in this browser");
  }

  await stopAmbientSound();
  musicPlayer.pause();
  activeMusicTrackId = null;
  audioContext = new AudioContext();
  try {
    const noiseBuffer = audioContext.createBuffer(1, audioContext.sampleRate * 3, audioContext.sampleRate);
    const samples = noiseBuffer.getChannelData(0);
    for (let index = 0; index < samples.length; index += 1) {
      samples[index] = Math.random() * 2 - 1;
    }

    noiseSource = audioContext.createBufferSource();
    noiseFilter = audioContext.createBiquadFilter();
    noiseGain = audioContext.createGain();
    noiseSource.buffer = noiseBuffer;
    noiseSource.loop = true;
    noiseFilter.type = "lowpass";
    noiseFilter.frequency.value = 720;
    noiseGain.gain.value = 0.018 * musicVolumeLevel;
    noiseSource.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(audioContext.destination);
    await audioContext.resume();
    noiseSource.start();
    activeMusicTrackId = builtinRainTrack.id;
    updateSoundToggle(true, "Stop rain sounds");
    renderMusicTracks();
  } catch (error) {
    await stopAmbientSound();
    throw error;
  }
}

async function initializeMusicSettings() {
  const state = await readMusicLibrary();
  savedMusicTracks = state.tracks;
  const settings = state.settings || {};
  defaultMusicId = settings.defaultId === builtinRainTrack.id
    || savedMusicTracks.some((track) => track.id === settings.defaultId)
    ? settings.defaultId
    : builtinRainTrack.id;
  musicVolumeLevel = Number.isFinite(Number(settings.volume))
    ? Math.min(1, Math.max(0, Number(settings.volume)))
    : 0.5;
  musicVolume.value = String(Math.round(musicVolumeLevel * 100));
  musicVolumeValue.value = `${musicVolume.value}%`;
  musicVolumeValue.textContent = `${musicVolume.value}%`;
  musicLoop.checked = settings.loop !== false;
  musicPlayer.volume = musicVolumeLevel;
  musicPlayer.loop = musicLoop.checked;
  renderMusicTracks();
  if (settings.defaultId !== defaultMusicId) {
    saveMusicSettings().catch((error) => showToast(`Couldn't save music settings: ${error.message}`));
  }
}

function isSupportedAudioFile(file) {
  return file.type.toLowerCase().startsWith("audio/")
    || /\.(mp3|m4a|aac|wav|ogg|oga|flac|opus|weba)$/i.test(file.name);
}

musicUpload.addEventListener("change", async () => {
  const file = musicUpload.files && musicUpload.files[0];
  if (!file) return;
  musicUpload.value = "";
  if (!isSupportedAudioFile(file)) {
    showWallpaperNotice("Choose a supported audio file to upload");
    return;
  }

  const track = {
    id: crypto.randomUUID(),
    name: file.name.replace(/\.[^.]+$/, "") || "Uploaded music",
    blob: file,
    createdAt: Date.now()
  };
  try {
    await saveMusicTrack(track);
    savedMusicTracks.push(track);
    renderMusicTracks();
    showWallpaperNotice("Music added to your library");
  } catch (error) {
    showWallpaperNotice(`Couldn't upload music: ${error.message}`);
  }
});

musicVolume.addEventListener("input", () => {
  musicVolumeLevel = Number(musicVolume.value) / 100;
  musicVolumeValue.value = `${musicVolume.value}%`;
  musicVolumeValue.textContent = `${musicVolume.value}%`;
  musicPlayer.volume = musicVolumeLevel;
  if (noiseGain) noiseGain.gain.value = 0.018 * musicVolumeLevel;
});
musicVolume.addEventListener("change", () => {
  saveMusicSettings().catch((error) => showToast(`Couldn't save music settings: ${error.message}`));
});
musicLoop.addEventListener("change", () => {
  musicPlayer.loop = musicLoop.checked;
  saveMusicSettings().catch((error) => showToast(`Couldn't save music settings: ${error.message}`));
});

function normalizeRotation(value) {
  const quarterTurns = Math.round((Number(value) || 0) / 90);
  return ((quarterTurns % 4) + 4) % 4 * 90;
}

function normalizeWallpaper(wallpaper) {
  const zoom = Number(wallpaper.zoom);
  const brightness = Number(wallpaper.brightness);
  const panX = Number(wallpaper.panX);
  const panY = Number(wallpaper.panY);
  return {
    ...wallpaper,
    type: wallpaper.type || (wallpaper.dataUrl && wallpaper.dataUrl.startsWith('data:video') ? 'video' : 'image'),
    zoom: Number.isFinite(zoom) ? Math.min(2.5, Math.max(1, zoom)) : 1.015,
    rotation: normalizeRotation(wallpaper.rotation),
    brightness: Number.isFinite(brightness) ? Math.min(160, Math.max(40, brightness)) : 100,
    // Which part of a cropped image sits in the frame, in background-position
    // percentages (50 = centred). CSS clamps the range, so the image can
    // never be slid out of coverage.
    panX: Number.isFinite(panX) ? Math.min(100, Math.max(0, panX)) : 50,
    panY: Number.isFinite(panY) ? Math.min(100, Math.max(0, panY)) : 50
  };
}

function getWallpaperById(id) {
  if (!id) return builtinWallpaper;
  const found = savedWallpapers.find((wallpaper) => wallpaper.id === id);
  if (found) return found;
  return systemWallpaperPresets.find((wallpaper) => wallpaper.id === id) || builtinWallpaper;
}

let contextWallpaperId = null;

function closeWallpaperContextMenu() {
  wallpaperContextMenu.hidden = true;
  contextWallpaperId = null;
}

function openWallpaperContextMenu(event, card) {
  event.preventDefault();
  contextWallpaperId = card.dataset.wallpaperId;
  wallpaperContextMenu.hidden = false;
  wallpaperContextMenu.style.left = "0px";
  wallpaperContextMenu.style.top = "0px";
  const bounds = wallpaperContextMenu.getBoundingClientRect();
  const dialogBounds = wallpaperDialog.getBoundingClientRect();
  const inset = 8;
  const cardBounds = card.getBoundingClientRect();
  const dialogLeft = dialogBounds.left + wallpaperDialog.clientLeft;
  const dialogTop = dialogBounds.top + wallpaperDialog.clientTop;
  const left = cardBounds.left + cardBounds.width / 2 - dialogLeft - bounds.width / 2;
  const aboveTop = cardBounds.top - dialogTop - bounds.height - inset;
  const top = aboveTop >= inset
    ? aboveTop
    : cardBounds.bottom - dialogTop + inset;
  const maxLeft = wallpaperDialog.clientWidth - bounds.width - inset;
  const maxTop = wallpaperDialog.clientHeight - bounds.height - inset;
  wallpaperContextMenu.style.left = `${Math.max(inset, Math.min(left, maxLeft))}px`;
  wallpaperContextMenu.style.top = `${Math.max(inset, Math.min(top, maxTop))}px`;
  wallpaperContextMenu.querySelector("button")?.focus();
}

for (const grid of [systemWallpaperGrid, userWallpaperGrid]) {
  grid.addEventListener("contextmenu", (event) => {
    const card = event.target.closest(".wallpaper-card");
    if (card) openWallpaperContextMenu(event, card);
  });
}

wallpaperContextMenu.addEventListener("click", async (event) => {
  const action = event.target.closest("[data-wallpaper-context-action]")?.dataset.wallpaperContextAction;
  if (!action || !contextWallpaperId) return;
  const wallpaper = getWallpaperById(contextWallpaperId);
  const makeDefault = action === "default";
  const settings = {
    activeId: wallpaper.id,
    defaultId: makeDefault ? wallpaper.id : defaultWallpaperId
  };
  closeWallpaperContextMenu();
  try {
    await saveWallpaper(wallpaper, settings);
    savedWallpapers = [
      ...savedWallpapers.filter((item) => item.id !== wallpaper.id),
      { ...wallpaper }
    ];
    activeWallpaperId = wallpaper.id;
    defaultWallpaperId = settings.defaultId;
    applyWallpaperToPage(wallpaper);
    renderWallpaperGrid();
    showToast(makeDefault ? "Wallpaper set as default" : "Wallpaper applied");
  } catch (error) {
    showToast(`Couldn't ${makeDefault ? "set the default wallpaper" : "apply the wallpaper"}: ${error.message}`);
  }
});

document.addEventListener("pointerdown", (event) => {
  if (!wallpaperContextMenu.hidden
    && !wallpaperContextMenu.contains(event.target)) {
    closeWallpaperContextMenu();
  }
});

wallpaperDialog.addEventListener("scroll", closeWallpaperContextMenu, true);

/* A video wallpaper has no still picture of its own, so anything that wants one
   (the theme cards, the editor mock) gets a frame grabbed from the video the
   first time it can actually be drawn. */
const videoPosterCache = { src: "", url: "" };
/* Wallpaper cards are rebuilt every time the library is rendered; a video card
   used to load and seek the whole clip again each time. Keep the frame it drew. */
const videoCardPosterCache = new Map(); // wallpaper id -> small JPEG data URL
/* One still per clip, shared by every list that shows a video (wallpaper cards,
   rotation chips and the photo picker), so a re-render never goes blank. */
const videoStillCache = new Map(); // clip source -> Promise<small JPEG data URL>

function videoStillFrame(src) {
  if (!src) return Promise.resolve("");
  const cached = videoStillCache.get(src);
  if (cached) return cached;
  const promise = new Promise((resolve) => {
    const video = document.createElement("video");
    video.muted = true;
    video.playsInline = true;
    video.preload = "auto";
    video.addEventListener("error", () => resolve(""), { once: true });
    const capture = () => {
      if (!video.videoWidth) {
        resolve("");
        return;
      }
      const width = Math.min(480, video.videoWidth);
      const height = Math.max(1, Math.round(width * (video.videoHeight / video.videoWidth)));
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      try {
        canvas.getContext("2d").drawImage(video, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", 0.72));
      } catch (error) {
        console.error("Couldn't capture a frame of the video:", error);
        resolve("");
      }
    };
    video.addEventListener("loadeddata", () => {
      /* The very first frame of a clip is often black, so the still is taken a
         little way into it. */
      const target = Math.min(0.2, (video.duration || 0) / 2);
      if (target > 0.01) {
        video.addEventListener("seeked", capture, { once: true });
        try {
          video.currentTime = target;
          return;
        } catch (error) {
          /* Seeking is not always allowed; the current frame will do. */
        }
      }
      capture();
    }, { once: true });
    video.src = src;
  });
  videoStillCache.set(src, promise);
  return promise;
}

/* Paint a clip's still onto any element that shows a picture in a list. */
function setVideoStillBackground(element, src) {
  videoStillFrame(src).then((still) => {
    if (!still || !element.isConnected) return;
    element.style.backgroundImage = `url("${still}")`;
    element.style.backgroundSize = "cover";
    element.style.backgroundPosition = "center";
    element.style.backgroundRepeat = "no-repeat";
  });
}

function captureVideoWallpaperPoster(video) {
  if (!video || video.readyState < 2 || !video.videoWidth) return "";
  if (videoPosterCache.src === video.src && videoPosterCache.url) return videoPosterCache.url;
  const width = Math.min(480, video.videoWidth);
  const height = Math.max(1, Math.round(width * (video.videoHeight / video.videoWidth)));
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  try {
    canvas.getContext("2d").drawImage(video, 0, 0, width, height);
    videoPosterCache.src = video.src;
    videoPosterCache.url = canvas.toDataURL("image/jpeg", 0.72);
  } catch (error) {
    console.error("Couldn't capture a frame of the wallpaper:", error);
    return "";
  }
  return videoPosterCache.url;
}

function videoWallpaperPosterUrl(wallpaper) {
  if (!wallpaper || wallpaper.type !== "video" || !wallpaper.dataUrl) return "";
  const video = document.querySelector("#wallpaper-video");
  if (!video || video.hidden || video.src !== wallpaper.dataUrl) return "";
  return captureVideoWallpaperPoster(video);
}

function wallpaperImageRawUrl(wallpaper) {
  if (!wallpaper || wallpaper.type === 'video') return null;
  if (wallpaper.isBuiltin) return wallpaper.imageUrl || builtinWallpaper.imageUrl;
  if (!wallpaper.dataUrl) return builtinWallpaper.imageUrl;
  return wallpaper.dataUrl.startsWith('data:')
    ? wallpaper.dataUrl
    : `data:image/png;base64,${wallpaper.dataUrl}`;
}

function wallpaperImageUrl(wallpaper) {
  if (!wallpaper) return `url("${builtinWallpaper.imageUrl}")`;
  if (wallpaper.type === 'video') return '';
  return `url("${wallpaperImageRawUrl(wallpaper)}")`;
}

function setWallpaperImage(element, wallpaper, propertyName = "background-image") {
  if (wallpaper.type === 'video') {
    element.style.setProperty(propertyName, 'none');
    return;
  }
  const imageUrl = wallpaperImageUrl(wallpaper);
  element.style.setProperty(propertyName, imageUrl);
  element.style.backgroundSize = "cover";
  element.style.backgroundPosition = "center";
  element.style.backgroundRepeat = "no-repeat";
}

const wallpaperImageSizeCache = new Map(); // raw url -> { w, h } or a pending promise

function getWallpaperImageSize(url) {
  const cached = wallpaperImageSizeCache.get(url);
  if (cached) return typeof cached.then === "function" ? cached : Promise.resolve(cached);
  const promise = new Promise((resolve) => {
    const probe = new Image();
    probe.onload = () => {
      const size = { w: probe.naturalWidth, h: probe.naturalHeight };
      wallpaperImageSizeCache.set(url, size);
      resolve(size);
    };
    probe.onerror = () => {
      wallpaperImageSizeCache.delete(url); // transient — retry next time
      resolve(null);
    };
    probe.src = url;
  });
  wallpaperImageSizeCache.set(url, promise);
  return promise;
}

function cachedWallpaperImageSize(wallpaper) {
  const raw = wallpaperImageRawUrl(wallpaper);
  if (!raw) return null;
  const entry = wallpaperImageSizeCache.get(raw);
  return entry && typeof entry.then !== "function" ? entry : null;
}

/* Pan moves your view across the whole image, like a photo editor. The
   frame sees only surface/zoom of the surface once you zoom in, so the
   image may slide by the leftover on each axis and still cover the frame:

   - at minimum zoom the axis where cover fits the image exactly has no
     room (the whole image is already visible there) while the cropped
     axis spans its full hidden range;
   - the further you zoom, the more BOTH axes open up — at any zoom the
     extremes reach the image's actual edges, so every part of the image
     is reachable in every direction. */

function wallpaperPanRanges(wallpaper, surfaceBox) {
  if (!wallpaper || wallpaper.type === "video" || !surfaceBox || !surfaceBox.width || !surfaceBox.height) return { x: 0, y: 0 };
  const natural = cachedWallpaperImageSize(wallpaper);
  if (!natural) return { x: 0, y: 0 };
  const zoom = Number(wallpaper.zoom) || 1;
  const scale = Math.max(surfaceBox.width / natural.w, surfaceBox.height / natural.h);
  // Half of how far the image may slide on each axis (surface px).
  return {
    x: Math.max(0, (natural.w * scale - surfaceBox.width / zoom) / 2),
    y: Math.max(0, (natural.h * scale - surfaceBox.height / zoom) / 2)
  };
}

function panValue(wallpaper, key) {
  const value = Number(wallpaper[key]);
  return Number.isFinite(value) ? Math.min(100, Math.max(0, value)) : 50;
}

function applyWallpaperPan(element, wallpaper, surfaceBox) {
  if (!element || !wallpaper || wallpaper.type === "video") return;
  const box = surfaceBox || { width: element.offsetWidth, height: element.offsetHeight };
  const natural = cachedWallpaperImageSize(wallpaper);
  if (!natural || !box.width || !box.height) return;
  const scale = Math.max(box.width / natural.w, box.height / natural.h);
  const ranges = wallpaperPanRanges(wallpaper, box);
  const dx = (panValue(wallpaper, "panX") - 50) / 50 * ranges.x;
  const dy = (panValue(wallpaper, "panY") - 50) / 50 * ranges.y;
  // Pixel offsets: the centred position plus the pan slide. Percentages
  // can't be used — they divide by (box - image), which is zero on the
  // axis where cover fits exactly.
  element.style.backgroundPosition =
    `${(box.width - natural.w * scale) / 2 + dx}px ${(box.height - natural.h * scale) / 2 + dy}px`;
}

/* The surface carries the wallpaper image. It is sized to the *rotated*
   screen's bounding box (swapped at a quarter turn) and centred on the
   clipper, so the cover-fitted image reaches every screen corner after
   rotation — photo-editor behaviour instead of a cropped slice spun in
   place. At 0° the surface is exactly the clipper, i.e. nothing changes.
   The video element gets the same geometry so zoom/rotation stay parity. */
function fitWallpaperSurface(surface, clipper, wallpaper) {
  if (!surface || !clipper || !wallpaper) return;
  const rotation = normalizeRotation(wallpaper.rotation);
  const zoom = Number(wallpaper.zoom) || 1;
  const radians = rotation * Math.PI / 180;
  const cos = Math.abs(Math.cos(radians));
  const sin = Math.abs(Math.sin(radians));
  const boxWidth = clipper.offsetWidth;
  const boxHeight = clipper.offsetHeight;
  const width = boxWidth * cos + boxHeight * sin;
  const height = boxWidth * sin + boxHeight * cos;
  surface.style.width = `${Math.ceil(width) || boxWidth}px`;
  surface.style.height = `${Math.ceil(height) || boxHeight}px`;
  surface.style.left = "50%";
  surface.style.top = "50%";
  surface.style.transform = `translate(-50%, -50%) scale(${zoom}) rotate(${rotation}deg)`;
  applyWallpaperPan(surface, wallpaper, { width, height });
}

let appliedWallpaper = null; // the wallpaper currently on the scene

let wallpaperMotionPaused = false;
/* True while a GIF wallpaper is holding its first frame because the tab is in
   the background under the media pause setting. Kept apart from the panel's
   own pause so the two can overlap without one restoring the other's still. */
let wallpaperHiddenGifStill = false;

/* A GIF is decoded on the CPU frame by frame, and the settings card frosts
   whatever is behind it — so a big animated GIF was re-decoded and re-blurred
   every frame while the panel was up. Hold GIFs on their still frame until the
   panel closes, then hand the animation back.

   Video is different: it decodes in the GPU, so keeping it playing behind the
   open panel costs one blur pass the compositor was already doing. The panel
   opens over a live wallpaper instead of a frozen one. */
function setWallpaperMotionPaused(paused) {
  wallpaperMotionPaused = Boolean(paused);
  syncUltraWallpaperMotion();
  if (!appliedWallpaper) return;
  if (appliedWallpaper.type === "video") {
    /* Closing the panel is the moment to make sure playback survived; the
       panel itself never stops it. */
    if (!wallpaperMotionPaused) syncWallpaperVideoPlayback();
    return;
  }
  const surface = document.querySelector("#wallpaper-surface");
  if (!surface) return;
  const raw = wallpaperFileUrl(appliedWallpaper);
  if (!isGifSource(raw)) return;
  if (!wallpaperMotionPaused) {
    /* A hidden tab keeps its still frame even when the panel starts closing. */
    if (wallpaperHiddenGifStill) return;
    surface.style.backgroundImage = wallpaperImageUrl(appliedWallpaper);
    return;
  }
  gifStillFrame(raw).then((still) => {
    if (still && wallpaperMotionPaused && surface.isConnected) {
      surface.style.backgroundImage = `url("${still}")`;
    }
  });
}

/* A GIF is decoded frame by frame on the CPU, so an animated wallpaper keeps
   costing even in a hidden tab. Under the media pause setting it holds its
   first frame while the tab is in the background and gets the animation back
   the moment it is shown again. */
function syncGifWallpaperForHiddenTab() {
  if (!appliedWallpaper || appliedWallpaper.type === "video") return;
  const raw = wallpaperFileUrl(appliedWallpaper);
  if (!isGifSource(raw)) return;
  const surface = document.querySelector("#wallpaper-surface");
  if (!surface) return;
  const hold = pauseMediaEnabled() && document.visibilityState === "hidden";
  if (!hold) {
    if (!wallpaperHiddenGifStill) return;
    wallpaperHiddenGifStill = false;
    if (!wallpaperMotionPaused) surface.style.backgroundImage = wallpaperImageUrl(appliedWallpaper);
    return;
  }
  if (wallpaperHiddenGifStill) return;
  wallpaperHiddenGifStill = true;
  gifStillFrame(raw).then((still) => {
    if (still && wallpaperHiddenGifStill && surface.isConnected) {
      surface.style.backgroundImage = `url("${still}")`;
    }
  });
}

/* Window resizes change the surface's bounding box; re-fit without
   touching the media. */
function reapplyWallpaperTransforms() {
  if (appliedWallpaper) {
    const scene = document.querySelector(".scene");
    const surface = document.querySelector("#wallpaper-surface");
    const video = document.querySelector("#wallpaper-video");
    if (scene && surface) {
      if (appliedWallpaper.type === "video" && video) fitWallpaperSurface(video, scene, appliedWallpaper);
      else fitWallpaperSurface(surface, scene, appliedWallpaper);
    }
  }
  /* A window resize changes the box the night layer covers too, so let the next
     sync lay it out again instead of reusing the cached fit. */
  nightSurfaceKey = "";
  if (appliedWallpaper && appliedWallpaper.nightDataUrl) syncNightWallpaper();
  if (editingWallpaper && wallpaperEditor && !wallpaperEditor.hidden) updateWallpaperPreview();
}

/* ---- Day / night wallpaper pair ----------------------------------------
   A stored image can carry a second image for the dark hours. Only the night
   layer changes when the sun goes down: it fades in over the day picture, so
   the swap costs one opacity transition and no re-layout. */

const nightWallpaperStorageKey = "stillroom-night-wallpaper";

function nightWallpaperEnabled() {
  try { return localStorage.getItem(nightWallpaperStorageKey) !== "off"; } catch (error) { return true; }
}

function setNightWallpaperEnabled(enabled) {
  try {
    localStorage.setItem(nightWallpaperStorageKey, enabled ? "on" : "off");
  } catch (error) {
    console.error("Couldn't save the day/night wallpaper setting:", error);
  }
  /* Switching the pair off and on is a request to see the night layer again,
     so the page and every preview re-read it instead of keeping the off state. */
  nightSurfaceKey = "";
  syncNightWallpaper();
  syncLibraryNightSplits();
  if (editingWallpaper && wallpaperEditor && !wallpaperEditor.hidden) updateWallpaperPreviewNight();
  showToast(enabled ? "Day/night wallpapers on" : "Day/night wallpapers off — the day image stays");
}

/* The night half can be a still image or a video. Older pairs predate the
   nightType field, so a data URL is enough to tell what was stored. */
function wallpaperNightType(wallpaper) {
  if (!wallpaper || !wallpaper.nightDataUrl) return "image";
  if (wallpaper.nightType === "video") return "video";
  return /^data:video\//i.test(wallpaper.nightDataUrl) ? "video" : "image";
}

/* The night layer carries the wallpaper's own zoom, rotation and pan, so it
   lands exactly where the day image does.

   A still night half can be a data URL or a shipped system asset, and it is
   carried as a built-in's `imageUrl` so the image helpers pick the night
   picture rather than the day wallpaper's own `imageUrl`. */
function wallpaperNightVariant(wallpaper) {
  if (!wallpaper || !wallpaper.nightDataUrl) return null;
  const type = wallpaperNightType(wallpaper);
  if (type === "video") {
    return { ...wallpaper, type, dataUrl: wallpaper.nightDataUrl };
  }
  return {
    ...wallpaper,
    type,
    isBuiltin: true,
    imageUrl: wallpaper.nightDataUrl,
    dataUrl: wallpaper.nightDataUrl
  };
}

/* Night is between sunset and sunrise. The weather request already brings both
   times for today; without weather the page falls back to a quiet evening
   window rather than never changing. */
function isNightAtTheMoment() {
  const now = Date.now();
  const sunrise = Date.parse((weatherSnapshot && weatherSnapshot.sunrise) || "");
  const sunset = Date.parse((weatherSnapshot && weatherSnapshot.sunset) || "");
  if (Number.isFinite(sunrise) && Number.isFinite(sunset)) return now < sunrise || now >= sunset;
  const date = new Date(now);
  const hour = date.getHours() + date.getMinutes() / 60;
  return hour >= 19 || hour < 6.5;
}

/* How far into the night the page is: 0 is full day, 1 is full night.

   The blend runs on the reader's own clock. The two windows are editable in
   the wallpaper editor's blend block and kept in minutes after midnight, so
   4 pm–8 pm in London, Kolkata and New York alike by default: the night image
   starts taking over at 16:00 and is complete at 20:00, and the day image
   returns between 04:00 and 08:00 — or whatever hours were chosen. */
const NIGHT_BLEND_DEFAULT_HOURS = {
  eveningStart: 16 * 60,
  eveningEnd: 20 * 60,
  morningStart: 4 * 60,
  morningEnd: 8 * 60
};
const nightBlendHoursStorageKey = "stillroom-night-blend-hours";
let nightBlendHours = { ...NIGHT_BLEND_DEFAULT_HOURS };

function normalizeNightBlendHours(value) {
  if (!value || typeof value !== "object") return null;
  const hours = {};
  for (const key of Object.keys(NIGHT_BLEND_DEFAULT_HOURS)) {
    const minutes = Number(value[key]);
    if (!Number.isFinite(minutes)) return null;
    hours[key] = Math.min(23 * 60 + 59, Math.max(0, Math.round(minutes)));
  }
  /* A window that ends before it starts would make the curve jump. */
  if (hours.morningEnd <= hours.morningStart) return null;
  if (hours.eveningEnd <= hours.eveningStart) return null;
  return hours;
}

try {
  const storedBlendHours = normalizeNightBlendHours(
    JSON.parse(localStorage.getItem(nightBlendHoursStorageKey) || "null")
  );
  if (storedBlendHours) nightBlendHours = storedBlendHours;
} catch (error) {
  console.error("Couldn't read the blend hours:", error);
}

function nightBlendMinutes(now = Date.now()) {
  const date = new Date(now);
  return date.getHours() * 60 + date.getMinutes() + date.getSeconds() / 60;
}

/* The night window belongs to the wallpaper, not the page: a record saved
   before this existed (or one that never had its hours edited) falls back to
   the hours stored globally, which is also where it starts from. */
function wallpaperBlendHours(wallpaper) {
  return normalizeNightBlendHours(wallpaper && wallpaper.nightBlendHours) || nightBlendHours;
}

function nightBlendProgress(now = Date.now(), wallpaper = appliedWallpaper) {
  const minutes = nightBlendMinutes(now);
  const { morningStart, morningEnd, eveningStart, eveningEnd } = wallpaperBlendHours(wallpaper);
  if (minutes < morningStart) return 1;
  if (minutes < morningEnd) return 1 - (minutes - morningStart) / (morningEnd - morningStart);
  if (minutes < eveningStart) return 0;
  if (minutes < eveningEnd) return (minutes - eveningStart) / (eveningEnd - eveningStart);
  return 1;
}

/* The night share changes hands twice a day, so the two transitions travel in
   opposite directions: the evening phase grows the night in from the left (or
   top) edge, and the morning phase keeps it anchored to the far edge so the
   day comes back from the same side the night arrived — the edge also sweeps
   the other way on screen. */
function nightBlendMirrored(now = Date.now(), wallpaper = appliedWallpaper) {
  const hours = wallpaperBlendHours(wallpaper);
  const minutes = nightBlendMinutes(now);
  return minutes >= hours.morningStart && minutes < hours.morningEnd;
}

/* The night layer's clip: `p` is the share of the screen the night image takes.
   Vertical grows it in from the left, horizontal from the top, and the diagonal
   is a slanted edge that sweeps the same way. `mirrored` is the morning phase,
   where the night retreats towards the opposite edge instead. */
function nightSplitClip(progress, split, mirrored = false) {
  const p = Math.max(0, Math.min(1, Number(progress) || 0));
  const pct = Number((p * 100).toFixed(3));
  if (mirrored) {
    if (split === "horizontal") {
      return `polygon(0 calc(100% - ${pct}%), 100% calc(100% - ${pct}%), 100% 100%, 0 100%)`;
    }
    if (split === "slash") {
      const slant = Number((p * 40).toFixed(3));
      return `polygon(100% 0, calc(100% - ${pct}% - ${slant}%) 0, calc(100% - ${pct}%) 100%, 100% 100%)`;
    }
    return `polygon(calc(100% - ${pct}%) 0, 100% 0, 100% 100%, calc(100% - ${pct}%) 100%)`;
  }
  if (split === "horizontal") return `polygon(0 0, 100% 0, 100% ${pct}%, 0 ${pct}%)`;
  if (split === "slash") {
    /* The edge leans more as the night grows, so no sliver shows at noon. */
    const slant = Number((p * 40).toFixed(3));
    return `polygon(0 0, calc(${pct}% + ${slant}%) 0, ${pct}% 100%, 0 100%)`;
  }
  return `polygon(0 0, ${pct}% 0, ${pct}% 100%, 0 100%)`;
}

function nightBlendActive(wallpaper = appliedWallpaper) {
  return Boolean(wallpaper
    && wallpaper.nightDataUrl
    && wallpaper.nightBlend
    && nightWallpaperEnabled()
    && performanceFeature("blendWallpaper"));
}

let nightSurfaceKey = "";
/* Whether the last sync was blending, so leaving (or entering) the blend can
   fade instead of snapping a half-covered layer to the whole screen. */
let nightBlendShown = false;

/* The night layer turns transparently off and back on over the day image, so
   a change of state reads as the two pictures crossfading. */
function crossfadeNightLayer(layer) {
  if (!layer) return;
  layer.style.transition = "none";
  layer.style.opacity = "0";
  void layer.offsetWidth;
  layer.style.transition = "";
  layer.style.opacity = "";
}

function resetNightLayer(layer) {
  if (!layer) return;
  layer.classList.remove("is-night", "is-blended");
  layer.style.clipPath = "";
}

function syncNightWallpaper() {
  const surface = document.querySelector("#wallpaper-night-surface");
  const video = document.querySelector("#wallpaper-night-video");
  if (!surface) return;
  const wallpaper = appliedWallpaper;
  const night = nightWallpaperEnabled() ? wallpaperNightVariant(wallpaper) : null;
  if (!night) {
    resetNightLayer(surface);
    resetNightLayer(video);
    if (video) { video.pause(); video.hidden = true; }
    nightSurfaceKey = "";
    nightBlendShown = false;
    return;
  }
  const isVideoNight = night.type === "video";
  const layer = isVideoNight ? video : surface;
  if (!layer) return;
  /* Laying the layer out costs a fit; the clock only moves the clip. */
  const key = `${wallpaper.id}|${wallpaper.rotation}|${wallpaper.zoom}|${wallpaper.panX}|${wallpaper.panY}|${night.type}|${wallpaper.nightDataUrl.length}`;
  if (key !== nightSurfaceKey) {
    const scene = document.querySelector(".scene");
    if (isVideoNight) {
      resetNightLayer(surface);
      video.hidden = false;
      if (video.getAttribute("src") !== night.dataUrl) video.src = night.dataUrl;
      if (scene) fitWallpaperSurface(video, scene, night);
    } else {
      if (video) {
        resetNightLayer(video);
        video.pause();
        video.hidden = true;
      }
      setWallpaperImage(surface, night);
      if (scene) fitWallpaperSurface(surface, scene, night);
    }
    nightSurfaceKey = key;
  }
  if (!isVideoNight) resetNightLayer(video);
  const blendNow = nightBlendActive(wallpaper);
  if (blendNow) {
    const progress = nightBlendProgress(Date.now(), wallpaper);
    layer.style.clipPath = nightSplitClip(progress, wallpaper.nightSplit || "vertical", nightBlendMirrored(Date.now(), wallpaper));
    layer.classList.add("is-blended");
    layer.classList.toggle("is-night", progress > 0.0005);
  } else {
    /* Without the blend there is no edge at all: the night image covers the
       screen whole and the two pictures crossfade through opacity. */
    layer.classList.remove("is-blended");
    layer.style.clipPath = "";
    layer.classList.toggle("is-night", isNightAtTheMoment());
  }
  /* A half-covered layer becoming a whole screen (or the other way round) is a
     different picture on the very same frame, so it fades back in from the day
     image instead of cutting. */
  if (blendNow !== nightBlendShown) {
    nightBlendShown = blendNow;
    crossfadeNightLayer(layer);
  }
  /* The clip only runs while its share is on screen. */
  if (isVideoNight) {
    if (layer.classList.contains("is-night")) {
      if (video.paused) video.play().catch(() => {});
    } else {
      video.pause();
    }
  }
}

/* The plain swap only needs a minute-by-minute look; the blend moves its edge
   with the clock, so it is redrawn every second while it is on screen. */
window.setInterval(syncNightWallpaper, 60 * 1000);
window.setInterval(() => {
  if (document.visibilityState === "hidden") return;
  if (nightBlendActive()) syncNightWallpaper();
}, 1000);

/* The editor's split follows the same clock while the editor is open. */
window.setInterval(() => {
  if (!editingWallpaper || !editingWallpaper.nightBlend || !editingWallpaper.nightDataUrl) return;
  const clip = nightSplitClip(nightBlendProgress(Date.now(), editingWallpaper), editingWallpaper.nightSplit || "vertical", nightBlendMirrored(Date.now(), editingWallpaper));
  for (const selector of ["#wallpaper-preview-night", "#wallpaper-preview-night-video"]) {
    const layer = document.querySelector(selector);
    if (!layer || layer.hidden) continue;
    layer.style.clipPath = clip;
  }
}, 1000);

/* Theme cards and wallpaper cards show the same split the page is showing, so
   the library answers "what will this look like now?" without opening a card. */
window.setInterval(() => {
  if (document.visibilityState === "hidden") return;
  if (!wallpaperDialog || !wallpaperDialog.open) return;
  syncLibraryNightSplits();
}, 1000);

/* The editor's night copy fades in and out like the page's does, so flipping
   Day & night together shows the same crossfade the new tab will run. */
let previewNightFadeToken = 0;

function showPreviewNightLayer(element) {
  if (!element) return;
  delete element.dataset.fadingOut;
  if (!element.hidden) {
    element.style.opacity = "";
    return;
  }
  element.hidden = false;
  element.style.transition = "none";
  element.style.opacity = "0";
  void element.offsetWidth;
  element.style.transition = "";
  element.style.opacity = "";
}

function hidePreviewNightLayer(element, onHidden) {
  if (!element || element.hidden) {
    if (onHidden) onHidden();
    return;
  }
  const token = String(++previewNightFadeToken);
  element.dataset.fadingOut = token;
  element.style.transition = "opacity .5s ease";
  element.style.opacity = "0";
  window.setTimeout(() => {
    if (element.dataset.fadingOut !== token) return;
    element.hidden = true;
    element.style.transition = "";
    element.style.opacity = "";
    element.style.clipPath = "";
    element.style.backgroundImage = "";
    delete element.dataset.fadingOut;
    if (onHidden) onHidden();
  }, 520);
}

/* The night copy inside the editor's preview frame: the same split the new tab
   will show, so the cut can be judged before applying. */
function updateWallpaperPreviewNight() {
  const layer = document.querySelector("#wallpaper-preview-night");
  const video = document.querySelector("#wallpaper-preview-night-video");
  if (!layer) return;
  const blending = Boolean(editingWallpaper
    && editingWallpaper.nightDataUrl
    && editingWallpaper.nightBlend
    && !wallpaperNightPreview);
  if (!blending) {
    hidePreviewNightLayer(layer);
    if (video) {
      hidePreviewNightLayer(video, () => {
        video.pause();
        resetNightLayer(video);
      });
    }
    return;
  }
  const nightVariant = wallpaperNightVariant(editingWallpaper);
  const clip = nightSplitClip(nightBlendProgress(Date.now(), editingWallpaper), editingWallpaper.nightSplit || "vertical", nightBlendMirrored(Date.now(), editingWallpaper));
  if (nightVariant.type === "video") {
    if (!video) return;
    hidePreviewNightLayer(layer);
    video.classList.add("is-night");
    if (video.getAttribute("src") !== nightVariant.dataUrl) video.src = nightVariant.dataUrl;
    showPreviewNightLayer(video);
    video.style.clipPath = clip;
    video.play().catch(() => {});
    return;
  }
  hidePreviewNightLayer(video);
  layer.style.backgroundImage = wallpaperImageUrl(nightVariant);
  layer.style.clipPath = clip;
  showPreviewNightLayer(layer);
  syncPreviewNightPan(layer, nightVariant);
}

/* The page lays the night image out with the wallpaper's own pan offsets; a
   plain `cover` centre crop in the preview would disagree as soon as the pan
   is moved, so the preview copies the same positioning. */
function syncPreviewNightPan(layer, nightVariant) {
  const apply = () => applyWallpaperPan(layer, nightVariant, { width: layer.offsetWidth, height: layer.offsetHeight });
  apply();
  const raw = wallpaperImageRawUrl(nightVariant);
  if (!raw) return;
  getWallpaperImageSize(raw).then(apply).catch(() => {});
}

const nightWallpaperToggle = document.querySelector("#wallpaper-night-toggle");

function syncNightWallpaperToggle() {
  if (!nightWallpaperToggle) return;
  nightWallpaperToggle.checked = nightWallpaperEnabled();
}

if (nightWallpaperToggle) {
  syncNightWallpaperToggle();
  nightWallpaperToggle.addEventListener("change", () => {
    setNightWallpaperEnabled(nightWallpaperToggle.checked);
  });
}

/* A folder sync or a restore can write the stored value from another tab; the
   switch follows the store instead of waiting for a reload. This tab's own
   writes do not fire the event, so the sync paths call the same function. */
window.addEventListener("storage", (event) => {
  if (event.key !== null && event.key !== nightWallpaperStorageKey) return;
  syncNightWallpaperToggle();
  syncNightWallpaper();
});

function applyWallpaperToPage(wallpaper) {
  const scene = document.querySelector(".scene");
  const surface = document.querySelector("#wallpaper-surface");
  const video = document.querySelector("#wallpaper-video");
  appliedWallpaper = wallpaper;
  wallpaperHiddenGifStill = false;
  syncNightWallpaper();

  if (wallpaper.type === 'video') {
    const live = performanceFeature("videoWallpaper");
    surface.style.backgroundImage = 'none';
    if (video.src !== wallpaper.dataUrl) {
      video.src = wallpaper.dataUrl;
      video.hidden = false;
      if (!live) pauseVideoOnFrame(video);
      else if (document.visibilityState === "hidden" && pauseMediaEnabled()) video.pause();
      else video.play().catch(e => console.error("Video autoplay failed:", e));
      /* The first frame that actually plays is the still image the theme
         previews show — a paused video on frame zero has nothing to draw yet. */
      const grabPoster = () => {
        if (videoPosterCache.src === video.src && videoPosterCache.url) return;
        if (video.currentTime < 0.05) return;
        if (captureVideoWallpaperPoster(video)) syncThemePreviews();
      };
      video.addEventListener("timeupdate", grabPoster);
      video.addEventListener("seeked", grabPoster);
      /* Autoplay can be held back (a background tab, a power-saving pause), but
         a paused video still decodes a frame when it is seeked, so stepping a
         fraction into the clip gives the previews something to draw straight
         away rather than waiting for playback. */
      const nudgeForPoster = () => {
        if (video.currentTime >= 0.05) return;
        try {
          video.currentTime = Number.isFinite(video.duration) && video.duration > 0
            ? Math.min(0.2, video.duration / 2)
            : 0.2;
        } catch (error) {
          console.error("Couldn't step into the wallpaper video:", error);
        }
      };
      if (video.readyState >= 2) nudgeForPoster();
      else video.addEventListener("loadeddata", nudgeForPoster, { once: true });
    }
    // Pinned off keeps the video element visible on one decoded frame: the
    // wallpaper still shows, while no frames are decoded in the background.
    if (!live) pauseVideoOnFrame(video);
    fitWallpaperSurface(video, scene, wallpaper);
  } else {
    video.hidden = true;
    video.pause();
    video.src = "";
    surface.style.backgroundImage = wallpaperImageUrl(wallpaper);
    if (wallpaperMotionPaused && isGifSource(wallpaperFileUrl(wallpaper))) setGifStillBackground(surface, wallpaperFileUrl(wallpaper));
    fitWallpaperSurface(surface, scene, wallpaper);
  }

  scene.style.filter = `brightness(${wallpaper.brightness / 100})`;
  syncUltraWallpaperMotion();
  if (wallpaper.type !== "video") syncGifWallpaperForHiddenTab();
}

/* A live wallpaper has no business decoding while nobody can see it: the video
   pauses when the tab is switched away from or the window is minimised, and
   picks up again when the new tab comes back. */
function syncWallpaperVideoPlayback() {
  const hidden = document.visibilityState === "hidden";
  const liveWallpaper = performanceFeature("videoWallpaper");
  const livePreview = performanceFeature("videoPreviews");
  for (const element of [document.querySelector("#wallpaper-video"), document.querySelector("#wallpaper-preview-video")]) {
    if (!element || element.hidden || !element.src) continue;
    // A performance level can pin a clip to its still frame even while the
    // tab is in front; the poster stays, only the decoding stops.
    if (element.id === "wallpaper-video" && !liveWallpaper) {
      if (!element.paused) element.pause();
      continue;
    }
    if (element.id === "wallpaper-preview-video" && !livePreview) {
      if (!element.paused) element.pause();
      continue;
    }
    if (hidden && pauseMediaEnabled()) {
      if (!element.paused) element.pause();
    } else if (element.paused) {
      element.play().catch(() => {});
    }
  }
}

document.addEventListener("visibilitychange", syncWallpaperVideoPlayback);
/* Windows that sit behind another app but are still painted do not always
   report themselves hidden, so a minimised window is caught here too. */
document.addEventListener("resume", syncWallpaperVideoPlayback);
window.addEventListener("focus", syncWallpaperVideoPlayback);

function renderWallpaperGrid() {
  if (!systemWallpaperGrid || !userWallpaperGrid) return;
  systemWallpaperGrid.replaceChildren();
  userWallpaperGrid.replaceChildren();

  const orderedSystemWallpapers = orderWallpapers(
    systemWallpaperPresets.map((preset) =>
      savedWallpapers.find((wallpaper) => wallpaper.id === preset.id) || preset),
    systemWallpaperOrder
  );
  const uploadedWallpapers = orderWallpapers(
    savedWallpapers.filter((wallpaper) => !wallpaper.isBuiltin),
    userWallpaperOrder
  );
  orderedSystemWallpapers.forEach((wallpaper) => {
    const card = createWallpaperCard(wallpaper, "system");
    systemWallpaperGrid.append(card);
    if (wallpaperCardObserver) wallpaperCardObserver.observe(card);
  });
  uploadedWallpapers.forEach((wallpaper) => {
    const card = createWallpaperCard(wallpaper, "user");
    userWallpaperGrid.append(card);
    if (wallpaperCardObserver) wallpaperCardObserver.observe(card);
  });
  if (uploadedWallpapers.length === 0) {
    const emptyState = document.createElement("p");
    emptyState.className = "wallpaper-empty";
    emptyState.textContent = "No wallpapers yet. Upload an image or video to get started.";
    userWallpaperGrid.append(emptyState);
  }
  syncWallpaperLibraryPreviews();
  syncLibraryNightSplits();
}

/* Live cards are the one place the page decodes several clips at once, so
   they only run while the wallpaper tab is actually on screen. Everything
   else keeps its paused poster, and a GIF's <img> loses its source so the
   animation stops instead of looping behind another panel. */
/* The library gate above is per tab; this one is per card. A long library used
   to start every clip in it as soon as the wallpaper panel was visible — a
   dozen decoders for cards scrolled out of sight. */
const visibleWallpaperCards = new WeakSet();
const wallpaperCardObserver = typeof IntersectionObserver === "function"
  ? new IntersectionObserver((entries) => {
    let changed = false;
    for (const entry of entries) {
      if (entry.isIntersecting) {
        if (!visibleWallpaperCards.has(entry.target)) changed = true;
        visibleWallpaperCards.add(entry.target);
      } else if (visibleWallpaperCards.delete(entry.target)) {
        changed = true;
      }
    }
    if (changed) syncWallpaperLibraryPreviews();
  }, { rootMargin: "160px" })
  : null;

function wallpaperCardOnScreen(element) {
  if (!wallpaperCardObserver) return true;
  const card = element.closest(".wallpaper-card");
  return !card || visibleWallpaperCards.has(card);
}

function syncWallpaperLibraryPreviews() {
  const live = performanceFeature("libraryVideo")
    && !(pauseMediaEnabled() && document.visibilityState === "hidden")
    && Boolean(wallpaperDialog && wallpaperDialog.open && wallpaperLibrary && !wallpaperLibrary.hidden);
  for (const cardVideo of document.querySelectorAll(".wallpaper-card-video")) {
    if (live && wallpaperCardOnScreen(cardVideo)) {
      if (cardVideo.paused) cardVideo.play().catch(() => {});
    } else if (!cardVideo.paused) {
      cardVideo.pause();
    }
  }
  for (const cardGif of document.querySelectorAll(".wallpaper-card-gif")) {
    if (live && wallpaperCardOnScreen(cardGif)) {
      if (cardGif.getAttribute("src") !== cardGif.dataset.src) cardGif.src = cardGif.dataset.src;
    } else if (cardGif.hasAttribute("src")) {
      cardGif.removeAttribute("src");
    }
  }
}

if (wallpaperLibrary) {
  new MutationObserver(() => syncWallpaperLibraryPreviews())
    .observe(wallpaperLibrary, { attributes: true, attributeFilter: ["hidden"] });
}

function orderWallpapers(wallpapers, order) {
  const byId = new Map(wallpapers.map((wallpaper) => [wallpaper.id, wallpaper]));
  const sorted = order.map((id) => byId.get(id)).filter(Boolean);
  const orderedIds = new Set(sorted.map((wallpaper) => wallpaper.id));
  return [...sorted, ...wallpapers.filter((wallpaper) => !orderedIds.has(wallpaper.id))];
}

// ---- New tab wallpaper rotation ----

function getAllWallpapers() {
  const systemWallpapers = orderWallpapers(
    systemWallpaperPresets.map((preset) =>
      savedWallpapers.find((wallpaper) => wallpaper.id === preset.id) || preset),
    systemWallpaperOrder
  );
  const userWallpapers = orderWallpapers(
    savedWallpapers.filter((wallpaper) => !wallpaper.isBuiltin),
    userWallpaperOrder
  );
  return [...systemWallpapers, ...userWallpapers];
}

function getRotationPool() {
  const available = getAllWallpapers();
  const availableIds = new Set(available.map((wallpaper) => wallpaper.id));
  rotationWallpaperIds = rotationWallpaperIds.filter((id) => availableIds.has(id));
  return rotationWallpaperIds
    .map((id) => available.find((wallpaper) => wallpaper.id === id))
    .filter(Boolean);
}

function setRotationWallpaperImage(element, wallpaper) {
  const raw = wallpaper.type === "video" ? "" : wallpaperFileUrl(wallpaper);
  const still = isGifSource(raw);
  element.style.backgroundImage = wallpaper.type === "video" || still ? "none" : wallpaperImageUrl(wallpaper);
  element.style.backgroundSize = "cover";
  element.style.backgroundPosition = "center";
  element.style.backgroundRepeat = "no-repeat";
  if (wallpaper.type === "video") setVideoStillBackground(element, wallpaper.dataUrl);
  else if (still) setGifStillBackground(element, raw);
}

function renderRotationList() {
  if (!rotationList || !rotationEmptyMessage) return;
  if (rotationToggle) rotationToggle.checked = rotationEnabled;
  const pool = getRotationPool();
  rotationList.replaceChildren();
  const isEmpty = pool.length === 0;
  rotationEmptyMessage.hidden = !isEmpty;
  rotationList.hidden = isEmpty;
  if (isEmpty) return;

  for (const wallpaper of pool) {
    const chip = document.createElement("div");
    chip.className = "rotation-item";

    const thumb = document.createElement("span");
    thumb.className = "rotation-item-thumb";
    setRotationWallpaperImage(thumb, wallpaper);
    chip.append(thumb);

    const name = document.createElement("span");
    name.className = "rotation-item-name";
    name.textContent = wallpaper.name;
    chip.append(name);

    const removeButton = document.createElement("button");
    removeButton.className = "rotation-item-remove";
    removeButton.type = "button";
    removeButton.textContent = "×";
    removeButton.title = `Remove ${wallpaper.name} from rotation`;
    removeButton.setAttribute("aria-label", removeButton.title);
    removeButton.addEventListener("click", async () => {
      rotationWallpaperIds = rotationWallpaperIds.filter((id) => id !== wallpaper.id);
      try {
        await saveWallpaperRotation();
        renderRotationList();
        renderRotationPickerGrid();
        showWallpaperNotice(`${wallpaper.name} removed from rotation.`);
      } catch (error) {
        showWallpaperNotice(`Couldn't update the rotation list: ${error.message}`);
      }
    });
    chip.append(removeButton);

    rotationList.append(chip);
  }
}

function renderRotationPickerGrid() {
  if (!rotationPickerGrid) return;
  const available = getAllWallpapers();
  const selected = new Set(getRotationPool().map((wallpaper) => wallpaper.id));
  rotationPickerGrid.replaceChildren();

  if (rotationPickerEmpty) rotationPickerEmpty.hidden = available.length > 0;

  for (const wallpaper of available) {
    const option = document.createElement("label");
    option.className = "rotation-option";
    option.title = wallpaper.name;

    const input = document.createElement("input");
    input.type = "checkbox";
    input.value = wallpaper.id;
    input.checked = selected.has(wallpaper.id);
    option.classList.toggle("is-selected", input.checked);
    input.addEventListener("change", () => {
      option.classList.toggle("is-selected", input.checked);
    });

    const thumb = document.createElement("span");
    thumb.className = "rotation-option-preview";
    setRotationWallpaperImage(thumb, wallpaper);

    const name = document.createElement("span");
    name.className = "rotation-option-name";
    name.textContent = wallpaper.name;

    option.append(input, thumb, name);
    rotationPickerGrid.append(option);
  }
}

function pickRotationWallpaper() {
  // A created list wins. With no list, every stored wallpaper — system and
  // the user's own, videos included — is fair game for the random pick.
  const listPool = getRotationPool();
  const pool = listPool.length > 0 ? listPool : getAllWallpapers();
  if (pool.length === 0) return null;
  const choices = pool.length > 1
    ? pool.filter((wallpaper) => wallpaper.id !== rotationLastWallpaperId)
    : pool;
  return choices[Math.floor(Math.random() * choices.length)];
}

function applyRandomRotationWallpaper() {
  const wallpaper = pickRotationWallpaper();
  if (!wallpaper) return null;
  rotationLastWallpaperId = wallpaper.id;
  applyWallpaperToPage(wallpaper);
  return wallpaper;
}

/* ---- A wallpaper per weekday --------------------------------------------
   Each wallpaper can be tied to one day of the week (or none). A day belongs
   to one wallpaper only, and on that day the wallpaper is applied by itself
   once — at the first new tab of the day, or at midnight while one is open. */
const WEEKDAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const WEEKDAY_STORAGE_KEY = "stillroom-wallpaper-weekdays";
const WEEKDAY_APPLIED_KEY = "stillroom-wallpaper-weekday-applied";

function readWeekdayAssignments() {
  const empty = [null, null, null, null, null, null, null];
  try {
    const parsed = JSON.parse(localStorage.getItem(WEEKDAY_STORAGE_KEY) || "[]");
    if (!Array.isArray(parsed)) return empty;
    return empty.map((_, day) => (typeof parsed[day] === "string" && parsed[day] ? parsed[day] : null));
  } catch (error) {
    return empty;
  }
}

function readWeekdayAppliedStamp() {
  try { return localStorage.getItem(WEEKDAY_APPLIED_KEY) || ""; } catch (error) { return ""; }
}

let weekdayAssignments = readWeekdayAssignments();
let weekdayAppliedStamp = readWeekdayAppliedStamp();

function saveWeekdayAssignments() {
  try { localStorage.setItem(WEEKDAY_STORAGE_KEY, JSON.stringify(weekdayAssignments)); } catch (error) {}
}

function weekdayOfWallpaper(wallpaperId) {
  const day = weekdayAssignments.indexOf(wallpaperId);
  return day === -1 ? null : day;
}

function wallpaperForWeekday(day) {
  const id = weekdayAssignments[day];
  return id ? getWallpaperById(id) : null;
}

function localDayStamp(date = new Date()) {
  return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
}

/* Applies today's wallpaper once per day. The stamp is kept so a manual pick
   later the same day is not overruled until the next day starts. */
async function applyWeekdayWallpaper({ force = false } = {}) {
  const stamp = localDayStamp();
  if (!force && weekdayAppliedStamp === stamp) return;
  weekdayAppliedStamp = stamp;
  try { localStorage.setItem(WEEKDAY_APPLIED_KEY, stamp); } catch (error) {}
  const today = new Date().getDay();
  const wallpaper = wallpaperForWeekday(today);
  if (!wallpaper || wallpaper.id === activeWallpaperId) return;
  activeWallpaperId = wallpaper.id;
  applyWallpaperToPage(wallpaper);
  saveWallpaperOrder().catch(() => {});
  showToast(`${WEEKDAY_NAMES[today]}: ${wallpaper.name} applied`);
}

async function setWallpaperWeekday(wallpaperId, day, { applyToday = true } = {}) {
  const wallpaper = getWallpaperById(wallpaperId);
  if (!wallpaper) return;
  /* A day holds one wallpaper, so assigning it here releases it elsewhere. */
  const next = weekdayAssignments.map((id) => (id === wallpaperId ? null : id));
  if (day !== null) next[day] = wallpaperId;
  weekdayAssignments = next;
  saveWeekdayAssignments();
  renderWallpaperGrid();
  syncWallpaperWeekdayControl();
  if (day === null) {
    showToast(`${wallpaper.name} is no longer tied to a day`);
    return;
  }
  showToast(`${wallpaper.name} applies every ${WEEKDAY_NAMES[day]}`);
  if (applyToday && day === new Date().getDay()) await applyWeekdayWallpaper({ force: true });
}

/* The weekly day lives in the wallpaper editor, beside the other wallpaper
   settings. A day another wallpaper holds stays in the list but is dimmed and
   cannot be picked. */
const wallpaperWeekdaySelect = document.querySelector("#wallpaper-weekday");
const wallpaperWeekdayValue = document.querySelector("#wallpaper-weekday-value");
/* The picker is a draft like the name and the image controls: Done or Apply
   keeps it, Cancel leaves the schedule exactly as it was. */
let wallpaperWeekdayDraft = null;

function syncWallpaperWeekdayControl() {
  if (!wallpaperWeekdaySelect) return;
  wallpaperWeekdaySelect.replaceChildren();
  if (!editingWallpaper) {
    wallpaperWeekdaySelect.disabled = true;
    wallpaperWeekdayDraft = null;
    return;
  }
  wallpaperWeekdaySelect.disabled = false;
  const assigned = wallpaperWeekdayDraft;
  const noDay = document.createElement("option");
  noDay.value = "";
  noDay.textContent = "No day";
  wallpaperWeekdaySelect.append(noDay);
  for (const day of [1, 2, 3, 4, 5, 6, 0]) {
    const option = document.createElement("option");
    option.value = String(day);
    const ownerId = weekdayAssignments[day];
    if (ownerId && ownerId !== editingWallpaper.id) {
      const owner = getWallpaperById(ownerId);
      option.disabled = true;
      option.textContent = `${WEEKDAY_NAMES[day]} (${owner ? owner.name : "taken"})`;
    } else {
      option.textContent = WEEKDAY_NAMES[day];
    }
    wallpaperWeekdaySelect.append(option);
  }
  wallpaperWeekdaySelect.value = assigned === null ? "" : String(assigned);
  wallpaperWeekdaySelect.classList.toggle("is-set", assigned !== null);
  if (wallpaperWeekdayValue) {
    wallpaperWeekdayValue.textContent = assigned === null ? "Not set" : WEEKDAY_NAMES[assigned];
  }
}

if (wallpaperWeekdaySelect) {
  wallpaperWeekdaySelect.addEventListener("change", () => {
    if (!editingWallpaper) return;
    wallpaperWeekdayDraft = wallpaperWeekdaySelect.value === "" ? null : Number(wallpaperWeekdaySelect.value);
    syncWallpaperWeekdayControl();
  });
}

/* Called by Done and Apply, not by the picker itself. Done keeps the editor's
   promise not to change the background, so it leaves today's wallpaper alone. */
async function commitWallpaperWeekday({ applyToday = true } = {}) {
  if (!editingWallpaper) return;
  if (wallpaperWeekdayDraft === weekdayOfWallpaper(editingWallpaper.id)) return;
  await setWallpaperWeekday(editingWallpaper.id, wallpaperWeekdayDraft, { applyToday });
}

/* The schedule is a stored setting, so an open tab follows the store: assigning
   a day in one new tab updates the cards here and, when today's wallpaper is
   the entry that changed, the page follows too. A restore clears and rewrites
   the whole store, which arrives here the same way. */
function syncWeekdayAssignmentsFromStore() {
  const next = readWeekdayAssignments();
  const today = new Date().getDay();
  const todayChanged = next[today] !== weekdayAssignments[today];
  weekdayAssignments = next;
  if (wallpaperDialog && wallpaperDialog.open) renderWallpaperGrid();
  if (editingWallpaper) syncWallpaperWeekdayControl();
  if (!todayChanged) return;
  const wallpaper = wallpaperForWeekday(today);
  if (!wallpaper || wallpaper.id === activeWallpaperId) return;
  activeWallpaperId = wallpaper.id;
  applyWallpaperToPage(wallpaper);
  showToast(`${WEEKDAY_NAMES[today]}: ${wallpaper.name} applied`);
}

window.addEventListener("storage", (event) => {
  if (event.key !== null && event.key !== WEEKDAY_STORAGE_KEY) return;
  syncWeekdayAssignmentsFromStore();
});

function createWallpaperCard(wallpaper, group) {
  const card = document.createElement("div");
  card.className = "wallpaper-card";
  card.dataset.wallpaperId = wallpaper.id;
  card.dataset.wallpaperGroup = group;
  const previewButton = document.createElement("button");
  previewButton.className = "wallpaper-card-preview";
  previewButton.type = "button";
  previewButton.setAttribute("aria-label", `Preview ${wallpaper.name}`);
  previewButton.addEventListener("click", () => openWallpaperEditor(wallpaper));

  const liveLibraryPreviews = performanceFeature("libraryVideo");
  if (wallpaper.type === "video") {
    /* The card shows a frame of the clip. A card rebuilt after the poster was
       captured reuses it instead of decoding the clip again. */
    const cachedPoster = videoCardPosterCache.get(wallpaper.id);
    if (cachedPoster) {
      previewButton.style.backgroundImage = `url("${cachedPoster}")`;
      previewButton.style.backgroundSize = "cover";
      previewButton.style.backgroundPosition = "center";
    } else {
      videoStillFrame(wallpaper.dataUrl).then((poster) => {
        if (!poster || !previewButton.isConnected) return;
        videoCardPosterCache.set(wallpaper.id, poster);
        previewButton.style.backgroundImage = `url("${poster}")`;
        previewButton.style.backgroundSize = "cover";
        previewButton.style.backgroundPosition = "center";
      });
    }
    /* At Very high the clip runs in the card itself, over the poster that
       stays underneath as the fallback and paused frame. */
    if (liveLibraryPreviews) {
      const cardVideo = document.createElement("video");
      cardVideo.className = "wallpaper-card-video";
      cardVideo.muted = true;
      cardVideo.loop = true;
      cardVideo.playsInline = true;
      cardVideo.preload = "metadata";
      cardVideo.src = wallpaper.dataUrl;
      cardVideo.setAttribute("aria-hidden", "true");
      previewButton.append(cardVideo);
    }
  } else if (isGifSource(wallpaperFileUrl(wallpaper))) {
    /* A GIF card shows its first frame until Very high turns the film on. */
    setGifStillBackground(previewButton, wallpaperFileUrl(wallpaper));
    if (liveLibraryPreviews) {
      const cardGif = document.createElement("img");
      cardGif.className = "wallpaper-card-gif";
      cardGif.alt = "";
      cardGif.setAttribute("aria-hidden", "true");
      cardGif.dataset.src = wallpaperFileUrl(wallpaper);
      previewButton.append(cardGif);
    }
  } else {
    setWallpaperImage(previewButton, wallpaper);
  }

  /* A blended pair shows its live split right in the card, so the library
     answers "what does this look like now?" without opening it. */
  if (wallpaper.nightDataUrl) {
    const nightSplit = document.createElement("span");
    nightSplit.className = "wallpaper-card-night-split";
    nightSplit.setAttribute("aria-hidden", "true");
    previewButton.append(nightSplit);
  }

  const label = document.createElement("span");
  label.className = "wallpaper-card-label";
  label.textContent = wallpaper.name;
  previewButton.append(label);

  const assignedDay = weekdayOfWallpaper(wallpaper.id);
  const badges = document.createElement("span");
  badges.className = "wallpaper-card-badges";
  if (wallpaper.id === defaultWallpaperId) {
    const badge = document.createElement("span");
    badge.className = "wallpaper-card-badge";
    badge.textContent = "Default";
    badges.append(badge);
  }
  if (assignedDay !== null) {
    const dayBadge = document.createElement("span");
    dayBadge.className = "wallpaper-card-badge is-day";
    dayBadge.textContent = WEEKDAY_NAMES[assignedDay];
    badges.append(dayBadge);
  }
  /* A pair gets its own tag next to the weekday one: the badges share one
     wrapping row, so a card carrying both shows both and neither covers the
     other. */
  if (wallpaper.nightDataUrl) {
    const nightBadge = document.createElement("span");
    nightBadge.className = "wallpaper-card-badge is-night";
    nightBadge.textContent = wallpaper.nightBlend ? "Day & night" : "Night";
    nightBadge.title = wallpaper.nightBlend
      ? `${wallpaper.name} blends its day and night images`
      : `${wallpaper.name} has a night version`;
    badges.append(nightBadge);
  }
  if (badges.childElementCount) previewButton.append(badges);

  card.append(previewButton);

  const reorderButton = document.createElement("button");
  reorderButton.className = "wallpaper-reorder";
  reorderButton.type = "button";
  reorderButton.title = "Hold & drag to reposition or click to move first.";
  reorderButton.setAttribute("aria-label", `${wallpaper.name}. ${reorderButton.title}`);
  reorderButton.innerHTML = `
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M18 11V6a2 2 0 0 0-4 0v5"/><path d="M14 10V4a2 2 0 0 0-4 0v6"/><path d="M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>
    </svg>`;
  reorderButton.addEventListener("click", (event) => {
    event.stopPropagation();
    if (suppressReorderClick) {
      suppressReorderClick = false;
      return;
    }
    moveWallpaper(wallpaper.id, group, 0);
  });
  reorderButton.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
    event.preventDefault();
    const currentOrder = getWallpaperOrder(group);
    const currentIndex = currentOrder.indexOf(wallpaper.id);
    const nextIndex = Math.max(0, currentIndex + (event.key === "ArrowUp" ? -1 : 2));
    moveWallpaper(wallpaper.id, group, nextIndex);
  });
  reorderButton.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    event.preventDefault();
    draggedWallpaper = {
      id: wallpaper.id,
      group,
      card,
      grid: card.parentElement,
      dialog: wallpaperDialog,
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      bounds: card.getBoundingClientRect(),
      moved: false
    };
    draggedWallpaper.offsetX = event.clientX - draggedWallpaper.bounds.left;
    draggedWallpaper.offsetY = event.clientY - draggedWallpaper.bounds.top;
  });
  card.append(reorderButton);
  return card;
}

window.addEventListener("pointermove", (event) => {
  const drag = draggedWallpaper;
  if (!drag || drag.pointerId !== event.pointerId) return;
  if (!drag.moved && Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) < 5) return;
  drag.pointerX = event.clientX;
  drag.pointerY = event.clientY;

  if (!drag.moved) {
    drag.moved = true;
    suppressReorderClick = true;
    const dialogBounds = drag.dialog.getBoundingClientRect();
    drag.originX = dialogBounds.left + drag.dialog.clientLeft;
    drag.originY = dialogBounds.top + drag.dialog.clientTop;
    drag.placeholder = document.createElement("div");
    drag.placeholder.className = "wallpaper-card-placeholder";
    drag.card.replaceWith(drag.placeholder);
    drag.card.classList.add("is-dragging");
    drag.grid.classList.add("is-reordering");
    Object.assign(drag.card.style, {
      position: "fixed",
      left: "0",
      top: "0",
      transform: `translate3d(${drag.bounds.left - drag.originX}px, ${drag.bounds.top - drag.originY}px, 0)`,
      width: `${drag.bounds.width}px`,
      height: `${drag.bounds.height}px`,
      margin: "0",
      zIndex: "1000",
      pointerEvents: "none"
    });
    drag.dialog.append(drag.card);
    measureReorderGrid(drag);
  }

  scheduleReorderDragFrame(drag);
});

window.addEventListener("pointerup", async (event) => {
  const drag = draggedWallpaper;
  if (!drag || drag.pointerId !== event.pointerId) return;
  draggedWallpaper = null;
  if (drag.frame) {
    window.cancelAnimationFrame(drag.frame);
    drag.frame = 0;
  }
  /* Land the final pointer sample before the drag classes come off: a frame
     may still be waiting, and the drop must match where the pointer let go. */
  if (drag.moved) {
    drag.pointerX = event.clientX;
    drag.pointerY = event.clientY;
    paintReorderDrag(drag);
  }
  drag.card.classList.remove("is-dragging");
  drag.grid.classList.remove("is-reordering");
  if (!drag.moved) return;

  const destination = drag.placeholder.getBoundingClientRect();
  const dialogBounds = drag.dialog.getBoundingClientRect();
  const dragOriginX = dialogBounds.left + drag.dialog.clientLeft;
  const dragOriginY = dialogBounds.top + drag.dialog.clientTop;
  const settleAnimation = drag.card.animate([
    { transform: drag.card.style.transform },
    { transform: `translate3d(${destination.left - dragOriginX}px, ${destination.top - dragOriginY}px, 0)` }
  ], { duration: 240, easing: "cubic-bezier(.2,.75,.25,1)" });
  /* Glide into the slot, but never let a stalled or cancelled animation
     strand the card outside the grid — the timeout guarantees the drop. */
  await Promise.race([
    settleAnimation.finished.catch(() => {}),
    new Promise((resolve) => window.setTimeout(resolve, 320))
  ]);
  drag.placeholder.replaceWith(drag.card);
  drag.card.style.cssText = "";
  const previousOrder = [...getWallpaperOrder(drag.group)];
  const nextOrder = [...drag.grid.children]
    .filter((item) => item.classList.contains("wallpaper-card"))
    .map((item) => item.dataset.wallpaperId);
  if (drag.group === "system") systemWallpaperOrder = nextOrder;
  else userWallpaperOrder = nextOrder;
  window.setTimeout(() => { suppressReorderClick = false; }, 250);
  try {
    await saveWallpaperOrder();
  } catch (error) {
    if (drag.group === "system") systemWallpaperOrder = previousOrder;
    else userWallpaperOrder = previousOrder;
    renderWallpaperGrid();
    showToast(`Couldn't save wallpaper order: ${error.message}`);
  }
});

window.addEventListener("pointercancel", (event) => {
  if (!draggedWallpaper || draggedWallpaper.pointerId !== event.pointerId) return;
  const drag = draggedWallpaper;
  draggedWallpaper = null;
  if (drag.frame) {
    window.cancelAnimationFrame(drag.frame);
    drag.frame = 0;
  }
  drag.grid.classList.remove("is-reordering");
  suppressReorderClick = false;
  if (drag.moved) {
    drag.placeholder.replaceWith(drag.card);
    drag.card.classList.remove("is-dragging");
    drag.card.style.cssText = "";
    renderWallpaperGrid();
  }
});



/* ---------- shared hold-and-drag reorder helpers --------------------------
   Wallpapers and themes both reorder with a hold-and-drag hand. Pointer moves
   can arrive several times per frame, so a move only stores the point and
   asks for one animation frame. That frame moves the floating card and swaps
   the placeholder from measurements cached when the drag began, so nothing
   makes the browser lay out the page again on every pointer sample. */

function measureReorderGrid(drag) {
  const grid = drag.grid;
  const style = window.getComputedStyle(grid);
  const bounds = grid.getBoundingClientRect();
  const columns = Math.max(1, style.gridTemplateColumns.split(" ").filter(Boolean).length);
  const columnGap = Number.parseFloat(style.columnGap) || 0;
  const rowGap = Number.parseFloat(style.rowGap) || 0;
  const paddingLeft = Number.parseFloat(style.paddingLeft) || 0;
  const paddingTop = Number.parseFloat(style.paddingTop) || 0;
  const cellWidth = drag.bounds.width || 1;
  const cellHeight = drag.bounds.height || 1;
  const children = [...grid.children];
  const rowCount = Math.max(1, Math.ceil(children.length / columns));
  const rowHeights = new Array(rowCount).fill(0);
  children.forEach((item, index) => {
    const row = Math.floor(index / columns);
    const height = item === drag.placeholder ? cellHeight : item.getBoundingClientRect().height;
    if (height > rowHeights[row]) rowHeights[row] = height;
  });
  const rowTops = [];
  let top = 0;
  for (let row = 0; row < rowCount; row += 1) {
    rowTops.push(top);
    const height = rowHeights[row] || cellHeight;
    rowHeights[row] = height;
    top += height + rowGap;
  }
  drag.metrics = {
    columns,
    columnGap,
    rowGap,
    cellWidth,
    rowTops,
    rowHeights,
    contentLeft: bounds.left + grid.clientLeft + paddingLeft,
    contentTop: bounds.top + grid.clientTop + paddingTop
  };
  drag.metricsDirty = false;
}

function reorderSlotOffset(metrics, index) {
  const row = Math.floor(index / metrics.columns);
  return {
    x: (index % metrics.columns) * (metrics.cellWidth + metrics.columnGap),
    y: metrics.rowTops[row] || 0
  };
}

/* Slide the cards a swap displaced from their old slot to their new one.
   Every cell starts out the same size, so the offset comes from the cached
   slot positions instead of reading each card's box after the DOM change. */
function repositionReorderPlaceholder(drag) {
  const grid = drag.grid;
  const metrics = drag.metrics;
  if (!metrics) return;
  const children = [...grid.children];
  const placeholderIndex = children.indexOf(drag.placeholder);
  if (placeholderIndex === -1 || children.length < 2) return;

  /* The grid's own scroll offset is the one live measurement left: the
     browser already knows it without laying anything out. */
  const contentTop = metrics.contentTop - grid.scrollTop;
  const localX = drag.pointerX - metrics.contentLeft;
  const localY = drag.pointerY - contentTop;
  const column = Math.max(0, Math.min(metrics.columns - 1, Math.floor(localX / (metrics.cellWidth + metrics.columnGap))));
  let row = 0;
  while (row < metrics.rowTops.length - 1 && localY > metrics.rowTops[row] + metrics.rowHeights[row] + metrics.rowGap / 2) {
    row += 1;
  }
  const targetIndex = Math.min(children.length - 1, row * metrics.columns + column);
  if (placeholderIndex === targetIndex) return;

  const previousIndexes = new Map();
  children.forEach((item, index) => {
    if (item !== drag.placeholder) previousIndexes.set(item, index);
  });

  if (targetIndex < placeholderIndex) {
    grid.insertBefore(drag.placeholder, children[targetIndex]);
  } else {
    const targetCard = children[targetIndex];
    const targetNextCard = targetCard.nextElementSibling;
    grid.insertBefore(targetCard, drag.placeholder);
    grid.insertBefore(drag.placeholder, targetNextCard);
  }

  const nextChildren = [...grid.children];
  for (let index = 0; index < nextChildren.length; index += 1) {
    const item = nextChildren[index];
    if (item === drag.placeholder) continue;
    const before = previousIndexes.get(item);
    if (before === undefined || before === index) continue;
    const from = reorderSlotOffset(metrics, before);
    const to = reorderSlotOffset(metrics, index);
    const offsetX = from.x - to.x;
    const offsetY = from.y - to.y;
    if (!offsetX && !offsetY) continue;
    item.getAnimations().forEach((animation) => animation.cancel());
    item.animate(
      [
        { transform: `translate3d(${offsetX}px, ${offsetY}px, 0)` },
        { transform: "translate3d(0, 0, 0)" }
      ],
      { duration: wallpaperReorderAnimationDuration, easing: "cubic-bezier(.2,.75,.25,1)" }
    );
  }
}

/* One paint per frame: reposition the placeholder first (it is the only DOM
   write that can reflow), then move the floating card by transform. */
function paintReorderDrag(drag) {
  if (drag.metricsDirty || !drag.metrics) measureReorderGrid(drag);
  repositionReorderPlaceholder(drag);
  drag.card.style.transform = `translate3d(${drag.pointerX - drag.offsetX - drag.originX}px, ${drag.pointerY - drag.offsetY - drag.originY}px, 0)`;
}

function scheduleReorderDragFrame(drag) {
  if (drag.frame) return;
  drag.frame = window.requestAnimationFrame(() => {
    drag.frame = 0;
    if (!drag.moved) return;
    paintReorderDrag(drag);
  });
}

function getWallpaperOrder(group) {
  return group === "system" ? systemWallpaperOrder : userWallpaperOrder;
}

function captureWallpaperRects(grid) {
  const rects = new Map();
  if (!grid) return rects;
  for (const card of grid.children) {
    if (card.dataset.wallpaperId) rects.set(card.dataset.wallpaperId, card.getBoundingClientRect());
  }
  return rects;
}

/* renderWallpaperGrid() rebuilds every card, so after a click or key press
   the whole grid would jump. Glide each card from where it used to sit to
   its new slot instead — the same shuffle feel as hold-and-drag. */
function animateWallpaperReorder(grid, previousRects) {
  if (!grid || !previousRects) return;
  for (const card of grid.children) {
    const previous = previousRects.get(card.dataset.wallpaperId);
    if (!previous) continue;
    const current = card.getBoundingClientRect();
    const offsetX = previous.left - current.left;
    const offsetY = previous.top - current.top;
    if (!offsetX && !offsetY) continue;
    card.getAnimations().forEach((animation) => animation.cancel());
    card.animate(
      [
        { transform: `translate3d(${offsetX}px, ${offsetY}px, 0)` },
        { transform: "translate3d(0, 0, 0)" }
      ],
      { duration: wallpaperReorderAnimationDuration, easing: "cubic-bezier(.2,.75,.25,1)" }
    );
  }
}

async function moveWallpaper(id, group, targetIndex) {
  const previousOrder = [...getWallpaperOrder(group)];
  const order = [...previousOrder];
  const currentIndex = order.indexOf(id);
  if (currentIndex === -1) return;
  order.splice(currentIndex, 1);
  const finalIndex = Math.max(0, Math.min(
    currentIndex < targetIndex ? targetIndex - 1 : targetIndex,
    order.length
  ));
  order.splice(finalIndex, 0, id);
  if (group === "system") systemWallpaperOrder = order;
  else userWallpaperOrder = order;

  /* Slide the existing card to its new slot instead of re-rendering the
     grid — a rebuild recreates every card, which reloads all images (the
     visible "refresh") and makes the move lag on large wallpapers. Keeping
     the elements means nothing reloads; the FLIP pass glides everything. */
  const grid = group === "system" ? systemWallpaperGrid : userWallpaperGrid;
  const card = grid ? grid.querySelector(`[data-wallpaper-id="${CSS.escape(id)}"]`) : null;

  try {
    await saveWallpaperOrder();
    if (!card || !card.isConnected || !grid) {
      // Something else rebuilt the grid meanwhile — fall back to a full render.
      renderWallpaperGrid();
      return;
    }
    const previousRects = captureWallpaperRects(grid);
    const domCards = [...grid.children].filter((item) => item.dataset.wallpaperId);
    const fromIndex = domCards.indexOf(card);
    const toIndex = Math.max(0, Math.min(finalIndex, domCards.length - 1));
    if (toIndex < fromIndex) {
      grid.insertBefore(card, domCards[toIndex]);
    } else if (toIndex > fromIndex) {
      grid.insertBefore(card, domCards[toIndex].nextElementSibling);
    }
    animateWallpaperReorder(grid, previousRects);
  } catch (error) {
    if (group === "system") systemWallpaperOrder = previousOrder;
    else userWallpaperOrder = previousOrder;
    renderWallpaperGrid();
    showToast(`Couldn't save wallpaper order: ${error.message}`);
  }
}

/* The preview frame must have the same shape as the screen, or the crop you
   pick here — and which direction you can pan — won't match what applies on
   the new tab. Match the window's aspect ratio (height-capped so the dialog
   stays usable); a narrower preview centres itself. */
function sizeWallpaperPreview() {
  const preview = document.querySelector("#wallpaper-preview");
  if (!preview) return;
  const previousWidth = preview.style.width;
  preview.style.width = ""; // measure the full dialog width first
  const available = preview.offsetWidth;
  preview.style.width = previousWidth;
  if (!available) return;
  const ratio = Math.max(0.2, (window.innerWidth || 16) / Math.max(1, window.innerHeight || 9));
  let width = available;
  let height = Math.round(width / ratio);
  const maxHeight = Math.min(380, Math.round((window.innerHeight || 900) * 0.44));
  if (height > maxHeight) {
    height = maxHeight;
    width = Math.round(height * ratio);
  }
  preview.style.width = `${width}px`;
  preview.style.height = `${height}px`;
}

/* The editor's preview follows the night toggle: everything that lays the
   preview out asks for this, so a drag or a zoom step keeps showing the half
   the user is looking at. */
function previewedEditingWallpaper() {
  if (!editingWallpaper) return editingWallpaper;
  /* The night half may be a still or a clip; the preview swaps in its type
     along with its source. */
  return wallpaperNightPreview && editingWallpaper.nightDataUrl
    ? wallpaperNightVariant(editingWallpaper)
    : editingWallpaper;
}

function updateWallpaperPreview() {
  const previewInner = document.querySelector("#wallpaper-preview-inner");
  const previewVideo = document.querySelector("#wallpaper-preview-video");

  if (wallpaperNameInput && editingWallpaper) {
    wallpaperNameInput.value = editingWallpaper.name || wallpaperNameInput.value || "Untitled wallpaper";
  }

  /* "Preview night" swaps the frame to the night half — which may itself be a
     clip — so that half can be judged on its own. */
  const previewed = previewedEditingWallpaper();
  if (previewed.type === 'video') {
    const live = performanceFeature("videoPreviews");
    previewInner.style.backgroundImage = 'none';
    if (previewVideo.src !== previewed.dataUrl) {
      previewVideo.src = previewed.dataUrl;
    }
    previewVideo.hidden = false;
    if (live) {
      previewVideo.autoplay = true;
      previewVideo.play().catch(e => console.error("Preview video autoplay failed:", e));
    } else {
      // Pinned off: one decoded frame stays on screen, playback does not run.
      previewVideo.autoplay = false;
      pauseVideoOnFrame(previewVideo);
    }
  } else {
    previewVideo.hidden = true;
    previewVideo.pause();
    previewVideo.src = "";
    /* The editor can show the night half before the sun goes down; it is a
       preview only, so the page-level swap is left alone. */
    previewInner.style.backgroundImage = wallpaperImageUrl(previewed);
  }

  updateWallpaperPreviewNight();

  // The preview frame mirrors the screen's shape before we measure it.
  sizeWallpaperPreview();

  // The preview clips like the screen does: size the inner surface to the
  // *rotated* preview box so rotation re-lays-out instead of spinning a
  // cropped slice (bands on the sides).
  fitWallpaperSurface(previewInner, document.querySelector("#wallpaper-preview"), previewed);
  previewInner.style.filter = `brightness(${editingWallpaper.brightness / 100})`;

  // Warm the size cache so drag-to-position can map pointer movement to the
  // image's crop before the user grabs it.
  const rawPreviewUrl = wallpaperImageRawUrl(previewed);
  if (rawPreviewUrl && previewed.type !== "video") getWallpaperImageSize(rawPreviewUrl);
  updateWallpaperPositionReadout();

  wallpaperZoom.value = String(editingWallpaper.zoom);
  wallpaperBrightness.value = String(editingWallpaper.brightness);
  const zoomLabel = Number(editingWallpaper.zoom).toFixed(3).replace(/\.?0+$/, "");
  wallpaperZoomValue.value = `${zoomLabel}×`;
  wallpaperRotationValue.value = `${editingWallpaper.rotation}°`;
  wallpaperRotationChoice.textContent = `${editingWallpaper.rotation}°`;
  wallpaperBrightnessValue.value = `${editingWallpaper.brightness}%`;

  /* On the levels that keep up, the page behind takes the edit right now. */
  commitLiveWallpaperEdit();
}

/* Every wallpaper can carry a night half — the shipped presets as well as the
   user's own uploads, video and GIF day sides included. */
let wallpaperNightPreview = false;

/* Everything that can serve as the night half, in the library's own order:
   the system wallpapers first, then the user's uploads. The wallpaper being
   edited is left out — its day picture is already on screen. */
function nightPickerGroups() {
  if (!editingWallpaper) return [];
  const currentId = editingWallpaper.id;
  const system = systemWallpaperOrder
    .map((id) => systemWallpaperPresets.find((preset) => preset.id === id))
    .filter((wallpaper) => wallpaper && wallpaper.id !== currentId);
  const user = savedWallpapers.filter((wallpaper) => wallpaper
    && !wallpaper.isBuiltin
    && wallpaper.id !== currentId
    && typeof wallpaper.dataUrl === "string"
    && wallpaper.dataUrl.length > 0);
  return [
    { title: "System wallpapers", items: system },
    { title: "Your wallpapers", items: user }
  ];
}

function applyNightMedia(dataUrl, type, name) {
  if (!editingWallpaper || !dataUrl) return;
  editingWallpaper.nightDataUrl = dataUrl;
  if (type === "video") editingWallpaper.nightType = "video";
  else delete editingWallpaper.nightType;
  wallpaperNightPreview = true;
  syncWallpaperNightControl();
  updateWallpaperPreview();
  const what = type === "video" ? "night video" : "night image";
  showWallpaperNotice(name
    ? `“${name}” is the ${what} — press Done or Apply to keep it`
    : `Night ${type} added — press Done or Apply to keep it`);
}

function syncWallpaperNightControl() {
  const row = document.querySelector("#wallpaper-night-row");
  const status = document.querySelector("#wallpaper-night-status");
  const clear = document.querySelector("#wallpaper-night-clear");
  const preview = document.querySelector("#wallpaper-night-preview");
  const blendRow = document.querySelector("#wallpaper-night-blend-row");
  if (!row) return;
  const supported = Boolean(editingWallpaper);
  row.hidden = !supported;
  if (!supported) {
    if (blendRow) blendRow.hidden = true;
    return;
  }
  const hasNight = Boolean(editingWallpaper.nightDataUrl);
  if (!hasNight) wallpaperNightPreview = false;
  if (status) status.textContent = hasNight ? "Set" : "Not set";
  if (clear) clear.hidden = !hasNight;
  if (preview) {
    preview.hidden = !hasNight;
    preview.textContent = wallpaperNightPreview ? "Show day" : "Preview night";
    preview.setAttribute("aria-pressed", String(wallpaperNightPreview));
  }

  /* The blend settings only exist once there is a night image to blend. */
  if (blendRow) {
    blendRow.hidden = !hasNight;
    const blend = document.querySelector("#wallpaper-night-blend");
    const blendStatus = document.querySelector("#wallpaper-night-blend-status");
    const split = document.querySelector("#wallpaper-night-split");
    const note = document.querySelector("#wallpaper-night-note");
    const available = Boolean(performanceFeature("blendWallpaper"));
    if (blend) {
      blend.checked = Boolean(editingWallpaper.nightBlend);
      blend.disabled = !available;
    }
    if (blendStatus) blendStatus.textContent = editingWallpaper.nightBlend ? "On" : "Off";
    if (split) {
      split.value = editingWallpaper.nightSplit || "vertical";
      split.disabled = !available || !editingWallpaper.nightBlend;
    }
    if (note) note.hidden = available;
  }
}

const wallpaperNightPreviewButton = document.querySelector("#wallpaper-night-preview");
if (wallpaperNightPreviewButton) {
  wallpaperNightPreviewButton.addEventListener("click", () => {
    if (!editingWallpaper || !editingWallpaper.nightDataUrl) return;
    wallpaperNightPreview = !wallpaperNightPreview;
    syncWallpaperNightControl();
    updateWallpaperPreview();
  });
}

const wallpaperNightUpload = document.querySelector("#wallpaper-night-upload");
if (wallpaperNightUpload) {
  wallpaperNightUpload.addEventListener("change", () => {
    const file = wallpaperNightUpload.files && wallpaperNightUpload.files[0];
    wallpaperNightUpload.value = "";
    if (!file || !editingWallpaper) return;
    const mediaType = determineMediaType(file);
    if (mediaType === "unknown") {
      showWallpaperNotice("Choose an image or video for the night version");
      return;
    }
    /* A clip or a GIF is kept as it is (a GIF must stay animated, so it is
       never re-encoded); a plain still is shrunk like any other upload. */
    const ready = mediaType === "video" || isGifFile(file)
      ? readMediaFile(file)
      : scaleImageToDataUrl(file);
    ready
      .then((dataUrl) => applyNightMedia(dataUrl, mediaType))
      .catch(() => showWallpaperNotice("Couldn't read that file"));
  });
}

/* "Choose image or video" opens the same little source sheet the photo widget
   uses: the stored library, or a file from the device. */
const wallpaperNightPicker = document.querySelector("#wallpaper-night-picker");
const wallpaperNightPickerSources = document.querySelector("#wallpaper-night-picker-sources");
const wallpaperNightPickerGrid = document.querySelector("#wallpaper-night-picker-grid");
const wallpaperNightPickerEmpty = document.querySelector("#wallpaper-night-picker-empty");
const wallpaperNightPickerBack = document.querySelector("#wallpaper-night-picker-back");
const wallpaperNightPickerTitle = document.querySelector("#wallpaper-night-picker-title");

function showWallpaperNightPickerSources() {
  if (wallpaperNightPickerSources) wallpaperNightPickerSources.hidden = false;
  if (wallpaperNightPickerGrid) {
    wallpaperNightPickerGrid.hidden = true;
    wallpaperNightPickerGrid.className = "widget-photo-picker-grid";
    wallpaperNightPickerGrid.replaceChildren();
  }
  if (wallpaperNightPickerEmpty) wallpaperNightPickerEmpty.hidden = true;
  if (wallpaperNightPickerBack) wallpaperNightPickerBack.hidden = true;
  if (wallpaperNightPickerTitle) wallpaperNightPickerTitle.textContent = "Choose a photo or video";
}

function closeWallpaperNightPicker() {
  if (wallpaperNightPicker && wallpaperNightPicker.open) wallpaperNightPicker.close();
}

function showStoredNightWallpapers() {
  const groups = nightPickerGroups();
  const total = groups.reduce((count, group) => count + group.items.length, 0);
  if (wallpaperNightPickerSources) wallpaperNightPickerSources.hidden = true;
  if (wallpaperNightPickerBack) wallpaperNightPickerBack.hidden = false;
  if (wallpaperNightPickerTitle) wallpaperNightPickerTitle.textContent = "Stored wallpapers";
  if (wallpaperNightPickerEmpty) {
    wallpaperNightPickerEmpty.hidden = total > 0;
    wallpaperNightPickerEmpty.textContent = "No wallpapers to pick from yet.";
  }
  if (!wallpaperNightPickerGrid) return;
  wallpaperNightPickerGrid.replaceChildren();
  wallpaperNightPickerGrid.className = "widget-photo-picker-groups";
  wallpaperNightPickerGrid.hidden = total === 0;
  for (const group of groups) {
    if (!group.items.length) continue;
    const wrap = document.createElement("div");
    wrap.className = "widget-photo-picker-group";
    const heading = document.createElement("strong");
    heading.className = "widget-photo-picker-group-title";
    heading.textContent = group.title;
    wrap.append(heading);
    const sectionGrid = document.createElement("div");
    sectionGrid.className = "widget-photo-picker-grid";
    for (const wallpaper of group.items) {
      const isVideo = wallpaper.type === "video";
      const src = isVideo ? wallpaper.dataUrl : wallpaperFileUrl(wallpaper);
      if (!src) continue;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "widget-photo-picker-item";
      const name = wallpaper.name || "Wallpaper";
      button.title = name;
      button.setAttribute("aria-label", `Use ${name} as the night ${isVideo ? "video" : "image"}`);
      const image = document.createElement("img");
      image.alt = "";
      /* Lists show a still frame; a video or GIF is never decoded for its tile. */
      if (isVideo) {
        const poster = videoCardPosterCache.get(wallpaper.id);
        if (poster) image.src = poster;
        else videoStillFrame(src).then((still) => { if (still && image.isConnected) image.src = still; });
      } else if (isGifSource(src)) {
        gifStillFrame(src).then((still) => { if (still && image.isConnected) image.src = still; });
      } else {
        image.src = src;
      }
      button.append(image);
      button.addEventListener("click", () => {
        closeWallpaperNightPicker();
        applyNightMedia(src, isVideo ? "video" : "image", name);
      });
      sectionGrid.append(button);
    }
    wrap.append(sectionGrid);
    wallpaperNightPickerGrid.append(wrap);
  }
}

const wallpaperNightChooseButton = document.querySelector("#wallpaper-night-choose");
if (wallpaperNightChooseButton) {
  wallpaperNightChooseButton.addEventListener("click", () => {
    if (!editingWallpaper) return;
    showWallpaperNightPickerSources();
    if (wallpaperNightPicker && !wallpaperNightPicker.open) wallpaperNightPicker.showModal();
  });
}

const wallpaperNightPickerClose = document.querySelector("#wallpaper-night-picker-close");
if (wallpaperNightPickerClose) {
  wallpaperNightPickerClose.addEventListener("click", closeWallpaperNightPicker);
}
if (wallpaperNightPickerBack) {
  wallpaperNightPickerBack.addEventListener("click", showWallpaperNightPickerSources);
}
if (wallpaperNightPickerSources) {
  wallpaperNightPickerSources.addEventListener("click", (event) => {
    const source = event.target.closest("[data-night-source]")?.dataset.nightSource;
    if (source === "stored") showStoredNightWallpapers();
    else if (source === "device") {
      closeWallpaperNightPicker();
      wallpaperNightUpload?.click();
    }
  });
}

const wallpaperNightBlendToggle = document.querySelector("#wallpaper-night-blend");
if (wallpaperNightBlendToggle) {
  wallpaperNightBlendToggle.addEventListener("change", () => {
    if (!editingWallpaper) return;
    editingWallpaper.nightBlend = wallpaperNightBlendToggle.checked;
    if (!editingWallpaper.nightSplit) editingWallpaper.nightSplit = "vertical";
    /* Turning the blend on is a request to see the split, not the night half
       on its own. */
    if (editingWallpaper.nightBlend) wallpaperNightPreview = false;
    syncWallpaperNightControl();
    updateWallpaperPreview();
  });
}

const wallpaperNightSplitSelect = document.querySelector("#wallpaper-night-split");
if (wallpaperNightSplitSelect) {
  wallpaperNightSplitSelect.addEventListener("change", () => {
    if (!editingWallpaper) return;
    editingWallpaper.nightSplit = wallpaperNightSplitSelect.value;
    updateWallpaperPreview();
  });
}

/* The two blend windows, shared by every day/night pair: stored in minutes
   after midnight, shown in the reader's own clock format. */
const nightBlendHourInputs = {
  eveningStart: document.querySelector("#night-blend-evening-start"),
  eveningEnd: document.querySelector("#night-blend-evening-end"),
  morningStart: document.querySelector("#night-blend-morning-start"),
  morningEnd: document.querySelector("#night-blend-morning-end")
};

function minutesToTimeInput(minutes) {
  return `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
}

function timeInputToMinutes(value) {
  const match = /^(\d{1,2}):(\d{2})$/.exec(String(value || ""));
  if (!match) return null;
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  if (!Number.isFinite(hours) || !Number.isFinite(minutes)) return null;
  return hours * 60 + minutes;
}

function syncNightBlendHourInputs() {
  /* The rows show the hours of the wallpaper in the editor, not the last
     wallpaper that had its hours changed. */
  const hours = wallpaperBlendHours(editingWallpaper);
  for (const [key, input] of Object.entries(nightBlendHourInputs)) {
    if (input) input.value = minutesToTimeInput(hours[key]);
  }
}

function applyNightBlendHourInputs() {
  const next = {};
  for (const [key, input] of Object.entries(nightBlendHourInputs)) {
    if (!input) return;
    const minutes = timeInputToMinutes(input.value);
    if (minutes === null) {
      syncNightBlendHourInputs();
      return;
    }
    next[key] = minutes;
  }
  if (next.eveningEnd <= next.eveningStart) {
    showToast("The night blend needs to end after it starts");
    syncNightBlendHourInputs();
    return;
  }
  if (next.morningEnd <= next.morningStart) {
    showToast("The day return needs to end after it starts");
    syncNightBlendHourInputs();
    return;
  }
  /* The window is saved on the wallpaper being edited, so no other wallpaper's
     day and night move with it. */
  if (editingWallpaper) {
    editingWallpaper.nightBlendHours = { ...next };
    if (appliedWallpaper && appliedWallpaper.id === editingWallpaper.id) {
      appliedWallpaper.nightBlendHours = { ...next };
    }
  } else {
    nightBlendHours = { ...next };
    try {
      localStorage.setItem(nightBlendHoursStorageKey, JSON.stringify(nightBlendHours));
    } catch (error) {
      console.error("Couldn't save the blend hours:", error);
    }
  }
  syncNightWallpaper();
  if (editingWallpaper) updateWallpaperPreviewNight();
  syncLibraryNightSplits();
}

for (const input of Object.values(nightBlendHourInputs)) {
  if (input) input.addEventListener("change", applyNightBlendHourInputs);
}
syncNightBlendHourInputs();

/* ---- Live apply and the Apply button ------------------------------------
   High and Very high are the levels that promise an instant page, so a
   wallpaper edit lands as it is made and the editor only needs Done. The Apply
   button can be turned back on for anyone who prefers to stage changes; below
   High it is always there, because that is where the repaint is spared. */
const applyButtonStorageKey = "stillroom-apply-button";
const liveApplyTiers = ["high", "very-high"];
const liveWallpaperFields = [
  "name", "zoom", "rotation", "brightness", "panX", "panY",
  "nightDataUrl", "nightType", "nightBlend", "nightSplit", "nightBlendHours"
];
let liveWallpaperSaveTimer = 0;
let liveWallpaperPaintQueued = false;

function applyButtonEnabled() {
  try {
    return localStorage.getItem(applyButtonStorageKey) === "on";
  } catch (error) {
    return false;
  }
}

function settingsLiveApply() {
  return liveApplyTiers.includes(perfSettings.tier) && !applyButtonEnabled();
}

/* One switch, offered in three places — the wallpaper editor, the theme editor
   and the Performance panel — so it is never a mystery why Apply vanished.
   Every copy reads and writes the same key. */
function syncApplyButtonControls() {
  /* Spelled out rather than read from liveApplyTiers: this runs from the
     performance panel too, which can be reached before that list exists. */
  const offered = perfSettings.tier === "high" || perfSettings.tier === "very-high";
  const staged = applyButtonEnabled();
  document.querySelectorAll("[data-apply-button-row]").forEach((row) => {
    row.hidden = !offered;
  });
  document.querySelectorAll("[data-apply-button]").forEach((toggle) => {
    toggle.checked = staged;
  });
  document.querySelectorAll("[data-apply-button-status]").forEach((status) => {
    status.textContent = staged ? "On" : "Off";
  });
  /* With live apply on there is nothing left for the button to do. */
  const apply = document.querySelector("#wallpaper-apply");
  if (apply) apply.hidden = offered && !staged;
  for (const selector of ["#theme-editor-apply", "#theme-editor-apply-top"]) {
    const button = document.querySelector(selector);
    if (button) button.hidden = offered && !staged;
  }
}

document.querySelectorAll("[data-apply-button]").forEach((toggle) => {
  toggle.addEventListener("change", () => {
    try {
      localStorage.setItem(applyButtonStorageKey, toggle.checked ? "on" : "off");
    } catch (error) {
      console.error("Couldn't save the Apply button choice:", error);
    }
    syncApplyButtonControls();
    syncThemeEditor({ previews: false });
    showToast(settingsLiveApply() ? "Changes apply as you make them" : "Changes wait for Apply");
  });
});

/* The Performance row is only for the two tiers that offer the choice, so it
   has to be settled on load rather than on the first tier change. */
syncApplyButtonControls();

/* In live mode the wallpaper on the page is the one being edited, so each edit
   is handed to it at once and written back to its own record. */
function commitLiveWallpaperEdit() {
  if (!editingWallpaper || !settingsLiveApply()) return;
  const target = appliedWallpaper && appliedWallpaper.id === editingWallpaper.id ? appliedWallpaper : null;
  if (!target) return;
  const changed = liveWallpaperFields.some((key) => target[key] !== editingWallpaper[key]
    && !(target[key] === undefined && editingWallpaper[key] === undefined));
  if (!changed) return;
  for (const key of liveWallpaperFields) {
    if (editingWallpaper[key] === undefined) delete target[key];
    else target[key] = editingWallpaper[key];
  }
  /* A drag can repaint many times in a frame; the page takes one per frame. */
  if (!liveWallpaperPaintQueued) {
    liveWallpaperPaintQueued = true;
    window.requestAnimationFrame(() => {
      liveWallpaperPaintQueued = false;
      if (!appliedWallpaper) return;
      applyWallpaperToPage(appliedWallpaper);
      syncNightWallpaper();
    });
  }
  window.clearTimeout(liveWallpaperSaveTimer);
  liveWallpaperSaveTimer = window.setTimeout(() => {
    const wallpaper = appliedWallpaper;
    if (!wallpaper || wallpaper.id !== target.id) return;
    saveWallpaper({ ...wallpaper }, { activeId: activeWallpaperId, defaultId: defaultWallpaperId })
      .then(() => {
        savedWallpapers = [...savedWallpapers.filter((item) => item.id !== wallpaper.id), { ...wallpaper }];
      })
      .catch((error) => console.error("Couldn't save the live wallpaper change:", error));
  }, 600);
}


const wallpaperNightClear = document.querySelector("#wallpaper-night-clear");
if (wallpaperNightClear) {
  wallpaperNightClear.addEventListener("click", () => {
    if (!editingWallpaper) return;
    delete editingWallpaper.nightDataUrl;
    delete editingWallpaper.nightBlend;
    delete editingWallpaper.nightType;
    wallpaperNightPreview = false;
    updateWallpaperPreview();
    /* The page may already be showing that wallpaper; drop the night layer
       straight away instead of waiting for the next apply. */
    if (appliedWallpaper && appliedWallpaper.id === editingWallpaper.id) {
      delete appliedWallpaper.nightDataUrl;
      delete appliedWallpaper.nightBlend;
      delete appliedWallpaper.nightType;
      syncNightWallpaper();
    }
    syncWallpaperNightControl();
  });
}

function openWallpaperEditor(wallpaper) {
  clearWallpaperNotice();

  // Normalize and assign as editing wallpaper
  editingWallpaper = normalizeWallpaper(wallpaper);

  const titleElement = document.querySelector("#wallpaper-editor-title");
  if (titleElement) {
    titleElement.textContent = wallpaper.name;
  }

  if (wallpaperNameInput) {
    wallpaperNameInput.value = editingWallpaper.name || "Untitled wallpaper";
  }

  wallpaperDeleteButton.hidden = wallpaper.isBuiltin;
  wallpaperDeleteConfirm.hidden = true;
  wallpaperLibrary.hidden = true;
  wallpaperEditor.hidden = false;

  // CRITICAL: Update the preview DOM element immediately
  wallpaperNightPreview = false;
  wallpaperWeekdayDraft = weekdayOfWallpaper(editingWallpaper.id);
  updateWallpaperPreview();
  syncWallpaperNightControl();
  syncWallpaperWeekdayControl();
  /* A record saved before each wallpaper kept its own night window starts from
     the defaults, never from whatever the last edited wallpaper used. */
  if (!normalizeNightBlendHours(editingWallpaper.nightBlendHours)) {
    editingWallpaper.nightBlendHours = { ...nightBlendHours };
  }
  syncNightBlendHourInputs();
  syncApplyButtonControls();
}

function showWallpaperLibrary() {
  clearWallpaperNotice();
  editingWallpaper = null;
  wallpaperDeleteConfirm.hidden = true;
  wallpaperEditor.hidden = true;
  wallpaperLibrary.hidden = false;
  musicLibrary.hidden = true;
  quotesLibrary.hidden = true;
  timeWeatherLibrary.hidden = true;
  widgetsLibrary.hidden = true;
  themesLibrary.hidden = true;
  wallpaperSettingsTab.classList.add("is-active");
  wallpaperSettingsTab.setAttribute("aria-current", "page");
  musicSettingsTab.classList.remove("is-active");
  musicSettingsTab.removeAttribute("aria-current");
  quotesSettingsTab.classList.remove("is-active");
  quotesSettingsTab.removeAttribute("aria-current");
  timeWeatherSettingsTab.classList.remove("is-active");
  timeWeatherSettingsTab.removeAttribute("aria-current");
  widgetsSettingsTab.classList.remove("is-active");
  widgetsSettingsTab.removeAttribute("aria-current");
  themesSettingsTab.classList.remove("is-active");
  themesSettingsTab.removeAttribute("aria-current");
  wallpaperDialog.style.display = 'grid';
  zenLibrary.hidden = true;
  zenSettingsTab.classList.remove("is-active");
  zenSettingsTab.removeAttribute("aria-current");
  animateSettingsPanel(wallpaperLibrary);
}

function showMusicLibrary() {
  clearWallpaperNotice();
  wallpaperEditor.hidden = true;
  wallpaperLibrary.hidden = true;
  musicLibrary.hidden = false;
  quotesLibrary.hidden = true;
  timeWeatherLibrary.hidden = true;
  widgetsLibrary.hidden = true;
  themesLibrary.hidden = true;
  wallpaperSettingsTab.classList.remove("is-active");
  wallpaperSettingsTab.removeAttribute("aria-current");
  musicSettingsTab.classList.add("is-active");
  musicSettingsTab.setAttribute("aria-current", "page");
  quotesSettingsTab.classList.remove("is-active");
  quotesSettingsTab.removeAttribute("aria-current");
  timeWeatherSettingsTab.classList.remove("is-active");
  timeWeatherSettingsTab.removeAttribute("aria-current");
  widgetsSettingsTab.classList.remove("is-active");
  widgetsSettingsTab.removeAttribute("aria-current");
  themesSettingsTab.classList.remove("is-active");
  themesSettingsTab.removeAttribute("aria-current");
  wallpaperDialog.style.display = "grid";
  zenLibrary.hidden = true;
  zenSettingsTab.classList.remove("is-active");
  zenSettingsTab.removeAttribute("aria-current");
  animateSettingsPanel(musicLibrary);
}

function showQuotesLibrary() {
  clearWallpaperNotice();
  wallpaperEditor.hidden = true;
  wallpaperLibrary.hidden = true;
  musicLibrary.hidden = true;
  timeWeatherLibrary.hidden = true;
  widgetsLibrary.hidden = true;
  themesLibrary.hidden = true;
  quotesLibrary.hidden = false;
  wallpaperSettingsTab.classList.remove("is-active");
  wallpaperSettingsTab.removeAttribute("aria-current");
  musicSettingsTab.classList.remove("is-active");
  musicSettingsTab.removeAttribute("aria-current");
  timeWeatherSettingsTab.classList.remove("is-active");
  timeWeatherSettingsTab.removeAttribute("aria-current");
  widgetsSettingsTab.classList.remove("is-active");
  widgetsSettingsTab.removeAttribute("aria-current");
  quotesSettingsTab.classList.add("is-active");
  quotesSettingsTab.setAttribute("aria-current", "page");
  themesSettingsTab.classList.remove("is-active");
  themesSettingsTab.removeAttribute("aria-current");
  wallpaperDialog.style.display = "grid";
  zenLibrary.hidden = true;
  zenSettingsTab.classList.remove("is-active");
  zenSettingsTab.removeAttribute("aria-current");
  animateSettingsPanel(quotesLibrary);
}

function showTimeWeatherLibrary() {
  clearWallpaperNotice();
  wallpaperEditor.hidden = true;
  wallpaperLibrary.hidden = true;
  musicLibrary.hidden = true;
  quotesLibrary.hidden = true;
  timeWeatherLibrary.hidden = false;
  widgetsLibrary.hidden = true;
  themesLibrary.hidden = true;
  wallpaperSettingsTab.classList.remove("is-active");
  wallpaperSettingsTab.removeAttribute("aria-current");
  musicSettingsTab.classList.remove("is-active");
  musicSettingsTab.removeAttribute("aria-current");
  quotesSettingsTab.classList.remove("is-active");
  quotesSettingsTab.removeAttribute("aria-current");
  widgetsSettingsTab.classList.remove("is-active");
  widgetsSettingsTab.removeAttribute("aria-current");
  timeWeatherSettingsTab.classList.add("is-active");
  timeWeatherSettingsTab.setAttribute("aria-current", "page");
  themesSettingsTab.classList.remove("is-active");
  themesSettingsTab.removeAttribute("aria-current");
  wallpaperDialog.style.display = "grid";
  zenLibrary.hidden = true;
  zenSettingsTab.classList.remove("is-active");
  zenSettingsTab.removeAttribute("aria-current");
  animateSettingsPanel(timeWeatherLibrary);
}

function showWidgetsLibrary() {
  clearWallpaperNotice();
  wallpaperEditor.hidden = true;
  wallpaperLibrary.hidden = true;
  musicLibrary.hidden = true;
  quotesLibrary.hidden = true;
  timeWeatherLibrary.hidden = true;
  themesLibrary.hidden = true;
  widgetsLibrary.hidden = false;
  wallpaperSettingsTab.classList.remove("is-active");
  wallpaperSettingsTab.removeAttribute("aria-current");
  musicSettingsTab.classList.remove("is-active");
  musicSettingsTab.removeAttribute("aria-current");
  quotesSettingsTab.classList.remove("is-active");
  quotesSettingsTab.removeAttribute("aria-current");
  timeWeatherSettingsTab.classList.remove("is-active");
  timeWeatherSettingsTab.removeAttribute("aria-current");
  themesSettingsTab.classList.remove("is-active");
  themesSettingsTab.removeAttribute("aria-current");
  widgetsSettingsTab.classList.add("is-active");
  widgetsSettingsTab.setAttribute("aria-current", "page");
  wallpaperDialog.style.display = "grid";
  syncWidgetsSettingsUI();
  zenLibrary.hidden = true;
  zenSettingsTab.classList.remove("is-active");
  zenSettingsTab.removeAttribute("aria-current");
  animateSettingsPanel(widgetsLibrary);
}

/* ---------------------------------------------------------------------------
   Zen view
   The eye button hides everything except what the user chooses to keep. The
   choices persist; whether Zen is on does not — a new tab always starts calm.
--------------------------------------------------------------------------- */
const zenStorageKey = "stillroom-zen";
const zenItems = [
  { id: "clock", label: "Clock and date", detail: "The time and the date beneath it." },
  { id: "search", label: "Search", detail: "The search bar and its suggestions." },
  { id: "shortcuts", label: "Quick links", detail: "The row of shortcut tiles." },
  { id: "weather-note", label: "Weather note", detail: "The little forecast line above the search bar." },
  { id: "greeting", label: "Greeting", detail: "The welcome message in the corner." },
  { id: "focus", label: "Focus timer", detail: "The round focus timer." },
  { id: "header", label: "Sound and settings buttons", detail: "The two header buttons; the eye always stays." }
];
const zenDefaultKeep = {
  clock: true,
  search: true,
  shortcuts: false,
  "weather-note": false,
  greeting: false,
  focus: false,
  header: false
};
let zenKeep = { ...zenDefaultKeep };
let zenActive = false;
/* Floating widgets are switched off in Zen until the user keeps one. */
let zenWidgetKeepDefault = false;

function loadZen() {
  try {
    const saved = JSON.parse(localStorage.getItem(zenStorageKey) || "null");
    if (saved && typeof saved === "object" && saved.keep && typeof saved.keep === "object") {
      for (const item of zenItems) {
        if (typeof saved.keep[item.id] === "boolean") zenKeep[item.id] = saved.keep[item.id];
      }
      /* Before per-widget rows existed there was one "Floating widgets"
         switch; carry its answer over to the widgets that are on now. */
      if (typeof saved.keep.widgets === "boolean") zenWidgetKeepDefault = saved.keep.widgets;
    }
  } catch (error) {
    console.error("Couldn't load Zen view settings:", error);
  }
}

function saveZen() {
  try {
    localStorage.setItem(zenStorageKey, JSON.stringify({ keep: zenKeep }));
  } catch (error) {
    console.error("Couldn't save Zen view settings:", error);
  }
}

/* Floating widgets come and go — a photo widget added today should be
   selectable here tomorrow — so their rows are read from the live widget
   registry instead of living in the static list above. */
function zenWidgetItems() {
  const items = [];
  for (const def of WIDGET_DEFS) {
    const state = widgetState && widgetState[def.id];
    if (!state || state.visible === false) continue;
    const element = widgetElements[def.id] || document.querySelector(def.selector);
    // Only the floating cards: the clock, search bar and friends are already
    // listed above as page chrome, so they must not appear twice.
    if (!element || !element.classList.contains("app-widget")) continue;
    items.push({
      id: `widget:${def.id}`,
      label: def.label || def.id,
      detail: def.managed
        ? "A photo or video widget you added."
        : "A floating widget you switched on."
    });
  }
  return items;
}

function zenItemsAll() {
  return [...zenItems, ...zenWidgetItems()];
}

function zenWidgetKept(id) {
  const key = `widget:${id}`;
  return typeof zenKeep[key] === "boolean" ? zenKeep[key] : zenWidgetKeepDefault;
}

/* Widgets change from the Widgets panel, so the Zen rows and the hiding flag
   are refreshed from the one place every widget change already passes
   through. The rows are rebuilt only while that panel is on screen. */
function refreshZenSettings() {
  if (zenLibrary && !zenLibrary.hidden) {
    renderZenList();
    syncZenList();
  }
  applyZen();
}

function renderZenList() {
  if (!zenKeepList) return;
  zenKeepList.replaceChildren();
  for (const item of zenItemsAll()) {
    const row = document.createElement("div");
    row.className = "location-weather-setting zen-keep-row";
    const copy = document.createElement("div");
    const name = document.createElement("strong");
    name.textContent = item.label;
    const detail = document.createElement("p");
    detail.textContent = item.detail;
    copy.append(name, detail);
    const label = document.createElement("label");
    label.className = "toggle-switch";
    const input = document.createElement("input");
    input.type = "checkbox";
    input.setAttribute("role", "switch");
    input.dataset.zenKeep = item.id;
    input.setAttribute("aria-label", `Keep ${item.label} visible in Zen view`);
    input.addEventListener("change", () => {
      zenKeep[item.id] = input.checked;
      saveZen();
      applyZen();
    });
    label.append(input);
    row.append(copy, label);
    zenKeepList.append(row);
  }
}

function syncZenList() {
  if (!zenKeepList) return;
  zenKeepList.querySelectorAll("[data-zen-keep]").forEach((input) => {
    const key = input.dataset.zenKeep;
    input.checked = key.startsWith("widget:") ? zenWidgetKept(key.slice("widget:".length)) : zenKeep[key] === true;
  });
}

function applyZen() {
  document.body.classList.toggle("is-zen", zenActive);
  for (const item of zenItems) {
    document.body.classList.toggle(`zen-hide-${item.id}`, zenActive && zenKeep[item.id] !== true);
  }
  /* Floating widgets hide one at a time, so each carries a flag instead of a
     body class — which also covers widgets created after this runs. */
  for (const def of WIDGET_DEFS) {
    const element = widgetElements[def.id] || document.querySelector(def.selector);
    if (!element) continue;
    element.dataset.zenHidden = String(zenActive && !zenWidgetKept(def.id));
  }
  if (zenToggle) {
    zenToggle.setAttribute("aria-pressed", String(zenActive));
    const label = zenActive ? "Leave Zen view (Esc)" : "Enter Zen view";
    zenToggle.setAttribute("aria-label", label);
    zenToggle.title = label;
  }
}

function setZenActive(active) {
  const next = Boolean(active);
  if (next === zenActive) return;
  zenActive = next;
  applyZen();
  if (zenActive) showToast("Zen view on — Escape or the eye brings everything back");
}

function showZenLibrary() {
  clearWallpaperNotice();
  wallpaperEditor.hidden = true;
  wallpaperLibrary.hidden = true;
  musicLibrary.hidden = true;
  quotesLibrary.hidden = true;
  timeWeatherLibrary.hidden = true;
  widgetsLibrary.hidden = true;
  themesLibrary.hidden = true;
  zenLibrary.hidden = false;
  [wallpaperSettingsTab, musicSettingsTab, quotesSettingsTab, timeWeatherSettingsTab, widgetsSettingsTab, themesSettingsTab].forEach((tab) => {
    tab.classList.remove("is-active");
    tab.removeAttribute("aria-current");
  });
  zenSettingsTab.classList.add("is-active");
  zenSettingsTab.setAttribute("aria-current", "page");
  wallpaperDialog.style.display = "grid";
  renderZenList();
  syncZenList();
  animateSettingsPanel(zenLibrary);
}

if (zenToggle) {
  zenToggle.addEventListener("click", () => setZenActive(!zenActive));
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !zenActive) return;
    if (wallpaperDialog.open) return;
    setZenActive(false);
  });
}
if (zenSettingsTab) {
  zenSettingsTab.addEventListener("click", () => showZenLibrary());
}

const zenResetButton = document.querySelector("#zen-reset-settings");
if (zenResetButton) {
  zenResetButton.addEventListener("click", () => {
    requestSettingsReset("Zen view", () => {
      zenKeep = { ...zenDefaultKeep };
      zenWidgetKeepDefault = false;
      saveZen();
      syncZenList();
      applyZen();
      showToast("Zen view reset to its defaults");
    });
  });
}

/* The theme cards show a miniature of the real new-tab layout: the same
   clock, date, search bar, quick links, weather card, greeting and focus
   timer, dressed in the theme and over the wallpaper actually on screen. */
const themeMiniatureMarkup = `
  <span class="mini-night"></span>
  <span class="mini-shade"></span>
  <span class="mini-scrim"></span>
  <span class="mini-clock">12:04</span>
  <span class="mini-date">Wednesday, November 11</span>
  <span class="mini-search"><i></i></span>
  <span class="mini-tiles"><i></i><i></i><i></i><i></i></span>
  <span class="mini-widget"><b>21\u00b0</b><em>Clear</em></span>
  <span class="mini-timer"></span>
  <span class="mini-greeting">Good afternoon</span>`;

/* The customise window shows the same new-tab layout at full size: real
   shortcuts with their icons, the real greeting and quote, the live clock.
   It reuses the miniature's class names, so every theme's card dressing
   (radii, borders, glow, glass) is already correct in the big mock. */
const themeMockMarkup = `
  <span class="mini-night"></span>
  <span class="mini-shade"></span>
  <span class="mini-scrim"></span>
  <span class="mini-clock">12:04</span>
  <span class="mini-date">Wednesday, November 11</span>
  <span class="mini-search"><i>What are you looking for?</i></span>
  <span class="mini-tiles">
    <i><span class="mock-tile-icon"></span><span class="mock-tile-label">YouTube</span></i>
    <i><span class="mock-tile-icon"></span><span class="mock-tile-label">Google</span></i>
    <i><span class="mock-tile-icon"></span><span class="mock-tile-label">Pinterest</span></i>
    <i><span class="mock-tile-icon"></span><span class="mock-tile-label">Steam</span></i>
  </span>
  <span class="mini-widget"><b>21\u00b0</b><em>Clear</em></span>
  <span class="mini-timer"><span class="mock-timer-time">25:00</span></span>
  <span class="mini-greeting">Good afternoon</span>`;

/* Mirror what is actually on the page into the mock, so the preview is the
   new tab rather than a diagram of it. Cheap enough to run on every drag. */
function updateThemeMockContent() {
  const mock = document.querySelector("#theme-editor-preview");
  if (!mock || mock.dataset.ready !== "true") return;
  const text = (selector) => document.querySelector(selector)?.textContent?.trim() || "";
  const setText = (selector, value) => {
    const node = mock.querySelector(selector);
    if (node && value) node.textContent = value;
  };
  const clockText = text("#clock-text");
  const meridiemNode = document.querySelector("#clock-meridiem");
  const meridiem = meridiemNode && !meridiemNode.hidden ? meridiemNode.textContent.trim() : "";
  if (clockText && clockText !== "--:--") setText(".mini-clock", meridiem ? `${clockText} ${meridiem}` : clockText);
  setText(".mini-date", text("#date-text"));
  setText(".mini-greeting", text("#greeting"));
  setText(".mock-timer-time", text("#timer-display"));
  const shortcuts = Array.from(document.querySelectorAll(".shortcuts .shortcut"));
  /* The bar holds however many links the user keeps, so the mock does too: a
     preview with four tiles for a page with six is a lie about what will show. */
  const tilesHost = mock.querySelector(".mini-tiles");
  if (tilesHost) {
    const desired = Math.min(shortcuts.length, 8);
    while (tilesHost.children.length > desired) tilesHost.lastElementChild.remove();
    while (tilesHost.children.length < desired) {
      tilesHost.insertAdjacentHTML("beforeend", '<i><span class="mock-tile-icon"></span><span class="mock-tile-label"></span></i>');
    }
  }
  const tiles = Array.from(mock.querySelectorAll(".mini-tiles i"));
  tiles.forEach((tile, index) => {
    const source = shortcuts[index];
    if (!source) return;
    const label = source.querySelector("span:not(.shortcut-icon)")?.textContent?.trim();
    if (label) tile.querySelector(".mock-tile-label").textContent = label;
    const icon = source.querySelector(".shortcut-icon");
    const slot = tile.querySelector(".mock-tile-icon");
    if (icon && slot && slot.dataset.icon !== icon.outerHTML) {
      slot.innerHTML = icon.outerHTML;
      slot.dataset.icon = icon.outerHTML;
    }
  });
}

function syncThemeMock(options = {}) {
  const mock = document.querySelector("#theme-editor-preview");
  if (!mock) return;
  if (mock.dataset.ready !== "true") {
    mock.innerHTML = themeMockMarkup;
    mock.dataset.ready = "true";
  }
  ensureThemePreviewVideo(mock, isVideoWallpaperOnPage());
  syncLibraryNightSplits();
  startThemeVideoPreviews();
  mock.dataset.themePreview = themeEditorTheme || themeId;
  /* The content (clock, labels, icons) is unrelated to a colour drag, and
     re-reading every icon's markup each tick is what made the mock lag. */
  if (options.content !== false) updateThemeMockContent();
}

/* Paint one preview card with a theme's colours. Split out from
   syncThemePreviews so a drag can repaint just the editor's mock instead of
   all fourteen cards. */
function applyThemePreviewStyle(preview, theme, imageUrl) {
  const preset = themePresets[theme] || themePresets.default;
  const override = themeOverride(theme);
  const widgetRgb = hexToRgb(override.widgetColor);
  // A glass theme's tint paints its panes, so the previews take that colour
  // ahead of the widget colour and show the tint as it is dragged.
  const tint = hexToRgb(override.glassTint);
  const shadow = themeShadowCss(override.shadow);
  /* A preview of the theme you are using inherits the live page's theme, so
     the mock shows what the new tab actually shows — glass, font colour,
     overrides and all. Other cards wear their own preset. */
  if (preview.id === "theme-editor-preview" && theme === themeId) delete preview.dataset.theme;
  else preview.dataset.theme = theme;
  preview.classList.toggle("anime-day", theme === "anime" && document.documentElement.classList.contains("anime-day"));
  if (theme === "neon") applyNeonPalette(preview.style, override.neonColor);
  preview.style.setProperty("--mini-wallpaper", `url("${imageUrl}")`);
    preview.style.setProperty("--mini-text", override.fontColor || preset.fontColor);
    const textRgb = hexToRgb(override.fontColor || preset.fontColor) || [255, 255, 255];
    preview.style.setProperty("--mini-text-rgb", textRgb.join(", "));
    preview.style.setProperty("--mini-widget-rgb", (tint || widgetRgb || preset.widget).join(", "));
    preview.style.setProperty("--mini-search-rgb", (tint || widgetRgb || preset.search).join(", "));
    // Text outline, halo and blur depths drive the big mock's own surfaces.
    const outline = clampVal(Number.isFinite(override.outlineStrength) ? override.outlineStrength : 40, 0, 100);
    const halo = clampVal(Number.isFinite(override.haloStrength) ? override.haloStrength : 100, 0, 100);
    preview.style.setProperty("--mock-outline", `${(outline / 100 * 1.1).toFixed(2)}px`);
    preview.style.setProperty("--mock-halo", (halo / 100 * 0.32).toFixed(2));
    const blurPx = Number.isFinite(override.widgetBlur)
      ? Math.round(override.widgetBlur * 0.35)
      : (Number.isFinite(override.glassBlur) ? override.glassBlur : 0);
    preview.style.setProperty("--mock-blur", `${blurPx}px`);
    if (shadow) preview.style.setProperty("--mini-shadow", shadow);
    else preview.style.removeProperty("--mini-shadow");
    const miniScrim = override.scrim === true
      ? Number((clampVal(Number.isFinite(override.scrimStrength) ? override.scrimStrength : 100, 0, 100) / 100).toFixed(2))
      : 0;
    preview.style.setProperty("--mini-scrim", String(miniScrim));
  const miniFade = Number.isFinite(override.widgetTransparency) ? 1 - override.widgetTransparency / 100 : 1;
  preview.style.setProperty("--mini-fade", String(Number(miniFade.toFixed(2))));
}

/* Theme cards are 112px tall. Handing each of the fourteen of them the raw
   upload meant copying a multi-megabyte data URL into fourteen inline styles
   and, for a GIF, animating fourteen copies at once — the panel stalled and the
   previews often never painted at all. Each wallpaper is shrunk once to a small
   still JPEG and every preview shares that one image. */
const themePreviewThumbCache = new Map(); // source -> small JPEG data URL ("" when it failed)
const themePreviewThumbPending = new Set();
let themePreviewThumbTimer = 0;

function shrinkThemePreviewSource(src) {
  return new Promise((resolve) => {
    const image = new Image();
    image.onload = () => {
      const naturalWidth = image.naturalWidth || 360;
      const naturalHeight = image.naturalHeight || 1;
      const width = Math.min(360, naturalWidth);
      const height = Math.max(1, Math.round(width * (naturalHeight / naturalWidth)));
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      try {
        canvas.getContext("2d").drawImage(image, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", 0.72));
      } catch (error) {
        console.error("Couldn't shrink the wallpaper for the theme previews:", error);
        resolve("");
      }
    };
    image.onerror = () => resolve("");
    image.src = src;
  });
}

function themePreviewThumbnail(src) {
  const cached = themePreviewThumbCache.get(src);
  if (cached !== undefined) return cached;
  if (!themePreviewThumbPending.has(src)) {
    themePreviewThumbPending.add(src);
    const ready = isGifSource(src) ? gifStillFrame(src) : shrinkThemePreviewSource(src);
    ready.then((thumb) => {
      themePreviewThumbPending.delete(src);
      themePreviewThumbCache.set(src, thumb || "");
      /* The cards asked for this wallpaper while it was still being drawn;
         repaint them once, together, instead of on every sync. */
      if (thumb && !themePreviewThumbTimer) {
        themePreviewThumbTimer = setTimeout(() => {
          themePreviewThumbTimer = 0;
          syncThemePreviews();
        }, 30);
      }
    });
  }
  return "";
}

function themePreviewWallpaperUrl(wallpaper) {
  if (!wallpaper) return builtinWallpaper.imageUrl;
  if (wallpaper.type === "video") return videoWallpaperPosterUrl(wallpaper) || builtinWallpaper.imageUrl;
  const raw = wallpaperImageRawUrl(wallpaper);
  if (!raw) return builtinWallpaper.imageUrl;
  if (wallpaper.isBuiltin) return raw;
  // A GIF always needs a still frame; a light upload can be used as it is.
  if (!isGifSource(raw) && raw.length < 200000) return raw;
  return themePreviewThumbnail(raw) || builtinWallpaper.imageUrl;
}

/* A blended pair's night half as a small still the cards and library tiles can
   share. A night clip contributes one frame, exactly like its day side. */
const nightPreviewStillCache = new Map();

function nightPreviewImageUrl(wallpaper) {
  if (!wallpaper || !wallpaper.nightDataUrl) return "";
  if (wallpaperNightType(wallpaper) !== "video") return themePreviewThumbnail(wallpaper.nightDataUrl);
  const cached = nightPreviewStillCache.get(wallpaper.nightDataUrl);
  if (cached !== undefined) return cached;
  nightPreviewStillCache.set(wallpaper.nightDataUrl, "");
  videoStillFrame(wallpaper.nightDataUrl)
    .then((still) => (still ? shrinkThemePreviewSource(still) : ""))
    .then((thumb) => {
      nightPreviewStillCache.set(wallpaper.nightDataUrl, thumb || "");
      if (thumb) syncLibraryNightSplits();
    });
  return "";
}

/* What a small preview should show for a wallpaper right now: the blend's
   split edge, the whole night image after the plain sunset swap, or nothing.
   Mirrors syncNightWallpaper so the cards agree with the page. */
function nightPreviewState(wallpaper, progress, mirrored) {
  if (!wallpaper || !wallpaper.nightDataUrl || !nightWallpaperEnabled()) return null;
  if (nightBlendActive(wallpaper)) {
    return { clip: nightSplitClip(progress, wallpaper.nightSplit || "vertical", mirrored) };
  }
  if (isNightAtTheMoment()) return { clip: "" };
  return null;
}

/* Theme cards, the customise mock and the wallpaper library all show the same
   night layer the page is showing, moved by the same clock. */
function syncLibraryNightSplits() {
  const now = Date.now();
  const applied = appliedWallpaper || getWallpaperById(activeWallpaperId);
  const appliedState = nightPreviewState(applied, nightBlendProgress(now, applied), nightBlendMirrored(now, applied));
  const appliedUrl = appliedState ? nightPreviewImageUrl(applied) : "";
  for (const preview of document.querySelectorAll(".theme-preview")) {
    const night = preview.querySelector(".mini-night");
    if (!night) continue;
    if (!appliedState || !appliedUrl) {
      night.style.display = "none";
      night.style.backgroundImage = "";
      night.style.clipPath = "";
      /* The cached URL has to go with the picture: a switch turned off and on
         would otherwise compare equal and stay blank. */
      delete night.dataset.nightImage;
      continue;
    }
    night.style.display = "";
    if (night.dataset.nightImage !== appliedUrl) {
      night.style.backgroundImage = `url("${appliedUrl}")`;
      night.dataset.nightImage = appliedUrl;
    }
    night.style.clipPath = appliedState.clip;
  }
  for (const overlay of document.querySelectorAll(".wallpaper-card-night-split")) {
    const card = overlay.closest(".wallpaper-card");
    const wallpaper = card ? getWallpaperById(card.dataset.wallpaperId) : null;
    const state = nightPreviewState(wallpaper, nightBlendProgress(now, wallpaper), nightBlendMirrored(now, wallpaper));
    const url = state ? nightPreviewImageUrl(wallpaper) : "";
    if (!state || !url) {
      overlay.style.display = "none";
      overlay.style.backgroundImage = "";
      overlay.style.clipPath = "";
      delete overlay.dataset.nightImage;
      continue;
    }
    overlay.style.display = "";
    if (overlay.dataset.nightImage !== url) {
      overlay.style.backgroundImage = `url("${url}")`;
      overlay.dataset.nightImage = url;
    }
    overlay.style.clipPath = state.clip;
  }
}

function syncThemePreviews() {
  const previews = document.querySelectorAll(".theme-preview");
  if (!previews.length) return;
  for (const preview of previews) {
    if (!preview.firstElementChild) preview.innerHTML = themeMiniatureMarkup;
  }
  const wallpaper = appliedWallpaper || getWallpaperById(activeWallpaperId);
  /* A live wallpaper lends the previews a still frame instead of falling back
     to the shipped wallpaper. */
  const imageUrl = themePreviewWallpaperUrl(wallpaper);
  const isVideo = Boolean(wallpaper && wallpaper.type === "video");
  for (const preview of previews) {
    ensureThemePreviewVideo(preview, isVideo);
    applyThemePreviewStyle(preview, preview.dataset.themePreview, imageUrl);
  }
  syncLibraryNightSplits();
  startThemeVideoPreviews();
}

/* ---- Live wallpaper in the theme cards and the customise mock ----------
   The previews show the wallpaper actually moving. They are all fed by the one
   <video> element that already plays the new tab's wallpaper, copied into a
   small canvas behind each preview: fourteen separate players would mean
   fourteen decoders, fourteen audio clocks and visible stutter. One decoder,
   one animation frame loop, a handful of tiny blits per frame. */
const themeVideoPreview = {
  frame: 0,
  lastPaint: 0,
  scratch: new Map(), // "width x height" -> offscreen canvas holding one fitted frame
  painted: false
};
const themePreviewVideoFps = 24;

function isVideoWallpaperOnPage() {
  return Boolean(appliedWallpaper && appliedWallpaper.type === "video");
}

function themePreviewVideoSource() {
  if (!isVideoWallpaperOnPage()) return null;
  const video = document.querySelector("#wallpaper-video");
  if (!video || !video.src) return null;
  return video;
}

/* Only paint while a panel that shows previews is actually on screen. */
function themePreviewVideoVisible() {
  if (!wallpaperDialog || !wallpaperDialog.open) return false;
  if (themesLibrary && !themesLibrary.hidden) return true;
  return Boolean(themeEditor && !themeEditor.hidden);
}

function ensureThemePreviewVideo(preview, active) {
  if (!preview) return null;
  let canvas = preview.querySelector("canvas.mini-video");
  if (!canvas) {
    canvas = document.createElement("canvas");
    canvas.className = "mini-video";
    canvas.setAttribute("aria-hidden", "true");
    preview.insertBefore(canvas, preview.firstChild);
  }
  preview.classList.toggle("is-video", Boolean(active));
  /* A card that stopped showing a clip keeps its last canvas frame, so the
     canvas itself is taken out of the picture. */
  canvas.style.display = active ? "" : "none";
  return active ? canvas : null;
}

function themeVideoScratch(width, height) {
  const key = `${width}x${height}`;
  let canvas = themeVideoPreview.scratch.get(key);
  if (!canvas) {
    canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    themeVideoPreview.scratch.set(key, canvas);
  }
  return canvas;
}

/* The video is scaled once per distinct preview size into a scratch canvas and
   then copied 1:1, so fourteen cards cost one video draw and fourteen blits. */
function drawThemeVideoFrame(video) {
  if (!video || video.readyState < 2 || !video.videoWidth) return;
  const sourceWidth = video.videoWidth;
  const sourceHeight = video.videoHeight;
  // Ultra gives the cards a sharper frame on high-density screens.
  const dpr = Math.min(performanceFeature("ultra") ? 3 : 2, window.devicePixelRatio || 1);
  const fitted = new Set();
  for (const preview of document.querySelectorAll(".theme-preview.is-video")) {
    if (preview.offsetParent === null) continue;
    const canvas = preview.querySelector("canvas.mini-video");
    if (!canvas) continue;
    const cssWidth = preview.clientWidth;
    const cssHeight = preview.clientHeight;
    if (!cssWidth || !cssHeight) continue;
    const width = Math.max(2, Math.round(cssWidth * dpr));
    const height = Math.max(2, Math.round(cssHeight * dpr));
    if (canvas.width !== width) canvas.width = width;
    if (canvas.height !== height) canvas.height = height;
    const key = `${width}x${height}`;
    let frame = fitted.has(key) ? themeVideoPreview.scratch.get(key) : null;
    if (!frame) {
      frame = themeVideoScratch(width, height);
      const context = frame.getContext("2d");
      if (!context) continue;
      // Cover: fill the card, cropping the overhanging sides of the clip.
      const scale = Math.max(width / sourceWidth, height / sourceHeight);
      const cropWidth = Math.max(1, Math.round(width / scale));
      const cropHeight = Math.max(1, Math.round(height / scale));
      context.drawImage(
        video,
        Math.round((sourceWidth - cropWidth) / 2),
        Math.round((sourceHeight - cropHeight) / 2),
        cropWidth,
        cropHeight,
        0,
        0,
        width,
        height
      );
      fitted.add(key);
    }
    const target = canvas.getContext("2d");
    if (!target) continue;
    target.drawImage(frame, 0, 0);
  }
  themeVideoPreview.painted = true;
}

function paintThemeVideoPreviews(now) {
  themeVideoPreview.frame = 0;
  if (!themePreviewVideoVisible()) return;
  const video = themePreviewVideoSource();
  if (!video) return;
  /* A paused or still-loading clip is drawn once so a card never sits empty;
     the loop then stops until playback starts (see the play/seeked hooks). */
  if (video.paused || video.readyState < 2 || !video.videoWidth) {
    if (!themeVideoPreview.painted) drawThemeVideoFrame(video);
    return;
  }
  if (now - themeVideoPreview.lastPaint >= 1000 / themePreviewVideoFps) {
    themeVideoPreview.lastPaint = now;
    drawThemeVideoFrame(video);
  }
  scheduleThemeVideoPreviews();
}

function scheduleThemeVideoPreviews() {
  if (themeVideoPreview.frame) return;
  themeVideoPreview.frame = requestAnimationFrame(paintThemeVideoPreviews);
}

function startThemeVideoPreviews() {
  themeVideoPreview.painted = false;
  if (!themePreviewVideoVisible()) return;
  if (!themePreviewVideoSource()) return;
  scheduleThemeVideoPreviews();
}

/* The panel is built before the dialog opens — showThemesLibrary() runs, then
   showModal() — so the sync that hands the cards their canvases saw a shut
   dialog and left the loop unstarted. The cards then sat on their first frame
   until something else happened to sync them again. Opening the dialog is what
   makes the previews visible, so it is also where the loop starts. */
wallpaperDialog.addEventListener("toggle", () => {
  if (wallpaperDialog.open) startThemeVideoPreviews();
});

const wallpaperVideoForPreviews = document.querySelector("#wallpaper-video");
if (wallpaperVideoForPreviews) {
  /* Autoplay, a resume after the tab comes back, or a seek all bring the loop
     back if it had stopped on a paused clip. */
  for (const eventName of ["play", "playing", "seeked", "loadeddata"]) {
    wallpaperVideoForPreviews.addEventListener(eventName, startThemeVideoPreviews);
  }
}

function showThemesLibrary() {
  clearWallpaperNotice();
  wallpaperEditor.hidden = true;
  wallpaperLibrary.hidden = true;
  musicLibrary.hidden = true;
  quotesLibrary.hidden = true;
  timeWeatherLibrary.hidden = true;
  widgetsLibrary.hidden = true;
  themesLibrary.hidden = false;
  wallpaperSettingsTab.classList.remove("is-active");
  wallpaperSettingsTab.removeAttribute("aria-current");
  musicSettingsTab.classList.remove("is-active");
  musicSettingsTab.removeAttribute("aria-current");
  quotesSettingsTab.classList.remove("is-active");
  quotesSettingsTab.removeAttribute("aria-current");
  timeWeatherSettingsTab.classList.remove("is-active");
  timeWeatherSettingsTab.removeAttribute("aria-current");
  widgetsSettingsTab.classList.remove("is-active");
  widgetsSettingsTab.removeAttribute("aria-current");
  themesSettingsTab.classList.add("is-active");
  themesSettingsTab.setAttribute("aria-current", "page");
  wallpaperDialog.style.display = "grid";
  renderUserThemes();
  ensureThemeReorderHandles();
  applyThemeOrder();
  syncThemeOrderButton();
  syncThemePreviews();
  syncThemeChoices();
  syncNightThemeUI();
  syncThemeGridRows();
  syncGlassPanel();
  if (themeEditorTheme) syncThemeEditor();
  zenLibrary.hidden = true;
  zenSettingsTab.classList.remove("is-active");
  zenSettingsTab.removeAttribute("aria-current");
  animateSettingsPanel(themesLibrary);
}

/* Which nav button owns each panel. The highlight and the section are set in
   the same place, so a panel opened from a custom shortcut, or restored when
   the dialog reopens, cannot leave another name lit in the sidebar. */
const settingsPanelTabs = new Map([
  [wallpaperLibrary, wallpaperSettingsTab],
  [wallpaperEditor, wallpaperSettingsTab],
  [musicLibrary, musicSettingsTab],
  [quotesLibrary, quotesSettingsTab],
  [timeWeatherLibrary, timeWeatherSettingsTab],
  [widgetsLibrary, widgetsSettingsTab],
  [themesLibrary, themesSettingsTab],
  [zenLibrary, zenSettingsTab],
  [shortcutsLibrary, shortcutsSettingsTab],
  [backupLibrary, backupSettingsTab],
  [aboutLibrary, aboutSettingsTab]
]);
let lastSettingsTab = null;

function animateSettingsPanel(panel) {
  /* One place decides what the dialog is showing. Every show*Library() used to
     hide its own list of siblings, so a panel added later (Backup, Shortcuts)
     could stay visible, and a late async show could pull the wallpaper list
     back over a section the user had already chosen. */
  for (const section of document.querySelectorAll('.settings-content > section')) {
    if (section === panel) continue;
    section.hidden = true;
  }
  panel.hidden = false;
  /* The theme editor is declared further down the file, so it is matched by
     its id rather than by reference. */
  const ownerTab = settingsPanelTabs.get(panel)
    || (panel && panel.id === "theme-editor" ? themesSettingsTab : null);
  if (ownerTab) {
    for (const item of document.querySelectorAll('.settings-nav-item')) {
      const active = item === ownerTab;
      item.classList.toggle('is-active', active);
      if (active) item.setAttribute('aria-current', 'page');
      else item.removeAttribute('aria-current');
    }
    lastSettingsTab = ownerTab;
  }
  panel.classList.remove("settings-panel-enter");
  void panel.offsetWidth;
  panel.classList.add("settings-panel-enter");
}

async function initializeWallpaperSettings() {
  const state = await readWallpaperLibrary();
  savedWallpapers = state.wallpapers.map((wallpaper) => {
    const preset = systemWallpaperPresets.find((item) => item.id === wallpaper.id);
    return preset
      ? normalizeWallpaper({ ...preset, ...wallpaper, imageUrl: preset.imageUrl, isBuiltin: true })
      : normalizeWallpaper({ ...wallpaper, isBuiltin: false });
  });

  const settings = state.settings || {};
  const systemIds = new Set(systemWallpaperPresets.map((wallpaper) => wallpaper.id));
  const userIds = new Set(savedWallpapers.filter((wallpaper) => !wallpaper.isBuiltin).map((wallpaper) => wallpaper.id));
  systemWallpaperOrder = [
    ...(Array.isArray(settings.systemOrder) ? settings.systemOrder.filter((id) => systemIds.has(id)) : []),
    ...systemWallpaperPresets.map((wallpaper) => wallpaper.id)
  ].filter((id, index, order) => order.indexOf(id) === index);
  userWallpaperOrder = [
    ...(Array.isArray(settings.userOrder) ? settings.userOrder.filter((id) => userIds.has(id)) : []),
    ...userIds
  ].filter((id, index, order) => order.indexOf(id) === index);
  defaultWallpaperId = systemIds.has(settings.defaultId) || userIds.has(settings.defaultId)
    ? settings.defaultId
    : builtinWallpaperId;
  const activeId = systemIds.has(settings.activeId) || userIds.has(settings.activeId)
    ? settings.activeId
    : defaultWallpaperId;
  const activeWallpaper = getWallpaperById(activeId);
  activeWallpaperId = activeWallpaper.id;

  // Load the new tab rotation state before deciding what to show.
  try {
    const rotationState = await readWallpaperRotation();
    rotationEnabled = Boolean(rotationState && rotationState.enabled);
    rotationWallpaperIds = Array.isArray(rotationState && rotationState.ids) ? [...rotationState.ids] : [];
    rotationLastWallpaperId = (rotationState && rotationState.lastId) || null;
  } catch (error) {
    rotationEnabled = false;
    rotationWallpaperIds = [];
    rotationLastWallpaperId = null;
    showToast(`Couldn't load wallpaper rotation: ${error.message}`);
  }

  if (rotationEnabled && applyRandomRotationWallpaper()) {
    // Rotation stays in memory only, so the stored active wallpaper is
    // restored as soon as the feature is turned off. With no list created
    // the pick comes from every stored wallpaper (system and the user's own).
    // Persist the pick so the next new tab avoids repeating this wallpaper.
    saveWallpaperRotation().catch(() => {});
  } else {
    applyWallpaperToPage(activeWallpaper);
  }
  /* A day whose wallpaper no longer exists is released on load. */
  const knownAssignments = weekdayAssignments.map((id) => (id && getWallpaperById(id) ? id : null));
  if (knownAssignments.some((id, index) => id !== weekdayAssignments[index])) {
    weekdayAssignments = knownAssignments;
    saveWeekdayAssignments();
  }

  renderRotationList();
  renderWallpaperGrid();
  applyWeekdayWallpaper().catch(() => {});

  // Force close the dialog immediately on startup
  if (wallpaperDialog) {
    wallpaperDialog.close();
    wallpaperDialog.removeAttribute('open');
  }
}

const wallpaperReady = initializeWallpaperSettings();
wallpaperReady.catch((error) => showToast(`Couldn't load wallpaper settings: ${error.message}`));

/* Midnight, or first waking up after it: a weekday wallpaper takes over once. */
window.setInterval(() => {
  if (document.visibilityState === "hidden") return;
  applyWeekdayWallpaper().catch(() => {});
}, 30 * 1000);
const musicReady = initializeMusicSettings();
musicReady.catch((error) => showToast(`Couldn't load music settings: ${error.message}`));

const settingsToggle = document.querySelector("#settings-toggle");
settingsToggle.addEventListener("click", async () => {
  try {
    // 1. Handle closing first if it's open
    if (wallpaperDialog.open) {
      wallpaperDialog.close();
      wallpaperDialog.style.display = 'none';
      return;
    }

    // 2. Handle opening, back on whichever panel was open last time
    await Promise.all([wallpaperReady, musicReady]);
    renderWallpaperGrid();
    if (lastSettingsTab && lastSettingsTab.isConnected) lastSettingsTab.click();
    else showWallpaperLibrary();

    // Ensure style is grid before showing
    wallpaperDialog.style.display = 'grid';
    wallpaperDialog.showModal();
    setWallpaperMotionPaused(true);
    syncWallpaperLibraryPreviews();
  } catch (error) {
    console.error("Settings toggle error:", error);
    showToast(`Couldn't open wallpaper settings: ${error.message}`);
  }
});

/* Closing the panel — the gear, a backdrop click, Escape — used to leave focus
   on a control inside the now-hidden dialog, so the next Tab press went
   nowhere visible. Hand focus back to the gear instead. */
wallpaperDialog.addEventListener("close", () => {
  setWallpaperMotionPaused(false);
  syncWallpaperLibraryPreviews();
  wallpaperDialog.style.display = "none";
  if (wallpaperDialog.contains(document.activeElement)) {
    settingsToggle.focus({ preventScroll: true });
  }
});

wallpaperSettingsTab.addEventListener("click", () => {
  renderWallpaperGrid();
  showWallpaperLibrary();
});

musicSettingsTab.addEventListener("click", async () => {
  try {
    await musicReady;
    renderMusicTracks();
    showMusicLibrary();
  } catch (error) {
    showToast(`Couldn't load music settings: ${error.message}`);
  }
});

quotesSettingsTab.addEventListener("click", () => {
  showQuotesLibrary();
});

timeWeatherSettingsTab.addEventListener("click", () => {
  showTimeWeatherLibrary();
});

widgetsSettingsTab.addEventListener("click", () => {
  showWidgetsLibrary();
});

themesSettingsTab.addEventListener("click", () => {
  syncThemeChoices();
  showThemesLibrary();
});

/* The theme picker is a radio group, so the arrow keys move the selection the
   way a native radio group does instead of requiring a tab through every card. */
themesLibrary.addEventListener("keydown", (event) => {
  if (!["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp", "Home", "End"].includes(event.key)) return;
  const current = event.target.closest("[data-theme-choice]");
  if (!current) return;
  const cards = [...document.querySelectorAll("[data-theme-card]")];
  if (!cards.length) return;
  event.preventDefault();
  const index = cards.findIndex((card) => card.contains(current));
  const forward = event.key === "ArrowRight" || event.key === "ArrowDown";
  const nextIndex = event.key === "Home"
    ? 0
    : event.key === "End"
      ? cards.length - 1
      : (index + (forward ? 1 : -1) + cards.length) % cards.length;
  const next = cards[nextIndex].querySelector("[data-theme-choice]");
  if (!next) return;
  next.focus();
  setTheme(next.dataset.themeChoice);
});

/* One delegated handler covers the system cards and any imported theme, so
   the two grids behave identically without rebinding after every import. */
themesLibrary.addEventListener("click", (event) => {
  const choice = event.target.closest("[data-theme-choice]");
  if (choice) {
    setTheme(choice.dataset.themeChoice);
    return;
  }
  const edit = event.target.closest("[data-theme-edit]");
  if (edit) {
    openThemeEditor(edit.dataset.themeEdit);
    return;
  }
  const reset = event.target.closest("[data-theme-reset]");
  if (reset) {
    const theme = reset.dataset.themeReset;
    if (!hasThemeOverrides(theme)) return;
    delete themeOverrides[theme];
    refreshThemeCustomization(theme);
    showToast(`${themePresets[theme].label} theme reset`);
    return;
  }
  const remove = event.target.closest("[data-theme-delete]");
  if (remove) deleteUserTheme(remove.dataset.themeDelete);
  /* The rest of the card picks the theme too: its padding and the actions row
     used to be dead space, so a click that looked like it hit the card did
     nothing. */
  const card = event.target.closest("[data-theme-card]");
  if (card && !event.target.closest("button, input, a, select, textarea")) {
    setTheme(card.dataset.themeCard);
  }
});

/* ---------- theme editor: font colour, widget colour, widget shadow ---------- */

const themeEditor = document.querySelector("#theme-editor");
const themeEditorTitle = document.querySelector("#theme-editor-title");
const themeEditorSubtitle = document.querySelector("#theme-editor-subtitle");
const themeEditorFont = document.querySelector("#theme-editor-font");
const themeEditorWidget = document.querySelector("#theme-editor-widget");
const themeEditorShadow = document.querySelector("#theme-editor-shadow");
const themeEditorFontValue = document.querySelector("#theme-editor-font-value");
const themeEditorWidgetValue = document.querySelector("#theme-editor-widget-value");
const themeEditorShadowValue = document.querySelector("#theme-editor-shadow-value");
const themeEditorScrim = document.querySelector("#theme-editor-scrim");
const themeEditorScrimValue = document.querySelector("#theme-editor-scrim-value");
const themeEditorScrimStrength = document.querySelector("#theme-editor-scrim-strength");
const themeEditorScrimStrengthRow = document.querySelector("#theme-editor-scrim-strength-row");
const themeEditorScrimStrengthValue = document.querySelector("#theme-editor-scrim-strength-value");
const themeEditorWidgetTransparency = document.querySelector("#theme-editor-widget-transparency");
const themeEditorWidgetTransparencyValue = document.querySelector("#theme-editor-widget-transparency-value");
const themeEditorWidgetBlur = document.querySelector("#theme-editor-widget-blur");
const themeEditorWidgetBlurValue = document.querySelector("#theme-editor-widget-blur-value");
const themeEditorOutline = document.querySelector("#theme-editor-outline");
const themeEditorOutlineValue = document.querySelector("#theme-editor-outline-value");
const themeEditorHalo = document.querySelector("#theme-editor-halo");
const themeEditorHaloValue = document.querySelector("#theme-editor-halo-value");
const themeEditorPreview = document.querySelector("#theme-editor-preview");
const themeEditorNeonRow = document.querySelector("#theme-editor-neon-row");
const themeEditorNeon = document.querySelector("#theme-editor-neon");
const themeEditorNeonValue = document.querySelector("#theme-editor-neon-value");
const themeEditorNeonSwatchesRow = document.querySelector("#theme-editor-neon-swatches-row");
const themeEditorNeonSwatchesValue = document.querySelector("#theme-editor-neon-swatches-value");
const neonSwatchList = document.querySelector("#neon-swatch-list");
const neonSwatchAdd = document.querySelector("#neon-swatch-add");
const themeEditorMangaMonoRow = document.querySelector("#theme-editor-manga-mono-row");
const themeEditorMangaMono = document.querySelector("#theme-editor-manga-mono");
const themeEditorMangaMonoValue = document.querySelector("#theme-editor-manga-mono-value");
const themeEditorMangaDotsRow = document.querySelector("#theme-editor-manga-dots-row");
const themeEditorMangaDots = document.querySelector("#theme-editor-manga-dots");
const themeEditorMangaDotsValue = document.querySelector("#theme-editor-manga-dots-value");
const themeEditorMangaWashRow = document.querySelector("#theme-editor-manga-wash-row");
const themeEditorMangaWash = document.querySelector("#theme-editor-manga-wash");
const themeEditorMangaWashValue = document.querySelector("#theme-editor-manga-wash-value");
const themeEditorAnimeDayRow = document.querySelector("#theme-editor-anime-day-row");
const themeEditorAnimeDay = document.querySelector("#theme-editor-anime-day");
const themeEditorAnimeDayValue = document.querySelector("#theme-editor-anime-day-value");

/* Manga is drawn three ways: the wallpaper pushed to black and white, a
   screentone dot pattern over it, and a pale paper wash behind the content.
   All three are switches rather than fixed rules, because not every wallpaper
   reads well as ink. They sit outside the theme overrides: they change how the
   page is drawn, not a colour value. */
const mangaLookStorageKey = "stillroom-manga-look";
const mangaLook = { mono: true, dots: true, wash: true };
try {
  const storedLook = JSON.parse(localStorage.getItem(mangaLookStorageKey) || "{}");
  if (storedLook && typeof storedLook === "object") {
    if (storedLook.mono === false) mangaLook.mono = false;
    if (storedLook.dots === false) mangaLook.dots = false;
    if (storedLook.wash === false) mangaLook.wash = false;
  }
} catch (error) {
  console.error("Couldn't read the Manga switches:", error);
}

function saveMangaLook() {
  try {
    localStorage.setItem(mangaLookStorageKey, JSON.stringify(mangaLook));
  } catch (error) {
    console.error("Couldn't save the Manga switches:", error);
  }
}

/* The stylesheet reads these two classes, so the page, the editor mock and
   every Manga theme card follow the switches immediately. */
function applyMangaLook() {
  const root = document.documentElement;
  root.classList.toggle("manga-mono-off", !mangaLook.mono);
  root.classList.toggle("manga-dots-off", !mangaLook.dots);
  root.classList.toggle("manga-wash-off", !mangaLook.wash);
}

applyMangaLook();

function syncMangaLookControls() {
  if (themeEditorMangaMono) themeEditorMangaMono.checked = mangaLook.mono;
  if (themeEditorMangaDots) themeEditorMangaDots.checked = mangaLook.dots;
  if (themeEditorMangaWash) themeEditorMangaWash.checked = mangaLook.wash;
  if (themeEditorMangaMonoValue) themeEditorMangaMonoValue.textContent = mangaLook.mono ? "On" : "Off";
  if (themeEditorMangaDotsValue) themeEditorMangaDotsValue.textContent = mangaLook.dots ? "On" : "Off";
  if (themeEditorMangaWashValue) themeEditorMangaWashValue.textContent = mangaLook.wash ? "On" : "Off";
}

syncMangaLookControls();

if (themeEditorMangaMono) {
  themeEditorMangaMono.addEventListener("change", () => {
    mangaLook.mono = themeEditorMangaMono.checked;
    saveMangaLook();
    applyMangaLook();
    syncMangaLookControls();
  });
}

if (themeEditorMangaDots) {
  themeEditorMangaDots.addEventListener("change", () => {
    mangaLook.dots = themeEditorMangaDots.checked;
    saveMangaLook();
    applyMangaLook();
    syncMangaLookControls();
  });
}

if (themeEditorMangaWash) {
  themeEditorMangaWash.addEventListener("change", () => {
    mangaLook.wash = themeEditorMangaWash.checked;
    saveMangaLook();
    applyMangaLook();
    syncMangaLookControls();
  });
}

/* The Anime theme is painted two ways: the night palette it ships with, and a
   bright daylight palette with ink outlines. It is a switch rather than a
   second theme, because the layout, the type and the Sakuga motion stay the
   same; only the paint changes. Like the Manga switches it lives outside the
   theme overrides and reaches the page through a root class. */
const animeDayStorageKey = "stillroom-anime-day";
let animeDay = false;
try {
  animeDay = localStorage.getItem(animeDayStorageKey) === "1";
} catch (error) {
  console.error("Couldn't read the Anime palette:", error);
}

function saveAnimeDay() {
  try {
    localStorage.setItem(animeDayStorageKey, animeDay ? "1" : "0");
  } catch (error) {
    console.error("Couldn't save the Anime palette:", error);
  }
}

/* The stylesheet reads this class, so the page, the editor mock and every
   Anime theme card follow the switch immediately. The effects palette listens
   for the event, so its dust turns to ink on the light page too. */
function applyAnimeDay() {
  document.documentElement.classList.toggle("anime-day", animeDay);
  document.dispatchEvent(new CustomEvent("anime-look-change"));
}

applyAnimeDay();

function syncAnimeDayControls() {
  if (themeEditorAnimeDay) themeEditorAnimeDay.checked = animeDay;
  if (themeEditorAnimeDayValue) themeEditorAnimeDayValue.textContent = animeDay ? "On" : "Off";
}

syncAnimeDayControls();

if (themeEditorAnimeDay) {
  themeEditorAnimeDay.addEventListener("change", () => {
    animeDay = themeEditorAnimeDay.checked;
    saveAnimeDay();
    applyAnimeDay();
    syncAnimeDayControls();
    /* The clock, date and quote are painted text: their fill and halo are
       written from the colour they had at the last paint, so they have to be
       repainted for the new palette or the old white glow stays on a white
       page. */
    applyWidgetBackgrounds();
    applySettingsCardAppearance();
    syncThemePreviews();
    syncThemeMock();
  });
}

/* Favourite neon colours, kept outside the theme overrides because they are
   a palette to pick from rather than part of the current theme. */
const neonSwatchesStorageKey = "stillroom-neon-swatches";
const neonSwatchLimit = 8;
let neonSwatches = [];
try {
  const storedSwatches = JSON.parse(localStorage.getItem(neonSwatchesStorageKey) || "[]");
  if (Array.isArray(storedSwatches)) {
    neonSwatches = storedSwatches
      .filter((value) => /^#[0-9a-f]{6}$/i.test(value))
      .slice(0, neonSwatchLimit)
      .map((value) => value.toLowerCase());
  }
} catch (error) {
  console.error("Couldn't read the saved neon colours:", error);
}

function saveNeonSwatches() {
  try {
    localStorage.setItem(neonSwatchesStorageKey, JSON.stringify(neonSwatches));
  } catch (error) {
    console.error("Couldn't save the neon colours:", error);
  }
}

function renderNeonSwatches(current) {
  if (!neonSwatchList || !neonSwatchAdd) return;
  const colour = (current || neonDefaultColour).toLowerCase();
  neonSwatchList.textContent = "";
  for (const hex of neonSwatches) {
    const item = document.createElement("span");
    item.className = "neon-swatch-item";
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "neon-swatch";
    chip.dataset.neonSwatch = hex;
    chip.style.setProperty("--swatch", hex);
    chip.title = `${hex.toUpperCase()} — apply this neon`;
    chip.setAttribute("aria-label", `Apply neon colour ${hex.toUpperCase()}`);
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "neon-swatch-remove";
    remove.title = `Forget ${hex.toUpperCase()}`;
    remove.setAttribute("aria-label", `Remove saved neon colour ${hex.toUpperCase()}`);
    remove.textContent = "\u00d7";
    item.append(chip, remove);
    neonSwatchList.append(item);
  }
  const saved = neonSwatches.includes(colour);
  neonSwatchAdd.disabled = saved || neonSwatches.length >= neonSwatchLimit;
  neonSwatchAdd.title = saved
    ? "This colour is already saved"
    : neonSwatches.length >= neonSwatchLimit
      ? `Only ${neonSwatchLimit} colours fit — forget one first`
      : "Save this colour as a swatch";
  neonSwatchAdd.setAttribute("aria-label", neonSwatchAdd.title);
}

function syncThemeEditor(options = {}) {
  if (!themeEditorTheme) return;
  /* A drag only has to repaint the mock; the rows, labels and swatches catch
     up once the control is released. */
  if (options.light) {
    const mock = document.querySelector("#theme-editor-preview");
    if (mock) {
      const wallpaper = appliedWallpaper || getWallpaperById(activeWallpaperId);
      const imageUrl = themePreviewWallpaperUrl(wallpaper);
      applyThemePreviewStyle(mock, themeEditorTheme, imageUrl);
    }
    return;
  }
  const preset = themePresets[themeEditorTheme];
  const override = themeOverride(themeEditorTheme);
  themeEditorTitle.textContent = `Customize ${preset.label}`;
  themeEditorSubtitle.textContent = settingsLiveApply()
    ? "Each change reaches your new tab as you make it."
    : "Drag to preview it here, then Apply to new tab.";
  syncThemeMock({ content: options.light !== true });
  if (options.previews !== false) syncThemePreviews();
  // Only Dark neon has a neon colour to choose; the row hides for the rest.
  themeEditorNeonRow.hidden = themeEditorTheme !== "neon";
  themeEditorNeon.value = override.neonColor || neonDefaultColour;
  themeEditorNeonValue.textContent = (override.neonColor || neonDefaultColour).toUpperCase();
  themeEditorNeonSwatchesRow.hidden = themeEditorTheme !== "neon";
  themeEditorMangaMonoRow.hidden = themeEditorTheme !== "manga";
  themeEditorMangaDotsRow.hidden = themeEditorTheme !== "manga";
  themeEditorMangaWashRow.hidden = themeEditorTheme !== "manga";
  themeEditorAnimeDayRow.hidden = themeEditorTheme !== "anime";
  syncMangaLookControls();
  syncAnimeDayControls();
  themeEditorNeonSwatchesValue.textContent = neonSwatches.length ? `${neonSwatches.length} saved` : "None yet";
  if (themeEditorTheme === "neon") renderNeonSwatches(themeEditorNeon.value);
  themeEditorFont.value = override.fontColor || preset.fontColor;
  themeEditorWidget.value = override.widgetColor || rgbToHex(preset.widget);
  themeEditorShadow.value = Number.isFinite(override.shadow) ? override.shadow : 50;
  themeEditorFontValue.textContent = override.fontColor ? override.fontColor.toUpperCase() : "Theme default";
  themeEditorWidgetValue.textContent = override.widgetColor ? override.widgetColor.toUpperCase() : "Theme default";
  themeEditorShadowValue.textContent = Number.isFinite(override.shadow) ? `${override.shadow}%` : "Theme default";
  themeEditorWidgetTransparency.value = String(Number.isFinite(override.widgetTransparency) ? override.widgetTransparency : 0);
  themeEditorWidgetBlur.value = String(Number.isFinite(override.widgetBlur) ? override.widgetBlur : 0);
  themeEditorOutline.value = String(Number.isFinite(override.outlineStrength) ? override.outlineStrength : 40);
  themeEditorHalo.value = String(Number.isFinite(override.haloStrength) ? override.haloStrength : 100);
  themeEditorWidgetTransparencyValue.textContent = Number.isFinite(override.widgetTransparency) ? `${override.widgetTransparency}%` : "Theme default";
  themeEditorWidgetBlurValue.textContent = Number.isFinite(override.widgetBlur) ? `${override.widgetBlur}%` : "Theme default";
  themeEditorOutlineValue.textContent = Number.isFinite(override.outlineStrength) ? `${override.outlineStrength}%` : "40%";
  themeEditorHaloValue.textContent = Number.isFinite(override.haloStrength) ? `${override.haloStrength}%` : "100%";
  // The scrim works on every theme; strength only shows while it is on.
  themeEditorScrim.checked = override.scrim === true;
  themeEditorScrimValue.textContent = themeEditorScrim.checked ? "On" : "Off";
  themeEditorScrimStrengthRow.hidden = !themeEditorScrim.checked;
  themeEditorScrimStrength.value = String(Number.isFinite(override.scrimStrength) ? override.scrimStrength : 100);
  themeEditorScrimStrengthValue.textContent = `${themeEditorScrimStrength.value}%`;
  themeEditor.querySelectorAll("[data-theme-clear]").forEach((button) => {
    button.disabled = override[button.dataset.themeClear] === undefined;
  });
}

/* While a colour is being dragged in the picker only the live page and the
   editor's own labels follow along: saving and redrawing fourteen preview
   cards on every pointer move is what made the knob lag behind the cursor. */
let colourPickerPreviewing = false;
/* Set while a slider thumb is held: the page and the mock follow the value,
   but the storage write and the fourteen preview cards wait for the release. */
let themeLivePreview = 0;
let themePreviewFrame = 0;
let themePreviewPending = null;

function refreshThemeCustomization(theme) {
  if (colourPickerPreviewing || themeLivePreview > 0) {
    /* One repaint per tick, however fast the pointer streams events (a timeout
       rather than a frame, so a parked rAF cannot freeze it). The tick only
       repaints what a drag can change — the page's variables and the mock —
       and leaves the fourteen preview cards and the settings rows for the
       release, which is what took the drag from sticky to smooth. */
    themePreviewPending = theme;
    if (!themePreviewFrame) {
      themePreviewFrame = setTimeout(() => {
        themePreviewFrame = 0;
        const pending = themePreviewPending;
        themePreviewPending = null;
        if (pending === themeId) applyThemeCustomization({ quiet: true });
        if (themeEditorTheme === pending) syncThemeEditor({ previews: false, light: true });
      }, 40);
    }
    return;
  }
  saveThemeOverrides();
  if (theme === themeId) applyThemeCustomization();
  /* Live apply: the theme being edited reaches the new tab as it is changed,
     instead of waiting for Apply. Held back on a match with the tier rule so
     the staged levels keep their button as the only way in. */
  else if (settingsLiveApply() && themeEditorTheme === theme && themeEditor && !themeEditor.hidden) {
    applyEditedTheme(theme);
  }
  syncThemeChoices();
  syncThemePreviews();
  if (themeEditorTheme === theme) syncThemeEditor();
  syncGlassPanel();
}

function setThemeOverride(theme, key, value) {
  if (!theme || !themePresets[theme]) return;
  const entry = { ...themeOverride(theme) };
  if (value === undefined || value === null || value === "") delete entry[key];
  else entry[key] = value;
  if (Object.keys(entry).length) themeOverrides[theme] = entry;
  else delete themeOverrides[theme];
  refreshThemeCustomization(theme);
}

function openThemeEditor(theme) {
  if (!themePresets[theme]) return;
  themeEditorTheme = theme;
  // Open as its own panel, the way the wallpaper preview does: the theme
  // grid is put away so the editor is never something you scroll past.
  themesLibrary.hidden = true;
  themeEditor.hidden = false;
  animateSettingsPanel(themeEditor);
  themeWeekdayDraft = themeWeekdayOf(theme);
  syncApplyButtonControls();
  syncThemeEditor();
  syncThemeWeekdayControl();
  // Keep the mock's clock and greeting honest while the window is open.
  clearInterval(themeMockClock);
  themeMockClock = setInterval(updateThemeMockContent, 20000);
  themeEditor.querySelector(".theme-editor-row input, .theme-editor-row button")?.focus({ preventScroll: true });
}

function hideThemeEditor() {
  themeEditorTheme = null;
  themeWeekdayDraft = null;
  themeEditor.hidden = true;
  clearInterval(themeMockClock);
  themeMockClock = null;
}

function closeThemeEditor() {
  const wasOpen = !themeEditor.hidden;
  hideThemeEditor();
  themesLibrary.hidden = false;
  if (wasOpen && themesSettingsTab.classList.contains("is-active")) animateSettingsPanel(themesLibrary);
}





themeEditorNeon.addEventListener("input", () => setThemeOverride(themeEditorTheme, "neonColor", themeEditorNeon.value));

neonSwatchAdd.addEventListener("click", () => {
  if (!themeEditorTheme) return;
  const hex = (themeEditorNeon.value || neonDefaultColour).toLowerCase();
  if (neonSwatches.includes(hex) || neonSwatches.length >= neonSwatchLimit) return;
  neonSwatches.push(hex);
  saveNeonSwatches();
  syncThemeEditor();
});

neonSwatchList.addEventListener("click", (event) => {
  const chip = event.target.closest("[data-neon-swatch]");
  if (chip) {
    setThemeOverride(themeEditorTheme || "neon", "neonColor", chip.dataset.neonSwatch);
    return;
  }
  const remove = event.target.closest(".neon-swatch-remove");
  if (!remove) return;
  const hex = remove.parentElement.querySelector("[data-neon-swatch]")?.dataset.neonSwatch;
  if (!hex) return;
  neonSwatches = neonSwatches.filter((value) => value !== hex);
  saveNeonSwatches();
  syncThemeEditor();
});
themeEditorFont.addEventListener("input", () => setThemeOverride(themeEditorTheme, "fontColor", themeEditorFont.value));
themeEditorWidget.addEventListener("input", () => setThemeOverride(themeEditorTheme, "widgetColor", themeEditorWidget.value));
themeEditorShadow.addEventListener("input", () => setThemeOverride(themeEditorTheme, "shadow", Number(themeEditorShadow.value)));
themeEditorWidgetTransparency.addEventListener("input", () => {
  const value = Number(themeEditorWidgetTransparency.value);
  setThemeOverride(themeEditorTheme, "widgetTransparency", value > 0 ? value : undefined);
});
themeEditorWidgetBlur.addEventListener("input", () => {
  const value = Number(themeEditorWidgetBlur.value);
  setThemeOverride(themeEditorTheme, "widgetBlur", value > 0 ? value : undefined);
});
themeEditorOutline.addEventListener("input", () => {
  setThemeOverride(themeEditorTheme, "outlineStrength", Number(themeEditorOutline.value));
});
themeEditorHalo.addEventListener("input", () => {
  setThemeOverride(themeEditorTheme, "haloStrength", Number(themeEditorHalo.value));
});

/* ---------- colour picker: one popup behind every colour input -----------
   Chrome's own picker has no confirm or cancel, so a colour change could only
   be finished by clicking elsewhere. This popup owns the whole gesture: the
   knob tracks the pointer, the page previews live, and the change is kept on
   the tick or dropped on the cross. */

const colourPicker = document.querySelector("#colour-picker");
const colourPickerArea = document.querySelector("#colour-picker-area");
const colourPickerKnob = document.querySelector("#colour-picker-knob");
const colourPickerHue = document.querySelector("#colour-picker-hue");
const colourPickerHueKnob = document.querySelector("#colour-picker-hue-knob");
const colourPickerChip = document.querySelector("#colour-picker-chip");
const colourPickerHex = document.querySelector("#colour-picker-hex");
const colourPickerConfirm = document.querySelector("#colour-picker-confirm");
const colourPickerCancel = document.querySelector("#colour-picker-cancel");
const colourPickerRecents = document.querySelector("#colour-picker-recents");
const colourRecentsStorageKey = "stillroom-recent-colours";
const colourRecentsLimit = 8;

let colourPickerInput = null;
let colourPickerOriginal = "#ffffff";
let colourPickerHsv = { h: 200, s: 100, v: 100 };
let colourPickerFrame = 0;
let colourRecents = [];

try {
  const storedRecents = JSON.parse(localStorage.getItem(colourRecentsStorageKey) || "[]");
  if (Array.isArray(storedRecents)) {
    colourRecents = storedRecents
      .filter((value) => /^#[0-9a-f]{6}$/i.test(value))
      .slice(0, colourRecentsLimit)
      .map((value) => value.toLowerCase());
  }
} catch (error) {
  console.error("Couldn't read the recent colours:", error);
}

function saveColourRecents() {
  try {
    localStorage.setItem(colourRecentsStorageKey, JSON.stringify(colourRecents));
  } catch (error) {
    console.error("Couldn't save the recent colours:", error);
  }
}

/* Newest first, no duplicates, so the row stays the eight colours you actually
   reached for rather than a history. */
function rememberColour(hex) {
  const value = String(hex || "").toLowerCase();
  if (!/^#[0-9a-f]{6}$/.test(value)) return;
  colourRecents = [value, ...colourRecents.filter((entry) => entry !== value)].slice(0, colourRecentsLimit);
  saveColourRecents();
}

function renderColourRecents() {
  colourPickerRecents.replaceChildren();
  for (const hex of colourRecents) {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "colour-picker-recent";
    chip.dataset.colour = hex;
    chip.style.setProperty("--chip", hex);
    chip.title = `${hex.toUpperCase()} — use this colour`;
    chip.setAttribute("aria-label", `Use recent colour ${hex.toUpperCase()}`);
    colourPickerRecents.append(chip);
  }
}

function hexToHsv(hex) {
  const value = /^#[0-9a-f]{6}$/i.test(hex || "") ? hex.slice(1) : "ffffff";
  const r = parseInt(value.slice(0, 2), 16) / 255;
  const g = parseInt(value.slice(2, 4), 16) / 255;
  const b = parseInt(value.slice(4, 6), 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;
  let h = 0;
  if (delta) {
    if (max === r) h = 60 * (((g - b) / delta) % 6);
    else if (max === g) h = 60 * ((b - r) / delta + 2);
    else h = 60 * ((r - g) / delta + 4);
  }
  if (h < 0) h += 360;
  return { h, s: max ? (delta / max) * 100 : 0, v: max * 100 };
}

function hsvToHex({ h, s, v }) {
  const sat = s / 100;
  const val = v / 100;
  const chroma = val * sat;
  const x = chroma * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = val - chroma;
  let rgb;
  if (h < 60) rgb = [chroma, x, 0];
  else if (h < 120) rgb = [x, chroma, 0];
  else if (h < 180) rgb = [0, chroma, x];
  else if (h < 240) rgb = [0, x, chroma];
  else if (h < 300) rgb = [x, 0, chroma];
  else rgb = [chroma, 0, x];
  return `#${rgb.map((n) => Math.round((n + m) * 255).toString(16).padStart(2, "0")).join("")}`;
}

function paintColourPicker() {
  const { h, s, v } = colourPickerHsv;
  const hex = hsvToHex(colourPickerHsv);
  colourPickerArea.style.setProperty("--picker-hue", `hsl(${h} 100% 50%)`);
  colourPickerKnob.style.left = `${s}%`;
  colourPickerKnob.style.top = `${100 - v}%`;
  colourPickerHueKnob.style.left = `${(h / 360) * 100}%`;
  colourPickerChip.style.setProperty("--chip", hex);
  if (document.activeElement !== colourPickerHex) colourPickerHex.value = hex.toUpperCase();
  colourPickerArea.setAttribute("aria-valuetext", hex.toUpperCase());
  colourPickerHue.setAttribute("aria-valuetext", `${Math.round(h)} degrees`);
  return hex;
}

/* One page update per frame at most, and none while the pointer is between
   frames — the knob itself moves immediately. */
function scheduleColourPickerPush() {
  if (!colourPickerInput) return;
  const hex = hsvToHex(colourPickerHsv);
  colourPickerInput.value = hex;
  if (colourPickerFrame) return;
  colourPickerFrame = requestAnimationFrame(() => {
    colourPickerFrame = 0;
    if (!colourPickerInput) return;
    colourPickerPreviewing = true;
    colourPickerInput.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

function positionColourPicker(input) {
  const host = colourPicker.offsetParent || document.body;
  const hostRect = host.getBoundingClientRect();
  const rect = input.getBoundingClientRect();
  const width = colourPicker.offsetWidth;
  const height = colourPicker.offsetHeight;
  const margin = 8;
  let left = rect.left - hostRect.left;
  let top = rect.bottom - hostRect.top + margin;
  if (top + height > hostRect.height - margin) {
    top = Math.max(margin, rect.top - hostRect.top - height - margin);
  }
  left = Math.min(Math.max(margin, left), Math.max(margin, hostRect.width - width - margin));
  colourPicker.style.left = `${Math.round(left)}px`;
  colourPicker.style.top = `${Math.round(top)}px`;
}

function openColourPicker(input) {
  if (!colourPicker) return;
  if (colourPickerInput === input) return;
  if (colourPickerInput) closeColourPicker(true);
  colourPickerInput = input;
  colourPickerOriginal = /^#[0-9a-f]{6}$/i.test(input.value) ? input.value.toLowerCase() : "#ffffff";
  colourPickerHsv = hexToHsv(colourPickerOriginal);
  colourPicker.hidden = false;
  paintColourPicker();
  positionColourPicker(input);
  colourPickerHex.value = hsvToHex(colourPickerHsv).toUpperCase();
  renderColourRecents();
  colourPickerCancel.focus({ preventScroll: true });
}

function closeColourPicker(revert) {
  const input = colourPickerInput;
  if (colourPickerFrame) {
    cancelAnimationFrame(colourPickerFrame);
    colourPickerFrame = 0;
  }
  colourPicker.hidden = true;
  colourPickerInput = null;
  colourPickerPreviewing = false;
  if (!input) return;
  input.value = revert ? colourPickerOriginal : hsvToHex(colourPickerHsv);
  /* Cancelling only puts the page back: nothing is saved either way, so the
     stored colour stays exactly as it was before the popup opened. */
  colourPickerPreviewing = revert;
  input.dispatchEvent(new Event("input", { bubbles: true }));
  colourPickerPreviewing = false;
  if (!revert) rememberColour(input.value);
}

/* A recent chip is the whole gesture: pick it and the colour is applied. */
colourPickerRecents.addEventListener("click", (event) => {
  const chip = event.target instanceof Element ? event.target.closest("[data-colour]") : null;
  if (!chip || !colourPickerInput) return;
  colourPickerHsv = hexToHsv(chip.dataset.colour);
  paintColourPicker();
  closeColourPicker(false);
});

function colourPickerAreaFromPointer(event) {
  const rect = colourPickerArea.getBoundingClientRect();
  const s = clampVal(((event.clientX - rect.left) / rect.width) * 100, 0, 100);
  const v = 100 - clampVal(((event.clientY - rect.top) / rect.height) * 100, 0, 100);
  colourPickerHsv = { ...colourPickerHsv, s, v };
  paintColourPicker();
  scheduleColourPickerPush();
}

function colourPickerHueFromPointer(event) {
  const rect = colourPickerHue.getBoundingClientRect();
  const h = clampVal(((event.clientX - rect.left) / rect.width) * 360, 0, 359.5);
  colourPickerHsv = { ...colourPickerHsv, h };
  paintColourPicker();
  scheduleColourPickerPush();
}

/* Pointer capture keeps the drag alive outside the square, and the tracked
   element keeps it working even where capture is unavailable. */
let colourPickerDragElement = null;

for (const [element, handler] of [[colourPickerArea, colourPickerAreaFromPointer], [colourPickerHue, colourPickerHueFromPointer]]) {
  element.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    colourPickerDragElement = element;
    try {
      element.setPointerCapture(event.pointerId);
    } catch (error) {
      /* Capture is a nicety, not a requirement. */
    }
    handler(event);
  });
  element.addEventListener("pointermove", (event) => {
    if (colourPickerDragElement !== element) return;
    event.preventDefault();
    handler(event);
  });
  const release = (event) => {
    if (colourPickerDragElement === element) colourPickerDragElement = null;
    try {
      if (element.hasPointerCapture(event.pointerId)) element.releasePointerCapture(event.pointerId);
    } catch (error) {
      /* Already released. */
    }
  };
  element.addEventListener("pointerup", release);
  element.addEventListener("pointercancel", release);
}

colourPickerArea.addEventListener("keydown", (event) => {
  const step = event.shiftKey ? 10 : 2;
  const { s, v } = colourPickerHsv;
  if (event.key === "ArrowLeft") colourPickerHsv = { ...colourPickerHsv, s: clampVal(s - step, 0, 100) };
  else if (event.key === "ArrowRight") colourPickerHsv = { ...colourPickerHsv, s: clampVal(s + step, 0, 100) };
  else if (event.key === "ArrowUp") colourPickerHsv = { ...colourPickerHsv, v: clampVal(v + step, 0, 100) };
  else if (event.key === "ArrowDown") colourPickerHsv = { ...colourPickerHsv, v: clampVal(v - step, 0, 100) };
  else return;
  event.preventDefault();
  paintColourPicker();
  scheduleColourPickerPush();
});

colourPickerHue.addEventListener("keydown", (event) => {
  const step = event.shiftKey ? 12 : 3;
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  event.preventDefault();
  const h = clampVal(colourPickerHsv.h + (event.key === "ArrowRight" ? step : -step), 0, 359.5);
  colourPickerHsv = { ...colourPickerHsv, h };
  paintColourPicker();
  scheduleColourPickerPush();
});

colourPickerHex.addEventListener("input", () => {
  const raw = colourPickerHex.value.trim();
  const hex = (/^#?[0-9a-f]{6}$/i.test(raw) ? `#${raw.replace(/^#/, "")}` : "").toLowerCase();
  if (!hex) return;
  colourPickerHsv = hexToHsv(hex);
  paintColourPicker();
  scheduleColourPickerPush();
});

colourPickerHex.addEventListener("keydown", (event) => {
  if (event.key !== "Enter") return;
  event.preventDefault();
  colourPickerConfirm.click();
});

colourPickerConfirm.addEventListener("click", () => closeColourPicker(false));
colourPickerCancel.addEventListener("click", () => closeColourPicker(true));

colourPicker.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  event.preventDefault();
  event.stopPropagation();
  closeColourPicker(true);
});

/* Any click on a colour swatch opens this popup instead of Chrome's. */
document.addEventListener("click", (event) => {
  const input = event.target instanceof Element ? event.target.closest('input[type="color"]') : null;
  if (!input) return;
  event.preventDefault();
  openColourPicker(input);
}, true);

document.addEventListener("pointerdown", (event) => {
  if (!colourPickerInput || colourPicker.hidden) return;
  const target = event.target;
  if (!(target instanceof Element)) return;
  if (colourPicker.contains(target) || target.closest('input[type="color"]')) return;
  closeColourPicker(true);
}, true);

window.addEventListener("resize", () => {
  if (colourPickerInput) positionColourPicker(colourPickerInput);
});

/* Slider thumbs get the same treatment as the picker: while one is held only
   the page and the editor's mock repaint, and the single full refresh (save +
   fourteen cards) lands when the thumb is released. */
themeEditor.addEventListener("input", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLInputElement) || target.type !== "range") return;
  themeLivePreview = 1;
}, true);

themeEditor.addEventListener("change", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLInputElement) || target.type !== "range") return;
  themeLivePreview = 0;
  /* A timeout as well as a frame: the flush must happen even in a background
     tab, where animation frames are parked. */
  requestAnimationFrame(() => refreshThemeCustomization(themeEditorTheme));
  setTimeout(() => refreshThemeCustomization(themeEditorTheme), 0);
}, true);

document.querySelector(".settings-content")?.addEventListener("scroll", () => {
  if (colourPickerInput) closeColourPicker(true);
}, { passive: true });
themeEditorScrim.addEventListener("change", () => {
  if (themeEditorScrim.checked) {
    setThemeOverride(themeEditorTheme, "scrim", true);
    if (!Number.isFinite(themeOverride(themeEditorTheme).scrimStrength)) {
      setThemeOverride(themeEditorTheme, "scrimStrength", 100);
    }
  } else {
    setThemeOverride(themeEditorTheme, "scrim", undefined);
    setThemeOverride(themeEditorTheme, "scrimStrength", undefined);
  }
});

themeEditorScrimStrength.addEventListener("input", () => {
  setThemeOverride(themeEditorTheme, "scrimStrength", Number(themeEditorScrimStrength.value));
});

themeEditor.querySelectorAll("[data-theme-clear]").forEach((button) => {
  button.addEventListener("click", () => setThemeOverride(themeEditorTheme, button.dataset.themeClear, undefined));
});

/* What the mock shows becomes what the new tab shows: the overrides are
   saved, the theme is made active if it was not, and every surface is
   repainted from scratch. Header and footer carry the same button. */
function applyThemeEditor() {
  const theme = themeEditorTheme || themeId;
  if (!theme || !themePresets[theme]) {
    showToast("Open a theme first, then press Apply");
    return;
  }
  /* A slider still in its drag state would otherwise leave the next repaint
     half-previewed, so clear it before committing. */
  themeLivePreview = 0;
  themePreviewPending = null;
  themeEditorTheme = theme;
  saveThemeOverrides();
  commitThemeWeekday();
  const nightLookKept = applyEditedTheme(theme);
  syncThemeEditor();
  syncThemeWeekdayControl();
  showToast(
    nightLookKept
      ? `${themeLabel(theme)} saved — your night theme stays until morning`
      : `${themeLabel(theme)} applied — your new tab shows it now`,
  );
}

for (const selector of ["#theme-editor-apply", "#theme-editor-apply-top"]) {
  document.querySelector(selector)?.addEventListener("click", applyThemeEditor);
}

document.querySelector("#theme-editor-done")?.addEventListener("click", () => {
  /* Done keeps what the editor shows: live, it is already on the page; staged,
     it commits exactly the way Apply does and then closes. */
  if (!settingsLiveApply()) applyThemeEditor();
  closeThemeEditor();
});

document.querySelector("#theme-editor-defaults").addEventListener("click", () => {
  if (!themeEditorTheme) return;
  delete themeOverrides[themeEditorTheme];
  refreshThemeCustomization(themeEditorTheme);
});

document.querySelector("#theme-editor-close").addEventListener("click", closeThemeEditor);
/* ---------- theme order: drag a card, or click its handle ---------- */

const themeOrderStorageKey = "stillroom-theme-order";
const themeReorderAnimationDuration = 180;
const systemThemeGrid = document.querySelector("#system-theme-grid");
let themeSystemOrder = [];
let themeUserOrder = [];
let draggedTheme = null;
let suppressThemeClick = false;

try {
  const storedThemeOrder = JSON.parse(localStorage.getItem(themeOrderStorageKey) || "{}");
  if (storedThemeOrder && Array.isArray(storedThemeOrder.system)) {
    themeSystemOrder = storedThemeOrder.system.filter((id) => typeof id === "string");
  }
  if (storedThemeOrder && Array.isArray(storedThemeOrder.user)) {
    themeUserOrder = storedThemeOrder.user.filter((id) => typeof id === "string");
  }
} catch (error) {
  console.error("Couldn't read the theme order:", error);
}

/* An open hand: four fingers, the palm and a thumb, drawn as strokes so the
   icon inherits each handle's colour. Used by every "hold & drag" handle. */
const themeHandSvg = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M18 11V6a2 2 0 0 0-4 0v5"/><path d="M14 10V4a2 2 0 0 0-4 0v6"/><path d="M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></svg>';

function themeGroupFor(grid) {
  return grid && grid.id === "user-theme-grid" ? "user" : "system";
}

function themeOrderFor(group) {
  return group === "user" ? themeUserOrder : themeSystemOrder;
}

/* The shipped DOM order, read before any saved order is applied, is what the
   Reset order button restores. */
const defaultSystemThemeOrder = [...document.querySelectorAll("#system-theme-grid [data-theme-card]")]
  .map((card) => card.dataset.themeCard);
const themesResetOrderButton = document.querySelector("#themes-reset-order");

/* The button is live whenever the grids differ from their default order, not
   merely because an order was saved once — a stored default is not a change. */
function syncThemeOrderButton() {
  if (!themesResetOrderButton) return;
  const systemNow = [...systemThemeGrid.querySelectorAll("[data-theme-card]")].map((card) => card.dataset.themeCard);
  const systemDefault = defaultSystemThemeOrder.filter((id) => systemNow.includes(id));
  const userGrid = document.querySelector("#user-theme-grid");
  const userNow = [...(userGrid ? userGrid.querySelectorAll("[data-theme-card]") : [])].map((card) => card.dataset.themeCard);
  const userDefault = userThemes.map((theme) => theme.id).filter((id) => userNow.includes(id));
  const custom = systemNow.join("|") !== systemDefault.join("|") || userNow.join("|") !== userDefault.join("|");
  if (!custom) {
    try {
      localStorage.removeItem(themeOrderStorageKey);
    } catch (error) {
      console.error("Couldn't clear the theme order:", error);
    }
  }
  themesResetOrderButton.disabled = !custom;
  themesResetOrderButton.setAttribute("aria-disabled", String(!custom));
}

function resetThemeOrder() {
  themeSystemOrder = [...defaultSystemThemeOrder];
  themeUserOrder = userThemes.map((theme) => theme.id);
  applyThemeOrder();
  try {
    localStorage.removeItem(themeOrderStorageKey);
  } catch (error) {
    console.error("Couldn't clear the theme order:", error);
  }
  syncThemeOrderButton();
  showToast("Theme order reset");
}

function saveThemeOrder() {
  try {
    localStorage.setItem(themeOrderStorageKey, JSON.stringify({ system: themeSystemOrder, user: themeUserOrder }));
  } catch (error) {
    console.error("Couldn't save the theme order:", error);
    showToast("Couldn't save the theme order");
  }
  syncThemeOrderButton();
}

if (themesResetOrderButton) {
  themesResetOrderButton.addEventListener("click", resetThemeOrder);
  syncThemeOrderButton();
}

/* Both grids are reordered from the saved ids; anything new or unknown keeps
   its position at the end, so an import never disappears from the list. */
function applyThemeOrder() {
  for (const [grid, order] of [[systemThemeGrid, themeSystemOrder], [userThemeGrid, themeUserOrder]]) {
    if (!grid) continue;
    const cards = [...grid.querySelectorAll("[data-theme-card]")];
    if (!cards.length) continue;
    const byId = new Map(cards.map((card) => [card.dataset.themeCard, card]));
    const ordered = order.map((id) => byId.get(id)).filter(Boolean);
    const rest = cards.filter((card) => !ordered.includes(card));
    grid.replaceChildren(...ordered, ...rest);
  }
  syncThemeChoices();
  syncThemeGridRows();
}

/* The stored order is only written after the first drag, so the live grid
   order fills in anything it does not know about yet. */
function currentThemeOrder(group) {
  const grid = group === "user" ? userThemeGrid : systemThemeGrid;
  const domOrder = [...(grid ? grid.querySelectorAll("[data-theme-card]") : [])].map((card) => card.dataset.themeCard);
  const saved = themeOrderFor(group).filter((id) => domOrder.includes(id));
  return [...saved, ...domOrder.filter((id) => !saved.includes(id))];
}

function captureThemeRects() {
  const rects = new Map();
  for (const card of document.querySelectorAll("[data-theme-card]")) {
    rects.set(card.dataset.themeCard, card.getBoundingClientRect());
  }
  return rects;
}

/* Clicking the hand (or using the arrow keys) reorders the grid in one go;
   glide every card from where it sat to its new slot instead of snapping,
   the same shuffle the wallpaper library uses. */
function animateThemeReorder(previousRects) {
  if (!previousRects) return;
  for (const card of document.querySelectorAll("[data-theme-card]")) {
    const previous = previousRects.get(card.dataset.themeCard);
    if (!previous) continue;
    const current = card.getBoundingClientRect();
    const offsetX = previous.left - current.left;
    const offsetY = previous.top - current.top;
    if (!offsetX && !offsetY) continue;
    card.getAnimations().forEach((animation) => animation.cancel());
    card.animate(
      [
        { transform: `translate3d(${offsetX}px, ${offsetY}px, 0)` },
        { transform: "translate3d(0, 0, 0)" }
      ],
      { duration: themeReorderAnimationDuration, easing: "cubic-bezier(.2,.75,.25,1)" }
    );
  }
}

function moveTheme(id, group, index) {
  const order = [...currentThemeOrder(group)];
  const from = order.indexOf(id);
  if (from === -1) return;
  order.splice(from, 1);
  order.splice(Math.max(0, Math.min(order.length, index)), 0, id);
  if (group === "user") themeUserOrder = order;
  else themeSystemOrder = order;
  const previousRects = captureThemeRects();
  applyThemeOrder();
  animateThemeReorder(previousRects);
  saveThemeOrder();
}

function themeDragStart(event, card) {
  if (event.pointerType === "mouse" && event.button !== 0) return;
  event.preventDefault();
  const bounds = card.getBoundingClientRect();
  draggedTheme = {
    id: card.dataset.themeCard,
    group: themeGroupFor(card.parentElement),
    card,
    grid: card.parentElement,
    dialog: wallpaperDialog,
    pointerId: event.pointerId,
    startX: event.clientX,
    startY: event.clientY,
    bounds,
    offsetX: event.clientX - bounds.left,
    offsetY: event.clientY - bounds.top,
    moved: false
  };
}

function createThemeReorderHandle(card) {
  const button = document.createElement("button");
  button.className = "theme-reorder";
  button.type = "button";
  button.title = "Hold & drag to reposition, or click to move first";
  const label = card.querySelector(".theme-choice-name > span")?.textContent?.trim() || "Theme";
  button.setAttribute("aria-label", `${label}. ${button.title}`);
  button.innerHTML = themeHandSvg;
  button.addEventListener("click", (event) => {
    event.stopPropagation();
    if (suppressThemeClick) {
      suppressThemeClick = false;
      return;
    }
    moveTheme(card.dataset.themeCard, themeGroupFor(card.parentElement), 0);
  });
  button.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
    event.preventDefault();
    const group = themeGroupFor(card.parentElement);
    const index = currentThemeOrder(group).indexOf(card.dataset.themeCard);
    moveTheme(card.dataset.themeCard, group, index + (event.key === "ArrowUp" ? -1 : 1));
  });
  button.addEventListener("pointerdown", (event) => themeDragStart(event, card));
  return button;
}

function ensureThemeReorderHandles() {
  for (const card of document.querySelectorAll("[data-theme-card]")) {
    const actions = card.querySelector(".theme-choice-actions");
    if (!actions || actions.querySelector(".theme-reorder")) continue;
    const handle = createThemeReorderHandle(card);
    handle.dataset.themeReorder = card.dataset.themeCard;
    actions.prepend(handle);
  }
}

window.addEventListener("pointermove", (event) => {
  const drag = draggedTheme;
  if (!drag || drag.pointerId !== event.pointerId) return;
  if (!drag.moved && Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) < 5) return;
  drag.pointerX = event.clientX;
  drag.pointerY = event.clientY;

  if (!drag.moved) {
    drag.moved = true;
    suppressThemeClick = true;
    const dialogBounds = drag.dialog.getBoundingClientRect();
    drag.originX = dialogBounds.left + drag.dialog.clientLeft;
    drag.originY = dialogBounds.top + drag.dialog.clientTop;
    drag.placeholder = document.createElement("div");
    drag.placeholder.className = "theme-choice-placeholder";
    drag.placeholder.style.height = `${drag.bounds.height}px`;
    drag.card.replaceWith(drag.placeholder);
    drag.card.classList.add("is-dragging");
    drag.grid.classList.add("is-reordering");
    Object.assign(drag.card.style, {
      position: "fixed",
      left: "0",
      top: "0",
      transform: `translate3d(${drag.bounds.left - drag.originX}px, ${drag.bounds.top - drag.originY}px, 0)`,
      width: `${drag.bounds.width}px`,
      height: `${drag.bounds.height}px`,
      margin: "0",
      zIndex: "1000",
      pointerEvents: "none"
    });
    drag.dialog.append(drag.card);
    measureReorderGrid(drag);
  }

  scheduleReorderDragFrame(drag);
});

window.addEventListener("pointerup", (event) => {
  const drag = draggedTheme;
  if (!drag || drag.pointerId !== event.pointerId) return;
  draggedTheme = null;
  if (drag.frame) {
    window.cancelAnimationFrame(drag.frame);
    drag.frame = 0;
  }
  if (drag.moved) {
    drag.pointerX = event.clientX;
    drag.pointerY = event.clientY;
    paintReorderDrag(drag);
  }
  drag.card.classList.remove("is-dragging");
  drag.grid.classList.remove("is-reordering");
  if (!drag.moved) return;

  const previousOrder = [...themeOrderFor(drag.group)];
  drag.placeholder.replaceWith(drag.card);
  drag.card.style.cssText = "";
  const nextOrder = [...drag.grid.querySelectorAll("[data-theme-card]")].map((card) => card.dataset.themeCard);
  if (drag.group === "user") themeUserOrder = nextOrder;
  else themeSystemOrder = nextOrder;
  window.setTimeout(() => { suppressThemeClick = false; }, 250);
  syncThemeGridRows();
  saveThemeOrder();
  if (!themeOrderFor(drag.group).length) {
    if (drag.group === "user") themeUserOrder = previousOrder;
    else themeSystemOrder = previousOrder;
    applyThemeOrder();
  }
});

window.addEventListener("pointercancel", (event) => {
  const drag = draggedTheme;
  if (!drag || drag.pointerId !== event.pointerId) return;
  draggedTheme = null;
  if (drag.frame) {
    window.cancelAnimationFrame(drag.frame);
    drag.frame = 0;
  }
  drag.grid.classList.remove("is-reordering");
  suppressThemeClick = false;
  if (!drag.moved) return;
  drag.placeholder.replaceWith(drag.card);
  drag.card.classList.remove("is-dragging");
  drag.card.style.cssText = "";
  applyThemeOrder();
});

/* A scroll or resize during a drag moves the grid under the pointer, so the
   cached measurements are taken again on the next frame. */
function markReorderMetricsDirty() {
  for (const drag of [draggedWallpaper, draggedTheme]) {
    if (drag && drag.moved) drag.metricsDirty = true;
  }
}
window.addEventListener("scroll", markReorderMetricsDirty, true);
window.addEventListener("resize", markReorderMetricsDirty);


/* ---------- Your themes: cards, import and delete ---------- */

const userThemeGrid = document.querySelector("#user-theme-grid");
const userThemeEmpty = document.querySelector("#user-theme-empty");
const themeImportFile = document.querySelector("#theme-import-file");
const themeExportExample = document.querySelector("#theme-export-example");
const PENCIL_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 5 5 5M4 20l4.2-.9L19 8.3a2.1 2.1 0 0 0-3-3L5.2 16.1 4 20Z"/></svg>';
const RESET_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11a8 8 0 0 0-14.8-4L3 10"/><path d="M3 5v5h5M4 13a8 8 0 0 0 14.8 4L21 14"/><path d="M21 19v-5h-5"/></svg>';
const TRASH_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16"/><path d="M9 7V5h6v2"/><path d="M6 7l1 13h10l1-13"/></svg>';

function userThemeActionButton(key, id, label, svg) {
  const button = document.createElement("button");
  button.className = "theme-choice-action";
  button.type = "button";
  button.dataset[key] = id;
  button.title = label;
  button.setAttribute("aria-label", label);
  button.innerHTML = svg;
  return button;
}

function createUserThemeCard(theme) {
  const card = document.createElement("div");
  card.className = "theme-choice";
  card.dataset.themeCard = theme.id;

  const select = document.createElement("button");
  select.className = "theme-choice-select";
  select.type = "button";
  select.setAttribute("role", "radio");
  select.setAttribute("aria-checked", "false");
  select.dataset.themeChoice = theme.id;

  const preview = document.createElement("span");
  preview.className = "theme-preview";
  preview.dataset.themePreview = theme.id;
  preview.setAttribute("aria-hidden", "true");

  const nameRow = document.createElement("span");
  nameRow.className = "theme-choice-name";
  const nameText = document.createElement("span");
  nameText.textContent = theme.name;
  const check = document.createElement("span");
  check.className = "theme-choice-check";
  check.setAttribute("aria-hidden", "true");
  check.textContent = "\u2713";
  nameRow.append(nameText, check);

  const desc = document.createElement("span");
  desc.className = "theme-choice-desc";
  const shape = theme.style === "glass" ? "Frosted" : "Solid";
  desc.textContent = `${shape} surfaces · corners ${theme.radius}px · accent ${theme.accent.toUpperCase()}`;

  select.append(preview, nameRow, desc);

  const actions = document.createElement("div");
  actions.className = "theme-choice-actions";
  actions.append(
    userThemeActionButton("themeEdit", theme.id, `Customize ${theme.name} theme`, PENCIL_SVG),
    userThemeActionButton("themeReset", theme.id, `Reset ${theme.name} theme`, RESET_SVG),
    userThemeActionButton("themeDelete", theme.id, `Delete ${theme.name} theme`, TRASH_SVG)
  );

  card.append(select, actions);
  return card;
}

function renderUserThemes() {
  if (!userThemeGrid) return;
  userThemeGrid.replaceChildren(...userThemes.map(createUserThemeCard));
  if (userThemeEmpty) userThemeEmpty.hidden = userThemes.length > 0;
  ensureThemeReorderHandles();
  applyThemeOrder();
  syncThemePreviews();
  syncThemeChoices();
  syncNightThemeUI();
  syncThemeGridRows();
}

/* Both theme lists show two rows and scroll for the rest, the way the
   wallpaper grid does. The row height comes from a real card, so the cut
   lands on a row boundary at any zoom or text size. */
function syncThemeGridRows() {
  const grids = document.querySelectorAll("[data-theme-grid-scroll]");
  for (const grid of grids) {
    const card = grid.querySelector("[data-theme-card]");
    if (!card) {
      grid.style.removeProperty("--theme-rows-height");
      continue;
    }
    const cardHeight = Math.round(card.getBoundingClientRect().height);
    if (!cardHeight) continue;
    const rowGap = parseFloat(getComputedStyle(grid).rowGap) || 12;
    grid.style.setProperty("--theme-rows-height", `${Math.round(cardHeight * 2 + rowGap)}px`);
  }
}

window.addEventListener("resize", syncThemeGridRows);

/* The lists snap to whole rows, and a snap container swallows the wheel once
   it hits its end instead of chaining, so scrolling past the last system theme
   went nowhere. Hand the leftover delta to the settings panel instead, so the
   gesture carries on into "Your themes" the way it does under the wallpaper
   grid. */
function themeGridWheel(event) {
  if (event.ctrlKey || !event.deltaY) return;
  const grid = event.currentTarget;
  const atEnd = event.deltaY > 0
    ? grid.scrollTop >= grid.scrollHeight - grid.clientHeight - 1
    : grid.scrollTop <= 1;
  if (!atEnd) return;
  const panel = grid.closest(".settings-content") || document.querySelector(".settings-content");
  if (!panel) return;
  const step = event.deltaMode === 1
    ? event.deltaY * 16
    : event.deltaMode === 2
      ? event.deltaY * panel.clientHeight
      : event.deltaY;
  event.preventDefault();
  panel.scrollTop += step;
}

for (const scrollGrid of document.querySelectorAll("[data-theme-grid-scroll]")) {
  scrollGrid.addEventListener("wheel", themeGridWheel, { passive: false });
}

async function deleteUserTheme(id) {
  const index = userThemes.findIndex((theme) => theme.id === id);
  if (index < 0) return;
  await captureUndoState({ label: "Removed a theme" });
  const [removed] = userThemes.splice(index, 1);
  delete themePresets[id];
  if (themeOverrides[id]) {
    delete themeOverrides[id];
    saveThemeOverrides();
  }
  saveUserThemes();
  themeUserOrder = themeUserOrder.filter((value) => value !== id);
  saveThemeOrder();
  syncUserThemeStyles();
  if (themeId === id) setTheme("default");
  renderUserThemes();
  showToast(`${removed.name} theme deleted`);
}

function addUserTheme(raw) {
  const theme = normalizeUserTheme(raw);
  if (!theme) return null;
  if (userThemes.some((existing) => existing.id === theme.id)) {
    theme.id = `user-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;
  }
  userThemes.push(theme);
  registerUserTheme(theme);
  return theme;
}

function importUserThemes(text) {
  let parsed;
  try {
    parsed = JSON.parse(text);
  } catch (error) {
    showToast("That file isn't valid JSON");
    return;
  }
  const entries = Array.isArray(parsed) ? parsed : [parsed];
  if (userThemes.length >= userThemeLimit) {
    showToast(`Only ${userThemeLimit} of your themes fit — delete one first`);
    return;
  }
  const imported = [];
  for (const entry of entries.slice(0, userThemeLimit - userThemes.length)) {
    const theme = addUserTheme(entry);
    if (theme) imported.push(theme);
  }
  if (!imported.length) {
    showToast("That theme is missing its name, colours or accent");
    return;
  }
  saveUserThemes();
  syncUserThemeStyles();
  renderUserThemes();
  showToast(imported.length === 1 ? `${imported[0].name} theme imported` : `${imported.length} themes imported`);
}

if (themeImportFile) {
  themeImportFile.addEventListener("change", () => {
    const file = themeImportFile.files && themeImportFile.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => importUserThemes(String(reader.result || ""));
      reader.onerror = () => showToast("Couldn't read that file");
      reader.readAsText(file);
    }
    themeImportFile.value = "";
  });
}

if (themeExportExample) {
  themeExportExample.addEventListener("click", () => {
    const example = {
      name: "My theme",
      background: "#0b1016",
      surface: "#141c26",
      text: "#eaf2fb",
      accent: "#4cc2ff",
      border: "#243244",
      radius: 14,
      blur: 10,
      style: "glass",
      font: "system"
    };
    const blob = new Blob([JSON.stringify(example, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "crystal-wall-theme.json";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  });
}



// Leaving the section closes the window without touching which library shows:
// the section's own handler decides that.
document.querySelectorAll(".settings-nav-item").forEach((tab) => {
  tab.addEventListener("click", () => {
    if (!themeEditor.hidden) hideThemeEditor();
  });
});

wallpaperDialog.addEventListener("cancel", (event) => {
  if (themeEditor.hidden) return;
  event.preventDefault();
  closeThemeEditor();
});

// Closing Settings also closes the theme window, so opening Settings again
// never lands the user back inside a customization window. Settings is closed
// in several ways (its ×, the backdrop, applying a wallpaper), so watch the
// dialog's state rather than one button.
function watchSettingsClosed() {
  if (wallpaperDialog.hasAttribute("open") || themeEditor.hidden) return;
  hideThemeEditor();
  themesLibrary.hidden = false;
}
new MutationObserver(watchSettingsClosed).observe(wallpaperDialog, { attributes: true, attributeFilter: ["open"] });

/* ---------- glass themes: tint colour + blur depth, kept per theme ---------- */

const glassPanel = document.querySelector("#glass-panel");
const glassTintInput = document.querySelector("#glass-tint");
const glassTintValue = document.querySelector("#glass-tint-value");
const glassBlurInput = document.querySelector("#glass-blur");
const glassBlurValue = document.querySelector("#glass-blur-value");
const glassThemeDefaults = {
  "ios-glass": { tint: "#ffffff", blur: 26 },
  glassmorphism: { tint: "#ffffff", blur: 30 }
};

function glassDefaultsFor(theme) {
  return Object.prototype.hasOwnProperty.call(glassThemeDefaults, theme) ? glassThemeDefaults[theme] : null;
}

function syncGlassPanel() {
  if (!glassPanel) return;
  const defaults = glassDefaultsFor(themeId);
  glassPanel.hidden = !defaults;
  if (!defaults) return;
  const override = themeOverride(themeId);
  const blur = Number.isFinite(override.glassBlur) ? override.glassBlur : defaults.blur;
  glassTintInput.value = override.glassTint || defaults.tint;
  glassBlurInput.value = String(blur);
  const light = glassLightModes[override.glassLight] ? override.glassLight : "normal";
  glassPanel.querySelectorAll("[data-glass-light]").forEach((button) => {
    const active = button.dataset.glassLight === light;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-checked", active ? "true" : "false");
  });
  glassTintValue.textContent = override.glassTint ? override.glassTint.toUpperCase() : "Theme default";
  glassBlurValue.textContent = Number.isFinite(override.glassBlur) ? `${blur}px` : "Theme default";
  glassPanel.querySelectorAll("[data-glass-clear]").forEach((button) => {
    button.disabled = override[button.dataset.glassClear] === undefined;
  });
}

if (glassTintInput) {
  glassTintInput.addEventListener("input", () => setThemeOverride(themeId, "glassTint", glassTintInput.value));
}
if (glassPanel) {
  glassPanel.querySelectorAll("[data-glass-light]").forEach((button) => {
    button.addEventListener("click", () => {
      if (!glassDefaultsFor(themeId)) return;
      // "Normal" is the default, so choosing it stores nothing at all.
      const mode = button.dataset.glassLight;
      setThemeOverride(themeId, "glassLight", mode === "normal" ? undefined : mode);
    });
  });
}
if (glassBlurInput) {
  glassBlurInput.addEventListener("input", () => {
    if (!glassDefaultsFor(themeId)) return;
    setThemeOverride(themeId, "glassBlur", Number(glassBlurInput.value));
  });
}
if (glassPanel) {
  glassPanel.querySelectorAll("[data-glass-clear]").forEach((button) => {
    button.addEventListener("click", () => setThemeOverride(themeId, button.dataset.glassClear, undefined));
  });
  document.querySelector("#glass-panel-reset").addEventListener("click", () => {
    if (!glassDefaultsFor(themeId)) return;
    const entry = { ...themeOverride(themeId) };
    delete entry.glassTint;
    delete entry.glassBlur;
    delete entry.glassLight;
    if (Object.keys(entry).length) themeOverrides[themeId] = entry;
    else delete themeOverrides[themeId];
    refreshThemeCustomization(themeId);
    showToast(`${themePresets[themeId].label} glass reset`);
  });
  syncGlassPanel();
}

document.querySelector("#themes-reset-settings").addEventListener("click", () => {
  requestSettingsReset("Themes", () => {
    themeOverrides = {};
    saveThemeOverrides();
    closeThemeEditor();
    setTheme("default");
    showToast("All theme customizations cleared");
  });
});

// ---- New tab wallpaper rotation controls ----

function openRotationPicker() {
  clearWallpaperNotice();
  renderRotationPickerGrid();
  wallpaperEditor.hidden = true;
  wallpaperLibrary.hidden = true;
  rotationPicker.hidden = false;
  animateSettingsPanel(rotationPicker);
  rotationPicker.querySelector("input")?.focus();
}

function closeRotationPicker() {
  rotationPicker.hidden = true;
  wallpaperLibrary.hidden = false;
  renderRotationList();
  renderWallpaperGrid();
}

rotationCreateButton.addEventListener("click", openRotationPicker);
document.querySelector("#rotation-picker-close").addEventListener("click", closeRotationPicker);
document.querySelector("#rotation-picker-cancel").addEventListener("click", closeRotationPicker);

document.querySelector("#rotation-picker-save").addEventListener("click", async () => {
  const checkedIds = [...rotationPickerGrid.querySelectorAll("input:checked")]
    .map((input) => input.value);
  rotationWallpaperIds = getAllWallpapers()
    .map((wallpaper) => wallpaper.id)
    .filter((id) => checkedIds.includes(id));
  try {
    await saveWallpaperRotation();
    closeRotationPicker();
    showToast(rotationWallpaperIds.length > 0
      ? `Rotation list saved with ${rotationWallpaperIds.length} wallpaper${rotationWallpaperIds.length === 1 ? "" : "s"}`
      : "Rotation list is now empty");
  } catch (error) {
    showWallpaperNotice(`Couldn't save the rotation list: ${error.message}`);
  }
});

rotationClearButton.addEventListener("click", async () => {
  if (rotationWallpaperIds.length === 0) {
    showWallpaperNotice("No wallpapers in rotation yet.");
    return;
  }
  rotationWallpaperIds = [];
  rotationLastWallpaperId = null;
  try {
    await saveWallpaperRotation();
    renderRotationList();
    showWallpaperNotice("Rotation list cleared.");
  } catch (error) {
    showWallpaperNotice(`Couldn't clear the rotation list: ${error.message}`);
  }
});

rotationToggle.addEventListener("change", async () => {
  const enabling = rotationToggle.checked;

  rotationEnabled = enabling;
  try {
    await saveWallpaperRotation();
  } catch (error) {
    rotationEnabled = !enabling;
    rotationToggle.checked = rotationEnabled;
    showWallpaperNotice(`Couldn't save rotation setting: ${error.message}`);
    return;
  }

  if (enabling) {
    applyRandomRotationWallpaper();
    saveWallpaperRotation().catch(() => {});
    // No list created yet? The pick still works — from every stored wallpaper.
    showWallpaperNotice(getRotationPool().length > 0
      ? "A random wallpaper will now show on each new tab."
      : "No list yet — a random wallpaper from all your stored wallpapers will show on each new tab.");
  } else {
    applyWallpaperToPage(getWallpaperById(activeWallpaperId));
    showWallpaperNotice("Showing your last applied wallpaper.");
  }
  renderRotationList();
});

function requestSettingsReset(settingName, resetAction, deleteUploadsLabel) {
  pendingSettingsReset = resetAction;
  settingsResetTrigger = document.activeElement;
  settingsResetCopy.textContent = `This will reset everything in ${settingName} settings. Do you want to continue?`;
  settingsResetDeleteOption.hidden = !deleteUploadsLabel;
  settingsResetDeleteLabel.textContent = deleteUploadsLabel || "";
  settingsResetDeleteUploads.checked = false;
  settingsResetBackdrop.hidden = false;
  settingsResetConfirm.hidden = false;
  settingsResetNoButton.focus();
}

function cancelSettingsReset() {
  pendingSettingsReset = null;
  settingsResetConfirm.hidden = true;
  settingsResetBackdrop.hidden = true;
  settingsResetDeleteOption.hidden = true;
  settingsResetDeleteUploads.checked = false;
  if (settingsResetTrigger instanceof HTMLElement) settingsResetTrigger.focus();
  settingsResetTrigger = null;
}

settingsResetNoButton.addEventListener("click", cancelSettingsReset);
settingsResetBackdrop.addEventListener("click", cancelSettingsReset);
settingsResetYesButton.addEventListener("click", async () => {
  const resetAction = pendingSettingsReset;
  const deleteUploads = !settingsResetDeleteOption.hidden && settingsResetDeleteUploads.checked;
  cancelSettingsReset();
  if (resetAction) await resetAction(deleteUploads);
});
wallpaperDialog.addEventListener("cancel", (event) => {
  if (settingsResetConfirm.hidden) return;
  event.preventDefault();
  cancelSettingsReset();
});
wallpaperDialog.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !wallpaperContextMenu.hidden) {
    event.preventDefault();
    wallpaperContextMenu.hidden = true;
    contextWallpaperId = null;
    return;
  }
  if (settingsResetConfirm.hidden || event.key !== "Tab") return;
  const focusableElements = [
    settingsResetNoButton,
    ...(settingsResetDeleteOption.hidden ? [] : [settingsResetDeleteUploads]),
    settingsResetYesButton
  ];
  const currentIndex = focusableElements.indexOf(document.activeElement);
  if (event.shiftKey && currentIndex === 0) {
    event.preventDefault();
    focusableElements[focusableElements.length - 1].focus();
  } else if (!event.shiftKey && currentIndex === focusableElements.length - 1) {
    event.preventDefault();
    focusableElements[0].focus();
  }
});

document.querySelector("#wallpaper-reset-settings").addEventListener("click", () => {
  requestSettingsReset("Wallpaper", async (deleteUploads) => {
    try {
      await resetWallpaperSettings(deleteUploads);
      weekdayAssignments = [null, null, null, null, null, null, null];
      saveWeekdayAssignments();
      savedWallpapers = savedWallpapers.filter((wallpaper) => !wallpaper.isBuiltin
        && !deleteUploads);
      userWallpaperOrder = deleteUploads ? [] : userWallpaperOrder;
      systemWallpaperOrder = systemWallpaperPresets.map((wallpaper) => wallpaper.id);
      defaultWallpaperId = builtinWallpaperId;
      activeWallpaperId = builtinWallpaperId;
      resetWallpaperRotation().catch(() => {});
      applyWallpaperToPage(builtinWallpaper);
      renderRotationList();
      renderWallpaperGrid();
      showToast("Wallpaper settings reset");
    } catch (error) {
      showToast(`Couldn't reset wallpaper settings: ${error.message}`);
    }
  }, "Also delete all uploaded wallpapers");
});

document.querySelector("#music-reset-settings").addEventListener("click", () => {
  requestSettingsReset("Music", async (deleteUploads) => {
    try {
      await resetMusicSettings(deleteUploads);
      if (deleteUploads) {
        if (activeMusicTrackId) {
          musicPlayer.pause();
          musicPlayer.removeAttribute("src");
          musicPlayer.load();
          activeMusicTrackId = null;
          updateSoundToggle(false, "Toggle ambient sound");
        }
        for (const objectUrl of musicTrackUrls.values()) URL.revokeObjectURL(objectUrl);
        musicTrackUrls.clear();
      }
      if (deleteUploads) savedMusicTracks = [];
      defaultMusicId = builtinRainTrack.id;
      musicVolumeLevel = 0.5;
      musicLoop.checked = true;
      musicVolume.value = "50";
      musicVolumeValue.value = "50%";
      musicVolumeValue.textContent = "50%";
      musicPlayer.volume = musicVolumeLevel;
      musicPlayer.loop = true;
      if (noiseGain) noiseGain.gain.value = 0.018 * musicVolumeLevel;
      renderMusicTracks();
      showToast("Music settings reset");
    } catch (error) {
      showToast(`Couldn't reset music settings: ${error.message}`);
    }
  }, "Also delete all uploaded music");
});

document.querySelector("#quotes-reset-settings").addEventListener("click", () => {
  requestSettingsReset("Quotes", () => {
    currentQuotes = { ...quoteDefaults };
    setQuoteFont("");
    setQuoteSize(100);
    customQuotes = [];
    saveCustomQuotes();
    renderCustomQuotes();
    renderQuotes();
    if (!saveQuotes()) return;
    showToast("Quotes reset");
  });
});

document.querySelector("#time-weather-reset-settings").addEventListener("click", () => {
  requestSettingsReset("Time & Weather", () => {
    const previousLocationWeather = locationWeatherToggle.checked;
    if (!setLocationWeatherEnabled(false, false, previousLocationWeather)) return;
    manualLocation = null;
    persistManualLocation();
    manualLocationResults.replaceChildren();
    manualLocationInput.value = "";
    setManualLocationStatus("");
    hideLocationDisplay();
    // Reset the options this section owns: weather card off, °C, 24h.
    setWeatherBarVisible(false);
    setTemperatureUnit("c");
    setTimeFormatValue("24h");
    setForecastDays(true, true);
    showToast("Time & weather settings reset");
  });
});

// Absolute override for the cancel button in the editor
const cancelBtn = document.querySelector("#wallpaper-cancel");
if (cancelBtn) {
  cancelBtn.onclick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    showWallpaperLibrary();
  };
}

// Absolute override for the close button
const closeBtn = document.querySelector("#wallpaper-close");
if (closeBtn) {
  closeBtn.onclick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    wallpaperDialog.close();
    wallpaperDialog.style.display = 'none';
  };
}

// Absolute override for clicking outside the modal
wallpaperDialog.onclick = (e) => {
  if (e.target === wallpaperDialog) {
    wallpaperDialog.close();
    wallpaperDialog.style.display = 'none';
  }
};

wallpaperZoom.addEventListener("input", () => {
  editingWallpaper.zoom = Number(wallpaperZoom.value);
  updateWallpaperPreview();
});

wallpaperBrightness.addEventListener("input", () => {
  editingWallpaper.brightness = Number(wallpaperBrightness.value);
  updateWallpaperPreview();
});

function rotateWallpaper(degrees) {
  editingWallpaper.rotation = (editingWallpaper.rotation + degrees + 360) % 360;
  updateWallpaperPreview();
}

document.querySelector("#rotate-left").addEventListener("click", () => rotateWallpaper(-90));
document.querySelector("#rotate-right").addEventListener("click", () => rotateWallpaper(90));

function updateWallpaperPositionReadout() {
  const output = document.querySelector("#wallpaper-position-value");
  if (!output || !editingWallpaper) return;
  const panX = Math.round(Number(editingWallpaper.panX) || 50);
  const panY = Math.round(Number(editingWallpaper.panY) || 50);
  output.value = panX === 50 && panY === 50 ? "Centered" : `${panX}% · ${panY}%`;
}

document.querySelector("#wallpaper-pan-reset").addEventListener("click", () => {
  if (!editingWallpaper) return;
  editingWallpaper.panX = 50;
  editingWallpaper.panY = 50;
  updateWallpaperPreview();
});

/* Click and hold to choose which part of a cropped image stays in frame.
   The surface is rotated and zoomed with the wallpaper, so undo both on the
   pointer delta and slide in the image's own space; the background-position
   percentage keeps the cover intact — the image can't be dragged out. */
const wallpaperPreviewBox = document.querySelector("#wallpaper-preview");
let wallpaperPanDrag = null;

wallpaperPreviewBox.addEventListener("pointerdown", (event) => {
  if (!editingWallpaper || editingWallpaper.type === "video") return;
  if (event.pointerType === "mouse" && event.button !== 0) return;
  event.preventDefault();
  wallpaperPanDrag = {
    startX: event.clientX,
    startY: event.clientY,
    panX: panValue(editingWallpaper, "panX"),
    panY: panValue(editingWallpaper, "panY")
  };
  wallpaperPreviewBox.classList.add("is-panning");
  try { wallpaperPreviewBox.setPointerCapture(event.pointerId); } catch { /* optional */ }
});

wallpaperPreviewBox.addEventListener("pointermove", (event) => {
  const drag = wallpaperPanDrag;
  if (!drag || !editingWallpaper) return;
  const radians = normalizeRotation(editingWallpaper.rotation) * Math.PI / 180;
  const cos = Math.cos(radians);
  const sin = Math.sin(radians);
  const zoom = Number(editingWallpaper.zoom) || 1;
  const screenX = event.clientX - drag.startX;
  const screenY = event.clientY - drag.startY;
  // screen delta -> surface space (undo the rotation and zoom)
  const dx = (screenX * cos + screenY * sin) / zoom;
  const dy = (-screenX * sin + screenY * cos) / zoom;
  const previewSurface = document.querySelector("#wallpaper-preview-inner");
  const ranges = wallpaperPanRanges(editingWallpaper, previewSurface
    ? { width: previewSurface.offsetWidth, height: previewSurface.offsetHeight }
    : null);
  // The image follows the pointer on both axes; each axis is clamped to the
  // slide that keeps the frame covered.
  if (ranges.x > 0.5) editingWallpaper.panX = clampVal(drag.panX + dx / ranges.x * 50, 0, 100);
  if (ranges.y > 0.5) editingWallpaper.panY = clampVal(drag.panY + dy / ranges.y * 50, 0, 100);
  fitWallpaperSurface(previewSurface, wallpaperPreviewBox, previewedEditingWallpaper());
  updateWallpaperPositionReadout();
});

function endWallpaperPan() {
  if (!wallpaperPanDrag) return;
  wallpaperPanDrag = null;
  wallpaperPreviewBox.classList.remove("is-panning");
}
wallpaperPreviewBox.addEventListener("pointerup", endWallpaperPan);
wallpaperPreviewBox.addEventListener("pointercancel", endWallpaperPan);

async function persistWallpaperSelection(makeDefault) {
  if (!editingWallpaper) {
    showToast("No wallpaper selected to apply");
    return;
  }

  if (wallpaperNameInput) {
    const nextName = wallpaperNameInput.value.trim();
    editingWallpaper.name = nextName || editingWallpaper.name || "Untitled wallpaper";
  }

  const settings = {
    activeId: editingWallpaper.id,
    defaultId: makeDefault ? editingWallpaper.id : defaultWallpaperId
  };

  try {
    await saveWallpaper(editingWallpaper, settings);


    // Synchronize state
    savedWallpapers = [
      ...savedWallpapers.filter((wallpaper) => wallpaper.id !== editingWallpaper.id),
      { ...editingWallpaper }
    ];
    activeWallpaperId = editingWallpaper.id;
    defaultWallpaperId = settings.defaultId;

    await commitWallpaperWeekday();
    applyWallpaperToPage(editingWallpaper);
    renderWallpaperGrid();

    // Reset editor state before closing
    wallpaperEditor.hidden = true;
    wallpaperLibrary.hidden = false;
    editingWallpaper = null;

    wallpaperDialog.close();
    wallpaperDialog.style.display = 'none';
    showToast(makeDefault ? "Wallpaper set as default" : "Wallpaper applied");
  } catch (error) {
    showToast(`Error saving wallpaper: ${error.message}`);
  }
}

// Save the wallpaper's own settings (name, zoom, rotation, brightness) and
// return to the library WITHOUT changing the background.
async function saveWallpaperEdits() {
  if (!editingWallpaper) {
    showToast("No wallpaper selected");
    return;
  }

  if (wallpaperNameInput) {
    const nextName = wallpaperNameInput.value.trim();
    editingWallpaper.name = nextName || editingWallpaper.name || "Untitled wallpaper";
  }

  // Leave the active/default selection untouched so the page doesn't change.
  const settings = {
    activeId: activeWallpaperId,
    defaultId: defaultWallpaperId
  };

  try {
    await saveWallpaper(editingWallpaper, settings);
    savedWallpapers = [
      ...savedWallpapers.filter((wallpaper) => wallpaper.id !== editingWallpaper.id),
      { ...editingWallpaper }
    ];
    /* The page may be showing this wallpaper right now, so hand it the new
       record (a night image included) instead of the one it applied earlier. */
    await commitWallpaperWeekday({ applyToday: false });
    if (appliedWallpaper && appliedWallpaper.id === editingWallpaper.id) {
      appliedWallpaper = { ...editingWallpaper };
      syncNightWallpaper();
    }
    renderWallpaperGrid();
    showWallpaperLibrary();
    showToast("Wallpaper settings saved");
  } catch (error) {
    showWallpaperNotice(`Couldn't save wallpaper: ${error.message}`);
  }
}

document.querySelector("#wallpaper-done").addEventListener("click", async () => {
  try {
    await saveWallpaperEdits();
  } catch (error) {
    showWallpaperNotice(`Couldn't save wallpaper: ${error.message}`);
  }
});

document.querySelector("#wallpaper-apply").addEventListener("click", async () => {
  try {
    await persistWallpaperSelection(false);
  } catch (error) {
    showWallpaperNotice(`Couldn't apply wallpaper: ${error.message}`);
  }
});

document.querySelector("#wallpaper-set-default").addEventListener("click", async () => {
  try {
    await persistWallpaperSelection(true);
  } catch (error) {
    showWallpaperNotice(`Couldn't set default wallpaper: ${error.message}`);
  }
});

document.querySelector("#wallpaper-reset").addEventListener("click", () => {
  editingWallpaper.zoom = editingWallpaper.isBuiltin ? builtinWallpaper.zoom : 1.015;
  editingWallpaper.rotation = 0;
  editingWallpaper.brightness = 100;
  editingWallpaper.panX = 50;
  editingWallpaper.panY = 50;
  updateWallpaperPreview();
});

wallpaperDeleteButton.addEventListener("click", () => {
  wallpaperDeleteConfirm.hidden = false;
  document.querySelector("#wallpaper-delete-cancel").focus();
});

document.querySelector("#wallpaper-delete-cancel").addEventListener("click", () => {
  wallpaperDeleteConfirm.hidden = true;
  wallpaperDeleteButton.focus();
});

document.querySelector("#wallpaper-delete-confirm-button").addEventListener("click", async () => {
  if (!editingWallpaper || editingWallpaper.isBuiltin) return;
  const deletedId = editingWallpaper.id;
  const nextDefaultId = defaultWallpaperId === deletedId ? builtinWallpaperId : defaultWallpaperId;
  const nextActiveId = activeWallpaperId === deletedId
    ? nextDefaultId
    : activeWallpaperId;
  const settings = { activeId: nextActiveId, defaultId: nextDefaultId };

  try {
    await deleteSavedWallpaper(deletedId, settings);
    savedWallpapers = savedWallpapers.filter((wallpaper) => wallpaper.id !== deletedId);
    if (weekdayAssignments.includes(deletedId)) {
      weekdayAssignments = weekdayAssignments.map((id) => (id === deletedId ? null : id));
      saveWeekdayAssignments();
    }
    defaultWallpaperId = nextDefaultId;
    activeWallpaperId = nextActiveId;
    applyWallpaperToPage(getWallpaperById(activeWallpaperId) || builtinWallpaper);
    if (rotationWallpaperIds.includes(deletedId)) {
      rotationWallpaperIds = rotationWallpaperIds.filter((id) => id !== deletedId);
      saveWallpaperRotation().catch(() => {});
      renderRotationList();
    }
    wallpaperDeleteConfirm.hidden = true;
    showWallpaperLibrary();
    renderWallpaperGrid();
    showToast("Wallpaper deleted");
  } catch (error) {
    showWallpaperNotice(`Couldn't delete wallpaper: ${error.message}`);
  }
});

function determineMediaType(file) {
  const type = (file.type || "").toLowerCase();
  if (type.startsWith("image/")) return "image";
  if (type.startsWith("video/")) return "video";

  const extension = (file.name || "").toLowerCase();
  if (/\.(png|jpe?g|gif|webp|bmp|svg|avif|heic|heif)$/i.test(extension)) return "image";
  if (/\.(mp4|webm|mov|m4v|ogg|ogv|avi|mkv|wmv)$/i.test(extension)) return "video";

  return "unknown";
}

function isGifFile(file) {
  if (!file) return false;
  return (file.type || "").toLowerCase() === "image/gif" || /\.gif$/i.test(file.name || "");
}

/* A GIF is a normal picture everywhere it is picked. Lists and previews show
   only its first frame, so a heavy animated file never keeps decoding inside a
   settings panel; the animation plays only where the GIF itself is in use. */
function isGifSource(src) {
  if (typeof src === "string") {
    return src.startsWith("data:image/gif") || /\.gif(?:[?#]|$)/i.test(src);
  }
  return Boolean(src && typeof src === "object" && (src.type || "").toLowerCase() === "image/gif");
}

const gifStillCache = new Map(); // gif source -> Promise<still frame data URL>

function gifStillFrame(src) {
  const cached = gifStillCache.get(src);
  if (cached) return cached;
  const promise = new Promise((resolve) => {
    const image = new Image();
    image.onload = () => {
      const naturalWidth = image.naturalWidth || 480;
      const naturalHeight = image.naturalHeight || 1;
      const width = Math.min(480, naturalWidth);
      const height = Math.max(1, Math.round(width * (naturalHeight / naturalWidth)));
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      try {
        canvas.getContext("2d").drawImage(image, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", 0.78));
      } catch (error) {
        console.error("Couldn't freeze the first frame of the GIF:", error);
        resolve("");
      }
    };
    image.onerror = () => resolve("");
    image.src = src;
  });
  gifStillCache.set(src, promise);
  return promise;
}

function setGifStillBackground(element, src) {
  gifStillFrame(src).then((still) => {
    if (!still || !element.isConnected) return;
    element.style.backgroundImage = `url("${still}")`;
  });
}

function readMediaFile(file) {
  return new Promise((resolve, reject) => {
    const mediaType = determineMediaType(file);
    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result !== "string") {
        reject(new Error("The selected file could not be read."));
        return;
      }

      if (mediaType === "image") {
        const image = new Image();
        image.onload = () => resolve(reader.result);
        image.onerror = () => reject(new Error("The selected image is not supported."));
        image.src = reader.result;
        return;
      }

      if (mediaType === "video") {
        const video = document.createElement("video");
        video.preload = "metadata";
        video.onloadeddata = () => resolve(reader.result);
        video.onerror = () => reject(new Error("The selected video is not supported."));
        video.src = reader.result;
        return;
      }

      reject(new Error("The selected file type is not supported."));
    };

    reader.onerror = () => reject(reader.error || new Error("The selected file could not be read."));
    reader.readAsDataURL(file);
  });
}

async function handleWallpaperUpload(file, sourceInput) {
  if (!file) return false;
  const mediaType = determineMediaType(file);
  if (mediaType === "unknown") {
    showWallpaperNotice("Choose an image or video file to upload");
    return false;
  }

  try {
    const dataUrl = await readMediaFile(file);
    const record = {
      id: crypto.randomUUID(),
      name: file.name.replace(/\.[^.]+$/, "") || "Uploaded wallpaper",
      dataUrl: dataUrl,
      type: mediaType,
      zoom: 1.015,
      rotation: 0,
      brightness: 100,
      createdAt: Date.now(),
      isBuiltin: false
    };

    await saveUploadedWallpaper(record);
    savedWallpapers = [...savedWallpapers, record];
    renderWallpaperGrid();
    if (sourceInput) sourceInput.value = "";
    openWallpaperEditor(record);

    showWallpaperNotice("Wallpaper added to your library");
    return true;
  } catch (error) {
    if (sourceInput) sourceInput.value = "";
    showWallpaperNotice(`Couldn't upload wallpaper: ${error.message}`);
    return false;
  }
}

async function pasteWallpaperImage() {
  if (!navigator.clipboard?.read) {
    showWallpaperNotice("Clipboard image access is unavailable. Press Ctrl+V here after copying an image.");
    return;
  }

  try {
    const clipboardItems = await navigator.clipboard.read();
    for (const item of clipboardItems) {
      const imageType = item.types.find((type) => type.startsWith("image/"));
      if (!imageType) continue;
      const blob = await item.getType(imageType);
      const extension = imageType.split("/")[1].replace("jpeg", "jpg");
      const file = new File([blob], `pasted-image.${extension}`, { type: imageType });
      if (await handleWallpaperUpload(file, null)) return;
    }
    showWallpaperNotice("There is no image in the clipboard. Copy an image, then try Paste image again.");
  } catch (error) {
    showWallpaperNotice(`Couldn't read an image from the clipboard: ${error.message}. Try pressing Ctrl+V or uploading the image file.`);
  }
}

wallpaperPasteImageButton.addEventListener("click", pasteWallpaperImage);

document.addEventListener("paste", (event) => {
  if (!wallpaperDialog.open || wallpaperLibrary.hidden) return;
  const imageItem = Array.from(event.clipboardData?.items || [])
    .find((item) => item.kind === "file" && item.type.startsWith("image/"));
  if (!imageItem) return;

  const imageFile = imageItem.getAsFile();
  if (!imageFile) return;
  event.preventDefault();
  handleWallpaperUpload(imageFile, null);
});

document.querySelector("#media-fetch-help-close").addEventListener("click", () => {
  mediaFetchHelp.hidden = true;
});

mediaFetchHelp.addEventListener("click", (event) => {
  if (event.target === mediaFetchHelp) mediaFetchHelp.hidden = true;
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !mediaFetchHelp.hidden) {
    event.preventDefault();
    event.stopPropagation();
    mediaFetchHelp.hidden = true;
  }
}, true);

document.querySelector("#media-fetch-copy-page").addEventListener("click", () => {
  copyMediaAddress(mediaFetchPageUrl, "Page address");
});

document.querySelector("#media-fetch-copy-media").addEventListener("click", () => {
  copyMediaAddress(mediaFetchMediaUrl, "Media address");
});

wallpaperImageUpload.addEventListener("change", () => {
  if (wallpaperImageUpload.files && wallpaperImageUpload.files[0]) {
    handleWallpaperUpload(wallpaperImageUpload.files[0], wallpaperImageUpload);
  }
});

wallpaperVideoUpload.addEventListener("change", () => {
  if (wallpaperVideoUpload.files && wallpaperVideoUpload.files[0]) {
    handleWallpaperUpload(wallpaperVideoUpload.files[0], wallpaperVideoUpload);
  }
});

wallpaperUrlForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const rawUrl = wallpaperUrlInput.value.trim();
  let sourceUrl;
  try {
    sourceUrl = new URL(rawUrl);
    if (!["http:", "https:"].includes(sourceUrl.protocol)) {
      throw new Error("Only HTTP and HTTPS media URLs are supported.");
    }
  } catch (error) {
    showWallpaperNotice(`Couldn't fetch wallpaper: ${error.message || "Enter a valid HTTP or HTTPS URL."}`);
    return;
  }

  wallpaperUrlFetchButton.disabled = true;
  showWallpaperNotice("Fetching media from URL…", null);
  const controller = new AbortController();
  let fetchTimeout = null;
  let mediaPageUrl = sourceUrl.href;
  let discoveredMediaUrl = "";
  try {
    fetchTimeout = window.setTimeout(() => controller.abort(), 30000);
    let response = await fetch(sourceUrl.href, { signal: controller.signal });
    if (!response.ok) throw new Error(`The server responded with status ${response.status}.`);
    if (response.type === "opaque") {
      throw new Error("The server did not allow access to this media. Use a direct URL that permits cross-origin fetching.");
    }

    let mediaUrl = new URL(response.url || sourceUrl.href);
    mediaPageUrl = mediaUrl.href;
    let contentType = (response.headers.get("content-type") || "").split(";")[0].trim().toLowerCase();
    if (contentType === "text/html" || contentType === "application/xhtml+xml") {
      const page = new DOMParser().parseFromString(await response.text(), "text/html");
      const mediaSelectors = [
        'meta[property="og:video:secure_url"]',
        'meta[property="og:video:url"]',
        'meta[property="og:video"]',
        'meta[name="twitter:player:stream"]',
        'meta[property="twitter:player:stream"]',
        "video source[src]",
        "video[src]",
        'meta[property="og:image:secure_url"]',
        'meta[property="og:image"]',
        'meta[name="twitter:image"]',
        'meta[property="twitter:image:src"]'
      ];
      const mediaValue = mediaSelectors
        .map((selector) => {
          const element = page.querySelector(selector);
          return element?.getAttribute("content")?.trim() || element?.getAttribute("src")?.trim();
        })
        .find(Boolean);
      if (!mediaValue) {
        throw new Error("This page doesn't expose a direct image or video URL. It may load media with scripts, require sign-in, or use a protected video stream.");
      }
      try {
        mediaUrl = new URL(mediaValue, mediaUrl);
      } catch {
        throw new Error("The page contains an invalid image or video address.");
      }
      if (!["http:", "https:"].includes(mediaUrl.protocol)) {
        throw new Error("The page media address must use an HTTP or HTTPS URL.");
      }
      discoveredMediaUrl = mediaUrl.href;
      response = await fetch(mediaUrl.href, { signal: controller.signal });
      if (!response.ok) throw new Error(`The media server responded with status ${response.status}.`);
      if (response.type === "opaque") {
        throw new Error("The media server blocked access to the file. The address is shown so you can try opening it directly.");
      }
      mediaUrl = new URL(response.url || mediaUrl.href);
      discoveredMediaUrl = mediaUrl.href;
      contentType = (response.headers.get("content-type") || "").split(";")[0].trim().toLowerCase();
    } else {
      discoveredMediaUrl = mediaUrl.href;
    }

    if (contentType === "text/html" || contentType === "application/xhtml+xml") {
      throw new Error("The media address returned a web page instead of an image or video file. The site may require sign-in or use a protected stream.");
    }

    const blob = await response.blob();
    if (blob.size === 0) throw new Error("The URL returned an empty file.");
    contentType = contentType || blob.type.toLowerCase();
    let filename = mediaUrl.pathname.split("/").pop() || "";
    try {
      filename = decodeURIComponent(filename).replace(/[\\/]/g, "_");
    } catch {
      throw new Error("The URL contains an invalid encoded filename.");
    }
    if (!filename || !filename.includes(".")) {
      const mimeSubtype = contentType.split("/")[1] || "bin";
      const extension = mimeSubtype.replace("jpeg", "jpg");
      filename = `wallpaper-${Date.now()}.${extension}`;
    }
    const hasMediaType = contentType.startsWith("image/") || contentType.startsWith("video/");
    const canInferFromFilename = !contentType || contentType === "application/octet-stream";
    if (!hasMediaType && !canInferFromFilename) {
      throw new Error("The URL must point directly to an image or video file.");
    }
    const mediaFile = new File([blob], filename, { type: contentType });
    if (determineMediaType(mediaFile) === "unknown") {
      throw new Error("This image or video format is not supported.");
    }
    if (await handleWallpaperUpload(mediaFile, null)) wallpaperUrlInput.value = "";
  } catch (error) {
    const detail = error.name === "AbortError"
      ? "Fetching the media timed out. Check the URL and try again."
      : error instanceof TypeError
      ? "The URL is unreachable or the server blocked cross-origin access (CORS). Try a direct media URL from a site that permits fetching."
      : error.message;
    showWallpaperNotice(`Couldn't fetch media: ${detail}`);
    showMediaFetchHelp(detail, mediaPageUrl, discoveredMediaUrl);
  } finally {
    window.clearTimeout(fetchTimeout);
    wallpaperUrlFetchButton.disabled = false;
  }
});

const soundToggle = document.querySelector(".sound-toggle");
let audioContext = null;
let noiseSource = null;
let noiseFilter = null;
let noiseGain = null;

musicPlayer.addEventListener("ended", () => {
  activeMusicTrackId = null;
  updateSoundToggle(false, "Toggle ambient sound");
  renderMusicTracks();
});

musicPlayer.addEventListener("error", () => {
  if (activeMusicTrackId) {
    activeMusicTrackId = null;
    updateSoundToggle(false, "Toggle ambient sound");
    renderMusicTracks();
    showToast("This audio file couldn't be played");
  }
});

soundToggle.addEventListener("click", async () => {
  if (soundToggle.getAttribute("aria-pressed") === "true") {
    if (activeMusicTrackId === builtinRainTrack.id) {
      await stopAmbientSound();
      activeMusicTrackId = null;
      updateSoundToggle(false, "Toggle ambient sound");
      renderMusicTracks();
      showToast("Rain sounds off");
    } else if (activeMusicTrackId) {
      musicPlayer.pause();
      activeMusicTrackId = null;
      updateSoundToggle(false, "Toggle ambient sound");
      renderMusicTracks();
      showToast("Music paused");
    } else {
      await stopAmbientSound();
      updateSoundToggle(false, "Toggle ambient sound");
      showToast("Ambient sound off");
    }
    return;
  }

  if (defaultMusicId === builtinRainTrack.id) {
    try {
      await playAmbientRain();
      showToast("Rain sounds on");
    } catch (error) {
      showToast(`Couldn't start rain sounds: ${error.message}`);
    }
    return;
  }

  if (defaultMusicId) {
    const defaultTrack = savedMusicTracks.find((track) => track.id === defaultMusicId);
    if (defaultTrack) {
      try {
        await playMusicTrack(defaultTrack);
        showToast(`Playing ${defaultTrack.name}`);
      } catch (error) {
        showToast(`Couldn't play track: ${error.message}`);
      }
      return;
    }
  }

  try {
    await playAmbientRain();
    showToast("Rain sounds on");
  } catch (error) {
    showToast(`Couldn't start rain sounds: ${error.message}`);
  }
});

renderTimer();

/* ==================== Widget system ==================== */

const widgetStorageKey = "stillroom-widgets";
const WIDGET_MARGIN = 12;

/* Every element on the new tab the user can move, resize, hide or fade.
   `managed: true` means the markup already lives inside the widget layer;
   everything else is promoted into the layer on load (see promoteWidgets).
   Photo widgets are created on demand, so the live registry (WIDGET_DEFS /
   WIDGET_IDS / widgetDefs) is rebuilt through rebuildWidgetRegistry(). */
const BASE_WIDGET_DEFS = [
  { id: "weather-bar",  selector: "#widget-weather-bar", label: "Weather card",      managed: true, min: { w: 250, h: 132 } },
  { id: "search",       selector: ".search-wrapper",     label: "Search bar",       min: { w: 260, h: 78 } },
  { id: "shortcuts",    selector: ".shortcuts",          label: "Quick access bar", min: { w: 240, h: 120 } },
  { id: "clock",        selector: "#clock",              label: "Time",             min: { w: 200, h: 84 }, scales: true },
  { id: "date",         selector: "#date",               label: "Date",             min: { w: 160, h: 40 }, scales: true },
  { id: "weather-note", selector: ".weather",            label: "Weather note",     min: { w: 170, h: 46 } },
  { id: "focus-timer",  selector: ".focus-widget",       label: "Focus timer",      min: { w: 150, h: 165 } },
  { id: "notes",        selector: "#widget-notes",        label: "Notes",            min: { w: 250, h: 150 }, defaultHidden: true },
  { id: "countdown",    selector: "#widget-countdown",   label: "Countdown",        managed: true, min: { w: 190, h: 110 }, defaultHidden: true },
  { id: "todo",         selector: "#widget-todo",        label: "To-do list",       managed: true, min: { w: 240, h: 180 }, defaultHidden: true },
  { id: "world-clock",  selector: "#widget-world-clock", label: "World clock",      managed: true, min: { w: 210, h: 132 }, defaultHidden: true },
  { id: "recent",       selector: "#widget-recent",      label: "Most visited & bookmarks", managed: true, min: { w: 250, h: 180 }, defaultHidden: true },
  { id: "greeting",     selector: ".welcome",            label: "Greeting",         min: { w: 220, h: 88 } }
];
const PHOTO_WIDGET_PREFIX = "photo-";
const VIDEO_WIDGET_PREFIX = "video-";
let WIDGET_DEFS = BASE_WIDGET_DEFS.slice();
let WIDGET_IDS = WIDGET_DEFS.map((def) => def.id);
let widgetDefs = Object.fromEntries(WIDGET_DEFS.map((def) => [def.id, def]));

const widgetElements = {};
for (const def of BASE_WIDGET_DEFS) {
  widgetElements[def.id] = document.querySelector(def.selector);
}

/* ==================== Quick access links ==================== */

/* The bar's contents, its length and its tile size all belong to the user.
   `stillroom-quick-links` holds the ordered list (the four presets until the
   list is edited), `…-count` how many of it the bar shows and `…-size` the
   tile width in pixels. All three ride along in a backup and in the sync
   folder because they are ordinary `stillroom-` localStorage keys. */
const quickLinksStorageKey = "stillroom-quick-links";
const quickLinksCountStorageKey = "stillroom-quick-links-count";
const quickLinksSizeStorageKey = "stillroom-quick-links-size";
const quickLinksDefaultCount = 4;
const quickLinksMaxCount = 12;
const quickLinksDefaultSize = 112;
const quickLinksMinSize = 72;
const quickLinksMaxSize = 160;
const quickLinksDefaultLinks = [
  { key: "youtube", label: "YouTube", url: "https://www.youtube.com/" },
  { key: "google", label: "Google", url: "https://www.google.com/" },
  { key: "pinterest", label: "Pinterest", url: "https://www.pinterest.com/" },
  { key: "steam", label: "Steam", url: "https://store.steampowered.com/" }
];
const quickLinksIcons = {
  youtube: '<svg viewBox="0 0 24 24"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z"/></svg>',
  google: "G",
  pinterest: "P",
  steam: '<svg viewBox="0 0 24 24"><path d="M12.4 2a10 10 0 0 0-9.9 8.7l5.4 2.2a3.2 3.2 0 0 1 1.8-.5l2.4-3.5v-.1a4 4 0 1 1 4 4h-.1l-3.5 2.5a3.2 3.2 0 0 1-6.3.7L2.4 14a10 10 0 1 0 10-12Zm3.7 9.5a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4ZM10 15.8c-.8 0-1.5.4-1.8 1.1l1.9.8a1.3 1.3 0 0 0 1.7-.7 1.3 1.3 0 0 0-.7-1.7 1.4 1.4 0 0 0-1.1 0Z"/></svg>'
};

function quickLinkUrl(value) {
  const text = String(value || "").trim();
  if (!text) return "";
  const withScheme = /^[a-z][a-z0-9+.-]*:\/\//i.test(text) ? text : `https://${text}`;
  try {
    const url = new URL(withScheme);
    if (url.protocol !== "http:" && url.protocol !== "https:") return "";
    return url.href;
  } catch (error) {
    return "";
  }
}

function quickLinkHostLabel(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch (error) {
    return "Site";
  }
}

function quickLinkLetter(link) {
  const source = (link.label || "").trim() || quickLinkHostLabel(quickLinkUrl(link.url));
  const letter = source.replace(/[^a-z0-9]/i, "").charAt(0);
  return letter ? letter.toUpperCase() : "•";
}

function readQuickLinksNumber(key, fallback, min, max) {
  const raw = Number(localStorage.getItem(key));
  if (localStorage.getItem(key) === null || !Number.isFinite(raw)) return fallback;
  return Math.round(clampVal(raw, min, max));
}

function quickLinkCount() {
  return readQuickLinksNumber(quickLinksCountStorageKey, quickLinksDefaultCount, 1, quickLinksMaxCount);
}

function quickLinkSize() {
  return readQuickLinksNumber(quickLinksSizeStorageKey, quickLinksDefaultSize, quickLinksMinSize, quickLinksMaxSize);
}

function readQuickLinks() {
  let stored = null;
  try {
    stored = JSON.parse(localStorage.getItem(quickLinksStorageKey) || "null");
  } catch (error) {
    stored = null;
  }
  if (!Array.isArray(stored)) return quickLinksDefaultLinks.map((link) => ({ ...link }));
  const seen = new Set();
  const links = [];
  for (const entry of stored) {
    if (!entry || typeof entry !== "object") continue;
    let key = typeof entry.key === "string" ? entry.key.trim().slice(0, 40) : "";
    if (!key || seen.has(key)) key = `custom-${Date.now().toString(36)}-${links.length}`;
    seen.add(key);
    links.push({
      key,
      label: typeof entry.label === "string" ? entry.label.slice(0, 24) : "",
      url: typeof entry.url === "string" ? entry.url : "",
      /* A picture picked by hand lives with the link, so it travels in a
         backup and through the sync folder like the name and address do. */
      icon: typeof entry.icon === "string" && entry.icon.startsWith("data:image/") && entry.icon.length <= 400000
        ? entry.icon
        : ""
    });
  }
  return links;
}

let quickLinks = readQuickLinks();

function saveQuickLinks() {
  try {
    localStorage.setItem(quickLinksStorageKey, JSON.stringify(quickLinks));
    return true;
  } catch (error) {
    showToast("Couldn't save your sites");
    return false;
  }
}

/* A picture the user picked for a site. It is held on the link itself as a
   small PNG data URL (drawn down to 96 px when it is chosen), which keeps it
   with the name and address in `stillroom-quick-links` — so a backup or the
   sync folder carries it too — and makes the tile independent of whatever the
   site serves, or fails to serve. */
let quickLinkIconTarget = "";

function quickLinkCustomIcon(link) {
  return link && typeof link.icon === "string" && link.icon.startsWith("data:image/") ? link.icon : "";
}

function paintQuickLinkIcon(host, link) {
  const custom = quickLinkCustomIcon(link);
  if (custom) {
    paintQuickLinkFavicon(host, custom, "custom");
    return;
  }
  addQuickLinkFavicon(host, link);
}

function chooseQuickLinkIcon(key) {
  quickLinkIconTarget = key;
  const input = document.querySelector("#quick-links-icon-file");
  if (!input) return;
  input.value = "";
  input.click();
}

function quickLinkIconFromFile(file) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith("image/")) {
      reject(new Error("Choose an image file."));
      return;
    }
    if (file.size > 4 * 1024 * 1024) {
      reject(new Error("That image is larger than 4 MB."));
      return;
    }
    const source = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      try {
        const size = 96;
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const context = canvas.getContext("2d");
        const scale = Math.min(size / image.width, size / image.height) || 1;
        const width = Math.max(1, Math.round(image.width * scale));
        const height = Math.max(1, Math.round(image.height * scale));
        context.drawImage(image, Math.round((size - width) / 2), Math.round((size - height) / 2), width, height);
        resolve(canvas.toDataURL("image/png"));
      } catch (error) {
        reject(new Error("That image couldn't be used."));
      } finally {
        URL.revokeObjectURL(source);
      }
    };
    image.onerror = () => {
      URL.revokeObjectURL(source);
      reject(new Error("That image couldn't be read."));
    };
    image.src = source;
  });
}

function setQuickLinkIcon(key, dataUrl) {
  const link = quickLinks.find((item) => item.key === key);
  if (!link) return;
  link.icon = dataUrl;
  saveQuickLinks();
  renderQuickLinks();
  syncQuickLinksUI();
}

function clearQuickLinkIcon(key) {
  const link = quickLinks.find((item) => item.key === key);
  if (!link) return;
  link.icon = "";
  saveQuickLinks();
  renderQuickLinks();
  syncQuickLinksUI();
}

/* ==================== Favicon cache ==================== */

/* Icons are fetched once and kept as data URLs in their own database, so a new
   tab paints them from disk instead of waiting on the network. localStorage is
   deliberately not used: those keys ride along in backups and the sync folder,
   and a cache is not something to copy between profiles. */
const quickLinkFaviconDatabaseName = "stillroom-favicons";
const quickLinkFaviconStoreName = "icons";
const quickLinkFaviconMaxAge = 30 * 24 * 60 * 60 * 1000;
const quickLinkFaviconRetryAge = 3 * 24 * 60 * 60 * 1000;
const quickLinkFaviconPruneAge = 90 * 24 * 60 * 60 * 1000;
let quickLinkFavicons = new Map();
let quickLinkFaviconsLoaded = null;
let quickLinkFaviconsReady = false;
const quickLinkFaviconLoads = new Map();

function quickLinkFaviconDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(quickLinkFaviconDatabaseName, 1);
    request.onupgradeneeded = () => {
      if (!request.result.objectStoreNames.contains(quickLinkFaviconStoreName)) {
        request.result.createObjectStore(quickLinkFaviconStoreName, { keyPath: "host" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error("The favicon cache is unavailable."));
  });
}

/* Read once per page: after this the bar paints from memory, synchronously. */
async function loadQuickLinkFavicons() {
  try {
    const database = await quickLinkFaviconDatabase();
    const records = await new Promise((resolve) => {
      const transaction = database.transaction(quickLinkFaviconStoreName, "readonly");
      const request = transaction.objectStore(quickLinkFaviconStoreName).getAll();
      request.onsuccess = () => resolve(request.result || []);
      request.onerror = () => resolve([]);
    });
    database.close();
    const now = Date.now();
    for (const record of records) {
      if (!record || typeof record.host !== "string") continue;
      const at = Number(record.at) || 0;
      if (now - at > quickLinkFaviconPruneAge) continue;
      quickLinkFavicons.set(record.host, {
        dataUrl: typeof record.dataUrl === "string" ? record.dataUrl : "",
        failed: Boolean(record.failed),
        at
      });
    }
  } catch (error) {
    /* Without a cache every tile loads its icon from the network, as before. */
  }
}

async function saveQuickLinkFavicon(record) {
  try {
    const database = await quickLinkFaviconDatabase();
    await new Promise((resolve) => {
      const transaction = database.transaction(quickLinkFaviconStoreName, "readwrite");
      transaction.objectStore(quickLinkFaviconStoreName).put(record);
      transaction.oncomplete = resolve;
      transaction.onerror = resolve;
      transaction.onabort = resolve;
    });
    database.close();
  } catch (error) {
    /* The icon is on screen already; only the next paint pays again. */
  }
}

function blobToDataUrl(blob) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => resolve(typeof reader.result === "string" ? reader.result : "");
    reader.onerror = () => resolve("");
    reader.readAsDataURL(blob);
  });
}

/* The cache is read once per page. Nothing fetches an icon before that read
   has answered, or a slow read would look like an empty cache and a site with
   a perfectly good stored icon could be overwritten by a failed request. */
function quickLinkFaviconBoot() {
  if (!quickLinkFaviconsLoaded) {
    quickLinkFaviconsLoaded = loadQuickLinkFavicons().then(() => {
      quickLinkFaviconsReady = true;
    });
  }
  return quickLinkFaviconsLoaded;
}

/* Returns the icon's data URL, fetching it at most once per session per site.
   A site with neither file is remembered as a miss for a few days so every new
   tab does not ask again. */
async function ensureQuickLinkFavicon(origin) {
  if (!quickLinkFaviconsReady) await quickLinkFaviconBoot();
  const cached = quickLinkFavicons.get(origin);
  const now = Date.now();
  if (cached && cached.dataUrl && now - cached.at < quickLinkFaviconMaxAge) return cached.dataUrl;
  if (cached && !cached.dataUrl && cached.failed && now - cached.at < quickLinkFaviconRetryAge) return "";
  if (quickLinkFaviconLoads.has(origin)) return quickLinkFaviconLoads.get(origin);

  const task = (async () => {
    /* The site's own files, biggest first: the classic /favicon.ico and then
       the apple-touch-icon many sites ship at a larger size. No third-party
       icon service is asked, so only the site a link points at learns it. */
    for (const source of [`${origin}/favicon.ico`, `${origin}/apple-touch-icon.png`]) {
      try {
        const response = await fetch(source, { credentials: "omit", referrerPolicy: "no-referrer" });
        if (!response.ok) continue;
        const blob = await response.blob();
        if (!blob.size || blob.size > 512 * 1024) continue;
        const dataUrl = await blobToDataUrl(blob);
        if (!dataUrl.startsWith("data:image/")) continue;
        const record = { host: origin, dataUrl, failed: false, at: Date.now() };
        quickLinkFavicons.set(origin, record);
        await saveQuickLinkFavicon(record);
        return dataUrl;
      } catch (error) {
        /* Try the next source. */
      }
    }
    /* A refresh that fails must never throw away an icon that already works:
       offline new tabs keep painting what the cache had. */
    const existing = quickLinkFavicons.get(origin);
    if (existing && existing.dataUrl) return existing.dataUrl;
    const record = { host: origin, dataUrl: "", failed: true, at: Date.now() };
    quickLinkFavicons.set(origin, record);
    await saveQuickLinkFavicon(record);
    return "";
  })().finally(() => quickLinkFaviconLoads.delete(origin));

  quickLinkFaviconLoads.set(origin, task);
  return task;
}

/* Puts the image where the mark is and drops the mark once it has decoded. A
   data URL paints from disk, so this is synchronous and there is no flash. */
function paintQuickLinkFavicon(host, dataUrl, origin) {
  const existing = host.querySelector("img.quick-link-favicon");
  if (existing) existing.remove();
  const image = document.createElement("img");
  image.className = "quick-link-favicon";
  image.alt = "";
  image.decoding = "async";
  image.dataset.favicon = origin;
  image.src = dataUrl;
  image.addEventListener("load", () => {
    host.classList.add("has-favicon");
    const mark = host.querySelector(".shortcut-icon-mark, .quick-links-badge-letter");
    if (mark) mark.remove();
  }, { once: true });
  image.addEventListener("error", () => image.remove(), { once: true });
  host.append(image);
}

function refreshQuickLinkFavicon(origin, dataUrl) {
  document.querySelectorAll("img.quick-link-favicon").forEach((image) => {
    if (image.dataset.favicon === origin && image.src !== dataUrl) image.src = dataUrl;
  });
}

/* Forget one site's icon so its row's Refresh really goes back to the site. */
async function forgetQuickLinkFavicon(origin) {
  quickLinkFavicons.delete(origin);
  quickLinkFaviconLoads.delete(origin);
  try {
    const database = await quickLinkFaviconDatabase();
    await new Promise((resolve) => {
      const transaction = database.transaction(quickLinkFaviconStoreName, "readwrite");
      transaction.objectStore(quickLinkFaviconStoreName).delete(origin);
      transaction.oncomplete = resolve;
      transaction.onerror = resolve;
      transaction.onabort = resolve;
    });
    database.close();
  } catch (error) {
    /* The map is already empty, so the next fetch is a real one. */
  }
}

function quickLinkIconAge(at) {
  const seconds = Math.max(0, Math.round((Date.now() - Number(at) || 0) / 1000));
  if (seconds < 60) return "just now";
  const minutes = Math.round(seconds / 60);
  if (minutes < 60) return `${minutes} minute${minutes === 1 ? "" : "s"} ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours} hour${hours === 1 ? "" : "s"} ago`;
  const days = Math.round(hours / 24);
  if (days < 60) return `${days} day${days === 1 ? "" : "s"} ago`;
  const months = Math.round(days / 30);
  return `${months} month${months === 1 ? "" : "s"} ago`;
}

/* What the row says under the address: where the tile's picture came from and,
   when it came from the site, how old the copy is. */
function quickLinkIconMeta(link) {
  if (quickLinkCustomIcon(link)) return { text: "Using your own picture", action: "" };
  const url = quickLinkUrl(link.url);
  if (!url) return { text: "Add an address to fetch its icon", action: "" };
  const record = quickLinkFavicons.get(new URL(url).origin);
  if (!record) return { text: "Icon not fetched yet", action: "Fetch icon" };
  if (!record.dataUrl) return { text: `No icon on that site (checked ${quickLinkIconAge(record.at)})`, action: "Try again" };
  return { text: `Icon saved ${quickLinkIconAge(record.at)}`, action: "Refresh" };
}

function fillQuickLinkMeta(cell, link) {
  const meta = quickLinkIconMeta(link);
  const text = document.createElement("span");
  text.className = "quick-links-meta-text";
  text.textContent = meta.text;
  cell.replaceChildren(text);
  if (!meta.action) return;
  const button = document.createElement("button");
  button.className = "quick-links-icon-refresh";
  button.type = "button";
  button.textContent = meta.action;
  button.title = "Fetch this site's icon again";
  button.dataset.quickLinkIconRefresh = link.key;
  cell.append(button);
}

function refreshAllQuickLinkIconMeta() {
  for (const link of quickLinks) {
    const cell = document.querySelector(`[data-quick-link-meta="${link.key}"]`);
    if (cell) fillQuickLinkMeta(cell, link);
  }
}

function refreshQuickLinkIconMeta(origin) {
  for (const link of quickLinks) {
    const url = quickLinkUrl(link.url);
    if (!url) continue;
    if (new URL(url).origin !== origin) continue;
    const cell = document.querySelector(`[data-quick-link-meta="${link.key}"]`);
    if (cell) fillQuickLinkMeta(cell, link);
  }
}

/* One site only: drop its record, then fetch it again and say how that went. */
async function refreshQuickLinkIcon(key) {
  const link = quickLinks.find((item) => item.key === key);
  const url = link ? quickLinkUrl(link.url) : "";
  if (!link || !url) return;
  const origin = new URL(url).origin;
  await forgetQuickLinkFavicon(origin);
  refreshQuickLinkIconMeta(origin);
  renderQuickLinks();
  const dataUrl = await ensureQuickLinkFavicon(origin);
  renderQuickLinks();
  refreshQuickLinkIconMeta(origin);
  const label = (link.label || "").trim() || quickLinkHostLabel(url);
  showToast(dataUrl ? `Fetched a new icon for ${label}` : `No icon found for ${label}`);
}

/* Forget every downloaded icon and fetch them again: the map goes first so a
   cleared icon cannot be painted from memory afterwards. Custom pictures live
   on the links, so they are untouched. */
async function clearQuickLinkFaviconCache() {
  quickLinkFavicons = new Map();
  quickLinkFaviconLoads.clear();
  try {
    const database = await quickLinkFaviconDatabase();
    await new Promise((resolve) => {
      const transaction = database.transaction(quickLinkFaviconStoreName, "readwrite");
      transaction.objectStore(quickLinkFaviconStoreName).clear();
      transaction.oncomplete = resolve;
      transaction.onerror = resolve;
      transaction.onabort = resolve;
    });
    database.close();
  } catch (error) {
    /* The empty map already forces a refetch; the next write rebuilds what it can. */
  }
  renderQuickLinks();
  syncQuickLinksUI();
  const fetching = quickLinks.filter((link) => quickLinkUrl(link.url) && !quickLinkCustomIcon(link)).length;
  showToast(fetching
    ? `Icon cache cleared — fetching ${fetching} icon${fetching === 1 ? "" : "s"} again`
    : "Icon cache cleared");
}

function addQuickLinkFavicon(host, link) {
  const url = quickLinkUrl(link.url);
  if (!url) return;
  let origin;
  try {
    origin = new URL(url).origin;
  } catch (error) {
    return;
  }
  if (!quickLinkFaviconsReady) {
    quickLinkFaviconBoot().then(() => {
      if (host.isConnected) addQuickLinkFavicon(host, link);
    });
    return;
  }
  const cached = quickLinkFavicons.get(origin);
  if (cached && cached.dataUrl) {
    paintQuickLinkFavicon(host, cached.dataUrl, origin);
    if (Date.now() - cached.at > quickLinkFaviconMaxAge) {
      ensureQuickLinkFavicon(origin).then((dataUrl) => {
        if (dataUrl) refreshQuickLinkFavicon(origin, dataUrl);
      });
    }
    return;
  }
  ensureQuickLinkFavicon(origin).then((dataUrl) => {
    refreshQuickLinkIconMeta(origin);
    if (!dataUrl || !host.isConnected) return;
    if (!host.querySelector("img.quick-link-favicon")) paintQuickLinkFavicon(host, dataUrl, origin);
  });
}

/* One anchor per site. While a favicon loads the tile shows the mark it used
   to have — the preset's symbol, or the site's initial in a square — and that
   mark is replaced only once the image has actually arrived. */
function quickLinkAnchor(link) {
  const anchor = document.createElement("a");
  anchor.className = "shortcut";
  anchor.href = quickLinkUrl(link.url);
  anchor.dataset.quickLink = link.key;
  const icon = document.createElement("span");
  const preset = quickLinksIcons[link.key] ? link.key : "";
  icon.className = `shortcut-icon${preset ? ` ${preset}` : " custom"}`;
  icon.setAttribute("aria-hidden", "true");
  const mark = document.createElement("span");
  mark.className = "shortcut-icon-mark";
  if (preset) mark.innerHTML = quickLinksIcons[preset];
  else mark.textContent = quickLinkLetter(link);
  icon.append(mark);
  paintQuickLinkIcon(icon, link);
  const label = document.createElement("span");
  label.textContent = (link.label || "").trim() || quickLinkHostLabel(quickLinkUrl(link.url));
  anchor.append(icon, label);
  return anchor;
}

/* Redraws the bar from the list: the first `count` sites with a usable address
   appear, and the tile width is handed to CSS as one variable. */
function renderQuickLinks() {
  const nav = document.querySelector(".shortcuts");
  if (!nav) return;
  nav.style.setProperty("--shortcut-tile", `${quickLinkSize()}px`);
  const ready = quickLinks
    .filter((link) => quickLinkUrl(link.url))
    .slice(0, quickLinkCount())
    .map(quickLinkAnchor);
  nav.replaceChildren(...ready);
  /* The customise window mirrors this bar, so a changed link shows there at
     once instead of on the mock's next periodic refresh. */
  updateThemeMockContent();
}

/* Count and size drive the tile geometry, so the widget box is refitted to the
   content the user just chose — otherwise a bigger tile would spill out of the
   box it was positioned in. */
function fitQuickAccessWidget() {
  const element = widgetElements.shortcuts;
  const state = widgetState && widgetState.shortcuts;
  if (!element || !state || !state.visible) return;
  const natural = widgetNatural.shortcuts;
  const scale = natural && natural.scale ? natural.scale : 1;
  /* Measured with the height released. The element is a fixed-size box, so its
     own scrollHeight just repeats the height it already has: the box could grow
     for a bigger tile and then never come back down. */
  const previousHeight = element.style.height;
  element.style.height = "auto";
  const width = element.offsetWidth;
  const height = element.offsetHeight;
  element.style.height = previousHeight;
  if (!width || !height) return;
  const min = widgetMin("shortcuts");
  const nextWidth = Math.max(min.w, Math.ceil(width * scale));
  const nextHeight = Math.max(min.h, Math.ceil(height * scale));
  if (Math.abs(nextWidth - state.w) < 2 && Math.abs(nextHeight - state.h) < 2) return;
  state.w = nextWidth;
  state.h = nextHeight;
  saveWidgetState();
  applyWidgetPositions();
}

function setQuickLinkCount(value) {
  const next = Math.round(clampVal(Number(value) || quickLinksDefaultCount, 1, quickLinksMaxCount));
  localStorage.setItem(quickLinksCountStorageKey, String(next));
  renderQuickLinks();
  fitQuickAccessWidget();
  syncQuickLinksUI();
}

function setQuickLinkSize(value) {
  const next = Math.round(clampVal(Number(value) || quickLinksDefaultSize, quickLinksMinSize, quickLinksMaxSize));
  localStorage.setItem(quickLinksSizeStorageKey, String(next));
  renderQuickLinks();
  fitQuickAccessWidget();
  syncQuickLinksUI();
}

function updateQuickLink(key, field, value) {
  const link = quickLinks.find((item) => item.key === key);
  if (!link) return;
  if (field === "label") link.label = value.slice(0, 24);
  else link.url = value;
  saveQuickLinks();
  renderQuickLinks();
}

function normalizeQuickLinkField(key) {
  const link = quickLinks.find((item) => item.key === key);
  if (!link) return;
  const normalized = quickLinkUrl(link.url);
  if (normalized) link.url = normalized;
  saveQuickLinks();
  renderQuickLinks();
  syncQuickLinksUI();
}

function removeQuickLink(key) {
  quickLinks = quickLinks.filter((item) => item.key !== key);
  saveQuickLinks();
  renderQuickLinks();
  fitQuickAccessWidget();
  syncQuickLinksUI();
}

function addQuickLink() {
  if (quickLinks.length >= quickLinksMaxCount) {
    showToast(`${quickLinksMaxCount} sites is the most the bar holds`);
    return;
  }
  const key = `custom-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
  quickLinks.push({ key, label: "", url: "" });
  saveQuickLinks();
  syncQuickLinksUI();
  const field = document.querySelector(`[data-quick-link-name="${key}"]`);
  if (field) {
    field.focus();
    field.select();
  }
}

/* The rows reorder by dragging their hand — or, for a keyboard, with the arrow
   keys while it has focus. The array order is the order on the bar, so a drag
   is a splice in the array plus the matching DOM move. */
let quickLinkDrag = null;

function moveQuickLinkTo(key, index) {
  const from = quickLinks.findIndex((link) => link.key === key);
  if (from < 0) return false;
  const target = Math.max(0, Math.min(quickLinks.length - 1, index));
  if (target === from) return false;
  const [moved] = quickLinks.splice(from, 1);
  quickLinks.splice(target, 0, moved);
  return true;
}

function quickLinkDragStart(event, handle) {
  if (event.pointerType === "mouse" && event.button !== 0) return;
  const row = handle.closest("[data-quick-link-row]");
  if (!row) return;
  event.preventDefault();
  quickLinkDrag = {
    key: row.dataset.quickLinkRow,
    row,
    pointerId: event.pointerId,
    startX: event.clientX,
    startY: event.clientY,
    moved: false
  };
  row.classList.add("is-dragging");
  try {
    if (handle.setPointerCapture) handle.setPointerCapture(event.pointerId);
  } catch (error) {
    /* A pointer Chrome no longer tracks: the list still follows the moves. */
  }
}

function quickLinkDragMove(event) {
  const drag = quickLinkDrag;
  if (!drag || drag.pointerId !== event.pointerId) return;
  if (!drag.moved && Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) < 4) return;
  drag.moved = true;
  const list = drag.row.parentElement;
  if (!list) return;
  const others = [...list.querySelectorAll("[data-quick-link-row]")].filter((row) => row !== drag.row);
  let reference = null;
  for (const row of others) {
    const bounds = row.getBoundingClientRect();
    if (event.clientY < bounds.top + bounds.height / 2) {
      reference = row;
      break;
    }
  }
  if (drag.row.nextElementSibling === reference) return;
  if (reference) list.insertBefore(drag.row, reference);
  else list.appendChild(drag.row);
  /* The DOM is now the new order; copy it back onto the array so a drop is
     nothing more than saving what is already on screen. */
  const order = [...list.querySelectorAll("[data-quick-link-row]")].map((row) => row.dataset.quickLinkRow);
  quickLinks.sort((a, b) => order.indexOf(a.key) - order.indexOf(b.key));
  renderQuickLinks();
}

function quickLinkDragEnd(event) {
  const drag = quickLinkDrag;
  if (!drag || (event && drag.pointerId !== event.pointerId)) return;
  quickLinkDrag = null;
  drag.row.classList.remove("is-dragging");
  if (!drag.moved) return;
  saveQuickLinks();
  renderQuickLinks();
  fitQuickAccessWidget();
  syncQuickLinksUI();
}

function nudgeQuickLink(key, step) {
  const index = quickLinks.findIndex((link) => link.key === key);
  if (index < 0 || !moveQuickLinkTo(key, index + step)) return;
  saveQuickLinks();
  renderQuickLinks();
  syncQuickLinksUI();
  const handle = document.querySelector(`[data-quick-link-handle="${key}"]`);
  if (handle) handle.focus();
}

function quickLinksEditorRow(link) {
  const row = document.createElement("div");
  row.className = "quick-links-row";
  row.dataset.quickLinkRow = link.key;

  const handle = document.createElement("button");
  handle.className = "quick-links-handle";
  handle.type = "button";
  handle.title = "Hold & drag to reorder, or use the arrow keys";
  handle.dataset.quickLinkHandle = link.key;
  handle.setAttribute("aria-label", `${(link.label || "").trim() || quickLinkHostLabel(quickLinkUrl(link.url))} — hold and drag to reorder, or use the arrow keys`);
  handle.innerHTML = themeHandSvg;

  const badge = document.createElement("button");
  badge.className = "quick-links-badge";
  badge.type = "button";
  badge.dataset.quickLinkBadge = link.key;
  badge.dataset.quickLinkIcon = link.key;
  badge.title = "Choose an icon for this site";
  badge.setAttribute("aria-label", `Choose an icon for ${(link.label || "").trim() || quickLinkHostLabel(quickLinkUrl(link.url))}`);
  const badgeLetter = document.createElement("span");
  badgeLetter.className = "quick-links-badge-letter";
  badgeLetter.textContent = quickLinkLetter(link);
  badge.append(badgeLetter);
  paintQuickLinkIcon(badge, link);

  const name = document.createElement("input");
  name.className = "quick-links-field quick-links-name";
  name.type = "text";
  name.maxLength = 24;
  name.placeholder = "Name";
  name.value = link.label;
  name.setAttribute("aria-label", "Site name");
  name.dataset.quickLinkName = link.key;

  const url = document.createElement("input");
  url.className = "quick-links-field quick-links-url";
  url.type = "text";
  url.placeholder = "https://example.com";
  url.spellcheck = false;
  url.value = link.url;
  url.setAttribute("aria-label", "Site address");
  url.dataset.quickLinkUrl = link.key;

  const clear = document.createElement("button");
  clear.className = "quick-links-icon-clear";
  clear.type = "button";
  clear.textContent = "Clear icon";
  clear.title = "Go back to the site's own icon";
  clear.dataset.quickLinkIconClear = link.key;
  clear.hidden = !quickLinkCustomIcon(link);

  const remove = document.createElement("button");
  remove.className = "quick-links-remove";
  remove.type = "button";
  remove.textContent = "Remove";
  remove.dataset.quickLinkRemove = link.key;

  const meta = document.createElement("div");
  meta.className = "quick-links-meta";
  meta.dataset.quickLinkMeta = link.key;
  fillQuickLinkMeta(meta, link);

  row.append(handle, badge, name, url, clear, remove, meta);
  return row;
}

function syncQuickLinksUI() {
  const count = quickLinkCount();
  const size = quickLinkSize();
  const countRange = document.querySelector("#quick-links-count");
  const countValue = document.querySelector("#quick-links-count-value");
  if (countRange) countRange.value = String(count);
  if (countValue) countValue.textContent = `${Math.min(count, quickLinks.length)} of ${quickLinks.length}`;
  const iconFile = document.querySelector("#quick-links-icon-file");
  if (iconFile && !iconFile.dataset.wired) {
    iconFile.dataset.wired = "1";
    iconFile.addEventListener("change", async () => {
      const file = iconFile.files && iconFile.files[0];
      const key = quickLinkIconTarget;
      iconFile.value = "";
      if (!file || !key) return;
      try {
        setQuickLinkIcon(key, await quickLinkIconFromFile(file));
      } catch (error) {
        showToast(error.message);
      }
    });
  }

  const clearIcons = document.querySelector("#quick-links-clear-icons");
  if (clearIcons && !clearIcons.dataset.wired) {
    clearIcons.dataset.wired = "1";
    clearIcons.addEventListener("click", async () => {
      clearIcons.disabled = true;
      try {
        await clearQuickLinkFaviconCache();
      } finally {
        clearIcons.disabled = false;
      }
    });
  }

  const sizeRange = document.querySelector("#quick-links-size");
  const sizeValue = document.querySelector("#quick-links-size-value");
  if (sizeRange) sizeRange.value = String(size);
  if (sizeValue) sizeValue.textContent = `${size}px`;

  const list = document.querySelector("#quick-links-list");
  if (list) list.replaceChildren(...quickLinks.map(quickLinksEditorRow));
  const empty = document.querySelector("#quick-links-empty");
  if (empty) empty.hidden = quickLinks.length > 0;
  const add = document.querySelector("#quick-links-add");
  if (add) add.disabled = quickLinks.length >= quickLinksMaxCount;
}

function wireQuickLinksControls() {
  const list = document.querySelector("#quick-links-list");
  if (list && !list.dataset.wired) {
    list.dataset.wired = "1";
    list.addEventListener("input", (event) => {
      const nameInput = event.target.closest("[data-quick-link-name]");
      if (nameInput) {
        const key = nameInput.dataset.quickLinkName;
        updateQuickLink(key, "label", nameInput.value);
        const letter = list.querySelector(`[data-quick-link-badge="${key}"] .quick-links-badge-letter`);
        if (letter) letter.textContent = quickLinkLetter({ label: nameInput.value, url: "" });
        return;
      }
      const urlInput = event.target.closest("[data-quick-link-url]");
      if (urlInput) updateQuickLink(urlInput.dataset.quickLinkUrl, "url", urlInput.value);
    });
    list.addEventListener("change", (event) => {
      const urlInput = event.target.closest("[data-quick-link-url]");
      if (urlInput) normalizeQuickLinkField(urlInput.dataset.quickLinkUrl);
      const nameInput = event.target.closest("[data-quick-link-name]");
      if (nameInput) normalizeQuickLinkField(nameInput.dataset.quickLinkName);
    });
    list.addEventListener("click", (event) => {
      const iconButton = event.target.closest("[data-quick-link-icon]");
      if (iconButton) {
        chooseQuickLinkIcon(iconButton.dataset.quickLinkIcon);
        return;
      }
      const clearIcon = event.target.closest("[data-quick-link-icon-clear]");
      if (clearIcon) {
        clearQuickLinkIcon(clearIcon.dataset.quickLinkIconClear);
        return;
      }
      const refresh = event.target.closest("[data-quick-link-icon-refresh]");
      if (refresh) {
        refreshQuickLinkIcon(refresh.dataset.quickLinkIconRefresh);
        return;
      }
      const remove = event.target.closest("[data-quick-link-remove]");
      if (remove) removeQuickLink(remove.dataset.quickLinkRemove);
    });
    list.addEventListener("pointerdown", (event) => {
      const handle = event.target.closest("[data-quick-link-handle]");
      if (handle) quickLinkDragStart(event, handle);
    });
    list.addEventListener("pointermove", quickLinkDragMove);
    list.addEventListener("pointerup", quickLinkDragEnd);
    list.addEventListener("pointercancel", quickLinkDragEnd);
    list.addEventListener("keydown", (event) => {
      const handle = event.target.closest("[data-quick-link-handle]");
      if (!handle || (event.key !== "ArrowUp" && event.key !== "ArrowDown")) return;
      event.preventDefault();
      nudgeQuickLink(handle.dataset.quickLinkHandle, event.key === "ArrowUp" ? -1 : 1);
    });
  }

  const add = document.querySelector("#quick-links-add");
  if (add && !add.dataset.wired) {
    add.dataset.wired = "1";
    add.addEventListener("click", addQuickLink);
  }

  const countRange = document.querySelector("#quick-links-count");
  if (countRange && !countRange.dataset.wired) {
    countRange.dataset.wired = "1";
    countRange.addEventListener("input", () => setQuickLinkCount(countRange.value));
  }

  const sizeRange = document.querySelector("#quick-links-size");
  if (sizeRange && !sizeRange.dataset.wired) {
    sizeRange.dataset.wired = "1";
    sizeRange.addEventListener("input", () => setQuickLinkSize(sizeRange.value));
  }
}

renderQuickLinks();
syncQuickLinksUI();
quickLinkFaviconBoot().then(() => {
  renderQuickLinks();
  refreshAllQuickLinkIconMeta();
});

function isPhotoWidgetId(id) {
  if (typeof id !== "string" || !id.startsWith(PHOTO_WIDGET_PREFIX)) return false;
  return Number.isFinite(Number(id.slice(PHOTO_WIDGET_PREFIX.length)));
}

function photoWidgetNumber(id) {
  return Number(String(id).slice(PHOTO_WIDGET_PREFIX.length));
}

function isVideoWidgetId(id) {
  if (typeof id !== "string" || !id.startsWith(VIDEO_WIDGET_PREFIX)) return false;
  return Number.isFinite(Number(id.slice(VIDEO_WIDGET_PREFIX.length)));
}

function videoWidgetNumber(id) {
  return Number(String(id).slice(VIDEO_WIDGET_PREFIX.length));
}

/* Photo and video widgets behave the same way — they only differ in the
   media they hold — so most code asks for the kind instead of the prefix. */
function isMediaWidgetId(id) {
  return isPhotoWidgetId(id) || isVideoWidgetId(id);
}

function mediaWidgetKind(id) {
  return isVideoWidgetId(id) ? "video" : "photo";
}

function mediaWidgetNumber(id) {
  return isVideoWidgetId(id) ? videoWidgetNumber(id) : photoWidgetNumber(id);
}

function defaultMediaLabel(id) {
  const kind = mediaWidgetKind(id);
  return `${kind === "video" ? "Video" : "Photo"} ${mediaWidgetNumber(id)}`;
}

/* Registry = the eight fixed widgets + every photo widget (photo-1, photo-2…)
   and video widget (video-1, video-2…) found in the stored state, plus any
   extra ids passed while adding one. Custom names win over the defaults. */
function rebuildWidgetRegistry(extraMediaIds) {
  const source = (widgetState && typeof widgetState === "object")
    ? widgetState
    : (storedWidgetSnapshot && typeof storedWidgetSnapshot === "object" ? storedWidgetSnapshot : {});
  const photoIds = new Set(Object.keys(source).filter(isPhotoWidgetId));
  const videoIds = new Set(Object.keys(source).filter(isVideoWidgetId));
  (extraMediaIds || []).forEach((id) => {
    if (isPhotoWidgetId(id)) photoIds.add(id);
    else if (isVideoWidgetId(id)) videoIds.add(id);
  });
  const customName = (id) => {
    const entry = source[id];
    return entry && typeof entry.name === "string" ? entry.name.trim() : "";
  };
  const buildMediaDefs = (ids, kind) => [...ids]
    .sort((a, b) => mediaWidgetNumber(a) - mediaWidgetNumber(b))
    .map((id) => ({
      id,
      selector: `#widget-${id}`,
      label: customName(id) || defaultMediaLabel(id),
      managed: true,
      [kind]: true,
      min: { w: 150, h: 110 }
    }));
  const mediaDefs = [...buildMediaDefs(photoIds, "photo"), ...buildMediaDefs(videoIds, "video")];
  WIDGET_DEFS = [...BASE_WIDGET_DEFS, ...mediaDefs];
  WIDGET_IDS = WIDGET_DEFS.map((def) => def.id);
  widgetDefs = Object.fromEntries(WIDGET_DEFS.map((def) => [def.id, def]));
  for (const def of BASE_WIDGET_DEFS) {
    const element = document.querySelector(def.selector);
    if (element) widgetElements[def.id] = element;
  }
}

// Natural layout box of each widget, captured before anything is promoted.
const widgetNatural = {};
let centerPanelNaturalWidth = 598;

function widgetMin(id) {
  const def = widgetDefs[id];
  const base = (def && def.min) || { w: 250, h: 132 };
  // Mins are written against the widget's full-size design; a widget that the
  // design shrinks on short windows gets a proportionally smaller floor too,
  // so its box never grows away from the content inside it.
  const natural = widgetNatural[id];
  const scale = natural && natural.scale ? natural.scale : 1;
  return { w: base.w * scale, h: base.h * scale };
}

/* The new-tab entrance animation drives the `translate` property, which
   getBoundingClientRect() reports but which is not part of the widget's box.
   Walk the ancestors (the centred panel animates too) and take it back out so
   we capture where the widget finally rests, not one frame of the intro. */
function widgetEntranceShift(element, boundary) {
  let x = 0;
  let y = 0;
  let node = element;
  while (node && node !== boundary && node.nodeType === Node.ELEMENT_NODE) {
    const value = window.getComputedStyle(node).translate;
    if (value && value !== "none") {
      const parts = value.trim().split(/\s+/);
      const tx = parseFloat(parts[0]);
      const ty = parseFloat(parts.length > 1 ? parts[1] : parts[0]);
      if (Number.isFinite(tx)) x += tx;
      if (Number.isFinite(ty)) y += ty;
    }
    node = node.parentElement;
  }
  return { x, y };
}

/* Read each widget's box as it is actually painted on screen. The centred
   panel and the focus timer shrink themselves on short windows; those factors
   are baked into the rect but not into offsetWidth, so we remember them and
   re-apply them after promotion - otherwise every widget would jump to full
   size and start covering its neighbours. */
function captureWidgetNaturalLayout() {
  const newTab = document.querySelector(".new-tab");
  const centerPanel = document.querySelector(".center-panel");
  if (centerPanel) {
    const panelRect = centerPanel.getBoundingClientRect();
    if (panelRect.width) centerPanelNaturalWidth = panelRect.width;
  }

  const base = newTab ? newTab.getBoundingClientRect() : { left: 0, top: 0 };

  for (const def of WIDGET_DEFS) {
    const element = widgetElements[def.id];
    if (!element) continue;

    const rect = element.getBoundingClientRect();
    const layoutWidth = element.offsetWidth;
    const layoutHeight = element.offsetHeight;
    const shift = widgetEntranceShift(element, newTab);
    const ratio = rect.width && layoutWidth ? rect.width / layoutWidth : 1;
    const scale = Number.isFinite(ratio) && ratio > 0.2 && ratio < 5 ? ratio : 1;

    widgetNatural[def.id] = {
      x: rect.left - base.left - shift.x,
      y: rect.top - base.top - shift.y,
      w: rect.width || layoutWidth,
      h: rect.height || layoutHeight,
      scale,
      textAlign: window.getComputedStyle(element).textAlign
    };
  }
}

const WIDGET_CHROME_MARKUP = `
  <div class="widget-chrome">
    <button class="widget-drag-handle" type="button" data-drag-handle aria-label="Move widget" title="Drag to move">
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M18 11V6a2 2 0 0 0-4 0v5"/><path d="M14 10V4a2 2 0 0 0-4 0v6"/><path d="M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>
      </svg>
    </button>
    <span class="widget-resize" data-handle="nw" aria-hidden="true"></span>
    <span class="widget-resize" data-handle="n" aria-hidden="true"></span>
    <span class="widget-resize" data-handle="ne" aria-hidden="true"></span>
    <span class="widget-resize" data-handle="e" aria-hidden="true"></span>
    <span class="widget-resize" data-handle="se" aria-hidden="true"></span>
    <span class="widget-resize" data-handle="s" aria-hidden="true"></span>
    <span class="widget-resize" data-handle="sw" aria-hidden="true"></span>
    <span class="widget-resize" data-handle="w" aria-hidden="true"></span>
  </div>`;

/* Move the clock, search, quick links, timer and greeting into the widget
   layer so they share one coordinate system, then hand them the drag chrome. */
function promoteWidgets() {
  const layer = document.querySelector("#widget-layer");
  if (!layer) return;
  for (const def of WIDGET_DEFS) {
    if (def.managed) continue;
    const element = widgetElements[def.id];
    const natural = widgetNatural[def.id];
    if (!element) continue;

    if (natural && natural.textAlign) element.style.textAlign = natural.textAlign;
    element.style.margin = "0";
    element.style.bottom = "auto";
    element.style.right = "auto";
    layer.appendChild(element);
    element.classList.add("is-widget");
    if (!element.querySelector(".widget-chrome")) element.insertAdjacentHTML("afterbegin", WIDGET_CHROME_MARKUP);
  }
}

const managedDefaultLayouts = {
  "world-clock": { left: true, y: 96, w: 250, h: 168 },
  countdown: { left: true, y: 276, w: 260, h: 148 },
  todo: { left: true, y: 400, w: 260, h: 200 },
  recent: { y: 96, h: 236 }
};

function widgetDefaults() {
  const bounds = widgetBounds();
  const defaults = {};
  let mediaCounter = 0;

  for (const def of WIDGET_DEFS) {
    const natural = widgetNatural[def.id];

    /* Photo and video widgets stack up from the bottom-right corner so they
       never land on top of the clock or the centred panel. New ones are
       always portrait; the widget's own dropdown flips them any time. */
    if (def.photo || def.video) {
      const index = mediaCounter++;
      const width = natural && natural.w ? natural.w : 244;
      const height = natural && natural.h ? natural.h : 316;
      defaults[def.id] = {
        visible: true,
        x: Math.max(WIDGET_MARGIN, bounds.width - WIDGET_MARGIN - width - index * 30),
        y: Math.max(WIDGET_MARGIN, bounds.height - WIDGET_MARGIN - height - index * 30),
        w: width,
        h: height,
        transparency: 0,
        blur: 50,
        orientation: "portrait",
        name: "",
        ...(def.photo ? { hasPhoto: false } : { hasVideo: false })
      };
      continue;
    }

    if (def.managed) {
      // Fit into the empty column beside the centred panel so the clock and
      // search bar are not covered on first load.
      const column = Math.max(def.min.w, (bounds.width - centerPanelNaturalWidth) / 2 - 16);
      const width = Math.min(364, column);
      /* The cards that share a column stack under each other instead of on top
         of it: left holds the world clock, then the countdown and the to-do
         list; right holds the weather card and the recent sites below it. */
      const layout = managedDefaultLayouts[def.id] || { y: 96, h: 236 };
      const cardWidth = layout.w || width;
      defaults[def.id] = {
        // The weather card and the opt-in cards stay hidden until someone asks.
        visible: def.id !== "weather-bar" && !def.defaultHidden,
        x: layout.left ? WIDGET_MARGIN : Math.max(WIDGET_MARGIN, bounds.width - WIDGET_MARGIN - cardWidth),
        y: layout.y,
        w: cardWidth,
        h: layout.h,
        transparency: 0,
        blur: 50,
        color: "",
        z: 0
      };
      continue;
    }

    const rect = {
      /* Notes starts switched off: it is an opt-in pad, not part of the
         first impression. Turning it on in Settings → Widgets persists it. */
      visible: !def.defaultHidden,
      x: natural ? natural.x : WIDGET_MARGIN,
      y: natural ? natural.y : WIDGET_MARGIN,
      w: natural && natural.w ? natural.w : def.min.w,
      h: natural && natural.h ? natural.h : def.min.h,
      transparency: 0,
      blur: 50,
      // A widget's own colour, empty until the user picks one.
      color: "",
      // 0 keeps the design's own stacking; front/back change it.
      z: 0,
      // Text and time widgets have no glass; their own fade starts at 0.
      textTransparency: 0,
      textBlur: 0,
      textColor: "",
      textOutline: null,
      textHalo: null,
      // Empty follows the theme's typeface; anything else is a textFontChoices value.
      font: "",
      // 100 keeps the design's own type scale; 60-180 matches the greeting slider.
      textSize: 100
    };

    /* A default that sits below its floor is grown before first paint.
       Widening stays centred so the clock never drifts off the middle of the
       screen; height grows downward, so content hanging off the top keeps the
       position the design gave it. */
    const min = widgetMin(def.id);
    if (rect.w < min.w) {
      rect.x -= (min.w - rect.w) / 2;
      rect.w = min.w;
    }
    if (rect.h < min.h) rect.h = min.h;

    defaults[def.id] = rect;
  }

  return defaults;
}

const widgetRefStorageKey = "stillroom-widget-ref";
let widgetState = null;
let storedWidgetSnapshot = null; // raw stored state, read before the state loads
let layoutRef = null; // viewport {w, h} the stored rects were authored in
let widgetEdit = null; // { snapshot, ids }
let contextWidgetId = null;
let activeWidgetDrag = null;
let activeWidgetResize = null;

function clampVal(value, min, max) {
  return Math.min(Math.max(value, min), Math.max(min, max));
}

function loadWidgetState() {
  let stored = null;
  try {
    stored = JSON.parse(localStorage.getItem(widgetStorageKey) || "null");
  } catch (error) {
    console.error("Couldn't read widget settings:", error);
  }
  storedWidgetSnapshot = stored;
  /* The rects are stored in the pixels of the window they were last edited
     in. Remember that viewport so a later resize can map positions onto the
     live window instead of clamping them away. A setup saved before this key
     existed (or with nothing saved at all) treats the current window as the
     reference — exactly the layout it shows today. */
  const view = widgetBounds();
  const hasStored = Boolean(stored) && typeof stored === "object";
  layoutRef = (hasStored && readLayoutRef()) || { w: view.width, h: view.height };
  const defaults = widgetDefaults();
  const merged = {};
  for (const def of WIDGET_DEFS) {
    const id = def.id;
    const base = defaults[id];
    const saved = stored && typeof stored === "object" ? stored[id] : null;
    const entry = {
      visible: saved && typeof saved.visible === "boolean" ? saved.visible : base.visible,
      x: saved && Number.isFinite(saved.x) ? saved.x : base.x,
      y: saved && Number.isFinite(saved.y) ? saved.y : base.y,
      w: saved && Number.isFinite(saved.w) ? saved.w : base.w,
      h: saved && Number.isFinite(saved.h) ? saved.h : base.h,
      transparency: saved && Number.isFinite(saved.transparency) ? saved.transparency : base.transparency,
      blur: saved && Number.isFinite(saved.blur) ? saved.blur : base.blur,
      color: saved && typeof saved.color === "string" && /^#[0-9a-f]{6}$/i.test(saved.color) ? saved.color.toLowerCase() : "",
      textTransparency: saved && Number.isFinite(saved.textTransparency) ? saved.textTransparency : (base.textTransparency || 0),
      textBlur: saved && Number.isFinite(saved.textBlur) ? saved.textBlur : (base.textBlur || 0),
      textColor: saved && typeof saved.textColor === "string" && /^#[0-9a-f]{6}$/i.test(saved.textColor) ? saved.textColor.toLowerCase() : "",
      textOutline: saved && Number.isFinite(saved.textOutline) ? saved.textOutline : null,
      textHalo: saved && Number.isFinite(saved.textHalo) ? saved.textHalo : null,
      font: saved && isTextFontChoice(saved.font) ? saved.font : "",
      textSize: saved && Number.isFinite(saved.textSize) ? Math.round(clampVal(saved.textSize, 60, 180)) : 100,
      z: saved && Number.isFinite(saved.z) ? saved.z : 0,
      locked: Boolean(saved && saved.locked === true)
    };
    if (def.photo || def.video) {
      if (def.photo) entry.hasPhoto = saved && typeof saved.hasPhoto === "boolean" ? saved.hasPhoto : Boolean(base.hasPhoto);
      else entry.hasVideo = saved && typeof saved.hasVideo === "boolean" ? saved.hasVideo : Boolean(base.hasVideo);
      entry.orientation = saved && (saved.orientation === "landscape" || saved.orientation === "portrait")
        ? saved.orientation
        : base.orientation;
      entry.name = saved && typeof saved.name === "string" ? saved.name.slice(0, 24) : "";
    }
    merged[id] = entry;
  }
  return merged;
}

function readLayoutRef() {
  try {
    const ref = JSON.parse(localStorage.getItem(widgetRefStorageKey) || "null");
    if (ref && Number.isFinite(ref.w) && Number.isFinite(ref.h) && ref.w > 0 && ref.h > 0) {
      return { w: ref.w, h: ref.h };
    }
  } catch (error) {
    console.error("Couldn't read the widget layout reference:", error);
  }
  return null;
}

/* Version 2 of the default layout made the clock (time + AM/PM) 24% larger.
   A widget's saved rect drives its rendered size, so existing setups get a
   one-time scale-up; widgets the user never saved fall through to the new
   bigger defaults on their own. */
const widgetLayoutVersionKey = "stillroom-widget-layout-version";
const WIDGET_LAYOUT_VERSION = 2;

function migrateWidgetLayout() {
  let version = 0;
  try {
    version = Number.parseInt(localStorage.getItem(widgetLayoutVersionKey) || "0", 10) || 0;
  } catch (error) {
    return;
  }
  if (version >= WIDGET_LAYOUT_VERSION) return;
  try {
    const stored = JSON.parse(localStorage.getItem(widgetStorageKey) || "null");
    if (stored && stored.clock && Number.isFinite(stored.clock.w) && Number.isFinite(stored.clock.h)) {
      const oldW = stored.clock.w;
      stored.clock.w = Math.round(oldW * 1.24);
      stored.clock.h = Math.round(stored.clock.h * 1.24);
      // Keep the clock's centre where the user left it as the box widens.
      if (Number.isFinite(stored.clock.x)) stored.clock.x = Math.round(stored.clock.x - (stored.clock.w - oldW) / 2);
      localStorage.setItem(widgetStorageKey, JSON.stringify(stored));
    }
    localStorage.setItem(widgetLayoutVersionKey, String(WIDGET_LAYOUT_VERSION));
  } catch (error) {
    console.error("Couldn't migrate the widget layout:", error);
  }
}

function saveWidgetState() {
  /* Persist only in-bounds rects — clamped in the frame they are stored in
     (the reference viewport), which may differ from the live window. The
     reference travels with them so a resize can map, not destroy, them. */
  const view = widgetBounds();
  const ref = layoutRef && layoutRef.w > 0 && layoutRef.h > 0 ? layoutRef : { w: view.width, h: view.height };
  const frame = { width: ref.w, height: ref.h };
  if (widgetState) for (const id of WIDGET_IDS) clampWidgetRect(id, frame);
  try {
    localStorage.setItem(widgetStorageKey, JSON.stringify(widgetState));
    localStorage.setItem(widgetRefStorageKey, JSON.stringify({ w: ref.w, h: ref.h }));
    return true;
  } catch (error) {
    console.error("Couldn't save widget settings:", error);
    showToast("Couldn't save widget settings");
    return false;
  }
}

function widgetBounds() {
  const layer = document.querySelector("#widget-layer");
  const rect = layer ? layer.getBoundingClientRect() : null;
  return {
    width: (rect && rect.width) || window.innerWidth,
    height: (rect && rect.height) || window.innerHeight
  };
}

function clampWidgetRect(id, bounds) {
  const state = widgetState[id];
  if (!state) return;
  const min = widgetMin(id);
  const frame = bounds || widgetBounds();
  const maxW = Math.max(min.w, frame.width - WIDGET_MARGIN * 2);
  const maxH = Math.max(min.h, frame.height - WIDGET_MARGIN * 2);
  state.w = clampVal(state.w, min.w, maxW);
  state.h = clampVal(state.h, min.h, maxH);
  state.x = clampVal(state.x, WIDGET_MARGIN, Math.max(WIDGET_MARGIN, frame.width - state.w - WIDGET_MARGIN));
  state.y = clampVal(state.y, WIDGET_MARGIN, Math.max(WIDGET_MARGIN, frame.height - state.h - WIDGET_MARGIN));
}

/* The stored rects live in the reference viewport's pixels. When the window
   no longer matches it, fold the difference into the state once — so the
   pointer math below, which works in live pixels, stays exact — and let the
   live window become the new reference. Only positions fold: a widget's size
   is the user's choice and never depends on the window. */
function rebaseLayoutRefToViewport() {
  if (!widgetState) return;
  const view = widgetBounds();
  const refW = layoutRef && layoutRef.w > 0 ? layoutRef.w : view.width;
  const refH = layoutRef && layoutRef.h > 0 ? layoutRef.h : view.height;
  const sx = refW > 0 ? view.width / refW : 1;
  const sy = refH > 0 ? view.height / refH : 1;
  if (sx !== 1 || sy !== 1) {
    for (const id of WIDGET_IDS) {
      const state = widgetState[id];
      if (!state) continue;
      state.x = Math.round(state.x * sx);
      state.y = Math.round(state.y * sy);
    }
  }
  layoutRef = { w: view.width, h: view.height };
}

function widgetRgba(rgb, alpha) {
  const value = clampVal(alpha, 0, 1);
  return `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${Number(value.toFixed(3))})`;
}

/* Transparency fades the glass *background* only. Text and icons stay fully
   opaque so the widget remains readable over a busy wallpaper; at 100% the
   background is completely invisible. Blur drives a backdrop-filter scale
   (0–100% → 0–32px, so the default 50% matches the design's 16px). */
/* The widgets that are text rather than glass: fading or blurring them is a
   separate control from the glass widgets' transparency and blur. */
const TEXT_WIDGET_IDS = ["clock", "date", "weather-note", "focus-timer", "greeting"];
/* Glass cards carry text of their own, so they get the font colour, outline and
   halo controls too, painted through their --w-text / --w-muted variables. */
const CARD_TEXT_WIDGET_IDS = ["weather-bar", "notes", "countdown", "todo", "world-clock"];

/* Glass widgets and text/time widgets share these two curves, so the same
   slider value means the same amount of fade and blur on either kind. */
function widgetAlphaFactor(transparency) {
  return 1 - clampVal(Number(transparency) || 0, 0, 100) / 100;
}

/* The widget slider is anchored at 50% = the glass depth the widget paints
   today, so its reader matches the real blur and 0% still means no blur at
   all. Most widgets stock 16px; the glass themes give the search bar and the
   quick-access tiles their own --glass-blur depth instead. */
const GLASS_BLUR_WIDGETS = new Set(["search", "shortcuts"]);

function themeGlassBlurPx() {
  if (!themePreset().glass) return 0;
  const override = themeOverride(themeId);
  if (Number.isFinite(override.glassBlur)) return override.glassBlur;
  const defaults = glassDefaultsFor(themeId);
  return defaults ? defaults.blur : 0;
}

/* Very high's Ultra effects deepen the glass by a fixed step, so the same
   slider position reads as a richer frost there without touching what the
   slider means at High or Low. */
function ultraBlurScale() {
  return performanceFeature("ultra") ? 1.3 : 1;
}

function widgetBlurPx(blur, stockPx = 16) {
  return (clampVal(Number(blur) || 0, 0, 100) / 50) * stockPx * ultraBlurScale();
}

/* A text widget's fill and its outline are painted separately: the fill is a
   blurred text-shadow, so it can fade and soften on its own, while a crisp
   -webkit-text-stroke keeps the lettering visible at full transparency. */
function textColorWithAlpha(color, alpha) {
  const match = /rgba?\(([^)]+)\)/.exec(color || "");
  if (!match) return `rgba(255, 255, 255, ${alpha})`;
  const parts = match[1].split(/[,\s/]+/).filter(Boolean);
  const base = parts.length > 3 ? parseFloat(parts[3]) : 1;
  return `rgba(${parseFloat(parts[0])}, ${parseFloat(parts[1])}, ${parseFloat(parts[2])}, ${Number((alpha * base).toFixed(3))})`;
}

function cssColorToRgb(color) {
  const match = /rgba?\(([^)]+)\)/.exec(color || "");
  if (!match) return null;
  const parts = match[1].split(/[,\s/]+/).filter(Boolean).map(Number);
  return parts.length >= 3 ? [parts[0], parts[1], parts[2]] : null;
}

function relativeLuminance(rgb) {
  const channel = (value) => {
    const v = clampVal(value, 0, 255) / 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * channel(rgb[0]) + 0.7152 * channel(rgb[1]) + 0.0722 * channel(rgb[2]);
}

/* WCAG contrast between the text and the wallpaper behind it. */
function contrastRatio(a, b) {
  const la = relativeLuminance(a);
  const lb = relativeLuminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

/* The closer the text sits to the wallpaper, the more the halo has to do.
   Comfortable contrast needs none at all; an unreadable pairing gets the
   strongest edge. */
function haloAlphaFor(contrast) {
  if (!Number.isFinite(contrast)) return 0.2; // wallpaper unknown: a light glow only
  const weak = 1.8;
  const strong = 4;
  if (contrast >= strong) return 0;
  if (contrast <= weak) return 0.2;
  return Number((0.2 * ((strong - contrast) / (strong - weak))).toFixed(3));
}

/* How much the outline should grow: 0 when the text already stands out,
   rising towards 1 as the font colour sinks into the wallpaper. */
function outlineBoostFor(contrast) {
  if (!Number.isFinite(contrast)) return 0;
  const heavy = 1.8;
  const comfortable = 4;
  if (contrast >= comfortable) return 0;
  if (contrast <= heavy) return 1;
  return Number(((comfortable - contrast) / (comfortable - heavy)).toFixed(3));
}

/* A tiny cover-fitted copy of the wallpaper, so a widget can be measured
   against the colour actually sitting behind it. */
const wallpaperSampleSize = 32;
const wallpaperSampleCache = { key: "", image: null, canvas: null };

function wallpaperSampleSource() {
  const video = document.querySelector("#wallpaper-video");
  if (video && !video.hidden && video.readyState >= 2 && video.videoWidth) return { video };
  const wallpaper = appliedWallpaper || getWallpaperById(activeWallpaperId);
  const url = wallpaperImageRawUrl(wallpaper) || (builtinWallpaper && builtinWallpaper.imageUrl);
  return url ? { url } : null;
}

function wallpaperSampleCanvas() {
  const source = wallpaperSampleSource();
  if (!source) return null;
  let canvas = wallpaperSampleCache.canvas;
  if (!canvas) {
    canvas = document.createElement("canvas");
    canvas.width = wallpaperSampleSize;
    canvas.height = wallpaperSampleSize;
    wallpaperSampleCache.canvas = canvas;
  }
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (source.video) {
    try {
      context.drawImage(source.video, 0, 0, canvas.width, canvas.height);
      return canvas;
    } catch (error) {
      return null;
    }
  }
  if (wallpaperSampleCache.key !== source.url) {
    wallpaperSampleCache.key = source.url;
    wallpaperSampleCache.image = null;
    const image = new Image();
    image.onload = () => {
      wallpaperSampleCache.image = image;
      // Repaint now that the real contrast can be measured.
      applyWidgetBackgrounds();
    };
    image.src = source.url;
  }
  const image = wallpaperSampleCache.image;
  if (!image || !image.naturalWidth || !image.naturalHeight) return null;
  const scale = Math.max(canvas.width / image.naturalWidth, canvas.height / image.naturalHeight);
  const width = image.naturalWidth * scale;
  const height = image.naturalHeight * scale;
  context.drawImage(image, (canvas.width - width) / 2, (canvas.height - height) / 2, width, height);
  return canvas;
}

function sampleWallpaperColor(fx, fy) {
  const canvas = wallpaperSampleCanvas();
  if (!canvas) return null;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  const x = clampVal(Math.round(clampVal(fx, 0, 1) * canvas.width), 0, canvas.width - 1);
  const y = clampVal(Math.round(clampVal(fy, 0, 1) * canvas.height), 0, canvas.height - 1);
  try {
    const data = context.getImageData(
      clampVal(x - 1, 0, canvas.width - 3),
      clampVal(y - 1, 0, canvas.height - 3),
      3,
      3
    ).data;
    let r = 0;
    let g = 0;
    let b = 0;
    let count = 0;
    for (let i = 0; i < data.length; i += 4) {
      r += data[i];
      g += data[i + 1];
      b += data[i + 2];
      count += 1;
    }
    return count ? [r / count, g / count, b / count] : null;
  } catch (error) {
    return null; // tainted canvas: fall back to the fixed halo
  }
}

function applyTextWidgetEffect(element, fade, softening, outlineStrength, textColor, haloStrength) {
  const targets = [element, ...element.querySelectorAll("*")];
  const fillAlpha = widgetAlphaFactor(fade);
  const blurPx = Number(widgetBlurPx(softening).toFixed(1));
  // A slim, light hairline; its strength is the widget's own outline, falling
  // back to the theme's.
  const outline = clampVal(Number.isFinite(outlineStrength) ? outlineStrength : 40, 0, 100);
  // The hairline deepens as the fill fades, but the slider carries weight on
  // its own too: at 100 the outline is visible on fully solid text, which is
  // what the row in the theme editor promises.
  const baseStroke = (outline / 100) * (0.35 + 0.65 * (Math.min(100, fade) / 100));
  // The outline alone is enough to need the painted-text treatment.
  const active = fade > 0 || softening > 0 || outline > 0;
  const chosenColor = typeof textColor === "string" && /^#[0-9a-f]{6}$/i.test(textColor) ? textColor : "";
  // Measure the wallpaper under the widget once, then let each piece of text
  // decide for itself how much halo its contrast with that colour needs.
  const rect = element.getBoundingClientRect();
  const background = sampleWallpaperColor(
    (rect.left + rect.width / 2) / Math.max(1, window.innerWidth),
    (rect.top + rect.height / 2) / Math.max(1, window.innerHeight)
  );
  for (const target of targets) {
    // A widget font colour paints every piece of its text, muted lines too.
    if (chosenColor) target.style.color = chosenColor;
    else target.style.removeProperty("color");
    if (!active) {
      target.style.removeProperty("-webkit-text-fill-color");
      target.style.removeProperty("text-shadow");
      target.style.removeProperty("-webkit-text-stroke");
      continue;
    }
    const color = getComputedStyle(target).color;
    const rgb = cssColorToRgb(color);
    const contrast = background && rgb ? contrastRatio(rgb, background) : NaN;
    // A widget's halo slider scales the automatic glow; 0 turns it off.
    const haloScale = clampVal(Number.isFinite(haloStrength) ? haloStrength : 100, 0, 100) / 100;
    const haloAlpha = Number((haloAlphaFor(contrast) * haloScale).toFixed(3));
    // Close-to-wallpaper text grows a heavier outline automatically; text that
    // already stands out keeps the plain 1px hairline.
    const boost = Number.isFinite(contrast) ? outlineBoostFor(contrast) : 0;
    const strokeAlpha = Number(Math.min(0.95, baseStroke * (1.8 + boost * 0.5)).toFixed(3));
    const strokeWidth = Number((1 + boost * 0.85).toFixed(2));
    // A glow in the tone opposite the wallpaper, kept faint: anything heavier
    // would show through the hollow letters and hide the text's own colour.
    const halo = background && relativeLuminance(background) > 0.55
      ? `rgba(0, 0, 0, ${haloAlpha})`
      : `rgba(255, 255, 255, ${haloAlpha})`;
    target.style.setProperty("-webkit-text-fill-color", "transparent");
    const shadows = [`0 0 ${blurPx}px ${textColorWithAlpha(color, fillAlpha)}`];
    if (haloAlpha > 0.02) shadows.push(`0 0 2px ${halo}`);
    target.style.setProperty("text-shadow", shadows.join(", "));
    target.style.setProperty("-webkit-text-stroke", strokeAlpha > 0 ? `${strokeWidth}px ${textColorWithAlpha(color, strokeAlpha)}` : "0");
  }
}

/* Glass cards paint every line from --w-text / --w-muted, so a chosen font
   colour is published as those two variables instead of being written onto
   each node. Outline and halo are inherited text properties, which keeps them
   on the lettering and off the card's glass. A null outline or halo means the
   plain card look, so unlike the text widgets these start switched off. */
function applyCardTextEffect(element, textColor, outlineStrength, haloStrength) {
  const chosen = typeof textColor === "string" && /^#[0-9a-f]{6}$/i.test(textColor) ? textColor : "";
  if (chosen) {
    element.style.setProperty("--w-text", chosen);
    // Muted lines keep their softer tone, mixed from the same pick.
    element.style.setProperty("--w-muted", `color-mix(in srgb, ${chosen} 72%, transparent)`);
    // Placeholders inside the card mix from the theme's text colour.
    element.style.setProperty("--theme-font-color", chosen);
  } else {
    element.style.removeProperty("--w-text");
    element.style.removeProperty("--w-muted");
    element.style.removeProperty("--theme-font-color");
  }
  const outline = clampVal(Number.isFinite(outlineStrength) ? outlineStrength : 0, 0, 100);
  const halo = clampVal(Number.isFinite(haloStrength) ? haloStrength : 0, 0, 100);
  if (outline > 0) {
    // currentColor lets every line of the card thicken in its own colour.
    element.style.setProperty("-webkit-text-stroke", `${Number((0.35 + (outline / 100) * 1.15).toFixed(2))}px currentColor`);
  } else {
    element.style.removeProperty("-webkit-text-stroke");
  }
  if (halo > 0) {
    // The glow takes the tone opposite the wallpaper behind the card, the same
    // rule the text widgets use, so it lifts the lettering on any background.
    const rect = element.getBoundingClientRect();
    const background = sampleWallpaperColor(
      (rect.left + rect.width / 2) / Math.max(1, window.innerWidth),
      (rect.top + rect.height / 2) / Math.max(1, window.innerHeight)
    );
    const tone = background && relativeLuminance(background) > 0.55 ? "0, 0, 0" : "255, 255, 255";
    const alpha = Number((0.28 * (halo / 100)).toFixed(3));
    element.style.setProperty("text-shadow", `0 0 ${Number((2 + halo / 20).toFixed(1))}px rgba(${tone}, ${alpha})`);
  } else {
    element.style.removeProperty("text-shadow");
  }
}

function applyWidgetBackgrounds() {
  if (!widgetState) return;
  const theme = themePreset();
  const override = themeOverride(themeId);
  const overrideRgb = hexToRgb(override.widgetColor);
  const tintRgb = hexToRgb(override.glassTint);
  const shadow = themeShadowCss(override.shadow);
  /* A theme can fade, blur and outline every widget at once; when it does,
     that value wins over each widget's own slider. */
  const globalTransparency = Number.isFinite(override.widgetTransparency) ? override.widgetTransparency : null;
  const globalBlur = Number.isFinite(override.widgetBlur) ? override.widgetBlur : null;
  const outlineStrength = Number.isFinite(override.outlineStrength) ? override.outlineStrength : 40;
  const haloStrength = Number.isFinite(override.haloStrength) ? override.haloStrength : 100;
  // The glass themes frost the search bar and the tiles with their own depth;
  // that depth is what 50% means for those two widgets.
  const glassStockBlur = themeGlassBlurPx();

  for (const id of WIDGET_IDS) {
    const state = widgetState[id];
    const element = widgetElements[id];
    if (!state || !element) continue;
    const transparency = globalTransparency !== null ? globalTransparency : state.transparency;
    const factor = widgetAlphaFactor(transparency);
    const blur = clampVal(globalBlur !== null ? globalBlur : (Number.isFinite(state.blur) ? state.blur : 50), 0, 100);
    const stockBlur = GLASS_BLUR_WIDGETS.has(id) && glassStockBlur ? glassStockBlur : 16;
    // A fully transparent widget would still smudge the wallpaper behind it,
    // so the glass blur fades with the same factor.
    element.style.setProperty("--widget-blur", performanceFeature("blur")
      ? `${Number((widgetBlurPx(blur, stockBlur) * factor).toFixed(1))}px`
      : "0px");
    // Text widgets keep their own look at any theme transparency.
    element.classList.toggle("is-clear", factor <= 0.02 && !TEXT_WIDGET_IDS.includes(id));

    /* A widget's own font choice sits on the card, so every line inside it
       inherits the pick; the empty default drops the override and the theme's
       typeface comes back untouched. */
    if (state.font) element.style.fontFamily = state.font;
    else element.style.removeProperty("font-family");

    /* The text size slider rides on --w-text-scale so it composes with the
       width-driven --widget-scale instead of replacing it. The date and the
       AM/PM marker size themselves from --time-sub-size, and themes multiply
       that value, so it is scaled here on the widget where every rule inside
       sees the override. */
    const textSize = clampVal(Number.isFinite(state.textSize) ? state.textSize : 100, 60, 180);
    element.style.setProperty("--w-text-scale", String(textSize / 100));
    if ((id === "clock" || id === "date") && textSize !== 100) {
      element.style.setProperty("--time-sub-size", `calc(var(--time-sub-base) * ${textSize / 100})`);
    } else {
      element.style.removeProperty("--time-sub-size");
    }

    /* The widget's own colour wins over the theme's widget colour, which in
       turn wins over the palette's own tint for that surface. */
    const widgetRgb = hexToRgb(state.color);

    if (id === "weather-bar") {
      element.style.setProperty("--widget-bg", widgetRgba(widgetRgb || overrideRgb || tintRgb || theme.widget, theme.widgetAlpha * factor));
    } else if (id === "search") {
      const searchRgb = widgetRgb || overrideRgb || tintRgb || theme.search;
      element.style.setProperty("--search-bg", widgetRgba(searchRgb, theme.searchAlpha * factor));
      element.style.setProperty("--search-bg-focus", widgetRgba(searchRgb, Math.min(1, theme.searchAlpha * 1.35) * factor));
    } else if (id === "shortcuts") {
      const shortcutRgb = widgetRgb || overrideRgb || tintRgb || theme.shortcut;
      element.style.setProperty("--shortcut-bg", widgetRgba(shortcutRgb, theme.shortcutAlpha * factor));
      element.style.setProperty("--shortcut-bg-hover", widgetRgba(shortcutRgb, Math.min(1, theme.shortcutAlpha * 1.9) * factor));
    } else if (isMediaWidgetId(id)) {
      // The frame's glass behind (or around) the photo/video — the media
      // itself is never faded, only the card it sits on.
      element.style.setProperty("--widget-bg", widgetRgba(widgetRgb || overrideRgb || tintRgb || [255, 255, 255], theme.mediaAlpha * factor));
    } else if (element.classList.contains("app-widget")) {
      // Any other glass card (the notes pad today) follows a custom widget
      // colour or glass tint. With neither set it keeps its own background,
      // so a theme like ios still gets its light card.
      const customRgb = widgetRgb || overrideRgb || tintRgb;
      if (customRgb) {
        element.style.setProperty("--widget-bg", widgetRgba(customRgb, theme.widgetAlpha * factor));
      } else {
        element.style.removeProperty("--widget-bg");
      }
    }

  }

  // A custom shadow paints on the visible glass surfaces, not the wrappers
  // the widget state lives on.
  document.querySelectorAll(".search, .shortcut, .app-widget").forEach((surface) => {
    if (shadow) surface.style.boxShadow = shadow;
    else surface.style.removeProperty("box-shadow");
  });

  // Text and time widgets: 0 is the untouched look, so both start at nothing.
  // The theme's widget transparency and blur are about glass, so they never
  // soften the lettering: text fades only through its own sliders. With the
  // glow pass switched off the lettering keeps its plain fill — the halo and
  // outline are exactly the shadow work the level is there to drop.
  const glowOn = performanceFeature("glow");
  for (const id of TEXT_WIDGET_IDS) {
    const element = widgetElements[id];
    const state = widgetState[id];
    if (!element || !state) continue;
    const fade = glowOn ? clampVal(Number(state.textTransparency) || 0, 0, 100) : 0;
    const softening = glowOn ? clampVal(Number(state.textBlur) || 0, 0, 100) : 0;
    element.classList.add("is-text-widget");
    // A widget's own outline wins over the theme's, until it is reset.
    const widgetOutline = glowOn ? (Number.isFinite(state.textOutline) ? state.textOutline : outlineStrength) : 0;
    // A widget's own halo wins; otherwise it follows the theme's default.
    const widgetHalo = glowOn ? (Number.isFinite(state.textHalo) ? state.textHalo : haloStrength) : 0;
    applyTextWidgetEffect(element, fade, softening, widgetOutline, state.textColor, widgetHalo);
    element.style.removeProperty("opacity");
    element.style.removeProperty("filter");
  }

  for (const id of CARD_TEXT_WIDGET_IDS) {
    const element = widgetElements[id];
    const state = widgetState[id];
    if (!element || !state) continue;
    applyCardTextEffect(element, state.textColor, state.textOutline, state.textHalo);
  }
}

/* Widget sliders (transparency, blur and the text options) behave like the
   theme ones: the widget repaints on every move, while the storage write and
   the rebuilt settings inputs wait for the thumb to be released. */
let widgetSliderPreview = false;

const widgetSliderSelector = [
  "[data-widget-transparency]",
  "[data-widget-blur]",
  "[data-widget-text-transparency]",
  "[data-widget-text-blur]",
  "[data-widget-text-outline]",
  "[data-widget-text-halo]",
  "[data-widget-text-size]",
  "[data-popup-appearance]"
].join(",");

function widgetSliderRange(event) {
  const target = event.target;
  if (!(target instanceof HTMLInputElement) || target.type !== "range") return null;
  return target.closest(widgetSliderSelector) ? target : null;
}

/* Capture runs before the slider's own listener, so the setter it calls knows
   whether this is a move or the release. */
document.addEventListener("input", (event) => {
  const range = widgetSliderRange(event);
  if (!range) return;
  widgetSliderPreview = true;
  const output = range.parentElement ? range.parentElement.querySelector(`output[for="${range.id}"]`) : null;
  if (output && range.id) output.value = `${range.value}%`;
}, true);

/* The widget ranges are wired for `input` only, so the release is where the
   state written by the last move gets committed. The edit popup keeps its own
   Apply/Cancel, so it is left to save or roll back. */
document.addEventListener("change", (event) => {
  const range = widgetSliderRange(event);
  if (!range) return;
  widgetSliderPreview = false;
  if (range.closest("[data-popup-appearance]")) return;
  saveWidgetState();
  syncWidgetsSettingsUI();
}, true);

function setWidgetTextTransparency(id, value) {
  const state = widgetState && widgetState[id];
  if (!state) return;
  state.textTransparency = Math.round(clampVal(Number(value) || 0, 0, 100));
  if (!widgetSliderPreview) saveWidgetState();
  applyWidgetPositions();
  if (!widgetSliderPreview) syncWidgetsSettingsUI();
}

function setWidgetTextBlur(id, value) {
  const state = widgetState && widgetState[id];
  if (!state) return;
  state.textBlur = Math.round(clampVal(Number(value) || 0, 0, 100));
  if (!widgetSliderPreview) saveWidgetState();
  applyWidgetPositions();
  if (!widgetSliderPreview) syncWidgetsSettingsUI();
}

function setWidgetTextColor(id, value) {
  const state = widgetState && widgetState[id];
  if (!state) return;
  state.textColor = typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value) ? value.toLowerCase() : "";
  /* Dragging in the picker only repaints the text; the commit does the rest. */
  if (!colourPickerPreviewing) saveWidgetState();
  applyWidgetPositions();
  if (!colourPickerPreviewing) syncWidgetsSettingsUI();
}

/* A widget's own colour, or "" to fall back to the theme's widget colour. */
function setWidgetColor(id, value) {
  const state = widgetState && widgetState[id];
  if (!state) return;
  state.color = typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value) ? value.toLowerCase() : "";
  /* Dragging in the picker only repaints the glass; the commit saves. */
  if (!colourPickerPreviewing) saveWidgetState();
  applyWidgetPositions();
  if (!colourPickerPreviewing) syncWidgetsSettingsUI();
}

function setWidgetTextOutline(id, value) {
  const state = widgetState && widgetState[id];
  if (!state) return;
  state.textOutline = Math.round(clampVal(Number(value) || 0, 0, 100));
  if (!widgetSliderPreview) saveWidgetState();
  applyWidgetPositions();
  if (!widgetSliderPreview) syncWidgetsSettingsUI();
}

function setWidgetTextHalo(id, value) {
  const state = widgetState && widgetState[id];
  if (!state) return;
  state.textHalo = Math.round(clampVal(Number(value) || 0, 0, 100));
  if (!widgetSliderPreview) saveWidgetState();
  applyWidgetPositions();
  if (!widgetSliderPreview) syncWidgetsSettingsUI();
}

/* The greeting's text size slider, for widgets: 100 is the design's own size. */
function setWidgetTextSize(id, value) {
  const state = widgetState && widgetState[id];
  if (!state) return;
  state.textSize = Math.round(clampVal(Number(value) || 100, 60, 180));
  if (!widgetSliderPreview) saveWidgetState();
  applyWidgetPositions();
  if (!widgetSliderPreview) syncWidgetsSettingsUI();
}

/* One typeface per widget, picked from the same list the quotes and greeting
   use. It rides on the card's own font-family rather than a custom property,
   so text that already inherits follows it without a rule per widget. */
function setWidgetFont(id, value) {
  const state = widgetState && widgetState[id];
  if (!state) return;
  state.font = isTextFontChoice(value) ? value : "";
  saveWidgetState();
  applyWidgetPositions();
  syncWidgetsSettingsUI();
}

/* The colour picker needs a hex value even when the widget follows the theme. */
function cssColorToHex(color) {
  const match = /rgba?\(([^)]+)\)/.exec(color || "");
  if (!match) return "#ffffff";
  const parts = match[1].split(/[,\s/]+/).filter(Boolean).map(Number);
  return `#${parts.slice(0, 3).map((value) => clampVal(Math.round(value), 0, 255).toString(16).padStart(2, "0")).join("")}`;
}

function applyWidgetPositions() {
  if (!widgetState) return;
  const view = widgetBounds();
  /* The rects are authored in the reference viewport; map them onto the live
     window so every size shows the same arrangement. The mapping is visual
     only — the stored rects never change, so shrinking the window and
     restoring it brings back the exact layout (nothing is clamped away while
     the window is small, which is what used to crumple the widgets). */
  const refW = layoutRef && layoutRef.w > 0 ? layoutRef.w : view.width;
  const refH = layoutRef && layoutRef.h > 0 ? layoutRef.h : view.height;
  const sx = refW > 0 ? view.width / refW : 1;
  const sy = refH > 0 ? view.height / refH : 1;
  for (const id of WIDGET_IDS) {
    const element = widgetElements[id];
    if (!element) continue;
    const state = widgetState[id];
    const natural = widgetNatural[id];
    // State is stored in pixels the user sees; the element keeps laying its
    // content out at full size and is scaled back down to that box, exactly
    // as the original in-flow layout did.
    const scale = natural && natural.scale ? natural.scale : 1;
    const x = clampVal(state.x * sx, WIDGET_MARGIN, Math.max(WIDGET_MARGIN, view.width - state.w - WIDGET_MARGIN));
    const y = clampVal(state.y * sy, WIDGET_MARGIN, Math.max(WIDGET_MARGIN, view.height - state.h - WIDGET_MARGIN));
    element.style.left = `${Math.round(x)}px`;
    element.style.top = `${Math.round(y)}px`;
    element.style.width = `${Math.round(state.w / scale)}px`;
    element.style.height = `${Math.round(state.h / scale)}px`;
    element.style.transformOrigin = "top left";
    element.style.transform = scale === 1 ? "none" : `scale(${Number(scale.toFixed(4))})`;
    if (widgetDefs[id] && widgetDefs[id].scales) {
      const fontScale = natural && natural.w ? state.w / natural.w : 1;
      element.style.setProperty("--widget-scale", String(clampVal(fontScale, 0.35, 3)));
    }
    element.hidden = !state.visible;
    element.classList.toggle("is-locked", widgetIsLocked(id));
    /* 0 leaves the design's own stacking alone (the search bar sits above a
       plain card); front/back move a widget past every other one. Clamping
       keeps even a stray saved number inside the layer, below the edit bar,
       the right-click menu and the toast. */
    if (Number.isFinite(state.z) && state.z) element.style.zIndex = String(clampVal(state.z, 1, WIDGET_IDS.length));
    else element.style.removeProperty("z-index");
  }
  applyWidgetBackgrounds();
  refreshZenSettings();
  scheduleMediaPauseSync();
}

function widgetToggleElement(id) {
  return document.querySelector(`[data-widget-toggle="${id}"]`);
}

function syncWidgetToggles() {
  if (!widgetState) return;
  for (const id of WIDGET_IDS) {
    const toggle = widgetToggleElement(id);
    if (toggle) toggle.checked = Boolean(widgetState[id].visible);
  }
}

/* The triangle (dropdown opener) only shows for widgets that are switched on
   *and* actually have settings to show. */
function syncWidgetDropdowns() {
  for (const def of WIDGET_DEFS) {
    const item = document.querySelector(`[data-widget-item="${def.id}"]`);
    const triangle = document.querySelector(`[data-widget-triangle="${def.id}"]`);
    const dropdown = document.querySelector(`[data-widget-dropdown="${def.id}"]`);
    if (!item) continue;
    const state = widgetState && widgetState[def.id];
    const canOpen = Boolean(state && state.visible && dropdown);
    if (triangle) triangle.hidden = !canOpen;
    if (!canOpen) {
      item.classList.remove("is-open");
      if (dropdown) dropdown.hidden = true;
      if (triangle) triangle.setAttribute("aria-expanded", "false");
    }
  }
}

function syncWidgetsSettingsUI() {
  if (!widgetState) return;
  syncWidgetToggles();
  syncWidgetDropdowns();
  document.querySelectorAll("[data-widget-lock]").forEach((toggle) => {
    const state = widgetState[toggle.dataset.widgetLock];
    toggle.checked = Boolean(state && state.locked);
  });
  document.querySelectorAll("[data-widget-transparency]").forEach((range) => {
    const id = range.dataset.widgetTransparency;
    const value = Math.round((widgetState[id] && widgetState[id].transparency) || 0);
    range.value = String(value);
    const output = document.querySelector(`#${range.id}-value`);
    if (output) output.textContent = `${value}%`;
  });
  document.querySelectorAll("[data-widget-blur]").forEach((range) => {
    const id = range.dataset.widgetBlur;
    const state = widgetState[id];
    const value = Math.round(state && Number.isFinite(state.blur) ? state.blur : 50);
    range.value = String(value);
    const output = document.querySelector(`#${range.id}-value`);
    if (output) output.textContent = `${value}%`;
  });
  document.querySelectorAll("[data-widget-text-transparency]").forEach((range) => {
    const id = range.dataset.widgetTextTransparency;
    const value = Math.round((widgetState[id] && widgetState[id].textTransparency) || 0);
    range.value = String(value);
    const output = document.querySelector(`#${range.id}-value`);
    if (output) output.textContent = `${value}%`;
  });
  document.querySelectorAll("[data-widget-text-blur]").forEach((range) => {
    const id = range.dataset.widgetTextBlur;
    const value = Math.round((widgetState[id] && widgetState[id].textBlur) || 0);
    range.value = String(value);
    const output = document.querySelector(`#${range.id}-value`);
    if (output) output.textContent = `${value}%`;
  });
  const themeOutline = Number.isFinite(themeOverride(themeId).outlineStrength) ? themeOverride(themeId).outlineStrength : 40;
  const themeHalo = Number.isFinite(themeOverride(themeId).haloStrength) ? themeOverride(themeId).haloStrength : 100;
  document.querySelectorAll("[data-widget-text-outline]").forEach((range) => {
    const id = range.dataset.widgetTextOutline;
    const state = widgetState[id];
    // Cards default to no outline; the text widgets follow the theme's.
    const fallback = CARD_TEXT_WIDGET_IDS.includes(id) ? 0 : themeOutline;
    const value = Math.round(state && Number.isFinite(state.textOutline) ? state.textOutline : fallback);
    range.value = String(value);
    const output = document.querySelector(`#${range.id}-value`);
    if (output) output.textContent = `${value}%`;
  });
  document.querySelectorAll("[data-widget-text-halo]").forEach((range) => {
    const id = range.dataset.widgetTextHalo;
    const state = widgetState[id];
    const fallback = CARD_TEXT_WIDGET_IDS.includes(id) ? 0 : themeHalo;
    const value = Math.round(state && Number.isFinite(state.textHalo) ? state.textHalo : fallback);
    range.value = String(value);
    const output = document.querySelector(`#${range.id}-value`);
    if (output) output.textContent = `${value}%`;
  });
  document.querySelectorAll("[data-widget-text-size]").forEach((range) => {
    const id = range.dataset.widgetTextSize;
    const state = widgetState[id];
    const value = Math.round(state && Number.isFinite(state.textSize) ? state.textSize : 100);
    range.value = String(value);
    const output = document.querySelector(`#${range.id}-value`);
    if (output) output.textContent = `${value}%`;
  });
  document.querySelectorAll("[data-widget-font]").forEach((select) => {
    const id = select.dataset.widgetFont;
    const state = widgetState[id];
    if (!state || document.activeElement === select) return;
    select.value = state.font || "";
  });
  document.querySelectorAll("[data-widget-text-color]").forEach((input) => {
    const id = input.dataset.widgetTextColor;
    const state = widgetState[id];
    if (!state || document.activeElement === input) return;
    const element = widgetElements[id];
    const fallback = element ? cssColorToHex(getComputedStyle(element).color) : "#ffffff";
    input.value = state.textColor || fallback;
  });
  /* With no colour of its own a widget shows the theme's widget colour, so
     that is what its picker starts on. */
  const themeWidgetHex = rgbToHex(hexToRgb(themeOverride(themeId).widgetColor) || themePreset().widget);
  document.querySelectorAll("[data-widget-color]").forEach((input) => {
    const id = input.dataset.widgetColor;
    const state = widgetState[id];
    if (!state || document.activeElement === input) return;
    input.value = state.color || themeWidgetHex;
  });
  document.querySelectorAll("[data-media-name]").forEach((input) => {
    if (input === document.activeElement) return;
    const state = widgetState[input.dataset.mediaName];
    input.value = state && typeof state.name === "string" ? state.name : "";
  });
  /* A renamed photo/video shows its name everywhere: the settings row and
     the switch's label follow whatever the stored state says. */
  document.querySelectorAll("#widgets-library [data-widget-item]").forEach((item) => {
    const id = item.dataset.widgetItem;
    if (!isMediaWidgetId(id)) return;
    const def = widgetDefs[id];
    if (!def) return;
    const strong = item.querySelector(".widget-setting-copy strong");
    if (strong && strong.textContent !== def.label) strong.textContent = def.label;
    const toggle = item.querySelector("[data-widget-toggle]");
    if (toggle) toggle.setAttribute("aria-label", `Show ${def.label}`);
    const triangle = item.querySelector("[data-widget-triangle]");
    if (triangle) triangle.setAttribute("aria-label", `${def.label} settings`);
  });
  syncMediaOrientationUI();
  syncFocusMinutesUI();
  syncWidgetPreferenceUI();
}

/* Preferences that live in the Widgets section but are not widget geometry:
   the right-click switch, the settings card look, forecast cards and the
   custom greeting text. */
function syncWidgetPreferenceUI() {
  const setChecked = (selector, checked) => {
    const element = document.querySelector(selector);
    if (element) element.checked = Boolean(checked);
  };
  setChecked("#widget-rightclick-toggle", widgetRightclickEnabled);
  setChecked("#widget-lock-toggle", widgetLayoutLocked);
  setChecked("#forecast-tomorrow-toggle", forecastDays.tomorrow);
  setChecked("#forecast-after-toggle", forecastDays.after);
  setChecked("#hourly-weather-toggle", hourlyWeatherEnabled);

  const setSlider = (selector, value) => {
    const range = document.querySelector(selector);
    if (!range) return;
    range.value = String(Math.round(value));
    const output = document.querySelector(`#${range.id}-value`);
    if (output) output.textContent = `${Math.round(value)}%`;
  };
  setSlider("#settings-card-transparency", settingsCardAppearance.transparency);
  setSlider("#settings-card-blur", settingsCardAppearance.blur);

  const greetingInput = document.querySelector("#greeting-text-input");
  if (greetingInput && document.activeElement !== greetingInput) greetingInput.value = greetingCustom;
  syncTextAppearanceControls();
}

const displayOptionSnapshot = new Map();

function syncDisplayOptionUI() {
  const unitLabel = temperatureUnit === "f" ? "°F" : "°C";
  const setText = (selector, text) => {
    const element = document.querySelector(selector);
    if (!element) return;
    const previous = displayOptionSnapshot.get(selector);
    if (previous !== undefined && previous !== text) animateSwap(element, 4);
    displayOptionSnapshot.set(selector, text);
    element.textContent = text;
  };
  setText("#temperature-unit-toggle", unitLabel);
  setText("#temperature-unit-widget-toggle", unitLabel);
  setText("#time-format-toggle", timeFormat);
  setText("#time-format-widget-toggle", timeFormat);
  setText("#date-weekday-toggle", dateWeekday ? "On" : "Off");
}

function setWidgetVisible(id, visible) {
  const state = widgetState[id];
  if (!state) return;
  state.visible = Boolean(visible);
  saveWidgetState();
  applyWidgetPositions();
  syncWidgetsSettingsUI();
}

function setWidgetAppearance(id, key, value) {
  const state = widgetState[id];
  if (!state) return;
  state[key] = clampVal(Number(value) || 0, 0, 100);
  applyWidgetPositions();
  // While the edit popup is open the change is only a preview: Done/Apply
  // saves it, Cancel (or Escape) rolls it back with the rest of the session.
  if (!widgetEdit && !widgetSliderPreview) saveWidgetState();
  if (!widgetSliderPreview) syncWidgetsSettingsUI();
}

function setWidgetTransparency(id, value) {
  setWidgetAppearance(id, "transparency", value);
}

function setWidgetBlur(id, value) {
  setWidgetAppearance(id, "blur", value);
}

/* A photo/video widget reset goes all the way back to factory state: the
   name, the orientation and the uploaded media itself are cleared — that is
   exactly what the confirmation popup warns about. */
function purgeMediaSource(id) {
  releaseMediaObjectUrl(id);
  const element = widgetElements[id];
  if (element) element.classList.remove("is-landscape");
  renderMediaWidget(id); // hasPhoto/hasVideo are false now -> the frame empties
  deletePhotoImage(id).catch((error) => console.error(`Couldn't delete the ${mediaWidgetKind(id)}:`, error));
}

/* Reset symbol inside one widget's dropdown: geometry, visibility and
   background back to default, plus the options that dropdown owns.
   Photo and video widgets first ask for confirmation. */
function resetSingleWidget(id) {
  const def = widgetDefs[id];
  const state = widgetState && widgetState[id];
  if (!def || !state) return;
  const base = widgetDefaults()[id] || {};
  const next = { ...base };
  widgetState[id] = next;
  if (isMediaWidgetId(id)) {
    def.label = defaultMediaLabel(id); // custom name goes back to "Photo 1"/"Video 1"
    purgeMediaSource(id);
  }

  if (id === "clock") setTimeFormatValue("24h");
  if (id === "date") setDateWeekday(true);
  if (id === "weather-bar") {
    setTemperatureUnit("c");
    setForecastDays(true, true);
  }
  if (id === "focus-timer") setFocusMinutes(25);
  if (id === "greeting") {
    setGreetingCustom("");
    setGreetingFont("");
    setGreetingSize(100);
  }

  saveWidgetState();
  applyWidgetPositions();
  syncWidgetsSettingsUI();
  syncDisplayOptionUI();
  showToast(`${def.label} reset`);
}

function resetWidgetStateToDefaults() {
  widgetState = widgetDefaults();
  /* A full reset returns the layout to a state the user can move again. */
  widgetLayoutLocked = false;
  try {
    localStorage.setItem(widgetLockStorageKey, "off");
  } catch (error) {
    console.error("Couldn't save the layout lock:", error);
  }
  // Defaults are measured in the live window, so it becomes the reference.
  const view = widgetBounds();
  layoutRef = { w: view.width, h: view.height };
  /* Photo and video widgets are user-created instances: a full reset also
     clears their names and the media they hold (the warning says so). */
  for (const id of Object.keys(widgetState)) {
    if (isMediaWidgetId(id)) {
      const def = widgetDefs[id];
      if (def) def.label = defaultMediaLabel(id);
      purgeMediaSource(id);
    }
  }
  saveWidgetState();
  applyWidgetPositions();
  syncWidgetsSettingsUI();
  syncWidgetPreferenceUI();
}

/* ---------- weather card rendering ---------- */

function fillForecastCard(iconEl, tempEl, day, unitLabel) {
  if (!day || !Number.isFinite(day.code)) {
    iconEl.textContent = "—";
    tempEl.textContent = "—";
    iconEl.removeAttribute("title");
    return;
  }
  const condition = findWeatherSymbol(day.code);
  iconEl.textContent = condition ? condition[1] : "—";
  if (condition) iconEl.title = condition[2];
  tempEl.textContent = Number.isFinite(day.max) ? `${Math.round(day.max)}°${unitLabel}` : "—";
}

function renderWeatherBar() {
  const get = (id) => document.querySelector(id);
  const locationEl = get("#weather-bar-location");
  if (!locationEl) return;
  const summaryEl = get("#weather-bar-summary");
  const iconEl = get("#weather-bar-icon");
  const tempEl = get("#weather-bar-temp");
  const tomorrowIcon = get("#weather-bar-tomorrow-icon");
  const tomorrowTemp = get("#weather-bar-tomorrow-temp");
  const afterIcon = get("#weather-bar-after-icon");
  const afterTemp = get("#weather-bar-after-temp");

  locationEl.textContent = weatherPlaceName || "Your location";

  if (!weatherSnapshot) {
    summaryEl.textContent = locationWeatherToggle.checked
      ? "Loading weather…"
      : "Turn on local weather to see conditions.";
    iconEl.textContent = `☀${EMOJI_VS16}`;
    tempEl.textContent = "—";
    [tomorrowIcon, tomorrowTemp, afterIcon, afterTemp].forEach((el) => { el.textContent = "—"; });
    applyForecastVisibility();
    renderWeatherExtras();
    return;
  }

  const unitLabel = weatherSnapshot.unit === "f" ? "F" : "C";
  const condition = findWeatherSymbol(weatherSnapshot.weatherCode) || ["", "?", "—"];
  iconEl.textContent = condition[1];
  if (condition[2] !== "—") iconEl.title = condition[2];
  const wind = Number.isFinite(weatherSnapshot.windSpeed) ? Math.round(weatherSnapshot.windSpeed) : null;
  summaryEl.textContent = wind === null ? condition[2] : `${condition[2]} • Wind ${wind} km/h`;
  tempEl.textContent = Number.isFinite(weatherSnapshot.temperature)
    ? `${Math.round(weatherSnapshot.temperature)}°${unitLabel}`
    : "—";

  const forecast = weatherSnapshot.forecast || [];
  fillForecastCard(tomorrowIcon, tomorrowTemp, forecast[1], unitLabel);
  fillForecastCard(afterIcon, afterTemp, forecast[2], unitLabel);
  applyForecastVisibility();
  renderWeatherExtras();
}

/* ---------- edit mode ---------- */

function enterWidgetEditMode(ids) {
  if (!widgetState) return;
  const visibleIds = ids.filter((id) => widgetElements[id] && widgetState[id] && widgetState[id].visible);
  if (visibleIds.length === 0) return;
  closeWidgetContextMenu();
  if (!widgetEdit) {
    widgetEdit = { snapshot: JSON.parse(JSON.stringify(widgetState)), ids: visibleIds };
  } else {
    widgetEdit.ids = visibleIds;
  }
  for (const id of WIDGET_IDS) {
    const element = widgetElements[id];
    if (element) element.classList.toggle("is-editing", visibleIds.includes(id));
  }
  const bar = document.querySelector("#widget-edit-bar");
  if (bar) bar.hidden = false;
}

function enterGlobalWidgetEdit() {
  enterWidgetEditMode(WIDGET_IDS);
}

function finishWidgetEdit(shouldSave) {
  if (!widgetEdit) return;
  if (shouldSave) {
    saveWidgetState();
  } else {
    widgetState = widgetEdit.snapshot;
    applyWidgetPositions();
  }
  widgetEdit = null;
  for (const id of WIDGET_IDS) {
    const element = widgetElements[id];
    if (element) element.classList.remove("is-editing");
  }
  const bar = document.querySelector("#widget-edit-bar");
  if (bar) bar.hidden = true;
  closeWidgetEditPopup();
  syncWidgetsSettingsUI();
  closeWidgetContextMenu();
}

/* ---------- drag (move) ---------- */

function startWidgetDrag(event, id) {
  if (event.pointerType === "mouse" && event.button !== 0) return;
  if (!widgetEdit || !widgetEdit.ids.includes(id)) return;
  if (widgetIsLocked(id)) {
    showToast("This widget is locked — unlock it in Settings → Widgets");
    return;
  }
  event.preventDefault();
  // Fold any window-size difference into the state before reading origins:
  // from here on the pointer math speaks live pixels.
  rebaseLayoutRefToViewport();
  const state = widgetState[id];
  activeWidgetDrag = {
    id,
    startX: event.clientX,
    startY: event.clientY,
    originX: state.x,
    originY: state.y
  };
  widgetElements[id].classList.add("is-dragging");
  try { event.currentTarget.setPointerCapture(event.pointerId); } catch { /* optional */ }
}

/* ---------- resize ---------- */

function startWidgetResize(event, id, handle) {
  if (event.pointerType === "mouse" && event.button !== 0) return;
  if (!widgetEdit || !widgetEdit.ids.includes(id)) return;
  if (widgetIsLocked(id)) {
    showToast("This widget is locked — unlock it in Settings → Widgets");
    return;
  }
  event.preventDefault();
  // Same as dragging: the handle math below works in live pixels, so bring
  // the state forward to the current window first.
  rebaseLayoutRefToViewport();
  const state = widgetState[id];
  activeWidgetResize = {
    id, handle,
    startX: event.clientX,
    startY: event.clientY,
    ox: state.x, oy: state.y, ow: state.w, oh: state.h
  };
  try { event.currentTarget.setPointerCapture(event.pointerId); } catch { /* optional */ }
}

function resizeWidgetTo(event) {
  const job = activeWidgetResize;
  if (!job) return;
  const state = widgetState[job.id];
  const bounds = widgetBounds();
  const min = widgetMin(job.id);
  const dx = event.clientX - job.startX;
  const dy = event.clientY - job.startY;
  const right = job.ox + job.ow;
  const bottom = job.oy + job.oh;
  const handle = job.handle;

  let x = job.ox;
  let y = job.oy;
  let w = job.ow;
  let h = job.oh;

  if (handle.includes("e")) {
    w = clampVal(job.ow + dx, min.w, bounds.width - job.ox - WIDGET_MARGIN);
  }
  if (handle.includes("w")) {
    w = clampVal(job.ow - dx, min.w, right - WIDGET_MARGIN);
    x = right - w;
  }
  if (handle.includes("s")) {
    h = clampVal(job.oh + dy, min.h, bounds.height - job.oy - WIDGET_MARGIN);
  }
  if (handle.includes("n")) {
    h = clampVal(job.oh - dy, min.h, bottom - WIDGET_MARGIN);
    y = bottom - h;
  }

  state.x = x;
  state.y = y;
  state.w = w;
  state.h = h;
  clampWidgetRect(job.id);
  applyWidgetPositions();
}

window.addEventListener("pointermove", (event) => {
  if (activeWidgetDrag) {
    const drag = activeWidgetDrag;
    const state = widgetState[drag.id];
    state.x = drag.originX + (event.clientX - drag.startX);
    state.y = drag.originY + (event.clientY - drag.startY);
    clampWidgetRect(drag.id);
    applyWidgetPositions();
    return;
  }
  if (activeWidgetResize) resizeWidgetTo(event);
});

function endWidgetPointerInteraction() {
  if (activeWidgetDrag) {
    const element = widgetElements[activeWidgetDrag.id];
    if (element) element.classList.remove("is-dragging");
    activeWidgetDrag = null;
  }
  activeWidgetResize = null;
}
window.addEventListener("pointerup", endWidgetPointerInteraction);
window.addEventListener("pointercancel", endWidgetPointerInteraction);

/* ---------- context menu (right-click) ---------- */

let lastContextMenuPoint = { x: 0, y: 0 };

function openWidgetContextMenu(event, id) {
  // The switch in Widgets settings turns this menu off entirely; the browser's
  // own right-click menu then behaves as it does anywhere else.
  if (!widgetRightclickEnabled) return;
  event.preventDefault();
  contextWidgetId = id;
  lastContextMenuPoint = { x: event.clientX, y: event.clientY };
  const menu = document.querySelector("#widget-context-menu");
  if (!menu) return;
  menu.hidden = false;
  const rect = menu.getBoundingClientRect();
  const x = Math.max(8, Math.min(event.clientX, window.innerWidth - rect.width - 8));
  const y = Math.max(8, Math.min(event.clientY, window.innerHeight - rect.height - 8));
  menu.style.left = `${x}px`;
  menu.style.top = `${y}px`;
}

function closeWidgetContextMenu() {
  const menu = document.querySelector("#widget-context-menu");
  if (menu) menu.hidden = true;
  contextWidgetId = null;
}

function removeWidget(id) {
  const state = widgetState[id];
  if (!state) return;
  if (widgetEdit) finishWidgetEdit(true);
  state.visible = false;
  saveWidgetState();
  applyWidgetPositions();
  syncWidgetsSettingsUI();
  const toggle = widgetToggleElement(id);
  if (toggle) toggle.checked = false;
  showToast(`${widgetDefs[id].label} removed`);
}

/* Stacking order, per widget: the right-click menu and each widget's settings
   dropdown can lift a widget over the search bar and the quick access tiles,
   or drop it behind them. The order travels in the widget's saved state, so it
   survives a reload and a backup. A widget's own number decides the layer; the
   markup order breaks ties, which keeps the untouched widgets as designed. */
function widgetStackOrder() {
  const layer = document.querySelector("#widget-layer");
  const positions = new Map();
  if (layer) [...layer.children].forEach((child, index) => positions.set(child, index));
  return WIDGET_IDS
    .filter((id) => widgetState && widgetState[id] && widgetElements[id])
    .sort((a, b) => {
      const za = Number.isFinite(widgetState[a].z) ? widgetState[a].z : 0;
      const zb = Number.isFinite(widgetState[b].z) ? widgetState[b].z : 0;
      if (za !== zb) return za - zb;
      const ia = positions.get(widgetElements[a]);
      const ib = positions.get(widgetElements[b]);
      return (Number.isFinite(ia) ? ia : 0) - (Number.isFinite(ib) ? ib : 0);
    });
}

/* Front and back renumber the whole layer 1…n instead of growing one number
   forever, so the stack stays well under the edit bar (60), the right-click
   menu (70) and the toast (200) while the order built up is kept exactly. */
function setWidgetStacking(id, where, announce = true) {
  const state = widgetState && widgetState[id];
  if (!state) return;
  const order = widgetStackOrder().filter((entry) => entry !== id);
  if (where === "front") order.push(id);
  else order.unshift(id);
  order.forEach((entry, index) => {
    const entryState = widgetState[entry];
    if (entryState) entryState.z = index + 1;
  });
  saveWidgetState();
  applyWidgetPositions();
  if (!announce) return;
  const def = widgetDefs[id];
  showToast(`${def ? def.label : "Widget"} ${where === "front" ? "brought to the front" : "sent to the back"}`);
}

function handleWidgetContextAction(action) {
  const id = contextWidgetId;
  closeWidgetContextMenu();
  if (!id) return;
  if (action === "front" || action === "back") {
    setWidgetStacking(id, action);
  } else if (action === "edit") {
    enterWidgetEditMode([id]);
    openWidgetEditPopup(id, lastContextMenuPoint.x, lastContextMenuPoint.y);
    showToast(`Editing ${widgetDefs[id].label.toLowerCase()} — drag the hand to move, pull the edges to resize`);
  } else if (action === "remove") {
    removeWidget(id);
  }
}

/* ---------- display preference toggles ---------- */

/* ---- A theme per weekday, and a night theme ----------------------------

   Both are ordinary stored settings, so they ride along in a backup and the
   sync folder. A day holds one theme; the night theme is shown while the
   applied wallpaper's night half is in (its blend hours when it is blended,
   otherwise sunrise and sunset). */
const themeWeekdayStorageKey = "stillroom-theme-weekdays";
const themeWeekdayAppliedKey = "stillroom-theme-weekday-applied";
const nightThemeStorageKey = "stillroom-night-theme";
const nightThemeDayStorageKey = "stillroom-night-theme-day";

function readStoredText(key) {
  try { return localStorage.getItem(key) || ""; } catch (error) { return ""; }
}

function themeExists(id) {
  return Boolean(id) && (Boolean(themePresets[id]) || userThemes.some((theme) => theme.id === id));
}

function themeLabel(id) {
  if (themePresets[id]) return themePresets[id].label;
  const user = userThemes.find((theme) => theme.id === id);
  return user ? user.name : "Theme";
}

function allThemeChoices() {
  const choices = Object.entries(themePresets).map(([id, preset]) => ({ id, label: preset.label }));
  const seen = new Set(choices.map((choice) => choice.id));
  for (const theme of userThemes) {
    if (seen.has(theme.id)) continue;
    choices.push({ id: theme.id, label: theme.name });
  }
  return choices;
}

function readThemeWeekdays() {
  const empty = [null, null, null, null, null, null, null];
  try {
    const parsed = JSON.parse(localStorage.getItem(themeWeekdayStorageKey) || "[]");
    if (!Array.isArray(parsed)) return empty;
    return empty.map((_, day) => (typeof parsed[day] === "string" && parsed[day] ? parsed[day] : null));
  } catch (error) {
    return empty;
  }
}

let themeWeekdayAssignments = readThemeWeekdays();
let themeWeekdayAppliedStamp = readStoredText(themeWeekdayAppliedKey);
let nightThemeId = readStoredText(nightThemeStorageKey);
let nightThemeDayId = readStoredText(nightThemeDayStorageKey);
/* Set while another tab's write is being shown here, so applying it does not
   bounce a write straight back at that tab. */
let themePersistSuspended = false;

if (!themeExists(nightThemeId)) nightThemeId = "";
if (!themeExists(nightThemeDayId)) nightThemeDayId = "";

function saveThemeWeekdays() {
  try { localStorage.setItem(themeWeekdayStorageKey, JSON.stringify(themeWeekdayAssignments)); } catch (error) {}
}

function saveNightTheme() {
  try {
    if (nightThemeId) localStorage.setItem(nightThemeStorageKey, nightThemeId);
    else localStorage.removeItem(nightThemeStorageKey);
  } catch (error) {}
}

function saveNightThemeDay() {
  try {
    if (nightThemeDayId) localStorage.setItem(nightThemeDayStorageKey, nightThemeDayId);
    else localStorage.removeItem(nightThemeDayStorageKey);
  } catch (error) {}
}

function themeWeekdayOf(themeIdValue) {
  const day = themeWeekdayAssignments.indexOf(themeIdValue);
  return day === -1 ? null : day;
}

/* The blend curve when the wallpaper is blended; sunrise/sunset otherwise. */
function nightThemeActiveNow() {
  if (nightBlendActive(appliedWallpaper)) return nightBlendProgress() >= 0.5;
  return isNightAtTheMoment();
}

function applyTheme() {
  document.documentElement.setAttribute("data-theme", themeId);
  /* The panels, menus and toasts read these, so they follow along on every
     paint of a theme, not only when the customization pass runs. */
  applyPopupTheme();
}

/* The one place that paints a theme. Persisting is skipped while another tab's
   stored value is being reflected here. */
function applyThemeId(id, { persist = true } = {}) {
  themeId = themeExists(id) ? id : "default";
  if (persist && !themePersistSuspended) {
    try { localStorage.setItem(themeStorageKey, themeId); } catch (error) { console.error("Couldn't save theme:", error); }
  }
  applyTheme();
  // Widget glass, font colour and the settings card come from the theme.
  applyThemeCustomization();
  applySettingsCardAppearance();
  syncThemeChoices();
  syncThemePreviews();
  syncGlassPanel();
}

/* Swaps between the night theme and the day theme as the day turns. */
function syncNightTheme() {
  if (!nightThemeId) return;
  if (nightThemeActiveNow()) {
    if (themeId === nightThemeId) return;
    nightThemeDayId = themeId;
    saveNightThemeDay();
    applyThemeId(nightThemeId);
    return;
  }
  if (themeId === nightThemeId) {
    applyThemeId(themeExists(nightThemeDayId) ? nightThemeDayId : "default");
  }
}

/* The day theme of a weekly assignment: never overrules the night look. */
function setDayTheme(id) {
  const nextId = themeExists(id) ? id : "default";
  nightThemeDayId = nextId;
  saveNightThemeDay();
  if (nightThemeId && nightThemeActiveNow()) return;
  applyThemeId(nextId);
}

function setThemeWeekday(themeIdValue, day) {
  if (!themeExists(themeIdValue)) return;
  const next = themeWeekdayAssignments.map((id) => (id === themeIdValue ? null : id));
  if (day !== null) next[day] = themeIdValue;
  themeWeekdayAssignments = next;
  saveThemeWeekdays();
  syncThemeChoices();
  syncThemeWeekdayControl();
  if (day !== null && day === new Date().getDay()) setDayTheme(themeIdValue);
}

/* Yesterday's theme is gone; today's is applied once, like the wallpaper. */
function applyThemeWeekdayIfNeeded() {
  const stamp = localDayStamp();
  if (themeWeekdayAppliedStamp === stamp) return;
  themeWeekdayAppliedStamp = stamp;
  try { localStorage.setItem(themeWeekdayAppliedKey, stamp); } catch (error) {}
  const today = new Date().getDay();
  const assigned = themeWeekdayAssignments[today];
  if (!themeExists(assigned)) return;
  if (themeId === assigned) return;
  setDayTheme(assigned);
  showToast(`${WEEKDAY_NAMES[today]}: ${themeLabel(assigned)} theme applied`);
}

const nightThemeToggle = document.querySelector("#night-theme-toggle");
const nightThemeSelect = document.querySelector("#night-theme-select");

function syncNightThemeUI() {
  if (nightThemeToggle) nightThemeToggle.checked = Boolean(nightThemeId);
  if (!nightThemeSelect) return;
  const choices = allThemeChoices();
  nightThemeSelect.replaceChildren();
  for (const choice of choices) {
    const option = document.createElement("option");
    option.value = choice.id;
    option.textContent = choice.label;
    nightThemeSelect.append(option);
  }
  nightThemeSelect.disabled = !nightThemeId;
  if (nightThemeId) nightThemeSelect.value = nightThemeId;
}

/* The picker in the theme editor is a draft: Apply keeps it, closing discards. */
const themeWeekdaySelect = document.querySelector("#theme-weekday");
const themeWeekdayValue = document.querySelector("#theme-weekday-value");
let themeWeekdayDraft = null;

function syncThemeWeekdayControl() {
  if (!themeWeekdaySelect) return;
  themeWeekdaySelect.replaceChildren();
  if (!themeEditorTheme) {
    themeWeekdaySelect.disabled = true;
    themeWeekdayDraft = null;
    return;
  }
  themeWeekdaySelect.disabled = false;
  const assigned = themeWeekdayDraft;
  const noDay = document.createElement("option");
  noDay.value = "";
  noDay.textContent = "No day";
  themeWeekdaySelect.append(noDay);
  for (const day of [1, 2, 3, 4, 5, 6, 0]) {
    const option = document.createElement("option");
    option.value = String(day);
    const ownerId = themeWeekdayAssignments[day];
    if (ownerId && ownerId !== themeEditorTheme) {
      option.disabled = true;
      option.textContent = `${WEEKDAY_NAMES[day]} (${themeLabel(ownerId)})`;
    } else {
      option.textContent = WEEKDAY_NAMES[day];
    }
    themeWeekdaySelect.append(option);
  }
  themeWeekdaySelect.value = assigned === null ? "" : String(assigned);
  themeWeekdaySelect.classList.toggle("is-set", assigned !== null);
  if (themeWeekdayValue) {
    themeWeekdayValue.textContent = assigned === null ? "Not set" : WEEKDAY_NAMES[assigned];
  }
}

if (themeWeekdaySelect) {
  themeWeekdaySelect.addEventListener("change", () => {
    if (!themeEditorTheme) return;
    themeWeekdayDraft = themeWeekdaySelect.value === "" ? null : Number(themeWeekdaySelect.value);
    syncThemeWeekdayControl();
  });
}

function commitThemeWeekday() {
  if (!themeEditorTheme) return;
  if (themeWeekdayDraft === themeWeekdayOf(themeEditorTheme)) return;
  setThemeWeekday(themeEditorTheme, themeWeekdayDraft);
}

if (nightThemeToggle) {
  nightThemeToggle.addEventListener("change", () => {
    if (nightThemeToggle.checked) {
      /* The theme on screen now is the day theme to come back to. */
      if (!nightThemeDayId) {
        nightThemeDayId = themeId;
        saveNightThemeDay();
      }
      nightThemeId = themeExists(nightThemeId) ? nightThemeId : themeId;
      saveNightTheme();
      syncNightThemeUI();
      syncNightTheme();
      return;
    }
    const wasShowing = themeId === nightThemeId;
    nightThemeId = "";
    saveNightTheme();
    syncNightThemeUI();
    if (wasShowing) applyThemeId(themeExists(nightThemeDayId) ? nightThemeDayId : "default");
  });
}

if (nightThemeSelect) {
  nightThemeSelect.addEventListener("change", () => {
    nightThemeId = themeExists(nightThemeSelect.value) ? nightThemeSelect.value : "";
    saveNightTheme();
    syncNightThemeUI();
    syncNightTheme();
  });
}

syncNightThemeUI(); /* keep the select on the stored night theme, not the first option */

/* Midnight, the evening blend and the morning return all move the theme while
   a tab is open; the first new tab of the day does the same on load. */
wallpaperReady.then(() => {
  syncNightTheme();
  applyThemeWeekdayIfNeeded();
}).catch(() => {});
window.setInterval(() => {
  if (document.visibilityState === "hidden") return;
  syncNightTheme();
  applyThemeWeekdayIfNeeded();
}, 30 * 1000);

/* Another tab can pick a theme, a weekly day or the night theme; this tab
   follows the stored value without writing it back. */
window.addEventListener("storage", (event) => {
  const themeKeys = [themeStorageKey, themeWeekdayStorageKey, nightThemeStorageKey, nightThemeDayStorageKey];
  if (event.key !== null && !themeKeys.includes(event.key)) return;
  themeWeekdayAssignments = readThemeWeekdays();
  themeWeekdayAppliedStamp = readStoredText(themeWeekdayAppliedKey);
  nightThemeId = themeExists(readStoredText(nightThemeStorageKey)) ? readStoredText(nightThemeStorageKey) : "";
  nightThemeDayId = themeExists(readStoredText(nightThemeDayStorageKey)) ? readStoredText(nightThemeDayStorageKey) : "";
  const storedTheme = readStoredText(themeStorageKey);
  themePersistSuspended = true;
  try {
    if (themeExists(storedTheme) && storedTheme !== themeId) applyThemeId(storedTheme);
    syncNightThemeUI();
    syncNightTheme();
    syncThemeChoices();
  } finally {
    themePersistSuspended = false;
  }
});

function syncThemeChoices() {
  document.querySelectorAll("[data-theme-card]").forEach((card) => {
    const theme = card.dataset.themeCard;
    const active = theme === themeId;
    card.classList.toggle("is-active", active);
    const select = card.querySelector("[data-theme-choice]");
    if (select) {
      select.setAttribute("aria-checked", String(active));
      // Roving tabindex: one stop for the whole radio group.
      select.tabIndex = active ? 0 : -1;
    }
    const reset = card.querySelector("[data-theme-reset]");
    if (reset) {
      const customized = hasThemeOverrides(theme);
      reset.disabled = !customized;
      reset.setAttribute("aria-disabled", String(!customized));
    }
    /* A weekly theme carries a day pill, like a default wallpaper's tag. */
    const day = themeWeekdayOf(theme);
    let badge = card.querySelector(".theme-choice-day");
    if (day === null) {
      if (badge) badge.remove();
    } else {
      if (!badge) {
        badge = document.createElement("span");
        badge.className = "theme-choice-day";
        card.append(badge);
      }
      badge.textContent = WEEKDAY_NAMES[day];
    }
  });
}

function setTheme(id) {
  const nextId = themeExists(id) ? id : "default";
  /* At night a click chooses the night theme, so the pick is not undone by the
     next tick; during the day it is the day theme. */
  if (nightThemeId && nightThemeActiveNow()) {
    if (nextId !== nightThemeId) {
      nightThemeId = nextId;
      saveNightTheme();
      syncNightThemeUI();
    }
    applyThemeId(nextId);
    return;
  }
  nightThemeDayId = nextId;
  saveNightThemeDay();
  applyThemeId(nextId);
}

/* Applying an edited theme is an edit, not a pick: at night it only becomes
   the day theme to come back to, and the chosen night theme stays on screen.
   Returns true when the night look was left in place. */
function applyEditedTheme(theme) {
  if (!(nightThemeId && nightThemeActiveNow())) {
    setTheme(theme);
    return false;
  }
  /* Editing the night theme itself: repaint so the new colours show now. */
  if (theme === nightThemeId) {
    applyThemeId(theme);
    return true;
  }
  setDayTheme(theme);
  if (themeId !== nightThemeId) applyThemeId(nightThemeId);
  return true;
}

function setTemperatureUnit(unit) {
  temperatureUnit = unit === "f" ? "f" : "c";
  try { localStorage.setItem(temperatureUnitStorageKey, temperatureUnit); } catch (error) { console.error("Couldn't save unit:", error); }
  syncDisplayOptionUI();
  if (weatherSnapshot && Number.isFinite(weatherSnapshot.latitude) && Number.isFinite(weatherSnapshot.longitude)) {
    loadWeatherForCoordinates(weatherSnapshot.latitude, weatherSnapshot.longitude)
      .then(renderWeatherBar)
      .catch(() => renderWeatherBar());
  } else {
    renderWeatherBar();
  }
}

function setTimeFormatValue(format) {
  timeFormat = format === "12h" ? "12h" : "24h";
  try { localStorage.setItem(timeFormatStorageKey, timeFormat); } catch (error) { console.error("Couldn't save time format:", error); }
  syncDisplayOptionUI();
  updateClock();
  /* The clock's text swaps in place, so it gets the same short slide the
     setting buttons do instead of snapping to the new format. */
  animateSwap(clockTextElement, 7);
  if (clockMeridiemElement && !clockMeridiemElement.hidden) animateSwap(clockMeridiemElement, 4);
}

function toggleTemperatureUnit() {
  setTemperatureUnit(temperatureUnit === "f" ? "c" : "f");
}

function toggleTimeFormat() {
  setTimeFormatValue(timeFormat === "24h" ? "12h" : "24h");
}

function setWeatherBarVisible(visible) {
  setWidgetVisible("weather-bar", visible);
  // The weather card gets its data from local weather, so turn that on with it.
  if (visible && !locationWeatherToggle.checked) {
    setLocationWeatherEnabled(true, false, false);
  }
}

/* ======================================================================
   Widgets section preferences + right-click Edit popup + photo widgets
   ====================================================================== */

// --- Right-click menu on/off ---

function setWidgetRightclickEnabled(enabled) {
  widgetRightclickEnabled = Boolean(enabled);
  try {
    localStorage.setItem(widgetRightclickStorageKey, widgetRightclickEnabled ? "on" : "off");
  } catch (error) {
    console.error("Couldn't save the right-click preference:", error);
  }
  const toggle = document.querySelector("#widget-rightclick-toggle");
  if (toggle) toggle.checked = widgetRightclickEnabled;
}

/* --- Layout lock: the whole layer, or one widget at a time --- */

function widgetIsLocked(id) {
  if (widgetLayoutLocked) return true;
  const state = widgetState && widgetState[id];
  return Boolean(state && state.locked);
}

function setWidgetLayoutLocked(enabled) {
  widgetLayoutLocked = Boolean(enabled);
  try {
    localStorage.setItem(widgetLockStorageKey, widgetLayoutLocked ? "on" : "off");
  } catch (error) {
    console.error("Couldn't save the layout lock:", error);
  }
  applyWidgetPositions();
  syncWidgetPreferenceUI();
  showToast(widgetLayoutLocked ? "Widget layout locked" : "Widget layout unlocked");
}

function setWidgetLocked(id, locked) {
  const state = widgetState && widgetState[id];
  if (!state) return;
  state.locked = Boolean(locked);
  saveWidgetState();
  applyWidgetPositions();
  syncWidgetsSettingsUI();
  const def = widgetDefs[id];
  showToast(`${def ? def.label : "Widget"} ${state.locked ? "locked" : "unlocked"}`);
}

// --- Settings card transparency + blur (the card itself, never removable) ---

function applySettingsCardAppearance() {
  const dialog = document.querySelector("#wallpaper-dialog");
  if (!dialog) return;
  const transparency = clampVal(Number(settingsCardAppearance.transparency) || 0, 0, 100);
  const blur = clampVal(Number(settingsCardAppearance.blur) || 0, 0, 100);
  const fade = 1 - transparency / 100;
  const theme = themePreset();
  /* The card's fill is written here rather than in the stylesheet, so the
     daylight Anime palette has to reach it too or the window stays night-blue
     over a light page. */
  const daySheet = document.documentElement.classList.contains("anime-day")
    && document.documentElement.dataset.theme === "anime";
  const solid = widgetRgba(
    daySheet ? [247, 251, 255] : theme.dialog,
    (daySheet ? Math.max(theme.dialogAlpha, 0.94) : theme.dialogAlpha) * fade
  );
  /* Glass themes keep a milky sheen on the card even at full transparency, so
     the panel still reads as glass instead of a hole in the wallpaper. */
  const background = theme.glass
    ? `linear-gradient(158deg, rgba(255, 255, 255, ${(0.18 * fade + 0.07).toFixed(3)}), rgba(255, 255, 255, ${(0.07 * fade + 0.03).toFixed(3)}) 46%, rgba(255, 255, 255, ${(0.12 * fade + 0.05).toFixed(3)})), ${solid}`
    : solid;
  dialog.style.setProperty("background", background);
  /* Glass themes used to add a flat 10px on top of the slider, which left the
     card frosted at 0%. The extra depth now fades in with the slider: 0% is
     perfectly clear, while the stock 50% (and everything above it) keeps the
     exact depth it had. */
  const blurEnabled = performanceFeature("blur");
  const blurPx = blurEnabled ? Math.min(blur * 0.48 + (theme.glass ? 10 : 0), blur * 0.68) * ultraBlurScale() : 0;
  const blurValue = `${Number(blurPx.toFixed(1))}px`; // 50% = the design's 24px (34px on glass)
  dialog.style.setProperty("backdrop-filter", `blur(${blurValue})`);
  dialog.style.setProperty("-webkit-backdrop-filter", `blur(${blurValue})`);
  /* Only the card frosts the page. The dimmed layer behind it stays sharp at
     every slider value, so the wallpaper and widgets outside the window keep
     their detail. The glass themes' frosted sidebar is inside the card, so it
     follows the slider's first half like it always did. */
  const scrimFade = blurEnabled ? Math.min(blur, 50) / 50 : 0;
  const rootStyle = document.documentElement.style;
  rootStyle.setProperty("--settings-sidebar-blur", `${Number((20 * scrimFade * ultraBlurScale()).toFixed(1))}px`);
  dialog.style.setProperty("--settings-card-fade", String(Number(fade.toFixed(3))));
}

/* Dragging the card sliders previews straight away — the card thins and its
   glass sheen fades with it — while the storage write and the rest of the
   widgets panel wait until the thumb is released. */
let settingsCardPreviewTimer = 0;

function previewSettingsCardAppearance(transparency, blur) {
  settingsCardAppearance = {
    transparency: clampVal(Number(transparency) || 0, 0, 100),
    blur: clampVal(Number(blur) || 0, 0, 100)
  };
  if (settingsCardPreviewTimer) return;
  settingsCardPreviewTimer = setTimeout(() => {
    settingsCardPreviewTimer = 0;
    applySettingsCardAppearance();
    const transparencyValue = document.querySelector("#settings-card-transparency-value");
    const blurValue = document.querySelector("#settings-card-blur-value");
    if (transparencyValue) transparencyValue.textContent = `${settingsCardAppearance.transparency}%`;
    if (blurValue) blurValue.textContent = `${settingsCardAppearance.blur}%`;
  }, 16);
}

function setSettingsCardAppearance(transparency, blur) {
  settingsCardAppearance = {
    transparency: clampVal(Number(transparency) || 0, 0, 100),
    blur: clampVal(Number(blur) || 0, 0, 100)
  };
  try {
    localStorage.setItem(settingsCardStorageKey, JSON.stringify(settingsCardAppearance));
  } catch (error) {
    console.error("Couldn't save the settings card appearance:", error);
  }
  applySettingsCardAppearance();
  syncWidgetPreferenceUI();
}

// --- Custom greeting text ---

function setGreetingCustom(text) {
  greetingCustom = String(text || "").slice(0, 40);
  try {
    if (greetingCustom) localStorage.setItem(greetingCustomStorageKey, greetingCustom);
    else localStorage.removeItem(greetingCustomStorageKey);
  } catch (error) {
    console.error("Couldn't save the greeting text:", error);
  }
  updateGreeting();
  const input = document.querySelector("#greeting-text-input");
  if (input && document.activeElement !== input) input.value = greetingCustom;
}

// --- Greeting / quote text appearance (font style + size) ---

/* The picked values ride on CSS custom properties so responsive rules in
   styles.css keep multiplying against them; a default value removes the
   property entirely, restoring the stock look. */
function applyTextAppearance() {
  const rootStyle = document.documentElement.style;
  const pairs = [
    ["--greeting-font", greetingFont],
    ["--greeting-scale", greetingSize === 100 ? "" : String(greetingSize / 100)],
    ["--quote-font", quoteFont],
    ["--quote-scale", quoteSize === 100 ? "" : String(quoteSize / 100)]
  ];
  for (const [name, value] of pairs) {
    if (value) rootStyle.setProperty(name, value);
    else rootStyle.removeProperty(name);
  }
}

function saveTextPref(storageKey, value) {
  try {
    if (value) localStorage.setItem(storageKey, String(value));
    else localStorage.removeItem(storageKey);
  } catch (error) {
    console.error("Couldn't save the text settings:", error);
  }
}

function setGreetingFont(value) {
  greetingFont = isTextFontChoice(value) ? value : "";
  saveTextPref(greetingFontStorageKey, greetingFont);
  applyTextAppearance();
  syncTextAppearanceControls();
}

function setGreetingSize(value) {
  greetingSize = clampTextSize(value);
  saveTextPref(greetingSizeStorageKey, greetingSize === 100 ? "" : greetingSize);
  applyTextAppearance();
  syncTextAppearanceControls();
}

function setQuoteFont(value) {
  quoteFont = isTextFontChoice(value) ? value : "";
  saveTextPref(quoteFontStorageKey, quoteFont);
  applyTextAppearance();
  syncTextAppearanceControls();
}

function setQuoteSize(value) {
  quoteSize = clampTextSize(value);
  saveTextPref(quoteSizeStorageKey, quoteSize === 100 ? "" : quoteSize);
  applyTextAppearance();
  syncTextAppearanceControls();
}

function syncTextAppearanceControls() {
  const setText = (selector, text) => {
    const element = document.querySelector(selector);
    if (element) element.textContent = text;
  };
  const setSelect = (selector, value) => {
    const element = document.querySelector(selector);
    if (element && document.activeElement !== element) element.value = value;
  };
  const setSlider = (selector, value) => {
    const element = document.querySelector(selector);
    if (element && document.activeElement !== element) element.value = String(value);
  };
  setSelect("#greeting-font-select", greetingFont);
  setSlider("#greeting-size-slider", greetingSize);
  setText("#greeting-size-value", `${greetingSize}%`);
  setSelect("#quote-font-select", quoteFont);
  setSlider("#quote-size-slider", quoteSize);
  setText("#quote-size-value", `${quoteSize}%`);
}

// --- Tomorrow / after-tomorrow forecast cards ---

function setForecastDays(tomorrow, after) {
  forecastDays = { tomorrow: Boolean(tomorrow), after: Boolean(after) };
  try {
    localStorage.setItem(forecastStorageKey, JSON.stringify(forecastDays));
  } catch (error) {
    console.error("Couldn't save the forecast preference:", error);
  }
  applyForecastVisibility();
  const tomorrowToggle = document.querySelector("#forecast-tomorrow-toggle");
  const afterToggle = document.querySelector("#forecast-after-toggle");
  if (tomorrowToggle) tomorrowToggle.checked = forecastDays.tomorrow;
  if (afterToggle) afterToggle.checked = forecastDays.after;
}

function applyForecastVisibility() {
  const tomorrowCard = document.querySelector("#weather-bar-tomorrow-card");
  const afterCard = document.querySelector("#weather-bar-after-card");
  const forecastList = document.querySelector("#weather-widget-forecast");
  if (!tomorrowCard || !afterCard || !forecastList) return;
  tomorrowCard.hidden = !forecastDays.tomorrow;
  afterCard.hidden = !forecastDays.after;
  const bothOff = !forecastDays.tomorrow && !forecastDays.after;
  forecastList.hidden = bothOff;
  forecastList.classList.toggle("is-single", !bothOff && forecastDays.tomorrow !== forecastDays.after);
}

// --- Hourly weather and sun times (off by default) ---

function setHourlyWeather(enabled) {
  hourlyWeatherEnabled = Boolean(enabled);
  try {
    localStorage.setItem(hourlyWeatherStorageKey, hourlyWeatherEnabled ? "on" : "off");
  } catch (error) {
    console.error("Couldn't save the hourly weather preference:", error);
  }
  const toggle = document.querySelector("#hourly-weather-toggle");
  if (toggle) toggle.checked = hourlyWeatherEnabled;
  renderWeatherBar();
}

function formatWeatherClock(iso) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  const hour12 = timeFormat === "12h";
  return date.toLocaleTimeString(undefined, { hour: hour12 ? "numeric" : "2-digit", minute: "2-digit", hour12 });
}

/* The two optional lines at the bottom of the weather card: the next hours and
   today's sunrise and sunset. Both disappear when the toggle is off. */
function renderWeatherExtras() {
  const hourlyEl = document.querySelector("#weather-widget-hourly");
  const sunEl = document.querySelector("#weather-widget-sun");
  if (!hourlyEl || !sunEl) return;
  const snapshot = weatherSnapshot;
  const hourly = snapshot && Array.isArray(snapshot.hourly) ? snapshot.hourly : [];
  if (!hourlyWeatherEnabled || !hourly.length) {
    hourlyEl.hidden = true;
    hourlyEl.replaceChildren();
  } else {
    hourlyEl.hidden = false;
    hourlyEl.replaceChildren();
    const unit = snapshot.unit === "f" ? "F" : "C";
    for (const entry of hourly.slice(0, 8)) {
      const symbol = findWeatherSymbol(entry.code) || ["", "?", ""];
      const cell = document.createElement("div");
      cell.className = "weather-hour";
      const time = document.createElement("span");
      time.className = "weather-hour-time";
      time.textContent = formatWeatherClock(entry.time);
      const icon = document.createElement("span");
      icon.className = "weather-hour-icon";
      icon.textContent = symbol[1];
      if (symbol[2] && symbol[2] !== "—") icon.title = symbol[2];
      const temp = document.createElement("span");
      temp.className = "weather-hour-temp";
      temp.textContent = Number.isFinite(entry.temp) ? `${Math.round(entry.temp)}°${unit}` : "—";
      cell.append(time, icon, temp);
      hourlyEl.append(cell);
    }
  }
  const sunrise = snapshot ? formatWeatherClock(snapshot.sunrise) : "";
  const sunset = snapshot ? formatWeatherClock(snapshot.sunset) : "";
  if (!hourlyWeatherEnabled || (!sunrise && !sunset)) {
    sunEl.hidden = true;
    sunEl.textContent = "";
    return;
  }
  sunEl.hidden = false;
  sunEl.textContent = "";
  if (sunrise) {
    const rise = document.createElement("span");
    rise.textContent = `↑ ${sunrise}`;
    sunEl.append(rise);
  }
  if (sunset) {
    const set = document.createElement("span");
    set.textContent = `↓ ${sunset}`;
    sunEl.append(set);
  }
}

// --- Countdown widget ---

const countdownStorageKey = "stillroom-countdown";

function readCountdown() {
  try {
    const parsed = JSON.parse(localStorage.getItem(countdownStorageKey) || "null");
    if (parsed && typeof parsed === "object") {
      return {
        label: typeof parsed.label === "string" ? parsed.label.slice(0, 24) : "",
        date: typeof parsed.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(parsed.date) ? parsed.date : ""
      };
    }
  } catch (error) {
    /* A broken value just means a blank countdown. */
  }
  return { label: "", date: "" };
}

let countdown = readCountdown();

function renderCountdown() {
  const title = document.querySelector("#countdown-title");
  const days = document.querySelector("#countdown-days");
  const caption = document.querySelector("#countdown-caption");
  if (!title || !days || !caption) return;
  title.textContent = countdown.label || "Countdown";
  const target = countdown.date ? new Date(`${countdown.date}T00:00:00`) : null;
  if (!target || Number.isNaN(target.getTime())) {
    days.textContent = "—";
    caption.textContent = "Set a date in Settings → Widgets";
    return;
  }
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const remaining = Math.round((target.getTime() - today.getTime()) / 86400000);
  if (remaining > 0) {
    days.textContent = String(remaining);
    caption.textContent = remaining === 1 ? "day to go" : "days to go";
  } else if (remaining === 0) {
    days.textContent = "0";
    caption.textContent = "That's today";
  } else {
    days.textContent = String(Math.abs(remaining));
    caption.textContent = Math.abs(remaining) === 1 ? "day since" : "days since";
  }
}

function syncCountdownUI() {
  const labelInput = document.querySelector("#countdown-label");
  const dateInput = document.querySelector("#countdown-date");
  if (labelInput && document.activeElement !== labelInput) labelInput.value = countdown.label;
  if (dateInput && document.activeElement !== dateInput) dateInput.value = countdown.date;
  renderCountdown();
}

function setCountdown(next) {
  countdown = {
    label: typeof next.label === "string" ? next.label.slice(0, 24) : countdown.label,
    date: typeof next.date === "string" ? next.date : countdown.date
  };
  try { localStorage.setItem(countdownStorageKey, JSON.stringify(countdown)); } catch (error) {
    console.error("Couldn't save the countdown:", error);
  }
  syncCountdownUI();
}

const countdownLabelInput = document.querySelector("#countdown-label");
const countdownDateInput = document.querySelector("#countdown-date");
if (countdownLabelInput) {
  countdownLabelInput.addEventListener("input", () => {
    if (countdownLabelInput.value === countdown.label) return;
    setCountdown({ ...countdown, label: countdownLabelInput.value });
  });
}
if (countdownDateInput) {
  countdownDateInput.addEventListener("change", () => setCountdown({ ...countdown, date: countdownDateInput.value }));
}
syncCountdownUI();
window.setInterval(renderCountdown, 60 * 1000);

// --- To-do widget ---

/* The list lives in one local key, like the notes pad, so it travels in a
   backup and through the sync folder. The daily reset stamps the day it last
   ran in a key of its own: that stamp describes this profile's clock, not a
   setting, so it stays on the device. */
const todoStorageKey = "stillroom-todo";
const todoResetDayKey = "stillroom-todo-reset-day";
const todoMaxItems = 40;

function readTodo() {
  try {
    const parsed = JSON.parse(localStorage.getItem(todoStorageKey) || "null");
    if (parsed && Array.isArray(parsed.items)) {
      return {
        items: parsed.items
          .filter((item) => item && typeof item.text === "string")
          .slice(0, todoMaxItems)
          .map((item) => ({
            id: typeof item.id === "string" && item.id ? item.id : `task-${Math.random().toString(36).slice(2, 9)}`,
            text: item.text.slice(0, 120),
            done: Boolean(item.done)
          })),
        resetDaily: Boolean(parsed.resetDaily)
      };
    }
  } catch (error) {
    /* A broken value just means an empty list. */
  }
  return { items: [], resetDaily: false };
}

let todoList = readTodo();

function saveTodo() {
  try { localStorage.setItem(todoStorageKey, JSON.stringify(todoList)); } catch (error) {
    console.error("Couldn't save the to-do list:", error);
  }
}

function renderTodo() {
  const list = document.querySelector("#todo-list");
  if (!list) return;
  list.replaceChildren(...todoList.items.map((item) => {
    const row = document.createElement("li");
    row.className = "todo-item";
    row.classList.toggle("is-done", item.done);
    row.dataset.todoId = item.id;
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "todo-check";
    checkbox.checked = item.done;
    checkbox.setAttribute("aria-label", `Done: ${item.text}`);
    const text = document.createElement("span");
    text.className = "todo-text";
    text.textContent = item.text;
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "todo-remove";
    remove.dataset.todoRemove = item.id;
    remove.setAttribute("aria-label", `Remove ${item.text}`);
    remove.textContent = "×";
    row.append(checkbox, text, remove);
    return row;
  }));
  list.hidden = todoList.items.length === 0;
  const empty = document.querySelector("#todo-empty");
  if (empty) empty.hidden = todoList.items.length > 0;
  const count = document.querySelector("#todo-count");
  if (count) {
    const left = todoList.items.filter((item) => !item.done).length;
    count.textContent = `${left} left`;
  }
  syncTodoSettings();
}

/* With the daily reset on, a new day unticks the list once so the checklist is
   ready again. Tasks themselves stay. */
function applyTodoDailyReset() {
  if (!todoList.resetDaily) return;
  const stamp = localDayStamp();
  let applied = "";
  try { applied = localStorage.getItem(todoResetDayKey) || ""; } catch (error) { applied = ""; }
  if (applied === stamp) return;
  try { localStorage.setItem(todoResetDayKey, stamp); } catch (error) {}
  if (!todoList.items.some((item) => item.done)) return;
  todoList.items = todoList.items.map((item) => ({ ...item, done: false }));
  saveTodo();
  renderTodo();
}

function addTodo(text) {
  const clean = String(text || "").replace(/\s+/g, " ").trim().slice(0, 120);
  if (!clean) return;
  if (todoList.items.length >= todoMaxItems) {
    showToast(`The list holds ${todoMaxItems} tasks`);
    return;
  }
  todoList.items.push({
    id: `task-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    text: clean,
    done: false
  });
  saveTodo();
  renderTodo();
}

function setTodoDone(id, done) {
  const item = todoList.items.find((entry) => entry.id === id);
  if (!item || item.done === Boolean(done)) return;
  item.done = Boolean(done);
  saveTodo();
  renderTodo();
}

function removeTodo(id) {
  const next = todoList.items.filter((item) => item.id !== id);
  if (next.length === todoList.items.length) return;
  todoList.items = next;
  saveTodo();
  renderTodo();
}

function clearDoneTodos() {
  const next = todoList.items.filter((item) => !item.done);
  if (next.length === todoList.items.length) {
    showToast("No done tasks to clear");
    return;
  }
  todoList.items = next;
  saveTodo();
  renderTodo();
}

function setTodoDailyReset(enabled) {
  const next = Boolean(enabled);
  /* Switching the reset on is not itself a new day: the ticks stay until
     tomorrow morning, when the first reset runs. */
  if (next && !todoList.resetDaily) {
    try { localStorage.setItem(todoResetDayKey, localDayStamp()); } catch (error) {}
  }
  todoList.resetDaily = next;
  saveTodo();
  syncTodoSettings();
}

function syncTodoSettings() {
  const toggle = document.querySelector("#todo-reset-toggle");
  if (toggle) toggle.checked = todoList.resetDaily;
  const clear = document.querySelector("#todo-clear-done");
  if (clear) clear.disabled = !todoList.items.some((item) => item.done);
}

const todoListElement = document.querySelector("#todo-list");
if (todoListElement) {
  todoListElement.addEventListener("change", (event) => {
    const checkbox = event.target instanceof Element ? event.target.closest(".todo-check") : null;
    const row = checkbox ? checkbox.closest("[data-todo-id]") : null;
    if (row) setTodoDone(row.dataset.todoId, checkbox.checked);
  });
  todoListElement.addEventListener("click", (event) => {
    const button = event.target instanceof Element ? event.target.closest("[data-todo-remove]") : null;
    if (button) removeTodo(button.dataset.todoRemove);
  });
}

const todoForm = document.querySelector("#todo-form");
const todoInput = document.querySelector("#todo-input");
if (todoForm) {
  todoForm.addEventListener("submit", (event) => {
    event.preventDefault();
    addTodo(todoInput ? todoInput.value : "");
    if (todoInput) {
      todoInput.value = "";
      todoInput.focus();
    }
  });
}

document.querySelector("#todo-reset-toggle")?.addEventListener("change", (event) => {
  setTodoDailyReset(event.target.checked);
});
document.querySelector("#todo-clear-done")?.addEventListener("click", clearDoneTodos);

renderTodo();
applyTodoDailyReset();
window.setInterval(applyTodoDailyReset, 60 * 1000);
window.addEventListener("storage", (event) => {
  if (event.key !== todoStorageKey) return;
  todoList = readTodo();
  renderTodo();
});

// --- World clock widget ---

const worldClockStorageKey = "stillroom-world-clock";
const worldClockMinCities = 2;
const worldClockMaxCities = 4;
const worldClockDefaultCities = ["london", "new-york", "tokyo"];
const WORLD_CLOCK_CITIES = [
  { id: "new-york", label: "New York", zone: "America/New_York" },
  { id: "los-angeles", label: "Los Angeles", zone: "America/Los_Angeles" },
  { id: "chicago", label: "Chicago", zone: "America/Chicago" },
  { id: "toronto", label: "Toronto", zone: "America/Toronto" },
  { id: "mexico-city", label: "Mexico City", zone: "America/Mexico_City" },
  { id: "sao-paulo", label: "São Paulo", zone: "America/Sao_Paulo" },
  { id: "london", label: "London", zone: "Europe/London" },
  { id: "paris", label: "Paris", zone: "Europe/Paris" },
  { id: "berlin", label: "Berlin", zone: "Europe/Berlin" },
  { id: "madrid", label: "Madrid", zone: "Europe/Madrid" },
  { id: "rome", label: "Rome", zone: "Europe/Rome" },
  { id: "istanbul", label: "Istanbul", zone: "Europe/Istanbul" },
  { id: "dubai", label: "Dubai", zone: "Asia/Dubai" },
  { id: "mumbai", label: "Mumbai", zone: "Asia/Kolkata" },
  { id: "singapore", label: "Singapore", zone: "Asia/Singapore" },
  { id: "hong-kong", label: "Hong Kong", zone: "Asia/Hong_Kong" },
  { id: "seoul", label: "Seoul", zone: "Asia/Seoul" },
  { id: "tokyo", label: "Tokyo", zone: "Asia/Tokyo" },
  { id: "sydney", label: "Sydney", zone: "Australia/Sydney" },
  { id: "auckland", label: "Auckland", zone: "Pacific/Auckland" },
  { id: "cape-town", label: "Cape Town", zone: "Africa/Johannesburg" }
];

function readWorldClock() {
  try {
    const parsed = JSON.parse(localStorage.getItem(worldClockStorageKey) || "null");
    if (Array.isArray(parsed)) {
      const unique = [...new Set(parsed.filter((id) => WORLD_CLOCK_CITIES.some((city) => city.id === id)))]
        .slice(0, worldClockMaxCities);
      if (unique.length >= worldClockMinCities) return unique;
    }
  } catch (error) {
    /* Fall back to the default cities. */
  }
  return [...worldClockDefaultCities];
}

let worldClockCities = readWorldClock();

function saveWorldClock() {
  try {
    localStorage.setItem(worldClockStorageKey, JSON.stringify(worldClockCities));
  } catch (error) {
    console.error("Couldn't save the world clock cities:", error);
  }
}

/* Each city reads its own zone, in the same 12h/24h shape as the main clock. */
function worldClockTime(zone) {
  try {
    return new Intl.DateTimeFormat(undefined, {
      timeZone: zone,
      hour: "2-digit",
      minute: "2-digit",
      hour12: timeFormat === "12h"
    }).format(new Date());
  } catch (error) {
    return "—";
  }
}

function renderWorldClock() {
  const body = document.querySelector("#world-clock-body");
  if (!body) return;
  body.replaceChildren(...worldClockCities.map((id) => {
    const city = WORLD_CLOCK_CITIES.find((entry) => entry.id === id);
    const row = document.createElement("div");
    row.className = "world-clock-row";
    const name = document.createElement("span");
    name.className = "world-clock-city";
    name.textContent = city ? city.label : id;
    const time = document.createElement("span");
    time.className = "world-clock-time";
    time.textContent = city ? worldClockTime(city.zone) : "—";
    row.append(name, time);
    return row;
  }));
}

function syncWorldClockSettings() {
  const host = document.querySelector("#world-clock-cities");
  if (!host) return;
  host.replaceChildren(...worldClockCities.map((id, index) => {
    const row = document.createElement("div");
    row.className = "world-clock-editor-row";
    const select = document.createElement("select");
    select.dataset.worldClockIndex = String(index);
    select.setAttribute("aria-label", "World clock city");
    for (const city of WORLD_CLOCK_CITIES) {
      const option = document.createElement("option");
      option.value = city.id;
      option.textContent = city.label;
      option.disabled = city.id !== id && worldClockCities.includes(city.id);
      select.append(option);
    }
    select.value = id;
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "option-setting-button";
    remove.dataset.worldClockRemove = String(index);
    remove.textContent = "Remove";
    remove.disabled = worldClockCities.length <= worldClockMinCities;
    if (remove.disabled) remove.title = "The card keeps at least two cities";
    row.append(select, remove);
    return row;
  }));
  const add = document.querySelector("#world-clock-add");
  if (add) add.disabled = worldClockCities.length >= worldClockMaxCities;
}

function setWorldClockCity(index, id) {
  if (!WORLD_CLOCK_CITIES.some((city) => city.id === id)) return;
  if (worldClockCities.includes(id)) return;
  worldClockCities[index] = id;
  saveWorldClock();
  renderWorldClock();
  syncWorldClockSettings();
}

function addWorldClockCity() {
  if (worldClockCities.length >= worldClockMaxCities) {
    showToast(`The card holds ${worldClockMaxCities} cities`);
    return;
  }
  const next = WORLD_CLOCK_CITIES.find((city) => !worldClockCities.includes(city.id));
  if (!next) return;
  worldClockCities = [...worldClockCities, next.id];
  saveWorldClock();
  renderWorldClock();
  syncWorldClockSettings();
}

function removeWorldClockCity(index) {
  if (worldClockCities.length <= worldClockMinCities) {
    showToast("The card keeps at least two cities");
    return;
  }
  worldClockCities = worldClockCities.filter((_, position) => position !== index);
  saveWorldClock();
  renderWorldClock();
  syncWorldClockSettings();
}

const worldClockEditor = document.querySelector("#world-clock-cities");
if (worldClockEditor) {
  worldClockEditor.addEventListener("change", (event) => {
    const select = event.target instanceof Element ? event.target.closest("[data-world-clock-index]") : null;
    if (select) setWorldClockCity(Number(select.dataset.worldClockIndex), select.value);
  });
  worldClockEditor.addEventListener("click", (event) => {
    const button = event.target instanceof Element ? event.target.closest("[data-world-clock-remove]") : null;
    if (button) removeWorldClockCity(Number(button.dataset.worldClockRemove));
  });
}
document.querySelector("#world-clock-add")?.addEventListener("click", addWorldClockCity);

renderWorldClock();
syncWorldClockSettings();
window.setInterval(renderWorldClock, 10 * 1000);
window.addEventListener("storage", (event) => {
  if (event.key !== worldClockStorageKey) return;
  worldClockCities = readWorldClock();
  renderWorldClock();
  syncWorldClockSettings();
});

// --- Most visited & bookmarks widget ---

const recentSourceKey = "stillroom-recent-source";
const recentFolderKey = "stillroom-recent-folder";
const recentMaxTiles = 8;
let recentSource = "top";
let recentFolderId = "";
let recentFoldersLoaded = false;
try {
  recentSource = localStorage.getItem(recentSourceKey) === "bookmark" ? "bookmark" : "top";
  recentFolderId = localStorage.getItem(recentFolderKey) || "";
} catch (error) {
  /* The defaults are fine. */
}

function chromeArea(name) {
  return typeof chrome !== "undefined" && chrome[name] ? chrome[name] : null;
}

/* The tiles are the quick access bar's own anchors, so a site looks the same
   here: its favicon, or its initial until the picture arrives. */
async function loadRecentLinks() {
  if (recentSource === "bookmark") {
    const bookmarks = chromeArea("bookmarks");
    if (!bookmarks || typeof bookmarks.getChildren !== "function") {
      return { links: [], note: "Reload the extension to let it read your bookmarks." };
    }
    try {
      const children = await bookmarks.getChildren(recentFolderId || "1");
      return {
        links: children
          .filter((node) => node && node.url)
          .slice(0, recentMaxTiles)
          .map((node) => ({ key: `recent-bm-${node.id}`, label: node.title || "", url: node.url }))
      };
    } catch (error) {
      return { links: [], note: "That folder could not be read." };
    }
  }
  const topSites = chromeArea("topSites");
  if (!topSites || typeof topSites.get !== "function") {
    return { links: [], note: "Reload the extension to let it read your most visited sites." };
  }
  try {
    const sites = await topSites.get();
    return {
      links: sites
        .slice(0, recentMaxTiles)
        .map((site, index) => ({ key: `recent-top-${index}`, label: site.title || "", url: site.url }))
    };
  } catch (error) {
    return { links: [], note: "Chrome has no top sites for this profile yet." };
  }
}

let recentRenderToken = 0;

async function renderRecent() {
  const tiles = document.querySelector("#recent-tiles");
  if (!tiles) return;
  const token = ++recentRenderToken;
  const { links, note } = await loadRecentLinks();
  if (token !== recentRenderToken) return;
  tiles.replaceChildren(...links.map((link) => quickLinkAnchor(link)));
  tiles.hidden = links.length === 0;
  const empty = document.querySelector("#recent-empty");
  if (empty) {
    empty.textContent = note || (recentSource === "bookmark" ? "That folder has no bookmarks yet." : "Nothing to show yet.");
    empty.hidden = links.length > 0;
  }
  const title = document.querySelector("#recent-title");
  if (title) title.textContent = recentSource === "bookmark" ? "Bookmarks" : "Most visited";
}

/* Every folder in the bookmark tree, named by its path so two "Work" folders
   can still be told apart. */
async function fillRecentFolderOptions() {
  const select = document.querySelector("#recent-folder");
  if (!select) return;
  const bookmarks = chromeArea("bookmarks");
  const folders = [];
  if (bookmarks && typeof bookmarks.getTree === "function") {
    try {
      const tree = await bookmarks.getTree();
      const walk = (nodes, trail) => {
        for (const node of nodes || []) {
          /* Leaf bookmarks are not folders; an empty folder still is, so it can
             be picked and filled later. */
          if (!node || node.url) continue;
          const label = (node.title || "").trim();
          const path = label ? [...trail, label] : trail;
          if (label) folders.push({ id: node.id, label: path.join(" / ") });
          walk(Array.isArray(node.children) ? node.children : [], path);
        }
      };
      walk(tree, []);
    } catch (error) {
      /* Leave the select with whatever it had. */
    }
  }
  if (!folders.length) {
    select.replaceChildren();
    select.disabled = true;
    return;
  }
  select.disabled = false;
  select.replaceChildren(...folders.map((folder) => {
    const option = document.createElement("option");
    option.value = folder.id;
    option.textContent = folder.label;
    return option;
  }));
  if (folders.some((folder) => folder.id === recentFolderId)) select.value = recentFolderId;
  else {
    recentFolderId = select.value;
    try { localStorage.setItem(recentFolderKey, recentFolderId); } catch (error) {}
  }
  recentFoldersLoaded = true;
}

function syncRecentSettings() {
  const source = document.querySelector("#recent-source");
  if (source) source.value = recentSource;
  const row = document.querySelector("#recent-folder-row");
  if (row) row.hidden = recentSource !== "bookmark";
  if (recentSource === "bookmark" && !recentFoldersLoaded) fillRecentFolderOptions();
}

const recentSourceSelect = document.querySelector("#recent-source");
if (recentSourceSelect) {
  recentSourceSelect.addEventListener("change", () => {
    recentSource = recentSourceSelect.value === "bookmark" ? "bookmark" : "top";
    try { localStorage.setItem(recentSourceKey, recentSource); } catch (error) {}
    syncRecentSettings();
    renderRecent();
  });
}

const recentFolderSelect = document.querySelector("#recent-folder");
if (recentFolderSelect) {
  recentFolderSelect.addEventListener("change", () => {
    recentFolderId = recentFolderSelect.value;
    try { localStorage.setItem(recentFolderKey, recentFolderId); } catch (error) {}
    renderRecent();
  });
}

renderRecent();
syncRecentSettings();
window.setInterval(() => {
  if (document.visibilityState === "hidden") return;
  if (!widgetState || !widgetState.recent || !widgetState.recent.visible) return;
  renderRecent();
}, 5 * 60 * 1000);
window.addEventListener("storage", (event) => {
  if (event.key !== recentSourceKey && event.key !== recentFolderKey) return;
  try {
    recentSource = localStorage.getItem(recentSourceKey) === "bookmark" ? "bookmark" : "top";
    recentFolderId = localStorage.getItem(recentFolderKey) || "";
  } catch (error) {}
  syncRecentSettings();
  renderRecent();
});

// --- Orientation used for photo widgets added later (never existing ones) ---

/* Orientation is per widget and applies live: flipping the buttons in a
   photo/video dropdown turns that widget right away — even with a picture
   already inside — by swapping its sides so it keeps the same footprint. */
function setMediaOrientation(id, orientation) {
  const state = widgetState && widgetState[id];
  if (!state || !isMediaWidgetId(id)) return;
  const next = orientation === "landscape" ? "landscape" : "portrait";
  if (state.orientation !== next) {
    const width = state.w;
    state.w = state.h;
    state.h = width;
    state.orientation = next;
    const element = widgetElements[id];
    if (element) element.classList.toggle("is-landscape", next === "landscape");
    saveWidgetState();
    applyWidgetPositions();
    const def = widgetDefs[id];
    showToast(`${def ? def.label : "Widget"} switched to ${next}`);
  }
  syncMediaOrientationUI();
}

function syncMediaOrientationUI() {
  document.querySelectorAll("[data-media-orientation]").forEach((button) => {
    const state = widgetState && widgetState[button.dataset.mediaOrientation];
    button.classList.toggle("is-active", Boolean(state) && state.orientation === button.dataset.orientation);
  });
}

/* A photo/video widget can be renamed; the new name shows in its settings
   row and in every toast that mentions it. Empty goes back to the default. */
function setMediaWidgetName(id, value) {
  const state = widgetState && widgetState[id];
  if (!state || !isMediaWidgetId(id)) return;
  const clean = String(value || "").replace(/\s+/g, " ").trim().slice(0, 24);
  state.name = clean;
  const def = widgetDefs[id];
  const label = clean || defaultMediaLabel(id);
  if (def) def.label = label;
  const element = widgetElements[id];
  if (element) element.setAttribute("aria-label", `${mediaWidgetKind(id) === "video" ? "Video" : "Photo"} widget — ${label}`);
  const row = document.querySelector(`[data-widget-item="${id}"]`);
  if (row) {
    const strong = row.querySelector(".widget-setting-copy strong");
    if (strong) strong.textContent = label;
    const toggle = row.querySelector("[data-widget-toggle]");
    if (toggle) toggle.setAttribute("aria-label", `Show ${label}`);
    const triangle = row.querySelector("[data-widget-triangle]");
    if (triangle) triangle.setAttribute("aria-label", `${label} settings`);
  }
  saveWidgetState();
}

// --- Popup after right-click → Edit (Apply / Remove + transparency / blur) ---

let editPopupWidgetId = null;

function widgetHasAppearance(id) {
  return id === "weather-bar" || id === "search" || id === "shortcuts" || isMediaWidgetId(id);
}

function openWidgetEditPopup(id, x, y) {
  const popup = document.querySelector("#widget-edit-popup");
  const state = widgetState && widgetState[id];
  if (!popup || !state) return;
  editPopupWidgetId = id;
  const hasAppearance = widgetHasAppearance(id);
  popup.querySelectorAll("[data-popup-appearance]").forEach((row) => { row.hidden = !hasAppearance; });
  if (hasAppearance) {
    const transparency = Math.round(state.transparency || 0);
    const blur = Math.round(Number.isFinite(state.blur) ? state.blur : 50);
    const transparencyRange = document.querySelector("#edit-popup-transparency");
    const blurRange = document.querySelector("#edit-popup-blur");
    if (transparencyRange) transparencyRange.value = String(transparency);
    if (blurRange) blurRange.value = String(blur);
    const transparencyOutput = document.querySelector("#edit-popup-transparency-value");
    const blurOutput = document.querySelector("#edit-popup-blur-value");
    if (transparencyOutput) transparencyOutput.textContent = `${transparency}%`;
    if (blurOutput) blurOutput.textContent = `${blur}%`;
  }
  popup.hidden = false;
  const rect = popup.getBoundingClientRect();
  const left = clampVal(Number(x) || 0, 8, window.innerWidth - rect.width - 8);
  const top = clampVal(Number(y) || 0, 8, window.innerHeight - rect.height - 8);
  popup.style.left = `${Math.round(left)}px`;
  popup.style.top = `${Math.round(top)}px`;
}

function closeWidgetEditPopup() {
  const popup = document.querySelector("#widget-edit-popup");
  if (popup) popup.hidden = true;
  editPopupWidgetId = null;
}

/* ======================================================================
   Photo & video widgets — created on demand, media kept in IndexedDB
   ====================================================================== */

const photoImageCache = new Map();
const mediaObjectUrls = new Map();
let pendingPhotoPickerId = null;

function readStoredWidgetState() {
  try {
    return JSON.parse(localStorage.getItem(widgetStorageKey) || "null");
  } catch (error) {
    console.error("Couldn't read widget settings:", error);
    return null;
  }
}

function mountMediaWidget(id, stored) {
  const layer = document.querySelector("#widget-layer");
  if (!layer || widgetElements[id]) return widgetElements[id] || null;
  const saved = stored && typeof stored === "object" ? stored[id] : null;
  // New widgets start portrait; stored ones keep their own orientation.
  const orientation = saved && (saved.orientation === "landscape" || saved.orientation === "portrait")
    ? saved.orientation
    : "portrait";
  const kind = mediaWidgetKind(id);
  const noun = kind === "video" ? "Video" : "Photo";

  const element = document.createElement("section");
  element.id = `widget-${id}`;
  element.className = `app-widget media-widget ${kind}-widget`;
  if (orientation === "landscape") element.classList.add("is-landscape");
  element.dataset.widget = id;
  element.setAttribute("aria-label", `${noun} widget ${mediaWidgetNumber(id)}`);
  const mediaMarkup = kind === "video"
    ? `<img class="media-widget-image" alt=""><video class="media-widget-video" autoplay loop muted playsinline></video>`
    : `<img class="media-widget-image" alt="">`;
  const changeIcon = kind === "video"
    ? `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="6.5" width="12.5" height="11" rx="2"/><path d="m15.5 10.5 5.5-3v9l-5.5-3"/></svg>`
    : `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="6.5" width="18" height="13" rx="2"/><circle cx="12" cy="13" r="3.2"/><path d="M8.5 6.5 9.7 4.5h4.6l1.2 2"/></svg>`;
  element.innerHTML = `
    <div class="media-widget-frame">
      ${mediaMarkup}
      <button class="media-widget-add" type="button" title="Upload ${kind === 'video' ? 'a video' : 'a photo'}" aria-label="Upload ${kind === 'video' ? 'a video' : 'a photo'}">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
      </button>
      <button class="media-widget-change" type="button" title="Change ${kind}" aria-label="Change ${kind}">
        ${changeIcon}
      </button>
    </div>`;
  element.insertAdjacentHTML("afterbegin", WIDGET_CHROME_MARKUP);
  layer.appendChild(element);
  widgetElements[id] = element;

  element.querySelector(".media-widget-add").addEventListener("click", (event) => {
    event.stopPropagation();
    openMediaPicker(id);
  });
  element.querySelector(".media-widget-change").addEventListener("click", (event) => {
    event.stopPropagation();
    openMediaPicker(id);
  });
  return element;
}

/* Measure just this widget — the full capture pass only runs on first load. */
function captureMediaNatural(id) {
  const element = widgetElements[id];
  if (!element) return;
  const boundary = document.querySelector(".new-tab");
  const base = boundary ? boundary.getBoundingClientRect() : { left: 0, top: 0 };
  const rect = element.getBoundingClientRect();
  widgetNatural[id] = {
    x: rect.left - base.left,
    y: rect.top - base.top,
    w: rect.width || element.offsetWidth,
    h: rect.height || element.offsetHeight,
    scale: 1,
    textAlign: "left"
  };
}

function createMediaSettingsRow(id) {
  if (document.querySelector(`[data-widget-item="${id}"]`)) return;
  const kind = mediaWidgetKind(id);
  const number = mediaWidgetNumber(id);
  const noun = kind === "video" ? "Video" : "Photo";
  const row = document.createElement("div");
  row.className = "widget-setting-item";
  row.dataset.widgetItem = id;
  row.innerHTML = `
    <div class="widget-setting-head">
      <button class="widget-setting-triangle" type="button" data-widget-triangle="${id}" aria-expanded="false" aria-label="${noun} ${number} settings" hidden>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>
      </button>
      <div class="widget-setting-copy">
        <strong>${noun} ${number}</strong>
        <p>${kind === "video" ? "A video of your choice, movable like every other widget." : "A photo of your choice, movable like every other widget."}</p>
      </div>
      <label class="toggle-switch">
        <input type="checkbox" role="switch" data-widget-toggle="${id}" aria-label="Show ${noun.toLowerCase()} ${number}">
      </label>
    </div>
    <div class="widget-setting-dropdown" data-widget-dropdown="${id}" hidden>
      <label class="widget-text-row" for="${id}-name">
        <span>Name</span>
        <input type="text" id="${id}-name" maxlength="24" placeholder="${noun} ${number}" data-media-name="${id}" autocomplete="off">
      </label>
      <label class="widget-transparency-row" for="${id}-transparency">
        <span>Transparency</span>
        <input type="range" id="${id}-transparency" min="0" max="100" step="5" value="0" data-widget-transparency="${id}">
        <output id="${id}-transparency-value" for="${id}-transparency">0%</output>
      </label>
      <label class="widget-transparency-row" for="${id}-blur">
        <span>Blur</span>
        <input type="range" id="${id}-blur" min="0" max="100" step="5" value="50" data-widget-blur="${id}">
        <output id="${id}-blur-value" for="${id}-blur">50%</output>
      </label>
      <div class="widget-transparency-row widget-text-color-row">
        <span>Widget colour</span>
        <input id="${id}-widget-color" type="color" value="#ffffff" data-widget-color="${id}" aria-label="${noun} ${number} colour">
        <button class="option-setting-button" type="button" data-widget-color-reset="${id}">Reset</button>
      </div>
      <div class="widget-option-row">
        <span>Orientation</span>
        <span class="widget-segmented" role="group" aria-label="Orientation for this widget">
          <button type="button" class="option-setting-button" data-media-orientation="${id}" data-orientation="portrait">Portrait</button>
          <button type="button" class="option-setting-button" data-media-orientation="${id}" data-orientation="landscape">Landscape</button>
        </span>
      </div>
      <p class="widget-dropdown-note">Orientation changes this widget right away — even with a ${kind === "video" ? "video" : "picture"} inside it.</p>
      <div class="widget-option-row">
        <span>${noun}</span>
        <span class="widget-option-actions">
          <button type="button" class="option-setting-button" data-media-upload="${id}">Upload</button>
          <button type="button" class="option-setting-button is-danger" data-media-clear="${id}">Delete ${kind}</button>
        </span>
      </div>
      <div class="widget-option-row">
        <span>Remove widget</span>
        <button type="button" class="option-setting-button is-danger" data-media-delete="${id}">Delete</button>
      </div>
    </div>`;
  /* The widget is not its own row in the list — it lives inside the dropdown
     of its "Add photo/video widget" setting, right under the Add button. */
  const list = document.querySelector(`[data-media-list="${kind}"]`);
  if (!list) return;
  list.appendChild(row);
  row.scrollIntoView({ block: "nearest" });
  injectWidgetResetButtons();
}

/* Blob-backed media (uploaded videos) needs an object URL, one per widget,
   reused until the media itself is replaced. */
function mediaDisplayUrl(id, src) {
  if (typeof src === "string") return src;
  const existing = mediaObjectUrls.get(id);
  if (existing) return existing;
  const url = URL.createObjectURL(src);
  mediaObjectUrls.set(id, url);
  return url;
}

function releaseMediaObjectUrl(id) {
  const url = mediaObjectUrls.get(id);
  if (url) {
    URL.revokeObjectURL(url);
    mediaObjectUrls.delete(id);
  }
}

/* A video widget follows the performance profile too: on High it loops, on Low
   it holds a single decoded frame so the widget still shows its picture. */
function settleMediaVideoPlayback(video) {
  if (!video) return;
  if (performanceFeature("videoWidgets")) {
    video.autoplay = true;
    video.loop = true;
    if (widgetVideoShouldHold(video)) video.pause();
    else video.play().catch(() => {});
    return;
  }
  video.autoplay = false;
  video.pause();
  const seek = () => {
    try { video.currentTime = Math.min(0.2, (video.duration || 0) / 2 || 0.2); } catch (error) { /* not ready */ }
  };
  if (video.readyState >= 1) seek();
  else video.addEventListener("loadedmetadata", seek, { once: true });
}

function renderMediaWidget(id) {
  const element = widgetElements[id];
  const state = widgetState && widgetState[id];
  if (!element || !state) return;
  const has = isVideoWidgetId(id) ? Boolean(state.hasVideo) : Boolean(state.hasPhoto);
  element.classList.toggle("has-media", has);
  const video = element.querySelector(".media-widget-video");
  const image = element.querySelector(".media-widget-image");
  if (!video && !image) return;

  const clear = () => {
    element.classList.remove("is-still");
    if (video) {
      video.removeAttribute("src");
      try { video.load(); } catch (error) { /* nothing to unload */ }
    }
    if (image) image.removeAttribute("src");
  };

  /* A video widget can also hold a GIF. It is drawn as a still picture then:
     a <video> element has no frame to show for it. A photo widget only ever
     has an <img>, so a normal picture is painted there. */
  const paint = (src) => {
    const still = isGifSource(src);
    element.classList.toggle("is-still", still);
    const url = mediaDisplayUrl(id, src);
    if (still || !video) {
      if (video) {
        video.removeAttribute("src");
        try { video.load(); } catch (error) { /* nothing to unload */ }
      }
      if (image) image.src = url;
      return;
    }
    if (image) image.removeAttribute("src");
    video.src = url;
    settleMediaVideoPlayback(video);
  };

  if (!has) {
    releaseMediaObjectUrl(id);
    clear();
    return;
  }
  const cached = photoImageCache.get(id);
  if (cached) {
    paint(cached);
    return;
  }
  clear();
  readPhotoImage(id)
    .then((src) => {
      if (!src || !element.isConnected) return;
      photoImageCache.set(id, src);
      const stateNow = widgetState[id];
      const stillHas = isVideoWidgetId(id) ? stateNow.hasVideo : stateNow.hasPhoto;
      if (stillHas) paint(src);
    })
    .catch((error) => console.error(`Couldn't load the ${mediaWidgetKind(id)}:`, error));
}

// --- photo images live in IndexedDB so localStorage never fills up ---

function withPhotoImageStore(mode, run) {
  return wallpaperDatabase.then((database) => new Promise((resolve, reject) => {
    const transaction = database.transaction(["photo-images"], mode);
    const store = transaction.objectStore("photo-images");
    let request;
    try {
      request = run(store);
    } catch (error) {
      reject(error);
      return;
    }
    transaction.oncomplete = () => resolve(request && request.result !== undefined ? request.result : undefined);
    transaction.onerror = () => reject(transaction.error || new Error("Couldn't use photo storage."));
    transaction.onabort = () => reject(transaction.error || new Error("Photo storage was aborted."));
  }));
}

function writePhotoImage(id, data) {
  backupWidgetMediaMeasurement = null;
  return withPhotoImageStore("readwrite", (store) => store.put({ id, data }));
}

function deletePhotoImage(id) {
  photoImageCache.delete(id);
  backupWidgetMediaMeasurement = null;
  return withPhotoImageStore("readwrite", (store) => store.delete(id));
}

function readPhotoImage(id) {
  if (photoImageCache.has(id)) return Promise.resolve(photoImageCache.get(id));
  return withPhotoImageStore("readonly", (store) => store.get(id)).then((record) => {
    const src = record && record.data ? record.data : null;
    if (src) photoImageCache.set(id, src);
    return src;
  });
}

// --- choose a photo: stored wallpapers or your device ---

function wallpaperFileUrl(wallpaper) {
  if (!wallpaper || wallpaper.type === "video") return "";
  if (wallpaper.isBuiltin) return wallpaper.imageUrl || "";
  if (!wallpaper.dataUrl) return "";
  return wallpaper.dataUrl.startsWith("data:") ? wallpaper.dataUrl : `data:image/png;base64,${wallpaper.dataUrl}`;
}

function openMediaPicker(id) {
  if (!isMediaWidgetId(id)) return;
  pendingPhotoPickerId = id;
  const kind = mediaWidgetKind(id);
  const fileInput = document.querySelector("#widget-photo-file");
  if (fileInput) fileInput.accept = kind === "video" ? "video/*,image/gif,.gif" : "image/*,.gif";
  const picker = document.querySelector("#widget-photo-picker");
  if (picker && !picker.open) picker.showModal();
  showMediaPickerSources();
}

function closeMediaPicker() {
  const picker = document.querySelector("#widget-photo-picker");
  if (picker && picker.open) picker.close();
  pendingPhotoPickerId = null;
}

function showMediaPickerSources() {
  const kind = pendingPhotoPickerId ? mediaWidgetKind(pendingPhotoPickerId) : "photo";
  const sources = document.querySelector("#widget-photo-picker-sources");
  const grid = document.querySelector("#widget-photo-picker-grid");
  const empty = document.querySelector("#widget-photo-picker-empty");
  const back = document.querySelector("#widget-photo-picker-back");
  const title = document.querySelector("#widget-photo-picker-title");
  if (sources) sources.hidden = false;
  if (grid) { grid.hidden = true; grid.replaceChildren(); grid.className = "widget-photo-picker-grid"; }
  if (empty) { empty.hidden = true; empty.textContent = "No stored wallpapers yet."; }
  if (back) back.hidden = true;
  if (title) title.textContent = `Choose a ${kind}`;
}

function showStoredWallpapers() {
  const kind = pendingPhotoPickerId ? mediaWidgetKind(pendingPhotoPickerId) : "photo";
  const sources = document.querySelector("#widget-photo-picker-sources");
  const grid = document.querySelector("#widget-photo-picker-grid");
  const empty = document.querySelector("#widget-photo-picker-empty");
  const back = document.querySelector("#widget-photo-picker-back");
  const title = document.querySelector("#widget-photo-picker-title");
  if (sources) sources.hidden = true;
  if (back) back.hidden = false;
  if (title) title.textContent = kind === "video" ? "Stored videos" : "Stored wallpapers";
  if (empty) empty.hidden = true;
  if (!grid) return;
  grid.replaceChildren();
  grid.className = "widget-photo-picker-groups";
  grid.hidden = false;

  /* Two shelves: the wallpapers that ship with the extension ("system") and
     the ones the user saved themselves ("yours"). */
  const systemItems = kind === "video"
    ? []
    : systemWallpaperOrder
        .map((id) => systemWallpaperPresets.find((preset) => preset.id === id))
        .filter(Boolean);
  const userItems = (savedWallpapers || []).filter((wallpaper) => {
    if (!wallpaper || wallpaper.isBuiltin) return false;
    // A GIF is a picture, but a video widget can hold one too (as a still).
    if (kind === "video") return wallpaper.type === "video" || isGifSource(wallpaperFileUrl(wallpaper));
    return wallpaper.type !== "video";
  });

  const sections = [
    {
      title: kind === "video" ? "System videos" : "System wallpapers",
      emptyText: kind === "video" ? "No system videos yet." : "No system wallpapers yet.",
      items: systemItems
    },
    {
      title: kind === "video" ? "Your videos" : "Your wallpapers",
      emptyText: kind === "video" ? "No videos you saved yet." : "No wallpapers you saved yet.",
      items: userItems
    }
  ];

  sections.forEach((section) => {
    const wrap = document.createElement("div");
    wrap.className = "widget-photo-picker-group";
    const heading = document.createElement("strong");
    heading.className = "widget-photo-picker-group-title";
    heading.textContent = section.title;
    wrap.appendChild(heading);

    if (section.items.length === 0) {
      const note = document.createElement("p");
      note.className = "wallpaper-empty widget-photo-empty";
      note.textContent = section.emptyText;
      wrap.appendChild(note);
    } else {
      const sectionGrid = document.createElement("div");
      sectionGrid.className = "widget-photo-picker-grid";
      section.items.forEach((wallpaper) => {
        const src = kind === "video" ? (wallpaper.dataUrl || wallpaper.imageUrl || "") : wallpaperFileUrl(wallpaper);
        if (!src) return;
        const gif = isGifSource(src);
        const button = document.createElement("button");
        button.type = "button";
        button.className = "widget-photo-picker-item";
        const name = wallpaper.name || "Stored wallpaper";
        button.title = name;
        button.setAttribute("aria-label", `Use ${name} as the ${kind}`);
        if (gif) {
          /* A still first frame, like the video tiles. */
          const image = document.createElement("img");
          image.alt = "";
          image.loading = "lazy";
          gifStillFrame(src).then((still) => {
            if (image.isConnected) image.src = still || src;
          });
          button.appendChild(image);
        } else if (kind === "video") {
          /* A still frame, exactly like a GIF tile: a <video> sitting on its
             first frame is usually black. */
          const image = document.createElement("img");
          image.alt = "";
          button.appendChild(image);
          const poster = videoCardPosterCache.get(wallpaper.id) || "";
          if (poster) {
            image.src = poster;
          } else {
            videoStillFrame(src).then((still) => {
              if (!still || !image.isConnected) return;
              videoCardPosterCache.set(wallpaper.id, still);
              image.src = still;
            });
          }
        } else {
          const image = document.createElement("img");
          image.alt = "";
          image.loading = "lazy";
          image.src = src;
          button.appendChild(image);
        }
        button.addEventListener("click", () => useMediaSource(src));
        sectionGrid.appendChild(button);
      });
      wrap.appendChild(sectionGrid);
    }
    grid.appendChild(wrap);
  });
}

function useMediaSource(src) {
  const id = pendingPhotoPickerId;
  if (!id || !src || !widgetState || !widgetState[id]) return;
  const kind = mediaWidgetKind(id);
  closeMediaPicker();
  releaseMediaObjectUrl(id); // the old object URL (if any) is being replaced
  writePhotoImage(id, src)
    .then(() => {
      photoImageCache.set(id, src);
      if (kind === "video") widgetState[id].hasVideo = true;
      else widgetState[id].hasPhoto = true;
      saveWidgetState();
      renderMediaWidget(id);
      syncWidgetsSettingsUI();
      const def = widgetDefs[id];
      showToast(`${def ? def.label : "Widget"} updated`);
    })
    .catch((error) => {
      console.error(`Couldn't save the ${kind}:`, error);
      showToast(`Couldn't save the ${kind}`);
    });
}

/* Uploaded pictures are shrunk to 1600px and re-encoded as JPEG: a full-size
   phone photo would otherwise bloat storage for no visible benefit. */
function scaleImageToDataUrl(file, maxSize = 1600) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(reader.error || new Error("Couldn't read the file."));
    reader.onload = () => {
      const image = new Image();
      image.onerror = () => reject(new Error("That file doesn't look like an image."));
      image.onload = () => {
        try {
          const naturalWidth = image.width || 1;
          const naturalHeight = image.height || 1;
          const scale = Math.min(1, maxSize / Math.max(naturalWidth, naturalHeight));
          const width = Math.max(1, Math.round(naturalWidth * scale));
          const height = Math.max(1, Math.round(naturalHeight * scale));
          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;
          const context = canvas.getContext("2d");
          context.fillStyle = "#ffffff";
          context.fillRect(0, 0, width, height);
          context.drawImage(image, 0, 0, width, height);
          resolve(canvas.toDataURL("image/jpeg", 0.86));
        } catch (error) {
          reject(error);
        }
      };
      image.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

// --- add / delete photo & video widget instances ---

function addMediaWidget(kind) {
  if (!widgetState) return;
  const prefix = kind === "video" ? VIDEO_WIDGET_PREFIX : PHOTO_WIDGET_PREFIX;
  const belongs = kind === "video" ? isVideoWidgetId : isPhotoWidgetId;
  const numbers = Object.keys(widgetState)
    .filter(belongs)
    .map(mediaWidgetNumber);
  const nextNumber = (numbers.length ? Math.max(...numbers) : 0) + 1;
  const id = `${prefix}${nextNumber}`;
  const noun = kind === "video" ? "Video" : "Photo";

  const element = mountMediaWidget(id, null);
  if (!element) return;
  rebuildWidgetRegistry([id]);
  captureMediaNatural(id);
  const defaults = widgetDefaults();
  if (defaults[id]) widgetState[id] = defaults[id];
  // A new widget joins the stack at the top: once anything has been sent to
  // the front or back the rest carry small numbers, and a plain 0 would leave
  // the newcomer buried underneath them. The renumber keeps it bounded.
  setWidgetStacking(id, "front", false);
  createMediaSettingsRow(id);
  saveWidgetState();
  applyWidgetPositions();
  wireWidgetChrome(id);
  wireWidgetSettingsControls();
  syncWidgetsSettingsUI();
  showToast(`${noun} ${nextNumber} added — press the + on it to choose ${kind === "video" ? "a video" : "a picture"}`);
}

async function deleteMediaWidget(id) {
  if (!isMediaWidgetId(id) || !widgetState || !widgetState[id]) return;
  await captureUndoState({
    label: `Removed a ${mediaWidgetKind(id)} widget`,
    stores: [{ store: "photo-images", ids: [id] }]
  });
  if (widgetEdit) finishWidgetEdit(true);
  delete widgetState[id];
  rebuildWidgetRegistry();
  const element = widgetElements[id];
  if (element) element.remove();
  delete widgetElements[id];
  delete widgetNatural[id];
  const row = document.querySelector(`[data-widget-item="${id}"]`);
  if (row) row.remove();
  releaseMediaObjectUrl(id);
  deletePhotoImage(id).catch((error) => console.error(`Couldn't delete the ${mediaWidgetKind(id)}:`, error));
  saveWidgetState();
  applyWidgetPositions();
  syncWidgetsSettingsUI();
  showToast(`${mediaWidgetKind(id) === "video" ? "Video" : "Photo"} widget removed`);
}

/* "Delete photo/video" in the dropdown: drops the media but keeps the
   widget (it goes back to its empty + button state). */
function clearMediaSource(id) {
  const state = widgetState && widgetState[id];
  if (!state || !isMediaWidgetId(id)) return;
  const kind = mediaWidgetKind(id);
  if (kind === "video") state.hasVideo = false;
  else state.hasPhoto = false;
  releaseMediaObjectUrl(id);
  deletePhotoImage(id).catch((error) => console.error(`Couldn't delete the ${kind}:`, error));
  saveWidgetState();
  renderMediaWidget(id);
  syncWidgetsSettingsUI();
  const def = widgetDefs[id];
  const label = def ? def.label : "Widget";
  showToast(kind === "video" ? `Video deleted from ${label}` : `Picture deleted from ${label}`);
}

/* ---------- saved layouts ----------

   A preset is a snapshot of the widget layer as it is right now: which widgets
   are showing, their rects and their stacking. It lives in an ordinary
   `stillroom-` key, so it rides along in a backup and the sync folder like the
   rest of the widget state. Rects are stored in the frame they were captured
   in; restoring in a differently sized window scales the positions (a size is
   the user's choice, so widths and heights are kept) and lets the usual clamp
   keep everything on screen. Widgets added after a preset was saved are not in
   it, so they keep their own place rather than being hidden by a restore. */
const widgetPresetStorageKey = "stillroom-widget-presets";
const widgetPresetLimit = 12;

function readWidgetPresets() {
  try {
    const parsed = JSON.parse(localStorage.getItem(widgetPresetStorageKey) || "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((entry) => entry && typeof entry.id === "string" && typeof entry.name === "string"
      && entry.widgets && typeof entry.widgets === "object");
  } catch (error) {
    console.error("Couldn't read the saved layouts:", error);
    return [];
  }
}

function writeWidgetPresets(presets) {
  try {
    localStorage.setItem(widgetPresetStorageKey, JSON.stringify(presets));
    return true;
  } catch (error) {
    console.error("Couldn't save the layouts:", error);
    showToast("Couldn't save the layout");
    return false;
  }
}

function renderWidgetPresets() {
  const list = document.querySelector("#widget-layout-preset-list");
  const empty = document.querySelector("#widget-layout-preset-empty");
  if (!list) return;
  const presets = readWidgetPresets();
  list.replaceChildren();
  for (const preset of presets) {
    const row = document.createElement("div");
    row.className = "widget-layout-preset-row";

    const copy = document.createElement("div");
    copy.className = "widget-layout-preset-copy";
    const name = document.createElement("strong");
    name.textContent = preset.name;
    const meta = document.createElement("span");
    const showing = Object.values(preset.widgets).filter((entry) => entry && entry.visible).length;
    const saved = Number.isFinite(preset.savedAt)
      ? new Date(preset.savedAt).toLocaleDateString(undefined, { day: "numeric", month: "short" })
      : "";
    meta.textContent = `${showing} widget${showing === 1 ? "" : "s"} showing${saved ? ` · ${saved}` : ""}`;
    copy.append(name, meta);

    const actions = document.createElement("div");
    actions.className = "widget-layout-preset-actions";
    const apply = document.createElement("button");
    apply.type = "button";
    apply.className = "option-setting-button";
    apply.dataset.presetApply = preset.id;
    apply.textContent = "Apply";
    apply.setAttribute("aria-label", `Apply layout ${preset.name}`);
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "option-setting-button is-danger";
    remove.dataset.presetDelete = preset.id;
    remove.textContent = "Delete";
    remove.setAttribute("aria-label", `Delete layout ${preset.name}`);
    actions.append(apply, remove);

    row.append(copy, actions);
    list.append(row);
  }
  if (empty) empty.hidden = presets.length > 0;
}

function saveCurrentWidgetPreset() {
  if (!widgetState) return;
  const presets = readWidgetPresets();
  if (presets.length >= widgetPresetLimit) {
    showToast(`You can keep ${widgetPresetLimit} layouts — delete one first`);
    return;
  }
  const input = document.querySelector("#widget-layout-preset-name");
  const typed = input ? input.value.trim() : "";
  const name = (typed || `Layout ${presets.length + 1}`).slice(0, 32);
  const view = widgetBounds();
  const ref = layoutRef && layoutRef.w > 0 && layoutRef.h > 0 ? layoutRef : view;
  const widgets = {};
  for (const id of WIDGET_IDS) {
    const state = widgetState[id];
    if (!state) continue;
    widgets[id] = {
      visible: Boolean(state.visible),
      x: Math.round(state.x),
      y: Math.round(state.y),
      w: Math.round(state.w),
      h: Math.round(state.h),
      z: Number.isFinite(state.z) ? state.z : 0
    };
  }
  presets.push({
    id: `preset-${Date.now().toString(36)}`,
    name,
    savedAt: Date.now(),
    ref: { w: ref.w, h: ref.h },
    widgets
  });
  if (!writeWidgetPresets(presets)) return;
  if (input) input.value = "";
  renderWidgetPresets();
  showToast(`Layout saved: ${name}`);
}

function applyWidgetPreset(presetId) {
  const preset = readWidgetPresets().find((entry) => entry.id === presetId);
  if (!preset || !widgetState) return;
  const view = widgetBounds();
  const frame = layoutRef && layoutRef.w > 0 && layoutRef.h > 0 ? layoutRef : view;
  const sourceW = preset.ref && preset.ref.w > 0 ? preset.ref.w : frame.w;
  const sourceH = preset.ref && preset.ref.h > 0 ? preset.ref.h : frame.h;
  const sx = sourceW > 0 ? frame.w / sourceW : 1;
  const sy = sourceH > 0 ? frame.h / sourceH : 1;
  let restored = 0;
  for (const [id, saved] of Object.entries(preset.widgets)) {
    const state = widgetState[id];
    if (!state || !saved || typeof saved !== "object") continue;
    if (typeof saved.visible === "boolean") state.visible = saved.visible;
    if (Number.isFinite(saved.x)) state.x = Math.round(saved.x * sx);
    if (Number.isFinite(saved.y)) state.y = Math.round(saved.y * sy);
    if (Number.isFinite(saved.w)) state.w = Math.round(saved.w);
    if (Number.isFinite(saved.h)) state.h = Math.round(saved.h);
    if (Number.isFinite(saved.z)) state.z = saved.z;
    clampWidgetRect(id, { width: frame.w, height: frame.h });
    restored += 1;
  }
  if (!restored) {
    showToast("That layout has no widgets this page can show");
    return;
  }
  saveWidgetState();
  applyWidgetPositions();
  syncWidgetsSettingsUI();
  showToast(`Layout applied: ${preset.name}`);
}

function deleteWidgetPreset(presetId) {
  const presets = readWidgetPresets();
  const preset = presets.find((entry) => entry.id === presetId);
  if (!preset) return;
  if (!writeWidgetPresets(presets.filter((entry) => entry.id !== presetId))) return;
  renderWidgetPresets();
  showToast(`Layout removed: ${preset.name}`);
}

function wireWidgetPresets() {
  const input = document.querySelector("#widget-layout-preset-name");
  const save = document.querySelector("#widget-layout-preset-save");
  const list = document.querySelector("#widget-layout-preset-list");
  if (save && !save.dataset.wired) {
    save.dataset.wired = "1";
    save.addEventListener("click", saveCurrentWidgetPreset);
  }
  if (input && !input.dataset.wired) {
    input.dataset.wired = "1";
    input.addEventListener("keydown", (event) => {
      if (event.key !== "Enter") return;
      event.preventDefault();
      saveCurrentWidgetPreset();
    });
  }
  if (list && !list.dataset.wired) {
    list.dataset.wired = "1";
    list.addEventListener("click", (event) => {
      const button = event.target.closest("button");
      if (!button) return;
      if (button.dataset.presetApply) applyWidgetPreset(button.dataset.presetApply);
      else if (button.dataset.presetDelete) deleteWidgetPreset(button.dataset.presetDelete);
    });
  }
  renderWidgetPresets();
}

/* ---------- find a widget from the top of Settings ----------

   The dialog carries one filter above every panel: typing lists the widgets
   whose name, description or dropdown setting matches, and choosing one opens
   the Widgets panel at that widget with its dropdown already down. It is a
   jump, not a filter of the list, so nothing is hidden from the user. */
const settingsWidgetFilter = document.querySelector("#settings-widget-filter");
const settingsWidgetResults = document.querySelector("#settings-widget-results");
const settingsWidgetClear = document.querySelector("#settings-widget-find-clear");
let settingsFindMatches = [];
let settingsFindActive = -1;

/* The clock, date, weather card and weather note live in Time & Weather
   rather than the Widgets list, so a match in either panel is a match. */
function settingsWidgetItemFor(id) {
  return document.querySelector(`#widgets-library [data-widget-item="${id}"]`)
    || document.querySelector(`#time-weather-library [data-widget-item="${id}"]`)
    || null;
}

/* Every label the widget's dropdown shows: option rows, sliders, text rows
   and the group title. That is what "find a setting" searches through. */
function settingsFindSettingLabels(id) {
  /* Time & Weather carries its own copy of four widgets (and a setting row
     such as Temperature unit that only lives there), so every copy is read
     for matching even though the jump opens the Widgets panel's row. */
  const labels = [];
  document.querySelectorAll(`[data-widget-dropdown="${id}"]`).forEach((dropdown) => {
    dropdown.querySelectorAll(".widget-option-row > span:first-child, .widget-transparency-row > span:first-child, .widget-text-row > span:first-child, .widget-transparency-title").forEach((element) => {
      const text = (element.textContent || "").trim();
      if (text) labels.push(text);
    });
  });
  return [...new Set(labels)];
}

function settingsFindWidgets(query) {
  const needle = query.trim().toLowerCase();
  if (!needle) return [];
  const matches = [];
  for (const def of WIDGET_DEFS) {
    const item = settingsWidgetItemFor(def.id);
    if (!item) continue;
    const description = item.querySelector(".widget-setting-copy p");
    const label = def.label;
    if (label.toLowerCase().includes(needle)) {
      matches.push({ id: def.id, label, detail: description ? description.textContent.trim() : "", matched: "" });
      continue;
    }
    const hit = settingsFindSettingLabels(def.id).find((text) => text.toLowerCase().includes(needle));
    if (hit) matches.push({ id: def.id, label, detail: description ? description.textContent.trim() : "", matched: hit });
  }
  return matches.slice(0, 8);
}

function hideSettingsFindResults() {
  settingsFindActive = -1;
  if (settingsWidgetResults) {
    settingsWidgetResults.hidden = true;
    settingsWidgetResults.replaceChildren();
  }
  if (settingsWidgetFilter) settingsWidgetFilter.setAttribute("aria-expanded", "false");
}

function setSettingsFindActive(index) {
  if (!settingsWidgetResults) return;
  const buttons = [...settingsWidgetResults.querySelectorAll("[data-widget-find]")];
  if (!buttons.length) {
    settingsFindActive = -1;
    return;
  }
  settingsFindActive = (index + buttons.length) % buttons.length;
  buttons.forEach((button, position) => button.classList.toggle("is-active", position === settingsFindActive));
  buttons[settingsFindActive].scrollIntoView({ block: "nearest" });
}

function renderSettingsFindResults() {
  if (!settingsWidgetFilter || !settingsWidgetResults) return;
  const query = settingsWidgetFilter.value;
  if (settingsWidgetClear) settingsWidgetClear.hidden = !query;
  if (!query.trim()) {
    hideSettingsFindResults();
    return;
  }
  settingsFindMatches = settingsFindWidgets(query);
  settingsWidgetResults.replaceChildren();
  if (!settingsFindMatches.length) {
    const empty = document.createElement("p");
    empty.className = "settings-widget-empty";
    empty.textContent = `No widget or setting matches “${query.trim()}”`;
    settingsWidgetResults.append(empty);
  } else {
    settingsFindMatches.forEach((match, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "settings-widget-result";
      button.dataset.widgetFind = match.id;
      button.setAttribute("role", "option");
      button.setAttribute("aria-selected", index === 0 ? "true" : "false");
      const label = document.createElement("strong");
      label.textContent = match.label;
      const detail = document.createElement("span");
      detail.textContent = match.matched ? `Setting: ${match.matched}` : match.detail;
      button.append(label, detail);
      settingsWidgetResults.append(button);
    });
  }
  settingsWidgetResults.hidden = false;
  settingsWidgetFilter.setAttribute("aria-expanded", "true");
  setSettingsFindActive(0);
}

/* Opening a widget from the finder always lands on its own dropdown, even when
   the match was one setting row inside it. */
function openWidgetDropdown(item) {
  const dropdown = item.querySelector("[data-widget-dropdown]");
  if (!dropdown) return;
  dropdown.hidden = false;
  item.classList.add("is-open");
  const triangle = item.querySelector("[data-widget-triangle]");
  if (triangle) triangle.setAttribute("aria-expanded", "true");
}

function openWidgetSettingItem(id) {
  const item = settingsWidgetItemFor(id);
  const dropdown = item ? item.querySelector("[data-widget-dropdown]") : null;
  if (!item || !dropdown) return;
  /* A photo or video widget lives inside the "Add …" item's dropdown, so that
     one has to be open before its own row can be seen. */
  const parentItem = item.parentElement && item.parentElement.closest("[data-widget-item]");
  if (parentItem && parentItem !== item) openWidgetDropdown(parentItem);
  openWidgetDropdown(item);
  /* Scroll the settings panel, not the dialog: scrollIntoView would also drag
     the sidebar and the finder box out of view. */
  const content = item.closest(".settings-content");
  const dialog = item.closest(".wallpaper-dialog");
  if (content) {
    const contentRect = content.getBoundingClientRect();
    const itemRect = item.getBoundingClientRect();
    const fullyVisible = itemRect.top >= contentRect.top && itemRect.bottom <= contentRect.bottom;
    if (!fullyVisible) {
      /* Centre it when it fits; a card with a long dropdown is taller than the
         panel, so that one is pinned just under the top edge instead. */
      const offset = itemRect.height < content.clientHeight
        ? Math.max(0, (content.clientHeight - itemRect.height) / 2)
        : 12;
      content.scrollTop = Math.max(0, content.scrollTop + (itemRect.top - contentRect.top) - offset);
    }
  } else {
    item.scrollIntoView({ block: "center" });
  }
  if (dialog) dialog.scrollTop = 0;
  item.classList.add("is-found");
  setTimeout(() => item.classList.remove("is-found"), 1800);
}

function jumpToWidgetSetting(id) {
  const item = id ? settingsWidgetItemFor(id) : null;
  if (!item) return;
  if (settingsWidgetFilter) settingsWidgetFilter.value = "";
  if (settingsWidgetClear) settingsWidgetClear.hidden = true;
  hideSettingsFindResults();
  if (item.closest("#widgets-library")) showWidgetsLibrary();
  else showTimeWeatherLibrary();
  openWidgetSettingItem(id);
}

function wireSettingsWidgetFinder() {
  if (!settingsWidgetFilter) return;
  settingsWidgetFilter.addEventListener("input", renderSettingsFindResults);
  settingsWidgetFilter.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      if (!settingsFindMatches.length) return;
      event.preventDefault();
      setSettingsFindActive(settingsFindActive + (event.key === "ArrowDown" ? 1 : -1));
      [...settingsWidgetResults.querySelectorAll("[data-widget-find]")].forEach((button, index) => {
        button.setAttribute("aria-selected", index === settingsFindActive ? "true" : "false");
      });
      return;
    }
    if (event.key === "Enter") {
      if (!settingsFindMatches.length) return;
      event.preventDefault();
      const match = settingsFindMatches[settingsFindActive >= 0 ? settingsFindActive : 0];
      if (match) jumpToWidgetSetting(match.id);
      return;
    }
    if (event.key === "Escape" && !settingsWidgetResults.hidden) {
      event.preventDefault();
      event.stopPropagation();
      hideSettingsFindResults();
    }
  });
  if (settingsWidgetClear) {
    settingsWidgetClear.addEventListener("click", () => {
      settingsWidgetFilter.value = "";
      settingsWidgetFilter.focus();
      renderSettingsFindResults();
    });
  }
  if (settingsWidgetResults) {
    settingsWidgetResults.addEventListener("click", (event) => {
      const button = event.target.closest("[data-widget-find]");
      if (button) jumpToWidgetSetting(button.dataset.widgetFind);
    });
  }
  document.addEventListener("pointerdown", (event) => {
    if (settingsWidgetResults && !settingsWidgetResults.hidden && !event.target.closest(".settings-widget-find")) {
      hideSettingsFindResults();
    }
  });
  if (typeof wallpaperDialog !== "undefined" && wallpaperDialog) {
    wallpaperDialog.addEventListener("close", () => {
      settingsWidgetFilter.value = "";
      if (settingsWidgetClear) settingsWidgetClear.hidden = true;
      hideSettingsFindResults();
    });
  }
}

// --- every widget dropdown ends with its own reset symbol ---

function injectWidgetResetButtons() {
  document.querySelectorAll(".widget-setting-dropdown").forEach((dropdown) => {
    if (dropdown.querySelector("[data-widget-reset]")) return;
    const id = dropdown.dataset.widgetDropdown;
    if (!id || id.startsWith("add-")) return; // "Add photo/video widget" rows have nothing to reset
    const row = document.createElement("div");
    row.className = "widget-reset-row";
    row.innerHTML = `
      <button class="widget-reset-button" type="button" data-widget-reset="${id}" title="Reset this widget" aria-label="Reset this widget">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11a8 8 0 0 0-14.8-4L3 10"/><path d="M3 5v5h5M4 13a8 8 0 0 0 14.8 4L21 14"/><path d="M21 19v-5h-5"/></svg>
      </button>`;
    dropdown.appendChild(row);
  });
  injectWidgetStackButtons();
  injectWidgetLockRows();
}

/* Stacking is the one action the right-click menu offers that a user with the
   menu switched off cannot reach, so every widget's dropdown carries the same
   two buttons, just above its reset symbol. */
function injectWidgetStackButtons() {
  document.querySelectorAll(".widget-setting-dropdown").forEach((dropdown) => {
    if (dropdown.querySelector("[data-widget-stack-front]")) return;
    const id = dropdown.dataset.widgetDropdown;
    if (!id || id.startsWith("add-")) return; // "Add photo/video widget" rows stack nothing yet
    const row = document.createElement("div");
    row.className = "widget-option-row";
    row.innerHTML = `
      <span>Stacking</span>
      <span class="widget-segmented" role="group" aria-label="Stacking for this widget">
        <button type="button" class="option-setting-button" data-widget-stack-front="${id}">Bring to front</button>
        <button type="button" class="option-setting-button" data-widget-stack-back="${id}">Send to back</button>
      </span>`;
    const resetRow = dropdown.querySelector(".widget-reset-row");
    if (resetRow) resetRow.before(row);
    else dropdown.appendChild(row);
  });
}

/* A per-widget lock sits above the stacking buttons: placing a widget just
   right and then freezing it is the common case, and the row is the way to
   freeze one card without locking the whole layer. */
function injectWidgetLockRows() {
  document.querySelectorAll(".widget-setting-dropdown").forEach((dropdown) => {
    if (dropdown.querySelector("[data-widget-lock]")) return;
    const id = dropdown.dataset.widgetDropdown;
    if (!id || id.startsWith("add-")) return; // Nothing placed yet to lock
    const row = document.createElement("div");
    row.className = "widget-option-row";
    row.innerHTML = `
      <span>Lock this widget</span>
      <label class="toggle-switch">
        <input type="checkbox" role="switch" data-widget-lock="${id}" aria-label="Lock this widget in place">
      </label>`;
    const stackRow = dropdown.querySelector("[data-widget-stack-front]");
    const anchor = stackRow ? stackRow.closest(".widget-option-row") : dropdown.querySelector(".widget-reset-row");
    if (anchor) anchor.before(row);
    else dropdown.appendChild(row);
  });
}

/* One guarded wiring pass for everything in the widget settings lists. It is
   called again after a photo/video widget row is created; the `wired` flags
   make repeat calls safe. */
function wireWidgetSettingsControls() {
  for (const def of WIDGET_DEFS) {
    const toggle = widgetToggleElement(def.id);
    if (toggle && !toggle.dataset.wired) {
      toggle.dataset.wired = "1";
      toggle.addEventListener("change", () => {
        if (def.id === "weather-bar") setWeatherBarVisible(toggle.checked);
        else setWidgetVisible(def.id, toggle.checked);
      });
    }
  }

  // Triangles belong to every dropdown row — the fixed widgets, the "Add
  // photo/video widget" items and each media widget that appears later.
  document.querySelectorAll("[data-widget-triangle]").forEach((triangle) => {
    if (triangle.dataset.wired) return;
    triangle.dataset.wired = "1";
    const id = triangle.dataset.widgetTriangle;
    triangle.addEventListener("click", () => {
      const item = document.querySelector(`[data-widget-item="${id}"]`);
      const dropdown = document.querySelector(`[data-widget-dropdown="${id}"]`);
      if (!item || !dropdown) return;
      const willOpen = dropdown.hidden;
      dropdown.hidden = !willOpen;
      item.classList.toggle("is-open", willOpen);
      triangle.setAttribute("aria-expanded", String(willOpen));
    });
  });

  const wireAll = (selector, handler) => {
    document.querySelectorAll(selector).forEach((element) => {
      if (element.dataset.wired) return;
      element.dataset.wired = "1";
      element.addEventListener("click", () => handler(element));
    });
  };

  document.querySelectorAll("[data-widget-transparency]").forEach((range) => {
    if (range.dataset.wired) return;
    range.dataset.wired = "1";
    range.addEventListener("input", () => setWidgetTransparency(range.dataset.widgetTransparency, range.value));
  });
  document.querySelectorAll("[data-widget-blur]").forEach((range) => {
    if (range.dataset.wired) return;
    range.dataset.wired = "1";
    range.addEventListener("input", () => setWidgetBlur(range.dataset.widgetBlur, range.value));
  });
  /* The font dropdowns share the quote list, so a pick never needs a network
     request and reads the same in every widget. */
  document.querySelectorAll("[data-widget-font]").forEach((select) => {
    if (select.dataset.wired) return;
    select.dataset.wired = "1";
    select.replaceChildren(...textFontChoices.map((choice) => {
      const option = document.createElement("option");
      option.value = choice.value;
      option.textContent = choice.label;
      return option;
    }));
    const current = widgetState && widgetState[select.dataset.widgetFont];
    select.value = (current && current.font) || "";
    select.addEventListener("change", () => setWidgetFont(select.dataset.widgetFont, select.value));
  });
  document.querySelectorAll("[data-widget-text-transparency]").forEach((range) => {
    if (range.dataset.wired) return;
    range.dataset.wired = "1";
    range.addEventListener("input", () => setWidgetTextTransparency(range.dataset.widgetTextTransparency, range.value));
  });
  document.querySelectorAll("[data-widget-text-blur]").forEach((range) => {
    if (range.dataset.wired) return;
    range.dataset.wired = "1";
    range.addEventListener("input", () => setWidgetTextBlur(range.dataset.widgetTextBlur, range.value));
  });
  document.querySelectorAll("[data-widget-text-color]").forEach((input) => {
    if (input.dataset.wired) return;
    input.dataset.wired = "1";
    input.addEventListener("input", () => setWidgetTextColor(input.dataset.widgetTextColor, input.value));
  });
  document.querySelectorAll("[data-widget-color]").forEach((input) => {
    if (input.dataset.wired) return;
    input.dataset.wired = "1";
    input.addEventListener("input", () => setWidgetColor(input.dataset.widgetColor, input.value));
  });
  document.querySelectorAll("[data-widget-color-reset]").forEach((button) => {
    if (button.dataset.wired) return;
    button.dataset.wired = "1";
    button.addEventListener("click", () => setWidgetColor(button.dataset.widgetColorReset, ""));
  });
  document.querySelectorAll("[data-widget-text-color-reset]").forEach((button) => {
    if (button.dataset.wired) return;
    button.dataset.wired = "1";
    button.addEventListener("click", () => setWidgetTextColor(button.dataset.widgetTextColorReset, ""));
  });
  document.querySelectorAll("[data-widget-text-outline]").forEach((range) => {
    if (range.dataset.wired) return;
    range.dataset.wired = "1";
    range.addEventListener("input", () => setWidgetTextOutline(range.dataset.widgetTextOutline, range.value));
  });
  document.querySelectorAll("[data-widget-text-outline-reset]").forEach((button) => {
    if (button.dataset.wired) return;
    button.dataset.wired = "1";
    button.addEventListener("click", () => {
      const id = button.dataset.widgetTextOutlineReset;
      const state = widgetState && widgetState[id];
      if (!state) return;
      state.textOutline = null;
      saveWidgetState();
      applyWidgetPositions();
      syncWidgetsSettingsUI();
    });
  });
  document.querySelectorAll("[data-widget-text-halo]").forEach((range) => {
    if (range.dataset.wired) return;
    range.dataset.wired = "1";
    range.addEventListener("input", () => setWidgetTextHalo(range.dataset.widgetTextHalo, range.value));
  });
  document.querySelectorAll("[data-widget-text-size]").forEach((range) => {
    if (range.dataset.wired) return;
    range.dataset.wired = "1";
    range.addEventListener("input", () => setWidgetTextSize(range.dataset.widgetTextSize, range.value));
  });
  document.querySelectorAll("[data-widget-text-halo-reset]").forEach((button) => {
    if (button.dataset.wired) return;
    button.dataset.wired = "1";
    button.addEventListener("click", () => {
      const id = button.dataset.widgetTextHaloReset;
      const state = widgetState && widgetState[id];
      if (!state) return;
      state.textHalo = null;
      saveWidgetState();
      applyWidgetPositions();
      syncWidgetsSettingsUI();
    });
  });
  document.querySelectorAll("[data-media-name]").forEach((input) => {
    if (input.dataset.wired) return;
    input.dataset.wired = "1";
    input.addEventListener("input", () => setMediaWidgetName(input.dataset.mediaName, input.value));
  });

  /* Photo and video widgets ask for confirmation before a reset — they are
     the widgets that hold something irreplaceable. */
  wireAll("[data-widget-reset]", (button) => {
    const id = button.dataset.widgetReset;
    if (isMediaWidgetId(id)) {
      const def = widgetDefs[id];
      requestSettingsReset(def ? def.label : "this widget", () => resetSingleWidget(id));
    } else {
      resetSingleWidget(id);
    }
  });
  wireAll("[data-widget-stack-front]", (button) => setWidgetStacking(button.dataset.widgetStackFront, "front"));
  wireAll("[data-widget-stack-back]", (button) => setWidgetStacking(button.dataset.widgetStackBack, "back"));
  document.querySelectorAll("[data-widget-lock]").forEach((toggle) => {
    if (toggle.dataset.wired) return;
    toggle.dataset.wired = "1";
    toggle.addEventListener("change", () => setWidgetLocked(toggle.dataset.widgetLock, toggle.checked));
  });
  wireAll("[data-media-orientation]", (button) => setMediaOrientation(button.dataset.mediaOrientation, button.dataset.orientation));
  wireAll("[data-media-upload]", (button) => openMediaPicker(button.dataset.mediaUpload));
  wireAll("[data-media-clear]", (button) => clearMediaSource(button.dataset.mediaClear));
  wireAll("[data-media-delete]", (button) => deleteMediaWidget(button.dataset.mediaDelete));
}

/* ---------- widget init: registry + photo/video widgets, then measure and
   promote BEFORE wiring the chrome ---------- */
storedWidgetSnapshot = readStoredWidgetState();
rebuildWidgetRegistry();
for (const id of WIDGET_IDS) {
  if (!isMediaWidgetId(id)) continue;
  mountMediaWidget(id, storedWidgetSnapshot);
  createMediaSettingsRow(id);
}
captureWidgetNaturalLayout();
promoteWidgets();

/* ---------- wiring ---------- */

/* The hand, the resize grips and the right-click menu live in the widget's
   chrome. Widgets that appear after first load (photo/video) call this too —
   the `chromeWired` flag makes double wiring impossible. */
function wireWidgetChrome(id) {
  const element = widgetElements[id];
  if (!element || element.dataset.chromeWired) return;
  element.dataset.chromeWired = "1";
  /* Every widget is a stop in the tab order, so its keys can move it without
     a mouse: Alt+arrows move, Alt+Shift+arrows resize, Alt+PageUp/PageDown
     stack. Inner controls keep their own tab stops. */
  element.tabIndex = 0;

  element.addEventListener("contextmenu", (event) => openWidgetContextMenu(event, id));

  const handle = element.querySelector("[data-drag-handle]");
  if (handle) handle.addEventListener("pointerdown", (event) => startWidgetDrag(event, id));

  element.querySelectorAll(".widget-resize").forEach((grip) => {
    grip.addEventListener("pointerdown", (event) => startWidgetResize(event, id, grip.dataset.handle));
  });
}

for (const id of WIDGET_IDS) wireWidgetChrome(id);

/* ---------- keyboard reach for the widget layer ---------- */

let widgetKeyboardHintShown = false;
const widgetKeyboardStep = 10;

/* The fixed widgets are promoted in place, so they carry `is-widget` rather
   than `data-widget`; the registry is the reliable way back to an id. */
function widgetElementFromNode(node) {
  let current = node;
  while (current && current !== document.body) {
    const id = WIDGET_IDS.find((entry) => widgetElements[entry] === current);
    if (id) return { element: current, id };
    current = current.parentElement;
  }
  return null;
}

function keyboardWidgetTarget() {
  const active = document.activeElement;
  if (!active) return null;
  const found = widgetElementFromNode(active);
  if (!found) return null;
  /* Only the widget itself or its drag hand: typing inside the notes pad or a
     to-do field must never move the box. */
  if (active !== found.element && !active.closest("[data-drag-handle]")) return null;
  return widgetState && widgetState[found.id] ? found : null;
}

document.addEventListener("keydown", (event) => {
  if (!event.altKey || event.ctrlKey || event.metaKey) return;
  const target = keyboardWidgetTarget();
  if (!target) return;
  const dialog = document.querySelector("#wallpaper-dialog");
  if (dialog && dialog.open) return;
  const { id } = target;

  if (event.key === "PageUp" || event.key === "PageDown") {
    event.preventDefault();
    if (widgetIsLocked(id)) {
      showToast("This widget is locked — unlock it in Settings → Widgets");
      return;
    }
    setWidgetStacking(id, event.key === "PageUp" ? "front" : "back");
    return;
  }

  const deltas = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
  const delta = deltas[event.key];
  if (!delta) return;
  event.preventDefault();
  if (widgetIsLocked(id)) {
    showToast("This widget is locked — unlock it in Settings → Widgets");
    return;
  }
  rebaseLayoutRefToViewport();
  const state = widgetState[id];
  if (event.shiftKey) {
    state.w += delta[0] * widgetKeyboardStep;
    state.h += delta[1] * widgetKeyboardStep;
  } else {
    state.x += delta[0] * widgetKeyboardStep;
    state.y += delta[1] * widgetKeyboardStep;
  }
  clampWidgetRect(id);
  saveWidgetState();
  applyWidgetPositions();
});

/* The keys are invisible otherwise; say them once, the first time a widget
   takes keyboard focus. */
document.addEventListener("focusin", (event) => {
  if (widgetKeyboardHintShown) return;
  const found = widgetElementFromNode(event.target);
  if (!found || event.target !== found.element || !found.element.matches(":focus-visible")) return;
  widgetKeyboardHintShown = true;
  showToast("Keyboard: Alt+arrows move · Alt+Shift+arrows resize · Alt+PageUp/PageDown stack");
});

document.querySelectorAll("#widget-context-menu [data-widget-action]").forEach((button) => {
  button.addEventListener("click", () => handleWidgetContextAction(button.dataset.widgetAction));
});

window.addEventListener("pointerdown", (event) => {
  const menu = document.querySelector("#widget-context-menu");
  if (menu && !menu.hidden && !event.target.closest("#widget-context-menu")) closeWidgetContextMenu();
});

const editDoneButton = document.querySelector("#widget-edit-done");
const editCancelButton = document.querySelector("#widget-edit-cancel");
if (editDoneButton) {
  editDoneButton.addEventListener("click", () => {
    finishWidgetEdit(true);
    showToast("Widget changes saved");
  });
}
if (editCancelButton) {
  editCancelButton.addEventListener("click", () => {
    finishWidgetEdit(false);
    showToast("Changes discarded");
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  const picker = document.querySelector("#widget-photo-picker");
  if (picker && picker.open) { closeMediaPicker(); return; }
  const menu = document.querySelector("#widget-context-menu");
  if (menu && !menu.hidden) { closeWidgetContextMenu(); return; }
  const popup = document.querySelector("#widget-edit-popup");
  if (popup && !popup.hidden && !widgetEdit) { closeWidgetEditPopup(); return; }
  if (widgetEdit) { finishWidgetEdit(false); showToast("Changes discarded"); }
});

// --- Widgets settings: per-widget toggles, triangle dropdowns, sliders ---
const bindClick = (selector, handler) => {
  const element = document.querySelector(selector);
  if (element) element.addEventListener("click", handler);
};

injectWidgetResetButtons();
wireWidgetSettingsControls();
wireWidgetPresets();
wireSettingsWidgetFinder();
wireQuickLinksControls();

// --- Widgets section switches: right-click menu + settings card appearance ---
const widgetRightclickToggle = document.querySelector("#widget-rightclick-toggle");
if (widgetRightclickToggle) {
  widgetRightclickToggle.addEventListener("change", () => setWidgetRightclickEnabled(widgetRightclickToggle.checked));
}

const widgetLockToggle = document.querySelector("#widget-lock-toggle");
if (widgetLockToggle) {
  widgetLockToggle.addEventListener("change", () => setWidgetLayoutLocked(widgetLockToggle.checked));
}

const settingsCardTransparencyRange = document.querySelector("#settings-card-transparency");
const settingsCardBlurRange = document.querySelector("#settings-card-blur");
for (const range of [settingsCardTransparencyRange, settingsCardBlurRange]) {
  if (!range) continue;
  const readPair = () => [
    settingsCardTransparencyRange ? settingsCardTransparencyRange.value : 0,
    settingsCardBlurRange ? settingsCardBlurRange.value : 50
  ];
  range.addEventListener("input", () => previewSettingsCardAppearance(...readPair()));
  range.addEventListener("change", () => setSettingsCardAppearance(...readPair()));
}

// --- Weather card dropdown: tomorrow / after-tomorrow forecast cards ---
const forecastTomorrowToggle = document.querySelector("#forecast-tomorrow-toggle");
if (forecastTomorrowToggle) {
  forecastTomorrowToggle.addEventListener("change", () => setForecastDays(forecastTomorrowToggle.checked, forecastDays.after));
}
const forecastAfterToggle = document.querySelector("#forecast-after-toggle");
if (forecastAfterToggle) {
  forecastAfterToggle.addEventListener("change", () => setForecastDays(forecastDays.tomorrow, forecastAfterToggle.checked));
}
const hourlyWeatherToggle = document.querySelector("#hourly-weather-toggle");
if (hourlyWeatherToggle) {
  hourlyWeatherToggle.checked = hourlyWeatherEnabled;
  hourlyWeatherToggle.addEventListener("change", () => setHourlyWeather(hourlyWeatherToggle.checked));
}

// --- Greeting dropdown: custom text (empty = automatic by time of day) ---
const greetingTextInput = document.querySelector("#greeting-text-input");
if (greetingTextInput) {
  greetingTextInput.addEventListener("input", () => setGreetingCustom(greetingTextInput.value));
}

// --- Greeting / quote font + size controls (options filled from JS) ---
const greetingFontSelect = document.querySelector("#greeting-font-select");
const greetingSizeSlider = document.querySelector("#greeting-size-slider");
const quoteFontSelect = document.querySelector("#quote-font-select");
const quoteSizeSlider = document.querySelector("#quote-size-slider");

for (const select of [greetingFontSelect, quoteFontSelect]) {
  if (!select) continue;
  select.replaceChildren(...textFontChoices.map((choice) => {
    const option = document.createElement("option");
    option.value = choice.value;
    option.textContent = choice.label;
    return option;
  }));
}

if (greetingFontSelect) greetingFontSelect.addEventListener("change", () => setGreetingFont(greetingFontSelect.value));
if (greetingSizeSlider) greetingSizeSlider.addEventListener("input", () => setGreetingSize(greetingSizeSlider.value));
if (quoteFontSelect) quoteFontSelect.addEventListener("change", () => setQuoteFont(quoteFontSelect.value));
if (quoteSizeSlider) quoteSizeSlider.addEventListener("input", () => setQuoteSize(quoteSizeSlider.value));
syncTextAppearanceControls();

// --- Add photo / video widget (buttons live inside their dropdown rows) ---
const widgetsAddPhotoButton = document.querySelector("#widgets-add-photo");
if (widgetsAddPhotoButton) widgetsAddPhotoButton.addEventListener("click", () => addMediaWidget("photo"));
const widgetsAddVideoButton = document.querySelector("#widgets-add-video");
if (widgetsAddVideoButton) widgetsAddVideoButton.addEventListener("click", () => addMediaWidget("video"));

// --- Edit popup: sliders preview live, Apply saves, Remove hides the widget ---
const editPopup = document.querySelector("#widget-edit-popup");
const editPopupTransparency = document.querySelector("#edit-popup-transparency");
const editPopupBlur = document.querySelector("#edit-popup-blur");
if (editPopupTransparency) {
  editPopupTransparency.addEventListener("input", () => {
    if (editPopupWidgetId) setWidgetTransparency(editPopupWidgetId, editPopupTransparency.value);
  });
}
if (editPopupBlur) {
  editPopupBlur.addEventListener("input", () => {
    if (editPopupWidgetId) setWidgetBlur(editPopupWidgetId, editPopupBlur.value);
  });
}
if (editPopup) {
  editPopup.querySelectorAll("[data-widget-popup-action]").forEach((button) => {
    button.addEventListener("click", () => {
      const action = button.dataset.widgetPopupAction;
      const id = editPopupWidgetId;
      if (action === "apply") {
        closeWidgetEditPopup();
        finishWidgetEdit(true);
        showToast("Widget changes saved");
      } else if (action === "remove") {
        closeWidgetEditPopup();
        if (id) removeWidget(id);
      }
    });
  });
}

// --- Media picker: stored wallpapers or your device ---
document.querySelectorAll("[data-photo-source]").forEach((button) => {
  button.addEventListener("click", () => {
    if (button.dataset.photoSource === "stored") {
      showStoredWallpapers();
    } else {
      const fileInput = document.querySelector("#widget-photo-file");
      if (fileInput) fileInput.click();
    }
  });
});
bindClick("#widget-photo-picker-close", closeMediaPicker);
bindClick("#widget-photo-picker-back", showMediaPickerSources);
const photoPickerDialog = document.querySelector("#widget-photo-picker");
if (photoPickerDialog) {
  // Clicking the dimmed backdrop (the dialog itself) closes the picker, and a
  // native Escape close always clears the target widget.
  photoPickerDialog.addEventListener("click", (event) => {
    if (event.target === photoPickerDialog) closeMediaPicker();
  });
  photoPickerDialog.addEventListener("close", () => { pendingPhotoPickerId = null; });
}
const photoFileInput = document.querySelector("#widget-photo-file");
if (photoFileInput) {
  photoFileInput.addEventListener("change", () => {
    const file = photoFileInput.files && photoFileInput.files[0];
    photoFileInput.value = "";
    if (!file || !pendingPhotoPickerId) return;
    // A GIF is kept as the file it is: re-encoding it as a JPEG would freeze
    // the animation, and both widget kinds can hold one.
    if (isGifFile(file)) {
      useMediaSource(file);
      return;
    }
    if (isVideoWidgetId(pendingPhotoPickerId)) {
      // Videos can't be re-encoded in the page; keep the file as it is (it
      // is stored as a Blob in IndexedDB), with a sane size ceiling.
      if (file.size > 200 * 1024 * 1024) {
        showToast("That video is over 200 MB — pick a smaller one");
        return;
      }
      useMediaSource(file);
      return;
    }
    scaleImageToDataUrl(file)
      .then((dataUrl) => useMediaSource(dataUrl))
      .catch((error) => {
        console.error("Couldn't read that image:", error);
        showToast("Couldn't read that image");
      });
  });
}

// --- Date widget: show or hide the weekday ---
function setDateWeekday(show) {
  dateWeekday = Boolean(show);
  try {
    localStorage.setItem(dateWeekdayStorageKey, dateWeekday ? "on" : "off");
  } catch (error) {
    console.error("Couldn't save the weekday preference:", error);
  }
  updateClock();
  syncDisplayOptionUI();
}
bindClick("#date-weekday-toggle", () => setDateWeekday(!dateWeekday));

// --- Focus timer widget: preset session lengths ---
function syncFocusMinutesUI() {
  const minutes = Math.round(configuredTimerDuration / 60);
  document.querySelectorAll("[data-focus-minutes]").forEach((button) => {
    button.classList.toggle("is-active", Number(button.dataset.focusMinutes) === minutes);
  });
}

function setFocusMinutes(minutes) {
  const duration = clampVal(Math.round(Number(minutes) || 0), 1, 999) * 60;
  stopTimer();
  setFocusDone(false);
  configuredTimerDuration = duration;
  remainingSeconds = duration;
  timerEndsAt = 0;
  saveTimerState();
  try {
    localStorage.setItem(timerStorageKey, String(duration));
  } catch (error) {
    console.error("Couldn't save the focus duration:", error);
    showToast("Couldn't save the focus length");
  }
  renderTimer();
  syncFocusMinutesUI();
  showToast(`Focus timer set to ${duration / 60} minutes`);
}

document.querySelectorAll("[data-focus-minutes]").forEach((button) => {
  button.addEventListener("click", () => setFocusMinutes(button.dataset.focusMinutes));
});

const focusAlertToggle = document.querySelector("#focus-alert-toggle");
if (focusAlertToggle) {
  focusAlertToggle.addEventListener("change", () => setFocusAlertEnabled(focusAlertToggle.checked));
}

/* A background tab's timer may only be checked a few times a minute; waking up
   when the tab is shown again means the DONE state and the alert land the
   moment the user looks, not on the next throttled tick. */
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState !== "visible") return;
  if (timerInterval === null) return;
  tickTimer();
});

// --- "Edit widgets" in settings: close the dialog, then edit on the page ---
const widgetsEditButton = document.querySelector("#widgets-edit-button");
if (widgetsEditButton) {
  widgetsEditButton.addEventListener("click", () => {
    if (wallpaperDialog) {
      wallpaperDialog.close();
      wallpaperDialog.removeAttribute("open");
      wallpaperDialog.style.display = "none";
    }
    enterGlobalWidgetEdit();
    showToast("Editing all widgets — drag a hand to move, pull an edge to resize, then press Done");
  });
}

const widgetsResetButton = document.querySelector("#widgets-reset-settings");
if (widgetsResetButton) {
  widgetsResetButton.addEventListener("click", () => {
    requestSettingsReset("Widgets", () => {
      resetWidgetStateToDefaults();
      setWidgetRightclickEnabled(true);
      setSettingsCardAppearance(0, 50);
      setGreetingCustom("");
      setGreetingFont("");
      setGreetingSize(100);
      setFocusMinutes(25);
      showToast("Widgets reset to default");
    });
  });
}

// --- Option rows (temperature unit / time format) ---
["#temperature-unit-toggle", "#temperature-unit-widget-toggle"].forEach((selector) => bindClick(selector, toggleTemperatureUnit));
["#time-format-toggle", "#time-format-widget-toggle"].forEach((selector) => bindClick(selector, toggleTimeFormat));

// --- Keep widgets inside the viewport when the window resizes ---
let widgetResizeFrame = null;
window.addEventListener("resize", () => {
  if (widgetResizeFrame) cancelAnimationFrame(widgetResizeFrame);
  widgetResizeFrame = requestAnimationFrame(() => {
    applyWidgetPositions();
    reapplyWallpaperTransforms();
  });
});

/* ---------- widget state init ---------- */
migrateWidgetLayout();
widgetState = loadWidgetState();
for (const id of WIDGET_IDS) {
  if (isMediaWidgetId(id)) renderMediaWidget(id);
}
applyWidgetPositions();
syncWidgetsSettingsUI();
syncDisplayOptionUI();
applyTheme();
syncThemeChoices();
applyThemeCustomization();
applySettingsCardAppearance();
applyPerformanceProfile();
renderWeatherBar();

/* Zen view initialises last: its rows are read from the widget registry, which
   is built further down this file, and its hiding flags need the widget state. */
loadZen();
renderZenList();
syncZenList();
applyZen();

/* ---------------------------------------------------------------------------
   Backup: one file with everything you have set up

   localStorage holds the settings and the widget layout; IndexedDB holds the
   images and audio, which can be far too large for localStorage. Exporting
   therefore collects both: every localStorage entry as a plain string, and
   every record of the known stores with blobs tunnelled through base64. The
   schema is deliberately dumb - the file is a copy of the storage, not a
   re-interpretation of it - so a backup stays valid across app versions that
   add settings, and an import restores exactly what was there.
--------------------------------------------------------------------------- */

const backupFormatId = "crystal-wall-backup";
const backupSchemaVersion = 1;
const backupDatabaseConfig = {
  "stillroom-wallpapers": {
    version: 3,
    stores: { wallpapers: "id", preferences: "key", "music-tracks": "id", "photo-images": "id" }
  },
  "stillroom-search-history": { version: 1, stores: { history: "id" } }
};

function setBackupStatus(message, isError = false) {
  if (!backupStatus) return;
  backupStatus.textContent = message || "";
  backupStatus.hidden = !message;
  backupStatus.classList.toggle("is-error", Boolean(isError));
}

function setBackupSummary(message) {
  if (!backupSummary) return;
  backupSummary.textContent = message || "";
  backupSummary.hidden = !message;
}

function backupRecordCount(payload, store) {
  const wallpaperDump = payload.databases && payload.databases["stillroom-wallpapers"];
  return wallpaperDump && Array.isArray(wallpaperDump[store]) ? wallpaperDump[store].length : 0;
}

function pluralCount(count, word) {
  return `${count} ${word}${count === 1 ? "" : "s"}`;
}

/* A plain sentence about the chosen file, so the import is not a guess: what
   it holds, and when it was written. */
function describeBackup(file, payload) {
  const settingCount = Object.keys(payload.storage || {}).length;
  const parts = [pluralCount(settingCount, "setting")];
  const wallpapers = backupRecordCount(payload, "wallpapers");
  const photos = backupRecordCount(payload, "photo-images");
  const tracks = backupRecordCount(payload, "music-tracks");
  if (wallpapers) parts.push(pluralCount(wallpapers, "wallpaper"));
  if (photos) parts.push(`${pluralCount(photos, "photo")} in widgets`);
  if (tracks) parts.push(pluralCount(tracks, "music track"));
  if (!wallpapers && !photos && !tracks) parts.push("no uploaded media");

  const exported = payload.exportedAt ? new Date(payload.exportedAt) : null;
  const when = exported && !Number.isNaN(exported.getTime())
    ? exported.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" })
    : "unknown date";
  return `${file.name} — ${parts.join(" · ")} · exported ${when}`;
}

/* The file name carries the same summary as the panel line, so a folder of
   backups can be told apart without opening each one. */
function backupFileName(payload) {
  const date = new Date().toISOString().slice(0, 10);
  const parts = [pluralCount(Object.keys(payload.storage || {}).length, "setting").replace(" ", "-")];
  const wallpapers = backupRecordCount(payload, "wallpapers");
  const photos = backupRecordCount(payload, "photo-images");
  const tracks = backupRecordCount(payload, "music-tracks");
  if (wallpapers) parts.push(pluralCount(wallpapers, "wallpaper").replace(" ", "-"));
  if (photos) parts.push(pluralCount(photos, "photo").replace(" ", "-"));
  if (tracks) parts.push(pluralCount(tracks, "track").replace(" ", "-"));
  if (!wallpapers && !photos && !tracks) parts.push("no-media");
  return `crystal-wall-backup-${date}_${parts.join("_")}.json`;
}

function showBackupLibrary() {
  clearWallpaperNotice();
  wallpaperEditor.hidden = true;
  wallpaperLibrary.hidden = true;
  musicLibrary.hidden = true;
  quotesLibrary.hidden = true;
  timeWeatherLibrary.hidden = true;
  widgetsLibrary.hidden = true;
  themesLibrary.hidden = true;
  zenLibrary.hidden = true;
  shortcutsLibrary.hidden = true;
  backupLibrary.hidden = false;
  backupSettingsTab.classList.add("is-active");
  backupSettingsTab.setAttribute("aria-current", "page");
  wallpaperDialog.style.display = "grid";
  syncBackupLastLine();
  syncBackupMediaCost();
  folderSyncLabel();
  syncUndoUI();
  animateSettingsPanel(backupLibrary);
}

/* Every show*Library() deactivates the tabs it knows about and activates its
   own; running this first means the Backup tab is cleared too without editing
   all seven of them. */
const settingsNav = document.querySelector(".settings-sidebar");
if (settingsNav) {
  settingsNav.addEventListener("click", (event) => {
    if (!event.target.closest(".settings-nav-item")) return;
    settingsNav.querySelectorAll(".settings-nav-item").forEach((tab) => {
      tab.classList.remove("is-active");
      tab.removeAttribute("aria-current");
    });
    // The performance panel owns its own view; every other section clears it
    // here instead of each show* function having to know about it.
    if (performanceLibrary && !event.target.closest("#performance-settings-tab")) {
      performanceLibrary.hidden = true;
    }
  }, true);
}

if (backupSettingsTab) {
  backupSettingsTab.addEventListener("click", () => showBackupLibrary());
}

/* The cheat-sheet only lists keys; nothing is bound here, so the panel and the
   real handlers can never drift out of step in behaviour. */
function showShortcutsLibrary() {
  clearWallpaperNotice();
  wallpaperEditor.hidden = true;
  wallpaperLibrary.hidden = true;
  musicLibrary.hidden = true;
  quotesLibrary.hidden = true;
  timeWeatherLibrary.hidden = true;
  widgetsLibrary.hidden = true;
  themesLibrary.hidden = true;
  zenLibrary.hidden = true;
  backupLibrary.hidden = true;
  shortcutsLibrary.hidden = false;
  shortcutsSettingsTab.classList.add("is-active");
  shortcutsSettingsTab.setAttribute("aria-current", "page");
  wallpaperDialog.style.display = "grid";
  renderCustomShortcuts();
  animateSettingsPanel(shortcutsLibrary);
}

if (shortcutsSettingsTab) {
  shortcutsSettingsTab.addEventListener("click", () => showShortcutsLibrary());
}

/* ---------- Performance panel ---------- */

function showPerformanceLibrary() {
  clearWallpaperNotice();
  wallpaperEditor.hidden = true;
  wallpaperLibrary.hidden = true;
  musicLibrary.hidden = true;
  quotesLibrary.hidden = true;
  timeWeatherLibrary.hidden = true;
  widgetsLibrary.hidden = true;
  themesLibrary.hidden = true;
  zenLibrary.hidden = true;
  shortcutsLibrary.hidden = true;
  backupLibrary.hidden = true;
  performanceLibrary.hidden = false;
  performanceSettingsTab.classList.add("is-active");
  performanceSettingsTab.setAttribute("aria-current", "page");
  wallpaperDialog.style.display = "grid";
  renderPerformancePanel();
  /* Sample after the panel's entrance animation settles, so the measurement
     is the page's steady state rather than the arrival frame drop. */
  setTimeout(samplePerformanceFrameRate, 700);
  animateSettingsPanel(performanceLibrary);
}

if (performanceSettingsTab) {
  performanceSettingsTab.addEventListener("click", () => showPerformanceLibrary());
}

function showAboutLibrary() {
  clearWallpaperNotice();
  wallpaperEditor.hidden = true;
  aboutLibrary.hidden = false;
  aboutSettingsTab.classList.add("is-active");
  aboutSettingsTab.setAttribute("aria-current", "page");
  wallpaperDialog.style.display = "grid";
  animateSettingsPanel(aboutLibrary);
}

if (aboutSettingsTab) {
  aboutSettingsTab.addEventListener("click", () => showAboutLibrary());
}

/* One address for the site, so moving it is a single edit. The printed line
   drops the scheme and the trailing slash; the link keeps them. */
if (aboutSiteLink && aboutSiteUrl) {
  aboutSiteLink.href = SITE_URL;
  aboutSiteUrl.textContent = SITE_URL.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

/* Read the version from the manifest this copy was loaded from, so the panel
   never claims a release it is not. */
if (aboutVersion) {
  const installedVersion = typeof chrome !== "undefined" && chrome.runtime && chrome.runtime.getManifest
    ? chrome.runtime.getManifest().version
    : "";
  aboutVersion.textContent = installedVersion ? `Version ${installedVersion}` : "";
}

/* A cheap read of what the machine says about itself. Cores and memory are the
   only dependable signals a new tab gets; the OS motion preference and data
   saver are honoured because both ask for less movement and less decoding. */
/* Cores and memory are a guess; a short frame count is a measurement. It only
   runs while the Performance panel is open and is reused for 20 seconds. */
let performanceFrameRate = 0;
let performanceFrameSampleAt = 0;
let performanceFrameSampling = false;

function samplePerformanceFrameRate(duration = 1200) {
  if (performanceFrameSampling || document.hidden) return;
  if (typeof requestAnimationFrame !== "function") return;
  if (performanceFrameRate && Date.now() - performanceFrameSampleAt < 20000) return;
  performanceFrameSampling = true;
  const start = performance.now();
  let frames = 0;
  const tick = (now) => {
    frames += 1;
    if (now - start < duration) {
      requestAnimationFrame(tick);
      return;
    }
    performanceFrameSampling = false;
    if (!performanceLibrary || performanceLibrary.hidden) return; // panel closed mid-sample
    performanceFrameRate = Math.round((frames * 1000) / Math.max(1, now - start));
    performanceFrameSampleAt = Date.now();
    syncPerformanceSuggestion();
  };
  requestAnimationFrame(tick);
}

/* On battery and not charging, one level down is the honest suggestion. */
let batterySnapshot = null;

function watchBatteryLevel() {
  if (typeof navigator.getBattery !== "function") return;
  navigator.getBattery().then((battery) => {
    const update = () => {
      batterySnapshot = { level: battery.level, charging: battery.charging };
      syncPerformanceSuggestion();
    };
    update();
    battery.addEventListener("levelchange", update);
    battery.addEventListener("chargingchange", update);
  }).catch(() => { /* a desktop without a battery has nothing to watch */ });
}

function analyzePerformanceDevice() {
  const cores = Math.max(1, Number(navigator.hardwareConcurrency) || 2);
  const memory = Number(navigator.deviceMemory) || 0;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const saveData = Boolean(navigator.connection && navigator.connection.saveData);
  const lowBattery = Boolean(batterySnapshot && !batterySnapshot.charging && batterySnapshot.level <= 0.2);
  const reasons = [];
  let tier = "high";
  if (saveData || reducedMotion || cores <= 4 || (memory && memory <= 4)) {
    tier = "low";
    if (cores <= 4) reasons.push(`${cores} logical cores`);
    if (memory && memory <= 4) reasons.push(`${memory} GB memory`);
    if (reducedMotion) reasons.push("reduce motion is on in the OS");
    if (saveData) reasons.push("data saver is on");
  } else if (lowBattery) {
    tier = "balanced";
    reasons.push(`${Math.round(batterySnapshot.level * 100)}% battery, not charging`);
  } else if (cores >= 12 && memory >= 8) {
    tier = "very-high";
    reasons.push(`${cores} logical cores`);
    reasons.push(`${memory} GB memory`);
  } else if (cores < 8 || (memory && memory < 8)) {
    /* Mid-range: one decode at a time is fine, several at once is not. */
    tier = "balanced";
    reasons.push(`${cores} logical cores`);
    if (memory) reasons.push(`${memory} GB memory`);
  } else {
    reasons.push(`${cores} logical cores`);
    if (memory) reasons.push(`${memory} GB memory`);
  }
  return { tier, cores, memory, reasons };
}

/* Mark the level the device analysis points at, and keep it marked as the
   profile changes. */
function markSuggestedTier(tier) {
  if (!performanceLibrary) return;
  performanceLibrary.querySelectorAll("[data-perf-tier]").forEach((button) => {
    button.classList.toggle("is-suggested", button.dataset.perfTier === tier);
  });
}

function syncPerformanceSuggestion() {
  if (!performanceSuggestion) return;
  const info = analyzePerformanceDevice();
  let target = info.tier;
  let reason = info.reasons.join(" · ");
  /* A measured frame rate outweighs the core count — it is the page itself
     talking. It only ever pulls the advice towards Balanced, never towards a
     heavier level, and never overrides a Low recommendation. */
  const balancedRank = PERFORMANCE_TIERS.indexOf("balanced");
  const slow = performanceFrameRate > 0 && performanceFrameRate < 45;
  if (slow
    && PERFORMANCE_TIERS.indexOf(perfSettings.tier) > balancedRank
    && PERFORMANCE_TIERS.indexOf(target) > balancedRank) {
    target = "balanced";
    reason = `${performanceFrameRate} fps is under 45${reason ? ` · ${reason}` : ""}`;
  }
  markSuggestedTier(target);
  performanceSuggestion.dataset.suggestedTier = target;
  const suggested = PERFORMANCE_TIER_NAMES[target];
  const details = reason ? ` (${reason})` : "";
  const frameLine = performanceFrameRate > 0
    ? ` This tab drew ${performanceFrameRate} fps with Settings open.`
    : "";
  if (target === perfSettings.tier) {
    performanceSuggestion.innerHTML = `<span>Suggested for this device: <strong>${suggested}</strong>${details}. You are already on it.${frameLine}</span>`;
    return;
  }
  /* Spell out the trade before it is made: "switching turns off video widgets
     and editor previews" beats "try another level". */
  const change = describeTierChange(perfSettings.tier, target);
  performanceSuggestion.innerHTML = `<span>Suggested for this device: <strong>${suggested}</strong>${details}. You are on <strong>${PERFORMANCE_TIER_NAMES[perfSettings.tier]}</strong>${change ? `; switching ${change}` : ""}.${frameLine}</span>`
    + ` <button class="option-setting-button" id="performance-use-suggested" type="button">Use ${suggested}</button>`;
}

const PERFORMANCE_TIER_NOTES = {
  low: "At Low every heavy feature is switched off and pinned: live video holds a still frame, blur, animation and glow stop, and those toggles stay pale. Pick Balanced or High to switch them yourself.",
  balanced: "At Balanced the wallpaper is the one clip that plays: video widgets and the editor preview hold their first frame, and Ultra effects, extra animations, live stored-wallpaper cards and the live day/night blend stay off — a night image still swaps in whole after sunset. Blur, animation and glow are still yours to switch.",
  high: "At High every feature is yours to switch. The heavy ones start on, so the page looks as it always has; Extra animations is the one that starts off and is there when you want it.",
  "very-high": "At Very high everything is pinned on: Ultra effects, extra animations and stored-wallpaper cards that play their videos and GIFs. Live wallpaper previews are the one extra switch you can turn off. Glass is 30% deeper, previews sharpen, cards lift further, panels pop in and photo wallpapers drift slowly. Pick it only when the machine never drops frames."
};

function syncPerformanceFootnote() {
  if (!performanceFootnote) return;
  const running = PERFORMANCE_FEATURES.filter((feature) => performanceFeature(feature.id)).length;
  performanceFootnote.textContent = `${running} of ${PERFORMANCE_FEATURES.length} features are running. ${PERFORMANCE_TIER_NOTES[perfSettings.tier]} Changes apply straight away and are saved on this device. Widget blur sliders are untouched — this level only decides whether the blur pass runs.`;
}

function renderPerformancePanel() {
  if (!performanceLibrary || performanceLibrary.hidden) return;
  const tier = perfSettings.tier;
  const locks = PERFORMANCE_LOCKS[tier] || {};
  const changes = countTierChanges(tier);
  syncPauseMediaUI();
  performanceLibrary.querySelectorAll("[data-perf-tier]").forEach((button) => {
    const active = button.dataset.perfTier === tier;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-checked", String(active));
    /* Roving tab stop: Tab reaches the level you are on and the arrow keys
       walk the rest, the way a real radio group behaves. */
    button.tabIndex = active ? 0 : -1;
    /* A level with hand edits is no longer its stock self, so its card says
       how far it has drifted and the panel offers the way back. */
    let note = button.querySelector(".performance-tier-change");
    if (active && changes) {
      if (!note) {
        note = document.createElement("span");
        note.className = "performance-tier-change";
        button.append(note);
      }
      note.textContent = `${changes} change${changes === 1 ? "" : "s"} from defaults`;
    } else if (note) {
      note.remove();
    }
  });
  if (performanceFeatureList) {
    performanceFeatureList.innerHTML = PERFORMANCE_FEATURE_GROUPS.map((group) => {
      const rows = PERFORMANCE_FEATURES.filter((feature) => feature.group === group.id).map((feature) => {
        const locked = Object.prototype.hasOwnProperty.call(locks, feature.id);
        const onlyHere = feature.only && feature.only !== tier;
        const lockLabel = onlyHere
          ? `${PERFORMANCE_TIER_NAMES[feature.only]} only`
          : locked
            ? (locks[feature.id] === "on" ? "Included" : "Pinned off")
            : "";
        const on = performanceFeature(feature.id);
        return `<div class="performance-feature${locked ? " is-locked" : ""}" data-perf-feature="${feature.id}">
          <div class="performance-feature-copy">
            <strong>${feature.label}</strong>
            <p>${feature.desc}</p>
          </div>
          <span class="performance-cost">${feature.cost}</span>
          ${locked ? `<span class="performance-lock-note">${lockLabel}</span>` : ""}
          <label class="toggle-switch"${locked ? ` title="${lockLabel} at ${PERFORMANCE_TIER_NAMES[tier]} — pick another level to change it"` : ""}>
            <input type="checkbox" role="switch" data-perf-toggle="${feature.id}" aria-label="${feature.label}"${on ? " checked" : ""}${locked ? " disabled" : ""}>
          </label>
        </div>`;
      }).join("");
      return `<div class="performance-feature-group"><h4>${group.label}</h4>${rows}</div>`;
    }).join("");
  }
  syncPerformanceSuggestion();
  syncPerformanceFootnote();
  syncPerformanceAdjustment();
}

/* The way back from hand edits without leaving the level. */
function syncPerformanceAdjustment() {
  if (!performanceAdjustment) return;
  const changes = countTierChanges();
  if (!changes) {
    performanceAdjustment.hidden = true;
    performanceAdjustment.replaceChildren();
    return;
  }
  performanceAdjustment.hidden = false;
  const name = PERFORMANCE_TIER_NAMES[perfSettings.tier];
  performanceAdjustment.innerHTML = `<span>${name} has ${changes} change${changes === 1 ? "" : "s"} you made by hand.</span>`
    + ` <button class="option-setting-button" id="performance-restore-level" type="button">Restore ${name} defaults</button>`;
}

function savePerformanceSettings() {
  try {
    localStorage.setItem(performanceStorageKey, JSON.stringify(perfSettings));
  } catch (error) {
    console.error("Couldn't save the performance profile:", error);
    showToast("Couldn't save the performance level");
  }
}

/* Turn the profile into what the page paints. Blur and the card's own scrim go
   through their normal setters, so the sliders keep their saved values and
   only the painted result changes. */
function applyPerformanceProfile() {
  syncPerformanceRootClasses();
  applySettingsCardAppearance();
  if (widgetState) applyWidgetBackgrounds();
  syncUltraWallpaperMotion();
  syncNightWallpaper();
  refreshWallpaperPlayback();
  refreshMediaVideoPlayback();
  refreshWallpaperPreviewVideo();
  syncPauseMediaUI();
  syncPausedMediaPlayback();
  renderPerformancePanel();
  /* Not every switch paints through a root class: the Anime theme's idle
     motion listens for this rather than being wired into each call above. */
  document.dispatchEvent(new CustomEvent("performancechange"));
}

/* Stop a clip but leave its last frame on screen. A paused video decodes
   nothing, so the picture stays without any ongoing work. */
function pauseVideoOnFrame(video) {
  if (!video) return;
  video.pause();
  const seek = () => {
    if (video.currentTime >= 0.05) return;
    try { video.currentTime = Math.min(0.2, (video.duration || 0) / 2 || 0.2); } catch (error) { /* not ready */ }
  };
  if (video.readyState >= 1) seek();
  else video.addEventListener("loadedmetadata", seek, { once: true });
}

/* Ultra's ambient drift belongs to still wallpapers only: a video already
   moves on its own, and a GIF is frozen by the panel rules.

   While the settings panel is up the drift is *paused*, not detached. Removing
   the class dropped the scene back to scale 1 and re-adding it restarted the
   cycle at its smallest zoom — so opening and closing Settings each snapped the
   wallpaper a little. A paused animation holds the exact frame it was on and
   picks it up again from there. */
function syncUltraWallpaperMotion() {
  const still = Boolean(appliedWallpaper && appliedWallpaper.type !== "video");
  const drifting = Boolean(performanceFeature("ultra") && still);
  document.documentElement.classList.toggle("perf-ultra-drift", drifting);
  document.documentElement.classList.toggle("perf-ultra-drift-paused", drifting && wallpaperMotionPaused);
}

function refreshWallpaperPlayback() {
  const video = document.querySelector("#wallpaper-video");
  const surface = document.querySelector("#wallpaper-surface");
  if (!video || !surface || !appliedWallpaper || appliedWallpaper.type !== "video") return;
  if (!performanceFeature("videoWallpaper")) {
    video.hidden = false;
    pauseVideoOnFrame(video);
    return;
  }
  surface.style.backgroundImage = "none";
  video.hidden = false;
  if (document.visibilityState !== "hidden" || !pauseMediaEnabled()) video.play().catch(() => {});
  fitWallpaperSurface(video, document.querySelector(".scene"), appliedWallpaper);
}

function refreshMediaVideoPlayback() {
  for (const video of document.querySelectorAll(".media-widget-video")) {
    if (!video.getAttribute("src")) continue;
    settleMediaVideoPlayback(video);
  }
}

function refreshWallpaperPreviewVideo() {
  const previewVideo = document.querySelector("#wallpaper-preview-video");
  const previewInner = document.querySelector("#wallpaper-preview-inner");
  if (!previewVideo || !previewInner || !editingWallpaper || editingWallpaper.type !== "video") return;
  if (performanceFeature("videoPreviews")) {
    previewInner.style.backgroundImage = "none";
    previewVideo.hidden = false;
    previewVideo.autoplay = true;
    if (document.visibilityState !== "hidden" || !pauseMediaEnabled()) previewVideo.play().catch(() => {});
    return;
  }
  previewVideo.autoplay = false;
  previewVideo.hidden = false;
  pauseVideoOnFrame(previewVideo);
}

/* ---------- Pausing heavy media when it isn't needed ----------

   Two cheap checks decide whether a clip is worth decoding: is the tab in
   front, and is the widget the topmost one at its own centre? A video widget
   that something else covers costs the same as one nobody is looking at. */

function widgetVideoShouldHold(video) {
  if (!pauseMediaEnabled()) return false;
  if (document.visibilityState === "hidden") return true;
  const element = video.closest(".app-widget, .is-widget");
  if (!element) return false;
  const found = widgetElementFromNode(element);
  return found ? videoWidgetCovered(found.id) : false;
}

/* Paint order is the browser's own answer to "what is on top here", so a
   hit test beats comparing z-index numbers by hand. Sample the middle and four
   inner corners; the widget is covered only when every one of them finds a
   different widget first. */
function videoWidgetCovered(id) {
  const element = widgetElements[id];
  if (!element || element.hidden || !element.isConnected) return false;
  const rect = element.getBoundingClientRect();
  if (rect.width < 24 || rect.height < 24) return false;
  if (rect.right <= 0 || rect.bottom <= 0 || rect.left >= window.innerWidth || rect.top >= window.innerHeight) return true;
  const points = [[0.5, 0.5], [0.25, 0.25], [0.75, 0.25], [0.25, 0.75], [0.75, 0.75]];
  let sampled = 0;
  for (const [fx, fy] of points) {
    const x = rect.left + rect.width * fx;
    const y = rect.top + rect.height * fy;
    let top = null;
    for (const node of document.elementsFromPoint(x, y)) {
      const info = widgetElementFromNode(node);
      if (info) {
        top = info.id;
        break;
      }
    }
    if (!top) continue;
    sampled += 1;
    if (top === id) return false;
  }
  return sampled > 0;
}

function syncPausedMediaPlayback() {
  const pause = pauseMediaEnabled();
  for (const id of WIDGET_IDS) {
    if (!isVideoWidgetId(id)) continue;
    const element = widgetElements[id];
    if (!element) continue;
    const video = element.querySelector(".media-widget-video");
    if (!video || !video.getAttribute("src") || element.hidden) continue;
    /* A level that holds video widgets on a still frame already decodes
       nothing; playing one back here would undo that. */
    if (!performanceFeature("videoWidgets")) continue;
    const hold = pause && (document.visibilityState === "hidden" || videoWidgetCovered(id));
    if (hold) {
      if (!video.paused) video.pause();
    } else if (video.paused) {
      video.play().catch(() => {});
    }
  }
  syncWallpaperVideoPlayback();
  /* Live stored-wallpaper cards are the other place several clips can run at
     once; the tab being in the background is enough reason to stop them. */
  syncWallpaperLibraryPreviews();
  syncGifWallpaperForHiddenTab();
}

function scheduleMediaPauseSync() {
  if (mediaPauseFrame !== null) return;
  mediaPauseFrame = requestAnimationFrame(() => {
    mediaPauseFrame = null;
    syncPausedMediaPlayback();
  });
}

function syncPauseMediaUI() {
  if (!performancePauseToggle) return;
  performancePauseToggle.checked = pauseMediaEnabled();
  performancePauseToggle.dataset.tierDefault = defaultPauseMediaForTier(perfSettings.tier) ? "on" : "off";
}

function setPauseMediaEnabled(enabled) {
  try {
    localStorage.setItem(pauseMediaStorageKey, enabled ? "on" : "off");
  } catch (error) {
    console.error("Couldn't save the media pause setting:", error);
    showToast("Couldn't save the media pause setting");
    syncPauseMediaUI();
    return;
  }
  syncPauseMediaUI();
  syncPausedMediaPlayback();
  showToast(enabled
    ? "Heavy media pauses when the tab is hidden or a widget is covered"
    : "Heavy media keeps playing when the tab is hidden or a widget is covered");
}

/* Hiding the tab needs an answer now, not on the next frame: a background rAF
   may be throttled to a crawl. Coming back is the one that can wait a frame. */
document.addEventListener("visibilitychange", () => {
  if (pauseMediaEnabled()) syncPausedMediaPlayback();
});
window.addEventListener("focus", () => {
  if (pauseMediaEnabled()) scheduleMediaPauseSync();
});

if (performancePauseToggle) {
  performancePauseToggle.addEventListener("change", () => setPauseMediaEnabled(performancePauseToggle.checked));
}

/* Each stored-wallpaper card decides at build time whether its clip plays live
   (that is the `libraryVideo` switch), and building one re-captures every
   poster frame. So the grid is only worth rebuilding when the level changes or
   when that one switch flips; a blur, motion or clock toggle leaves it alone,
   and no change rebuilds it twice. */
function setPerformanceTier(tier, options = {}) {
  if (!PERFORMANCE_TIERS.includes(tier)) return;
  const tierChanged = perfSettings.tier !== tier;
  const livePreviewsBefore = performanceFeature("libraryVideo");
  perfSettings.tier = tier;
  if (options.resetFeatures) perfSettings.features = { ...DEFAULT_PERFORMANCE_FEATURES };
  savePerformanceSettings();
  applyPerformanceProfile();
  /* The Apply button switch belongs to High and Very high only, so the level
     decides whether its rows show at all. */
  syncApplyButtonControls();
  /* A level can pin live previews on or off by itself, so compare the result
     rather than assuming the switch moved. */
  if (tierChanged || performanceFeature("libraryVideo") !== livePreviewsBefore) renderWallpaperGrid();
}

function setPerformanceFeature(id, value) {
  const locks = PERFORMANCE_LOCKS[perfSettings.tier] || {};
  if (Object.prototype.hasOwnProperty.call(locks, id)) return; // pinned by the level
  const livePreviewsBefore = performanceFeature("libraryVideo");
  perfSettings.features[id] = Boolean(value);
  savePerformanceSettings();
  applyPerformanceProfile();
  if (id === "libraryVideo" && performanceFeature("libraryVideo") !== livePreviewsBefore) renderWallpaperGrid();
}

if (performanceLibrary) {
  performanceLibrary.addEventListener("click", (event) => {
    const tierButton = event.target.closest("[data-perf-tier]");
    if (tierButton) {
      setPerformanceTier(tierButton.dataset.perfTier);
      return;
    }
    if (event.target.closest("#performance-reset")) {
      // A full reset also puts the media pause back on the level's default.
      try { localStorage.removeItem(pauseMediaStorageKey); } catch (error) { /* nothing to clear */ }
      setPerformanceTier("high", { resetFeatures: true });
      return;
    }
    if (event.target.closest("#performance-restore-level")) {
      setPerformanceTier(perfSettings.tier, { resetFeatures: true });
      return;
    }
    if (event.target.closest("#performance-use-suggested")) {
      /* The button applies the level that produced it, which is not always
         the core-count verdict — a measured frame rate can point at Balanced. */
      const target = performanceSuggestion ? performanceSuggestion.dataset.suggestedTier : "";
      setPerformanceTier(target || analyzePerformanceDevice().tier);
    }
  });
  performanceLibrary.addEventListener("change", (event) => {
    const input = event.target.closest("[data-perf-toggle]");
    if (input) setPerformanceFeature(input.dataset.perfToggle, input.checked);
  });
  watchBatteryLevel();
  /* Arrow keys move through the levels and pick as they go, so the group is
     keyboard-operable instead of four separate tab stops. */
  const tierGroup = performanceLibrary.querySelector(".performance-tiers");
  if (tierGroup) {
    tierGroup.addEventListener("keydown", (event) => {
      const buttons = [...tierGroup.querySelectorAll("[data-perf-tier]")];
      const current = buttons.indexOf(document.activeElement);
      if (current === -1) return;
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
      let next = null;
      if (step) next = (current + step + buttons.length) % buttons.length;
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = buttons.length - 1;
      if (next === null) return;
      event.preventDefault();
      buttons[next].focus();
      setPerformanceTier(buttons[next].dataset.perfTier);
    });
  }
}

/* ---------------------------------------------------------------------------
   Sync bookkeeping

   These keys describe this profile and its folder rather than a setting
   someone chose, so they never travel in a backup or the sync file and they
   never count as a change worth syncing.
--------------------------------------------------------------------------- */
const folderSyncAutoKey = "stillroom-folder-auto";
const folderSyncHashKey = "stillroom-folder-sync-hash";
const folderSyncSeenKey = "stillroom-folder-sync-seen";
const syncStampsKey = "stillroom-sync-stamps";
const folderSyncLocalKeys = new Set([
  "stillroom-folder-name",
  "stillroom-folder-sync-at",
  folderSyncAutoKey,
  folderSyncHashKey,
  folderSyncSeenKey,
  syncStampsKey,
  "stillroom-backup-nudge",
  "stillroom-last-backup",
  /* When a weekly day last took over describes this tab, not the setup someone
     chose, so it never travels in a backup or the sync file. */
  WEEKDAY_APPLIED_KEY,
  "stillroom-theme-weekday-applied",
  /* The day the to-do list last unticked itself is this profile's clock, not
     a setting someone chose. */
  "stillroom-todo-reset-day"
]);

/* ---------------------------------------------------------------------------
   Stamping writes

   A sync between two profiles is a merge, and a merge needs to know which side
   touched a value since the last exchange. Every setting written gets a stamp,
   whether the write came from a click or from an applied file, and every
   removal leaves a tombstone so that deleting a setting travels like any edit.
   The stamp is one number per key, so the whole map is a few hundred bytes.
--------------------------------------------------------------------------- */
const storageSetItem = Storage.prototype.setItem;
const storageRemoveItem = Storage.prototype.removeItem;

function readSyncStamps() {
  try {
    const parsed = JSON.parse(localStorage.getItem(syncStampsKey) || "{}");
    return {
      set: parsed && parsed.set && typeof parsed.set === "object" ? parsed.set : {},
      del: parsed && parsed.del && typeof parsed.del === "object" ? parsed.del : {}
    };
  } catch (error) {
    return { set: {}, del: {} };
  }
}

function writeSyncStamps(stamps) {
  try {
    /* Written with the untouched function: stamping a stamp would recurse. */
    storageSetItem.call(localStorage, syncStampsKey, JSON.stringify(stamps));
  } catch (error) {
    /* A full quota must never break the write that was being stamped. */
  }
}

function noteSyncWrite(id, removed = false) {
  const stamps = readSyncStamps();
  delete stamps.set[id];
  delete stamps.del[id];
  (removed ? stamps.del : stamps.set)[id] = Date.now();
  writeSyncStamps(stamps);
}

function trackSettingWrites() {
  try {
    Storage.prototype.setItem = function setItem(key, value) {
      const result = storageSetItem.call(this, key, value);
      try {
        if (this === localStorage && typeof key === "string" && key.startsWith("stillroom-") && !folderSyncLocalKeys.has(key)) {
          noteSyncWrite(`ls:${key}`);
        }
      } catch (error) {
        /* A stamp is a convenience; failing to record one must not fail the write. */
      }
      return result;
    };
    Storage.prototype.removeItem = function removeItem(key) {
      const result = storageRemoveItem.call(this, key);
      try {
        if (this === localStorage && typeof key === "string" && key.startsWith("stillroom-") && !folderSyncLocalKeys.has(key)) {
          noteSyncWrite(`ls:${key}`, true);
        }
      } catch (error) {
        /* See above. */
      }
      return result;
    };

    /* The preferences store and the media stores are written straight through
       IndexedDB, so their records are stamped at the same door. */
    const originalPut = IDBObjectStore.prototype.put;
    const originalDelete = IDBObjectStore.prototype.delete;
    const recordId = (store, value, key) => {
      if (key !== undefined && key !== null) return String(key);
      if (typeof store.keyPath === "string" && value) return String(value[store.keyPath]);
      return "";
    };
    const noteRecord = (store, value, key, removed) => {
      try {
        if (store.name === "preferences") {
          noteSyncWrite(`pref:${store.name}:${recordId(store, value, key)}`, removed);
        } else if (backupMediaStores.has(store.name)) {
          noteSyncWrite(`media:${store.name}:${recordId(store, value, key)}`, removed);
        }
      } catch (error) {
        /* See above. */
      }
    };
    IDBObjectStore.prototype.put = function put(value, key) {
      noteRecord(this, value, key, false);
      return key === undefined ? originalPut.call(this, value) : originalPut.call(this, value, key);
    };
    IDBObjectStore.prototype.delete = function deleteRecord(key) {
      noteRecord(this, null, key, true);
      return originalDelete.call(this, key);
    };
  } catch (error) {
    /* Without the hooks a sync still works; it just cannot tell which side
       changed a value, so both sides fall back to the push/pull direction. */
  }
}

trackSettingWrites();

function readBackupStorage() {
  const storage = {};
  for (let index = 0; index < localStorage.length; index += 1) {
    const key = localStorage.key(index);
    if (key && !folderSyncLocalKeys.has(key)) storage[key] = localStorage.getItem(key);
  }
  return storage;
}

function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || "");
      resolve(result.slice(result.indexOf(",") + 1));
    };
    reader.onerror = () => reject(reader.error || new Error("Could not read a stored file."));
    reader.readAsDataURL(blob);
  });
}

function base64ToBlob(base64, type) {
  const binary = atob(base64 || "");
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
  return new Blob([bytes], { type: type || "application/octet-stream" });
}

/* Stored records mix plain values with File and Blob objects, which JSON
   cannot hold, so those are tagged and carried as base64. */
async function encodeBackupValue(value) {
  if (value instanceof Blob) {
    return {
      __crystalWallFile: true,
      type: value.type || "",
      name: value.name || "",
      data: await blobToBase64(value)
    };
  }
  if (value instanceof ArrayBuffer || ArrayBuffer.isView(value)) {
    return { __crystalWallBytes: true, data: await blobToBase64(new Blob([value])) };
  }
  if (value instanceof Date) return { __crystalWallDate: value.toISOString() };
  if (Array.isArray(value)) return Promise.all(value.map((item) => encodeBackupValue(item)));
  if (value && typeof value === "object") {
    const encoded = {};
    for (const [key, item] of Object.entries(value)) encoded[key] = await encodeBackupValue(item);
    return encoded;
  }
  return value;
}

async function decodeBackupValue(value) {
  if (Array.isArray(value)) return Promise.all(value.map((item) => decodeBackupValue(item)));
  if (value && typeof value === "object") {
    if (value.__crystalWallFile) {
      const blob = base64ToBlob(value.data, value.type);
      return value.name ? new File([blob], value.name, { type: value.type }) : blob;
    }
    if (value.__crystalWallBytes) return base64ToBlob(value.data, "").arrayBuffer();
    if (value.__crystalWallDate) return new Date(value.__crystalWallDate);
    const decoded = {};
    for (const [key, item] of Object.entries(value)) decoded[key] = await decodeBackupValue(item);
    return decoded;
  }
  return value;
}

function openBackupDatabase(name) {
  const config = backupDatabaseConfig[name];
  return new Promise((resolve, reject) => {
    const request = window.indexedDB.open(name, config.version);
    request.onupgradeneeded = () => {
      const database = request.result;
      for (const [store, keyPath] of Object.entries(config.stores)) {
        if (!database.objectStoreNames.contains(store)) database.createObjectStore(store, { keyPath });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error(`Could not open ${name}.`));
    request.onblocked = () => reject(new Error(`Storage for ${name} is locked by another tab.`));
  });
}

async function backupDatabaseExists(name) {
  if (typeof indexedDB.databases !== "function") return true;
  const databases = await indexedDB.databases();
  return databases.some((entry) => entry.name === name);
}

/* Stores whose records are mostly image or audio bytes: these are what make a
   backup big, so they can be left out. Settings live in localStorage and in
   the preferences store, which are always included. */
const backupMediaStores = new Set(["wallpapers", "music-tracks", "photo-images"]);

/* A picture inside a photo or video widget is part of the widget, not library
   media: without it the card comes back empty, which reads as lost data. These
   stores therefore always travel, even in a settings-only backup; the media
   option only sheds the wallpaper and music libraries, which are the stores
   that actually get large. */
const backupWidgetMediaStores = new Set(["photo-images"]);

/* Without the media, an imported preferences record would still point at a
   wallpaper or track that is not in the file, so those pointers fall back to
   the bundled wallpaper and the bundled music. */
function settingsOnlyPreferences(records) {
  return records.map((record) => {
    if (record && record.key === "wallpaper-settings") {
      return { ...record, activeId: builtinWallpaperId, defaultId: builtinWallpaperId, userOrder: [] };
    }
    if (record && record.key === "music-settings" && typeof builtinRainTrack !== "undefined") {
      return { ...record, defaultId: builtinRainTrack.id };
    }
    return record;
  });
}

async function readBackupDatabase(name, includeMedia) {
  /* Opening a database that was never created would create an empty one, so a
     fresh profile does not end up with storage it never needed. */
  if (!(await backupDatabaseExists(name))) return null;
  const config = backupDatabaseConfig[name];
  const database = await openBackupDatabase(name);
  try {
    const dump = {};
    for (const store of Object.keys(config.stores)) {
      if (!database.objectStoreNames.contains(store)) continue;
      if (!includeMedia && backupMediaStores.has(store) && !backupWidgetMediaStores.has(store)) continue;
      const records = await new Promise((resolve, reject) => {
        const transaction = database.transaction(store, "readonly");
        const request = transaction.objectStore(store).getAll();
        transaction.oncomplete = () => resolve(request.result || []);
        transaction.onerror = () => reject(transaction.error || new Error(`Could not read ${store}.`));
      });
      dump[store] = await encodeBackupValue(
        !includeMedia && store === "preferences" ? settingsOnlyPreferences(records) : records
      );
    }
    return dump;
  } finally {
    database.close();
  }
}

async function writeBackupDatabase(name, dump) {
  const config = backupDatabaseConfig[name];
  const stores = Object.keys(config.stores).filter((store) => dump[store]);
  if (!stores.length) return 0;
  const database = await openBackupDatabase(name);
  try {
    const records = {};
    for (const store of stores) records[store] = await decodeBackupValue(dump[store]);
    await new Promise((resolve, reject) => {
      const transaction = database.transaction(stores, "readwrite");
      for (const store of stores) {
        const objectStore = transaction.objectStore(store);
        objectStore.clear();
        for (const record of records[store]) objectStore.put(record);
      }
      transaction.oncomplete = resolve;
      transaction.onerror = () => reject(transaction.error || new Error(`Could not restore ${name}.`));
      transaction.onabort = () => reject(transaction.error || new Error(`Restoring ${name} was interrupted.`));
    });
    return stores.reduce((total, store) => total + records[store].length, 0);
  } finally {
    database.close();
  }
}

/* One payload shape for both doors: the downloaded file and the sync folder. */
async function buildBackupPayload(includeMedia) {
  const payload = {
    format: backupFormatId,
    schema: backupSchemaVersion,
    exportedAt: new Date().toISOString(),
    /* The dev server is a plain page with no chrome.* API, so the version is
       optional rather than a reason to fail the export. */
    appVersion: typeof chrome !== "undefined" && chrome.runtime && chrome.runtime.getManifest
      ? chrome.runtime.getManifest().version
      : "dev",
    /* Recorded so the import can say what is missing instead of leaving the
       person wondering where their wallpaper and music went. */
    includesMedia: includeMedia,
    storage: readBackupStorage(),
    databases: {}
  };
  for (const name of Object.keys(backupDatabaseConfig)) {
    const dump = await readBackupDatabase(name, includeMedia);
    if (dump) payload.databases[name] = dump;
  }
  return payload;
}

/* Widget pictures are what makes a backup large even when it is meant to be
   small: they travel with the widget, so a 200 MB video lands in every export.
   Measuring them first lets the panel show the cost and ask before writing a
   file of that size. */
const backupWidgetMediaWarnBytes = 25 * 1024 * 1024;
let backupWidgetMediaConfirmed = false;
let backupWidgetMediaMeasurement = null;

function formatBackupBytes(bytes) {
  return bytes >= 1024 * 1024
    ? `${(bytes / (1024 * 1024)).toFixed(1)} MB`
    : `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

/* Only the photo-images store holds widget media, and each record keeps its
   picture as a data URL string, so the string length is what the backup adds. */
async function measureBackupWidgetMedia(force = false) {
  if (backupWidgetMediaMeasurement && !force) return backupWidgetMediaMeasurement;
  const empty = { count: 0, bytes: 0, largest: 0 };
  if (!(await backupDatabaseExists("stillroom-wallpapers"))) {
    backupWidgetMediaMeasurement = empty;
    return empty;
  }
  const database = await openBackupDatabase("stillroom-wallpapers");
  try {
    if (!database.objectStoreNames.contains("photo-images")) {
      backupWidgetMediaMeasurement = empty;
      return empty;
    }
    const records = await new Promise((resolve, reject) => {
      const transaction = database.transaction("photo-images", "readonly");
      const request = transaction.objectStore("photo-images").getAll();
      transaction.oncomplete = () => resolve(request.result || []);
      transaction.onerror = () => reject(transaction.error || new Error("Could not read photo storage."));
    });
    let bytes = 0;
    let largest = 0;
    for (const record of records) {
      const size = record && typeof record.data === "string" ? record.data.length : 0;
      bytes += size;
      if (size > largest) largest = size;
    }
    backupWidgetMediaMeasurement = { count: records.length, bytes, largest };
    return backupWidgetMediaMeasurement;
  } finally {
    database.close();
  }
}

function backupWidgetMediaSentence(info) {
  const pictures = info.count === 1
    ? "1 photo or video widget picture"
    : `${info.count} photo and video widget pictures`;
  const verb = info.count === 1 ? "adds" : "add";
  return `${pictures} ${verb} ≈${formatBackupBytes(info.bytes)} to every backup, because a widget without its picture comes back empty`;
}

/* The panel line and the export gate both read this, so they cannot disagree. */
async function syncBackupMediaCost() {
  if (!backupMediaCost) return;
  let info = { count: 0, bytes: 0, largest: 0 };
  try {
    info = await measureBackupWidgetMedia();
  } catch (error) {
    console.error("Couldn't measure widget media for the backup:", error);
    return;
  }
  if (!info.count || !info.bytes) {
    backupMediaCost.hidden = true;
    backupMediaCost.textContent = "";
    backupMediaCost.classList.remove("is-warning");
    return;
  }
  const large = info.bytes >= backupWidgetMediaWarnBytes;
  const largest = info.largest >= 1024 * 1024
    ? ` The largest alone is ${formatBackupBytes(info.largest)}.`
    : "";
  backupMediaCost.hidden = false;
  backupMediaCost.classList.toggle("is-warning", large);
  const remains = info.count === 1
    ? " It stays in a settings-only export too, so that file will not be small while it is here."
    : " They stay in a settings-only export too, so it will not be small while they are here.";
  backupMediaCost.textContent = `${backupWidgetMediaSentence(info)}.${largest}${large ? remains : ""}`;
}

function hideBackupMediaConfirm() {
  if (!backupMediaConfirm) return;
  backupMediaConfirm.hidden = true;
}

function showBackupMediaConfirm(info, includeMedia) {
  if (!backupMediaConfirm || !backupMediaConfirmCopy) return;
  const size = formatBackupBytes(info.bytes);
  const pictures = info.count === 1
    ? "Your photo or video widget picture"
    : `Your ${info.count} photo and video widget pictures`;
  const verb = info.count === 1 ? "adds" : "add";
  const kept = info.count === 1 ? "it is kept" : "they are kept";
  backupMediaConfirmCopy.textContent = includeMedia
    ? `${pictures} ${verb} ≈${size} to this file and come along in every backup. Export it now?`
    : `${pictures} ${verb} ≈${size}, and ${kept} even without wallpapers and music — so this settings-only file will be about that size. Export it anyway?`;
  backupMediaConfirm.hidden = false;
  setBackupStatus(null);
  if (typeof backupMediaConfirm.scrollIntoView === "function") {
    backupMediaConfirm.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }
}

async function exportBackup() {
  if (!backupExportButton) return;
  const label = backupExportButton.textContent;
  const includeMedia = !backupIncludeMedia || backupIncludeMedia.checked;
  let widgetMedia = { count: 0, bytes: 0, largest: 0 };
  try {
    widgetMedia = await measureBackupWidgetMedia(true);
  } catch (error) {
    console.error("Couldn't measure widget media for the backup:", error);
  }
  if (!backupWidgetMediaConfirmed && widgetMedia.bytes >= backupWidgetMediaWarnBytes) {
    showBackupMediaConfirm(widgetMedia, includeMedia);
    return;
  }
  backupWidgetMediaConfirmed = false;
  hideBackupMediaConfirm();
  backupExportButton.disabled = true;
  backupExportButton.textContent = "Preparing…";
  setBackupSummary(null);
  setBackupStatus(includeMedia
    ? "Collecting your settings, wallpapers, photos and music…"
    : "Collecting your settings and widget pictures — wallpapers and music are left out…");
  try {
    const payload = await buildBackupPayload(includeMedia);

    const blob = new Blob([JSON.stringify(payload)], { type: "application/json" });
    const fileName = backupFileName(payload);
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10000);

    const size = blob.size >= 1024 * 1024
      ? `${(blob.size / (1024 * 1024)).toFixed(1)} MB`
      : `${Math.max(1, Math.round(blob.size / 1024))} KB`;
    const widgetShare = widgetMedia.bytes
      ? ` ≈${formatBackupBytes(widgetMedia.bytes)} of it is photo and video widget pictures.`
      : "";
    setBackupStatus(includeMedia
      ? `Saved ${fileName} (${size}).${widgetShare} Import it on the other profile to get everything back.`
      : `Saved ${fileName} (${size}) without your wallpapers and music.${widgetShare} Photo and video widgets are in it, so they come back whole; the wallpaper and music libraries you added stay behind.`);
    localStorage.setItem(lastBackupStorageKey, String(Date.now()));
    syncBackupLastLine();
  } catch (error) {
    setBackupStatus(`Couldn't create the backup: ${error.message}`, true);
  } finally {
    backupExportButton.disabled = false;
    backupExportButton.textContent = label;
  }
}

/* The part that actually replaces the tab. Kept separate from the file dialog
   so the sync folder can apply a payload without asking for confirmation. */
async function applyBackupPayload(payload) {
  /* The chosen folder and the auto switch belong to this device, not to the
     file, so they survive the wipe that makes the import exact. Everything
     else in the file becomes this profile's state. */
  const kept = {};
  for (const key of ["stillroom-folder-name", folderSyncAutoKey]) {
    const value = localStorage.getItem(key);
    if (value !== null) kept[key] = value;
  }
  const previousKeys = Object.keys(readBackupStorage());

  localStorage.clear();
  for (const [key, value] of Object.entries(payload.storage || {})) {
    if (typeof value === "string") localStorage.setItem(key, value);
  }
  for (const [key, value] of Object.entries(kept)) localStorage.setItem(key, value);

  /* Show what was imported in an open panel instead of leaving the old value. */
  syncNightWallpaperToggle();
  syncNightWallpaper();
  /* The days in the file (or the tombstone that clears them) take effect here
     before the reload, and today's wallpaper can apply straight away. */
  weekdayAssignments = readWeekdayAssignments();
  weekdayAppliedStamp = readWeekdayAppliedStamp();
  if (wallpaperDialog && wallpaperDialog.open) renderWallpaperGrid();
  if (editingWallpaper) syncWallpaperWeekdayControl();

  /* An import is a change this profile made, so every key it writes is stamped
     and every key it drops leaves a tombstone: the folder picks up the import
     instead of quietly undoing it on the next sync. */
  const importedAt = Date.now();
  const importedStamps = { set: {}, del: {} };
  for (const key of Object.keys(payload.storage || {})) importedStamps.set[`ls:${key}`] = importedAt;
  for (const key of previousKeys) {
    if (!payload.storage || !(key in payload.storage)) importedStamps.del[`ls:${key}`] = importedAt;
  }
  writeSyncStamps(importedStamps);

  let stored = 0;
  for (const [name, dump] of Object.entries(payload.databases || {})) {
    if (!backupDatabaseConfig[name] || !dump) continue;
    stored += await writeBackupDatabase(name, dump);
  }

  const wallpaperDump = payload.databases && payload.databases["stillroom-wallpapers"];
  const hasMedia = typeof payload.includesMedia === "boolean"
    ? payload.includesMedia
    : Boolean(wallpaperDump && Object.keys(wallpaperDump).some((store) => backupMediaStores.has(store)));

  return { settingCount: Object.keys(payload.storage || {}).length, stored, hasMedia };
}

/* ---------------------------------------------------------------------------
   Undo

   One step back for the changes that cannot simply be clicked again: deleting
   a wallpaper, photo, music track or theme, importing a backup, and a manual
   merge with the sync folder. The snapshot lives in its own database because
   it can hold megabytes of media, and a new snapshot replaces the old one, so
   this is one step rather than a history.
--------------------------------------------------------------------------- */
const undoDatabaseName = "stillroom-undo";
const undoRecordId = "last";
const backupUndo = document.querySelector("#backup-undo");
const backupUndoButton = document.querySelector("#backup-undo-button");
const backupUndoCopy = document.querySelector("#backup-undo-copy");

function undoDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(undoDatabaseName, 1);
    request.onupgradeneeded = () => {
      if (!request.result.objectStoreNames.contains("snapshots")) {
        request.result.createObjectStore("snapshots", { keyPath: "id" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error("Undo storage is unavailable."));
  });
}

async function readUndoRecord() {
  try {
    const database = await undoDatabase();
    try {
      return await new Promise((resolve, reject) => {
        const transaction = database.transaction("snapshots", "readonly");
        const request = transaction.objectStore("snapshots").get(undoRecordId);
        request.onsuccess = () => resolve(request.result || null);
        request.onerror = () => reject(request.error || new Error("Couldn't read the undo record."));
      });
    } finally {
      database.close();
    }
  } catch (error) {
    return null;
  }
}

async function writeUndoRecord(record) {
  const database = await undoDatabase();
  try {
    await new Promise((resolve, reject) => {
      const transaction = database.transaction("snapshots", "readwrite");
      transaction.objectStore("snapshots").put(record);
      transaction.oncomplete = resolve;
      transaction.onerror = () => reject(transaction.error || new Error("Couldn't keep the undo record."));
    });
  } finally {
    database.close();
  }
}

async function clearUndoRecord() {
  try {
    const database = await undoDatabase();
    try {
      await new Promise((resolve) => {
        const transaction = database.transaction("snapshots", "readwrite");
        transaction.objectStore("snapshots").delete(undoRecordId);
        transaction.oncomplete = resolve;
        transaction.onerror = resolve;
      });
    } finally {
      database.close();
    }
  } catch (error) {
    /* Nothing to clear. */
  }
}

/* Reads whole stores when no ids are given, or just the named records. */
function readUndoRecords(database, store, ids) {
  if (!database.objectStoreNames.contains(store)) return Promise.resolve([]);
  return new Promise((resolve) => {
    const transaction = database.transaction(store, "readonly");
    const objectStore = transaction.objectStore(store);
    const found = [];
    if (ids && ids.length) {
      for (const id of ids) {
        const request = objectStore.get(id);
        request.onsuccess = () => {
          if (request.result !== undefined) found.push(request.result);
        };
      }
    } else {
      const request = objectStore.getAll();
      request.onsuccess = () => found.push(...(request.result || []));
    }
    transaction.oncomplete = () => resolve(found);
    transaction.onerror = () => resolve(found);
  });
}

/* Snapshot before a delete: the settings that pointed at the item come along,
   and so does the whole settings map, because a photo widget's position lives
   there. */
async function captureUndoState({ label, stores = [] }) {
  try {
    const record = {
      id: undoRecordId,
      at: Date.now(),
      label,
      storage: readBackupStorage(),
      stores: [],
      preferences: []
    };
    if (stores.length) {
      const database = await openBackupDatabase("stillroom-wallpapers");
      try {
        record.preferences = await readUndoRecords(database, "preferences", []);
        for (const entry of stores) {
          record.stores.push({
            store: entry.store,
            records: await readUndoRecords(database, entry.store, entry.ids || [])
          });
        }
      } finally {
        database.close();
      }
    }
    await writeUndoRecord(record);
    syncUndoUI();
    return true;
  } catch (error) {
    return false;
  }
}

/* Snapshot before a wholesale replace: a whole payload, media included, taken
   from the state that is about to be overwritten. */
async function captureUndoPayload(label, payload) {
  try {
    await writeUndoRecord({
      id: undoRecordId,
      at: Date.now(),
      label,
      payload,
      storage: {},
      stores: [],
      preferences: []
    });
    syncUndoUI();
  } catch (error) {
    /* No snapshot still means the change the person asked for happens. */
  }
}

async function syncUndoUI() {
  if (!backupUndo) return;
  const record = await readUndoRecord();
  if (!record) {
    backupUndo.hidden = true;
    if (backupUndoCopy) backupUndoCopy.textContent = "";
    return;
  }
  const when = new Date(record.at).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
  backupUndo.hidden = false;
  if (backupUndoCopy) {
    backupUndoCopy.textContent = `${record.label} (${when}). Undo puts everything back the way it was before it.`;
  }
}

async function undoLastChange() {
  const record = await readUndoRecord();
  if (!record) {
    setBackupStatus("There is nothing to undo.");
    return;
  }
  try {
    if (record.payload) {
      await applyBackupPayload(record.payload);
    } else {
      const database = await openBackupDatabase("stillroom-wallpapers");
      try {
        const names = new Set(["preferences"]);
        for (const entry of record.stores || []) names.add(entry.store);
        const stores = [...names].filter((name) => database.objectStoreNames.contains(name));
        await new Promise((resolve, reject) => {
          const transaction = database.transaction(stores, "readwrite");
          const preferences = transaction.objectStore("preferences");
          for (const item of record.preferences || []) preferences.put(item);
          for (const entry of record.stores || []) {
            if (!database.objectStoreNames.contains(entry.store)) continue;
            const objectStore = transaction.objectStore(entry.store);
            for (const item of entry.records || []) objectStore.put(item);
          }
          transaction.oncomplete = resolve;
          transaction.onerror = () => reject(transaction.error || new Error("Could not restore the deleted items."));
        });
      } finally {
        database.close();
      }
      for (const [key, value] of Object.entries(record.storage || {})) {
        if (typeof value === "string") localStorage.setItem(key, value);
      }
    }
    await clearUndoRecord();
    setBackupStatus(`Undone: ${record.label}. Reloading…`);
    setTimeout(() => location.reload(), 700);
  } catch (error) {
    setBackupStatus(`Couldn't undo that: ${error.message}`, true);
  }
  await syncUndoUI();
}

if (backupUndoButton) {
  backupUndoButton.addEventListener("click", () => runFolderButton(backupUndoButton, "Undoing…", () => undoLastChange()));
}
syncUndoUI();

async function importBackup(file) {
  setBackupSummary(null);
  setBackupStatus(`Reading ${file.name}…`);
  let payload;
  try {
    payload = JSON.parse(await file.text());
  } catch {
    throw new Error("That file is not readable JSON.");
  }
  if (!payload || payload.format !== backupFormatId) {
    throw new Error("That file is not a Crystal Wall backup.");
  }
  if (!payload.storage || typeof payload.storage !== "object") {
    throw new Error("The backup contains no settings.");
  }

  const settingCount = Object.keys(payload.storage).length;
  setBackupSummary(describeBackup(file, payload));
  /* Paint the summary before the confirm dialog covers the page; otherwise the
     line appears only after the question has already been answered. */
  await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  /* Backups made before the option existed carry no flag, so the stores in the
     file are used instead: no media store means there is no media in it. */
  const wallpaperDump = payload.databases && payload.databases["stillroom-wallpapers"];
  const hasMedia = typeof payload.includesMedia === "boolean"
    ? payload.includesMedia
    : Boolean(wallpaperDump && Object.keys(wallpaperDump).some((store) => backupMediaStores.has(store)));

  const confirmed = window.confirm(
    `Import "${file.name}"?\n\n` +
    `This replaces everything on this new tab: ${pluralCount(settingCount, "setting")}` +
    (hasMedia
      ? " plus the wallpapers, music and widget pictures in the file.\n\n"
      : ".\n\nThis backup leaves out wallpapers and music. Photo and video widgets are in it, " +
        "and anything stored here for wallpapers and music is left as it is.\n\n") +
    "The page reloads when it finishes."
  );
  if (!confirmed) {
    setBackupStatus("Import cancelled — nothing was changed.");
    return;
  }

  await captureUndoPayload(`Imported ${file.name}`, await readLocalSnapshot(true));
  const applied = await applyBackupPayload(payload);
  setBackupStatus(applied.hasMedia
    ? `Imported ${applied.settingCount} settings and ${applied.stored} stored items. Reloading…`
    : `Imported ${applied.settingCount} settings and the widget pictures. Wallpapers and music were left alone. Reloading…`);
  setTimeout(() => location.reload(), 700);
}

if (backupExportButton) {
  backupExportButton.addEventListener("click", () => exportBackup());
}

if (backupMediaContinue) {
  backupMediaContinue.addEventListener("click", () => {
    backupWidgetMediaConfirmed = true;
    hideBackupMediaConfirm();
    exportBackup();
  });
}

if (backupMediaCancel) {
  backupMediaCancel.addEventListener("click", () => {
    hideBackupMediaConfirm();
    setBackupStatus("Export cancelled — nothing was written.");
  });
}

if (backupImportButton && backupFileInput) {
  backupImportButton.addEventListener("click", () => backupFileInput.click());
  backupFileInput.addEventListener("change", async () => {
    const file = backupFileInput.files && backupFileInput.files[0];
    backupFileInput.value = "";
    if (!file) return;
    backupImportButton.disabled = true;
    try {
      await importBackup(file);
    } catch (error) {
      setBackupSummary(null);
      setBackupStatus(`Couldn't import the backup: ${error.message}`, true);
    } finally {
      backupImportButton.disabled = false;
    }
  });
}

/* ---------------------------------------------------------------------------
   Backup reminder
   A backup is only useful if it exists when you need it, so the panel shows
   when the last one was taken and a quiet toast appears after a month
   without one — at most once a week, and never on a fresh profile.
--------------------------------------------------------------------------- */

const lastBackupStorageKey = "stillroom-last-backup";
const backupNudgeStorageKey = "stillroom-backup-nudge";
const backupReminderAge = 30 * 24 * 60 * 60 * 1000;
const backupNudgeGap = 7 * 24 * 60 * 60 * 1000;

function syncBackupLastLine() {
  if (!backupLast) return;
  const stored = Number(localStorage.getItem(lastBackupStorageKey) || 0);
  if (!stored) {
    backupLast.textContent = "No backup has been taken from this profile yet.";
    return;
  }
  const when = new Date(stored).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
  const days = Math.floor((Date.now() - stored) / (24 * 60 * 60 * 1000));
  const age = days <= 0 ? "today" : days === 1 ? "yesterday" : `${days} days ago`;
  backupLast.textContent = `Last backup: ${when} (${age}).`;
}

function maybeNudgeBackup() {
  const now = Date.now();
  const last = Number(localStorage.getItem(lastBackupStorageKey) || 0);
  if (last && now - last < backupReminderAge) return;
  const nudged = Number(localStorage.getItem(backupNudgeStorageKey) || 0);
  if (nudged && now - nudged < backupNudgeGap) return;
  /* Nothing worth saving on a brand-new profile. */
  if (Object.keys(readBackupStorage()).length < 4) return;
  localStorage.setItem(backupNudgeStorageKey, String(now));
  window.setTimeout(() => {
    showToast("Your new tab hasn't been backed up in a while — Settings → Backup");
  }, 2600);
}

syncBackupLastLine();
maybeNudgeBackup();

/* ---------------------------------------------------------------------------
   Notes
   A plain pad stored as one string; the widget chrome (move, resize, fade,
   hide, Zen row) comes from the widget registry like every other widget.
--------------------------------------------------------------------------- */

const notesInput = document.querySelector("#notes-input");
const notesStorageKey = "stillroom-notes";

if (notesInput) {
  notesInput.value = localStorage.getItem(notesStorageKey) || "";
  notesInput.addEventListener("input", () => {
    localStorage.setItem(notesStorageKey, notesInput.value);
  });
}

/* ---------------------------------------------------------------------------
   Command palette (Ctrl/Cmd+K)

   One search box over everything the page can jump to: the settings panels,
   the stored wallpapers, the themes and the quick links. It is a <dialog> on
   purpose — the settings window is one too, and a plain overlay would sit
   behind it in the top layer.
--------------------------------------------------------------------------- */

const commandPalette = document.querySelector("#command-palette");
const commandPaletteInput = document.querySelector("#command-palette-input");
const commandPaletteResults = document.querySelector("#command-palette-results");
let paletteEntries = [];
let paletteMatches = [];
let paletteIndex = 0;

const PALETTE_PANELS = [
  ["Wallpaper", showWallpaperLibrary],
  ["Themes", showThemesLibrary],
  ["Music", showMusicLibrary],
  ["Quotes", showQuotesLibrary],
  ["Time & Weather", showTimeWeatherLibrary],
  ["Widgets", showWidgetsLibrary],
  ["Performance", showPerformanceLibrary],
  ["Zen view", showZenLibrary],
  ["Shortcuts", showShortcutsLibrary],
  ["Backup", showBackupLibrary]
];

function openSettingsFromPalette(showPanel) {
  showPanel();
  if (!wallpaperDialog) return;
  if (!wallpaperDialog.open) {
    wallpaperDialog.style.display = "grid";
    wallpaperDialog.showModal();
    setWallpaperMotionPaused(true);
  }
}

function buildPaletteEntries() {
  const entries = [];
  for (const [label, showPanel] of PALETTE_PANELS) {
    entries.push({ kind: "Setting", label, run: () => openSettingsFromPalette(showPanel) });
  }
  for (const themeId of Object.keys(themePresets)) {
    const preset = themePresets[themeId];
    const label = (preset && preset.label) || themeId;
    entries.push({ kind: "Theme", label, run: () => setTheme(themeId) });
  }
  for (const wallpaper of getAllWallpapers()) {
    entries.push({
      kind: "Wallpaper",
      label: wallpaper.name || "Wallpaper",
      run: () => {
        openSettingsFromPalette(showWallpaperLibrary);
        renderWallpaperGrid();
        openWallpaperEditor(getWallpaperById(wallpaper.id));
      }
    });
  }
  for (const link of quickLinks) {
    const url = quickLinkUrl(link.url);
    if (!url) continue;
    entries.push({
      kind: "Link",
      label: (link.label || "").trim() || quickLinkHostLabel(url),
      run: () => { window.location.href = url; }
    });
  }
  entries.push({ kind: "Action", label: zenActive ? "Leave Zen view" : "Enter Zen view", run: () => setZenActive(!zenActive) });
  return entries;
}

/* Substring hits rank above scattered-letter hits, so typing "them" puts the
   Themes panel first instead of every label that happens to contain t, h, e, m. */
function paletteScore(text, query) {
  const haystack = text.toLowerCase();
  const needle = query.toLowerCase();
  const direct = haystack.indexOf(needle);
  if (direct !== -1) return 1000 - direct;
  let index = 0;
  for (const character of needle) {
    index = haystack.indexOf(character, index);
    if (index === -1) return -1;
    index += 1;
  }
  return 1;
}

function setPaletteActive(index) {
  const items = [...commandPaletteResults.querySelectorAll(".command-palette-item")];
  if (!items.length) return;
  paletteIndex = (index + items.length) % items.length;
  items.forEach((item, itemIndex) => {
    const active = itemIndex === paletteIndex;
    item.classList.toggle("is-active", active);
    item.setAttribute("aria-selected", String(active));
    if (active) item.scrollIntoView({ block: "nearest" });
  });
}

function renderCommandPalette(query = "") {
  if (!commandPaletteResults) return;
  const trimmed = query.trim();
  paletteMatches = trimmed
    ? paletteEntries
      .map((entry) => ({ entry, score: paletteScore(`${entry.label} ${entry.kind}`, trimmed) }))
      .filter((item) => item.score >= 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 40)
      .map((item) => item.entry)
    : paletteEntries.slice(0, 40);
  paletteIndex = 0;
  commandPaletteResults.replaceChildren();
  if (!paletteMatches.length) {
    const empty = document.createElement("p");
    empty.className = "command-palette-empty";
    empty.textContent = `Nothing matches “${trimmed}”.`;
    commandPaletteResults.append(empty);
    return;
  }
  paletteMatches.forEach((entry, index) => {
    const item = document.createElement("button");
    item.type = "button";
    item.className = `command-palette-item${index === 0 ? " is-active" : ""}`;
    item.dataset.paletteIndex = String(index);
    item.setAttribute("role", "option");
    item.setAttribute("aria-selected", String(index === 0));
    const kind = document.createElement("span");
    kind.className = "command-palette-kind";
    kind.textContent = entry.kind;
    const label = document.createElement("span");
    label.className = "command-palette-label";
    label.textContent = entry.label;
    item.append(kind, label);
    commandPaletteResults.append(item);
  });
}

function openCommandPalette() {
  if (!commandPalette) return;
  paletteEntries = buildPaletteEntries();
  if (commandPaletteInput) commandPaletteInput.value = "";
  renderCommandPalette("");
  if (!commandPalette.open && typeof commandPalette.showModal === "function") commandPalette.showModal();
  else commandPalette.hidden = false;
  if (commandPaletteInput) commandPaletteInput.focus();
}

function closeCommandPalette() {
  if (!commandPalette) return;
  if (commandPalette.open) commandPalette.close();
  else commandPalette.hidden = true;
}

function runPaletteEntry(entry) {
  if (!entry) return;
  closeCommandPalette();
  entry.run();
}

if (commandPalette) {
  commandPalette.addEventListener("click", (event) => {
    if (event.target === commandPalette) {
      closeCommandPalette();
      return;
    }
    const item = event.target.closest("[data-palette-index]");
    if (item) runPaletteEntry(paletteMatches[Number(item.dataset.paletteIndex)]);
  });
  commandPalette.addEventListener("cancel", (event) => {
    event.preventDefault();
    closeCommandPalette();
  });
  if (commandPaletteInput) {
    commandPaletteInput.addEventListener("input", () => renderCommandPalette(commandPaletteInput.value));
    commandPaletteInput.addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        setPaletteActive(paletteIndex + 1);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        setPaletteActive(paletteIndex - 1);
      } else if (event.key === "Enter") {
        event.preventDefault();
        runPaletteEntry(paletteMatches[paletteIndex]);
      } else if (event.key === "Escape") {
        event.preventDefault();
        closeCommandPalette();
      }
    });
  }
}

/* ---------------------------------------------------------------------------
   Keyboard shortcuts
   Ctrl/Cmd+K opens the command palette and / focuses search, Alt+Z toggles Zen
   view, and the arrow keys step between quick links once one of them has
   focus. Anything typed into a field is left alone, and the settings dialog
   keeps its own key handling.
--------------------------------------------------------------------------- */

function isTypingTarget(target) {
  if (!target || !target.tagName) return false;
  const tag = target.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target.isContentEditable;
}

function focusSearchBox() {
  if (!searchInput) return;
  searchInput.focus();
  searchInput.select();
}

document.addEventListener("keydown", (event) => {
  if (wallpaperDialog && wallpaperDialog.open) {
    /* The binding that opens Settings closes it again. Panel shortcuts are
       left alone here, and a shortcut being recorded is never intercepted. */
    if (customShortcutListening) return;
    const combo = shortcutComboFromEvent(event);
    if (!combo) return;
    const modifiers = combo.split("+").slice(0, -1);
    if (!modifiers.some((part) => part === "ctrl" || part === "alt")) return;
    const closeShortcut = readCustomShortcuts().find((entry) => entry.combo === combo && entry.action === "settings");
    if (!closeShortcut) return;
    event.preventDefault();
    runCustomShortcut(closeShortcut);
    return;
  }
  const customShortcut = matchCustomShortcut(event);
  if (customShortcut) {
    event.preventDefault();
    runCustomShortcut(customShortcut);
    return;
  }
  if (event.key === "Escape" && document.activeElement === searchInput) {
    searchInput.blur();
    return;
  }

  const key = event.key.toLowerCase();
  if (event.altKey && !event.ctrlKey && !event.metaKey && key === "z") {
    event.preventDefault();
    setZenActive(!zenActive);
    return;
  }
  if ((event.metaKey || event.ctrlKey) && !event.altKey && key === "k") {
    event.preventDefault();
    if (commandPalette && commandPalette.open) closeCommandPalette();
    else openCommandPalette();
    return;
  }
  if (event.key === "/" && !event.ctrlKey && !event.metaKey && !event.altKey) {
    if (isTypingTarget(event.target)) return;
    event.preventDefault();
    focusSearchBox();
    return;
  }
  if (isTypingTarget(event.target)) return;
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;

  const shortcuts = [...document.querySelectorAll(".shortcuts .shortcut")];
  const current = shortcuts.indexOf(document.activeElement);
  if (current === -1) return;
  event.preventDefault();
  const step = event.key === "ArrowRight" ? 1 : -1;
  shortcuts[(current + step + shortcuts.length) % shortcuts.length].focus();
});


/* ---------------------------------------------------------------------------
   Folder sync

   A folder the user picks is the meeting point between profiles: one writes
   crystal-wall-sync.json into it, another chooses the same folder and applies
   what is inside. The directory handle is kept in IndexedDB because a
   FileSystemHandle cannot be serialised into localStorage; the permission is
   re-requested from the click that uses it, which Chrome accepts because that
   click is a user gesture.
--------------------------------------------------------------------------- */

const folderSyncStatusElement = document.querySelector("#backup-folder-status");
const folderSyncChooseButton = document.querySelector("#backup-folder-choose");
const folderSyncPushButton = document.querySelector("#backup-folder-push");
const folderSyncPullButton = document.querySelector("#backup-folder-pull");
const folderSyncAutoToggle = document.querySelector("#backup-folder-auto");
const folderSyncMediaToggle = document.querySelector("#backup-folder-media");
const folderSyncFileName = "crystal-wall-sync.json";
const folderSyncStampKey = "stillroom-folder-sync-at";
const folderSyncNameKey = "stillroom-folder-name";
const folderSyncDatabaseName = "stillroom-folder-sync";

function setFolderSyncStatus(message, isError = false) {
  if (!folderSyncStatusElement) return;
  folderSyncStatusElement.textContent = message;
  folderSyncStatusElement.classList.toggle("is-error", Boolean(isError));
}

function folderSyncDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(folderSyncDatabaseName, 1);
    request.onupgradeneeded = () => {
      if (!request.result.objectStoreNames.contains("handles")) request.result.createObjectStore("handles");
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error("Folder storage is unavailable."));
  });
}

async function readFolderHandle() {
  try {
    const database = await folderSyncDatabase();
    return await new Promise((resolve, reject) => {
      const transaction = database.transaction("handles", "readonly");
      const request = transaction.objectStore("handles").get("folder");
      request.onsuccess = () => resolve(request.result || null);
      request.onerror = () => reject(request.error || new Error("Couldn't read the saved folder."));
    });
  } catch (error) {
    return null;
  }
}

async function storeFolderHandle(handle) {
  const database = await folderSyncDatabase();
  await new Promise((resolve, reject) => {
    const transaction = database.transaction("handles", "readwrite");
    transaction.objectStore("handles").put(handle, "folder");
    transaction.oncomplete = resolve;
    transaction.onerror = () => reject(transaction.error || new Error("Couldn't remember that folder."));
  });
}

async function ensureFolderPermission(handle) {
  const options = { mode: "readwrite" };
  if ((await handle.queryPermission(options)) === "granted") return true;
  return (await handle.requestPermission(options)) === "granted";
}

async function readFolderSyncFile(handle) {
  let fileHandle;
  try {
    fileHandle = await handle.getFileHandle(folderSyncFileName);
  } catch (error) {
    if (error.name === "NotFoundError") return null;
    throw error;
  }
  const file = await fileHandle.getFile();
  const text = await file.text();
  try {
    return JSON.parse(text);
  } catch (error) {
    throw new Error("The sync file in that folder is not readable JSON.");
  }
}

async function writeFolderSyncFile(handle, payload) {
  const fileHandle = await handle.getFileHandle(folderSyncFileName, { create: true });
  const writable = await fileHandle.createWritable();
  await writable.write(JSON.stringify(payload));
  await writable.close();
}

function folderSyncLabel() {
  const name = localStorage.getItem(folderSyncNameKey) || "";
  if (!name) {
    setFolderSyncStatus("No folder chosen yet.");
    return;
  }
  const stamp = Number(localStorage.getItem(folderSyncStampKey) || 0);
  const auto = folderSyncAutoOn() ? " Auto sync is on." : "";
  setFolderSyncStatus(stamp
    ? `Folder: ${name} — last synced ${new Date(stamp).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" })}.${auto}`
    : `Folder: ${name} — press Sync push to save here or Sync pull to take what is in it.${auto}`);
}

async function chooseSyncFolder() {
  if (typeof window.showDirectoryPicker !== "function") {
    setFolderSyncStatus("This Chrome build doesn't let the extension open folders. Use Export and Import instead.", true);
    return;
  }
  try {
    const handle = await window.showDirectoryPicker({ id: "crystal-wall-sync", mode: "readwrite" });
    await storeFolderHandle(handle);
    localStorage.setItem(folderSyncNameKey, handle.name);
    /* The stamp is left as it is: a profile that has never synced has none, so
       its first press takes the folder's copy, while the profile that wrote it
       keeps pushing because its stamp matches the file. */
    syncFolderAutoState();
    folderSyncLabel();
    showToast(`Folder set to ${handle.name}`);
  } catch (error) {
    if (error && error.name === "AbortError") return;
    setFolderSyncStatus(`Couldn't use that folder: ${error.message}`, true);
  }
}

function folderSyncHash(text) {
  let hash = 5381;
  for (let index = 0; index < text.length; index += 1) {
    hash = ((hash << 5) + hash + text.charCodeAt(index)) | 0;
  }
  return `${text.length}:${hash}`;
}

function folderSyncAutoOn() {
  return localStorage.getItem(folderSyncAutoKey) === "on";
}

function folderSyncMediaSelected() {
  return !folderSyncMediaToggle || folderSyncMediaToggle.checked;
}

function folderSyncFingerprint() {
  const storage = readBackupStorage();
  const keys = Object.keys(storage).sort();
  return JSON.stringify(keys.map((key) => [key, storage[key]]));
}

/* Record counts stand in for the media itself: an uploaded wallpaper or track
   shows up here without reading the blobs every four seconds. */
async function folderMediaSignature() {
  try {
    const database = await openBackupDatabase("stillroom-wallpapers");
    const stores = ["wallpapers", "music-tracks", "photo-images"];
    const counts = await Promise.all(stores.map((store) => new Promise((resolve) => {
      const request = database.transaction(store, "readonly").objectStore(store).count();
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => resolve(0);
    })));
    database.close();
    return counts.join("/");
  } catch (error) {
    return "";
  }
}

async function folderSyncSignature() {
  return `${folderSyncFingerprint()}|${await folderMediaSignature()}`;
}

/* What a file holds, as one short string: its settings and how many records
   each store has. A tick uses it to notice a changed file without trusting the
   clock of the machine that wrote it. */
function folderRemoteFingerprint(payload) {
  if (!payload) return "";
  const counts = [];
  const dumps = payload.databases || {};
  for (const name of Object.keys(dumps).sort()) {
    const stores = dumps[name] || {};
    for (const store of Object.keys(stores).sort()) {
      counts.push(`${name}/${store}:${Array.isArray(stores[store]) ? stores[store].length : 0}`);
    }
  }
  return folderSyncHash(`${folderSyncHash(JSON.stringify(payload.storage || {}))}|${counts.join(",")}`);
}

/* ---------------------------------------------------------------------------
   Merging

   A sync is a merge, not a copy. Each profile stamps every value it writes
   (trackSettingWrites) and the file carries those stamps, so a value only one
   side touched takes that side, a value nobody touched keeps its agreement,
   and a removal leaves a tombstone that travels like any edit. Only the same
   setting changed on both sides needs a winner, and then the newer stamp wins.
--------------------------------------------------------------------------- */
function syncStampAt(stamps, id) {
  if (!stamps) return 0;
  const set = stamps.set ? Number(stamps.set[id] || 0) : 0;
  const removed = stamps.del ? Number(stamps.del[id] || 0) : 0;
  return Math.max(set, removed);
}

function syncRemovedSince(stamps, id, syncPoint) {
  return Boolean(stamps && stamps.del && Number(stamps.del[id] || 0) > syncPoint);
}

function syncValueHash(value) {
  return value === null || value === undefined ? "none" : folderSyncHash(String(value));
}

function syncPickSide(id, localValue, remoteValue, context) {
  if (syncValueHash(localValue) === syncValueHash(remoteValue)) return "same";
  const localAt = syncStampAt(context.localStamps, id);
  const remoteAt = syncStampAt(context.remoteStamps, id);
  const localChanged = localAt > context.syncPoint;
  const remoteChanged = remoteAt > context.syncPoint;
  if (localChanged && !remoteChanged) return "local";
  if (remoteChanged && !localChanged) return "remote";
  if (!localChanged && !remoteChanged) return context.prefer;
  if (remoteAt > localAt) return "remote";
  if (localAt > remoteAt) return "local";
  return context.prefer;
}

function syncStorageDiffers(left, right) {
  const keys = new Set([...Object.keys(left), ...Object.keys(right)]);
  for (const key of keys) {
    if (folderSyncLocalKeys.has(key)) continue;
    const a = key in left ? left[key] : null;
    const b = key in right ? right[key] : null;
    if (a !== b) return true;
  }
  return false;
}

function folderSyncAppVersion() {
  return typeof chrome !== "undefined" && chrome.runtime && chrome.runtime.getManifest
    ? chrome.runtime.getManifest().version
    : "dev";
}

async function mergeFolderDatabases(remote, context, includeMedia) {
  const remoteDumps = remote.databases || {};
  const merged = {};
  const writes = {};
  let localDirty = false;
  let fileDirty = false;
  let pushRecords = 0;
  let takeRecords = 0;

  for (const name of Object.keys(backupDatabaseConfig)) {
    const config = backupDatabaseConfig[name];
    const localDump = await readBackupDatabase(name, includeMedia);
    const remoteDump = remoteDumps[name] || null;
    if (!localDump && !remoteDump) continue;
    const stores = new Set([...Object.keys(localDump || {}), ...Object.keys(remoteDump || {})]);
    const mergedStores = {};

    for (const store of stores) {
      const keyPath = config.stores[store];
      if (!keyPath) continue;
      /* Media left out of this profile's folder copy cannot be compared, and a
         pull must not delete wallpapers just because the file has none. */
      if (!includeMedia && backupMediaStores.has(store) && !backupWidgetMediaStores.has(store)) continue;
      const localRecords = (localDump && localDump[store]) || [];
      const remoteRecords = remoteDump && Array.isArray(remoteDump[store]) ? remoteDump[store] : null;
      const localMap = new Map(localRecords.map((record) => [String(record[keyPath]), record]));
      const remoteMap = new Map((remoteRecords || []).map((record) => [String(record[keyPath]), record]));
      const keep = [];
      const put = [];
      const remove = [];
      /* The preferences store holds a handful of small named records, so those
         are merged value by value. Every other store is a bag of records with
         random ids, where one side having a record the other lacks simply
         means it was added there. */
      const fieldBased = store === "preferences";

      for (const id of new Set([...localMap.keys(), ...remoteMap.keys()])) {
        const localRecord = localMap.get(id) || null;
        const remoteRecord = remoteMap.get(id) || null;
        if (fieldBased) {
          const localValue = localRecord ? JSON.stringify(localRecord) : null;
          const remoteValue = remoteRecord ? JSON.stringify(remoteRecord) : null;
          const side = syncPickSide(`pref:${store}:${id}`, localValue, remoteValue, context);
          const chosen = side === "remote" ? remoteRecord : localRecord;
          if (chosen) keep.push(chosen);
          if (side === "remote") {
            takeRecords += 1;
            if (remoteRecord) { put.push(remoteRecord); localDirty = true; }
            else { remove.push(id); localDirty = true; }
          } else if (side === "local") {
            pushRecords += 1;
            fileDirty = true;
          }
          continue;
        }
        if (localRecord && remoteRecord) {
          keep.push(localRecord);
          continue;
        }
        if (localRecord) {
          if (syncRemovedSince(context.remoteStamps, `media:${store}:${id}`, context.syncPoint)) {
            remove.push(id);
            localDirty = true;
            continue;
          }
          keep.push(localRecord);
          fileDirty = true;
          pushRecords += 1;
          continue;
        }
        if (syncRemovedSince(context.localStamps, `media:${store}:${id}`, context.syncPoint)) {
          /* This profile removed it: the removal is what the file should get. */
          fileDirty = true;
          continue;
        }
        keep.push(remoteRecord);
        put.push(remoteRecord);
        takeRecords += 1;
        localDirty = true;
      }

      mergedStores[store] = keep;
      if (put.length || remove.length) {
        if (!writes[name]) writes[name] = {};
        writes[name][store] = { put, remove };
      }
    }
    merged[name] = mergedStores;
  }

  return { merged, writes, localDirty, fileDirty, pushRecords, takeRecords };
}

async function mergeFolderPayload(remote, { prefer, includeMedia }) {
  const local = readBackupStorage();
  const remoteStorage = remote.storage || {};
  const context = {
    prefer,
    syncPoint: Number(localStorage.getItem(folderSyncStampKey) || 0),
    localStamps: readSyncStamps(),
    remoteStamps: remote.stamps && typeof remote.stamps === "object" ? remote.stamps : { set: {}, del: {} }
  };

  const storage = {};
  let sendCount = 0;
  let takeCount = 0;
  for (const key of new Set([...Object.keys(local), ...Object.keys(remoteStorage)])) {
    if (folderSyncLocalKeys.has(key)) continue;
    const localValue = key in local ? local[key] : null;
    const remoteValue = key in remoteStorage ? remoteStorage[key] : null;
    const side = syncPickSide(`ls:${key}`, localValue, remoteValue, context);
    const chosen = side === "remote" ? remoteValue : localValue;
    if (chosen !== null) storage[key] = chosen;
    if (side === "remote") takeCount += 1;
    else if (side === "local") sendCount += 1;
  }

  const databases = await mergeFolderDatabases(remote, context, includeMedia);
  return {
    storage,
    databases: databases.merged,
    writes: databases.writes,
    sendCount,
    takeCount,
    pushRecords: databases.pushRecords,
    takeRecords: databases.takeRecords,
    localDirty: syncStorageDiffers(storage, local) || databases.localDirty,
    fileDirty: syncStorageDiffers(storage, remoteStorage) || databases.fileDirty
  };
}

async function applyDatabaseWrites(name, stores) {
  const config = backupDatabaseConfig[name];
  const storeNames = Object.keys(stores).filter((store) => config.stores[store]);
  if (!storeNames.length) return 0;
  const database = await openBackupDatabase(name);
  try {
    const records = {};
    for (const store of storeNames) records[store] = await decodeBackupValue(stores[store].put || []);
    let count = 0;
    await new Promise((resolve, reject) => {
      const transaction = database.transaction(storeNames, "readwrite");
      for (const store of storeNames) {
        const objectStore = transaction.objectStore(store);
        for (const record of records[store]) {
          objectStore.put(record);
          count += 1;
        }
        for (const id of stores[store].remove || []) {
          objectStore.delete(id);
          count += 1;
        }
      }
      transaction.oncomplete = resolve;
      transaction.onerror = () => reject(transaction.error || new Error(`Could not update ${name}.`));
      transaction.onabort = () => reject(transaction.error || new Error(`Updating ${name} was interrupted.`));
    });
    return count;
  } finally {
    database.close();
  }
}

async function applyMergedFolderState(plan) {
  const current = readBackupStorage();
  for (const [key, value] of Object.entries(plan.storage || {})) {
    if (current[key] !== value) localStorage.setItem(key, value);
  }
  for (const key of Object.keys(current)) {
    if (folderSyncLocalKeys.has(key)) continue;
    if (!(key in (plan.storage || {}))) localStorage.removeItem(key);
  }
  /* A sync can land while the wallpaper panel is open in this tab. */
  syncNightWallpaperToggle();
  syncNightWallpaper();
  for (const [name, stores] of Object.entries(plan.writes || {})) {
    if (!backupDatabaseConfig[name]) continue;
    await applyDatabaseWrites(name, stores);
  }
}

async function rememberFolderSync(savedAt, payload) {
  localStorage.setItem(folderSyncStampKey, String(savedAt));
  localStorage.setItem(folderSyncSeenKey, folderRemoteFingerprint(payload));
  localStorage.setItem(folderSyncHashKey, folderSyncHash(await folderSyncSignature()));
}

async function readLocalSnapshot(includeMedia) {
  const payload = await buildBackupPayload(includeMedia);
  payload.stamps = readSyncStamps();
  return payload;
}

function folderSyncPayload(plan, includeMedia) {
  return {
    format: backupFormatId,
    schema: backupSchemaVersion,
    exportedAt: new Date().toISOString(),
    appVersion: folderSyncAppVersion(),
    includesMedia: includeMedia,
    storage: plan.storage,
    databases: plan.databases,
    stamps: readSyncStamps()
  };
}

async function runFolderButton(button, busyLabel, task) {
  if (!button) return task();
  const label = button.textContent;
  button.disabled = true;
  button.textContent = busyLabel;
  try {
    return await task();
  } finally {
    button.disabled = false;
    button.textContent = label;
  }
}

async function folderHandleWithPermission() {
  const handle = await readFolderHandle();
  if (!handle) {
    setFolderSyncStatus("Choose a folder first — the button next to Sync push.", true);
    return null;
  }
  if (!(await ensureFolderPermission(handle))) {
    setFolderSyncStatus("Chrome didn't grant access to that folder. Press the button again and allow it.", true);
    return null;
  }
  return handle;
}

/* Auto sync may only use a folder Chrome already allows: asking for permission
   without a click would fail, so the tick says what to do instead. */
async function folderHandleForTick() {
  const handle = await readFolderHandle();
  if (!handle) return null;
  if ((await handle.queryPermission({ mode: "readwrite" })) !== "granted") {
    setFolderSyncStatus("Auto sync is paused: Chrome needs one click on Sync push to allow the folder again.", true);
    return null;
  }
  return handle;
}

/* One merge for all three buttons. "push" and "pull" only decide who wins a
   setting both profiles changed; either way the other profile's edits are
   carried over instead of being overwritten. */
async function syncWithFolder({ mode = "pull", silent = false } = {}) {
  const handle = await folderHandleWithPermission();
  if (!handle) return false;
  const includeMedia = folderSyncMediaSelected();

  try {
    const remote = await readFolderSyncFile(handle);
    if (!remote) {
      if (mode === "pull") {
        setFolderSyncStatus("That folder has no settings file yet — press Sync push here first.", true);
        return false;
      }
      const payload = await readLocalSnapshot(includeMedia);
      payload.savedAt = Date.now();
      await writeFolderSyncFile(handle, payload);
      await rememberFolderSync(payload.savedAt, payload);
      if (!silent) {
        setFolderSyncStatus(`Pushed ${pluralCount(Object.keys(payload.storage).length, "setting")} to ${handle.name}.`);
        showToast("Saved to the sync folder");
      }
      return true;
    }
    if (!remote.storage || typeof remote.storage !== "object") {
      setFolderSyncStatus("The settings file in that folder is empty.", true);
      return false;
    }

    const localStamp = Number(localStorage.getItem(folderSyncStampKey) || 0);
    const remoteStamp = Number(remote.savedAt || 0);
    const prefer = mode === "pull"
      ? "remote"
      : mode === "push"
        ? "local"
        : remoteStamp > localStamp ? "remote" : "local";

    const plan = await mergeFolderPayload(remote, { prefer, includeMedia });
    if (plan.localDirty) {
      /* Only an explicit press keeps a step to undo: background merges happen on
         their own, and the folder still holds the copy they came from. */
      if (!silent) await captureUndoPayload(`Merged with ${handle.name}`, await readLocalSnapshot(true));
      await applyMergedFolderState(plan);
    }

    let finalStamp = localStamp;
    let finalPayload = remote;
    if (plan.fileDirty) {
      finalPayload = folderSyncPayload(plan, includeMedia);
      finalPayload.savedAt = Math.max(Date.now(), remoteStamp + 1);
      await writeFolderSyncFile(handle, finalPayload);
      finalStamp = finalPayload.savedAt;
    } else {
      finalStamp = remoteStamp || localStamp;
    }
    await rememberFolderSync(finalStamp, finalPayload);

    const parts = [];
    if (plan.sendCount) parts.push(`sent ${pluralCount(plan.sendCount, "setting")}`);
    if (plan.takeCount) parts.push(`took ${pluralCount(plan.takeCount, "setting")}`);
    if (plan.pushRecords) parts.push(`sent ${pluralCount(plan.pushRecords, "item")}`);
    if (plan.takeRecords) parts.push(`took ${pluralCount(plan.takeRecords, "item")}`);

    if (!parts.length) {
      setFolderSyncStatus(silent
        ? `Auto sync: ${handle.name} is in step with this profile.`
        : `Already in sync with ${handle.name} — nothing to merge.`);
    } else if (silent) {
      setFolderSyncStatus(`Auto sync: ${parts.join(", ")} with ${handle.name}.`);
    } else {
      setFolderSyncStatus(`Merged with ${handle.name}: ${parts.join(", ")}.`);
    }
    if (!silent) showToast(mode === "push" ? "Saved to the sync folder" : "Folder settings merged");
    if (plan.localDirty) setTimeout(() => location.reload(), 700);
    return true;
  } catch (error) {
    setFolderSyncStatus(`Couldn't sync with that folder: ${error.message}`, true);
    return false;
  }
}

/* Auto sync: merge when either side moved — a newer file in the folder, a file
   whose contents changed, or a setting edited here since the last exchange. */
async function autoFolderTick() {
  if (!folderSyncAutoOn()) return;
  const handle = await folderHandleForTick();
  if (!handle) return;
  try {
    const remote = await readFolderSyncFile(handle);
    const localStamp = Number(localStorage.getItem(folderSyncStampKey) || 0);
    const remoteStamp = remote ? Number(remote.savedAt || 0) : 0;
    const localHash = folderSyncHash(await folderSyncSignature());
    const lastHash = localStorage.getItem(folderSyncHashKey);
    if (lastHash === null) localStorage.setItem(folderSyncHashKey, localHash);
    const localDirty = lastHash !== null && localHash !== lastHash;
    const remoteDirty = Boolean(remote)
      && (remoteStamp > localStamp || folderRemoteFingerprint(remote) !== localStorage.getItem(folderSyncSeenKey));
    if (!localDirty && !remoteDirty) return;
    await syncWithFolder({ mode: "auto", silent: true });
  } catch (error) {
    /* A transient read or write failure must not kill the loop; the next tick
       tries again and the panel shows the folder's state regardless. */
  }
}

let folderAutoTimer = null;

function startFolderAutoSync() {
  if (folderAutoTimer) return;
  folderAutoTimer = window.setInterval(() => { autoFolderTick(); }, 4000);
}

function stopFolderAutoSync() {
  if (!folderAutoTimer) return;
  window.clearInterval(folderAutoTimer);
  folderAutoTimer = null;
}

function syncFolderAutoState() {
  if (!folderSyncAutoToggle) return;
  folderSyncAutoToggle.checked = folderSyncAutoOn();
  if (folderSyncAutoOn()) startFolderAutoSync();
  else stopFolderAutoSync();
}

if (folderSyncAutoToggle) {
  folderSyncAutoToggle.addEventListener("change", async () => {
    if (!folderSyncAutoToggle.checked) {
      localStorage.removeItem(folderSyncAutoKey);
      stopFolderAutoSync();
      setFolderSyncStatus("Auto sync is off. Use Sync push and Sync pull when you want to exchange settings.");
      return;
    }
    const handle = await folderHandleWithPermission();
    if (!handle) {
      folderSyncAutoToggle.checked = false;
      return;
    }
    localStorage.setItem(folderSyncAutoKey, "on");
    startFolderAutoSync();
    setFolderSyncStatus(`Auto sync is on for ${handle.name}. Changes merge with the folder in both directions.`);
  });
}

if (folderSyncChooseButton) {
  folderSyncChooseButton.addEventListener("click", () => chooseSyncFolder());
}
if (folderSyncPushButton) {
  folderSyncPushButton.addEventListener("click", () => runFolderButton(folderSyncPushButton, "Pushing…", () => syncWithFolder({ mode: "push" })));
}
if (folderSyncPullButton) {
  folderSyncPullButton.addEventListener("click", () => runFolderButton(folderSyncPullButton, "Pulling…", () => syncWithFolder({ mode: "pull" })));
}

folderSyncLabel();
syncFolderAutoState();
/* ---------------------------------------------------------------------------
   Custom shortcuts

   The recorder captures one combination and binds it to an action. A
   combination needs Ctrl, Alt or Cmd — Shift alone would catch ordinary
   typing — and a combination Chrome keeps for itself is refused rather than
   saved as a binding that can never fire. Abbreviations are stored in
   stillroom-custom-shortcuts, so they travel in a backup or the sync folder.
--------------------------------------------------------------------------- */

const customShortcutsKey = "stillroom-custom-shortcuts";
const customShortcutList = document.querySelector("#shortcut-custom-list");
const customShortcutAction = document.querySelector("#shortcut-custom-action");
const customShortcutRecord = document.querySelector("#shortcut-custom-record");
const customShortcutAdd = document.querySelector("#shortcut-custom-add");
const customShortcutStatus = document.querySelector("#shortcut-custom-status");

const customShortcutActions = {
  search: "Focus the search box",
  zen: "Turn Zen view on or off",
  settings: "Open settings",

  "panel-wallpaper": "Open the Wallpaper panel",
  "panel-themes": "Open the Themes panel",
  "panel-music": "Open the Music panel",
  "panel-quotes": "Open the Quotes panel",
  "panel-time-weather": "Open the Time & Weather panel",
  "panel-widgets": "Open the Widgets panel",
  "panel-zen": "Open the Zen view panel",
  "panel-shortcuts": "Open the Shortcuts panel",
  "panel-backup": "Open the Backup panel",

  "widget-clock": "Show or hide the clock",
  "widget-weather": "Show or hide the weather card",
  "widget-links": "Show or hide the quick access bar",
  "widget-timer": "Show or hide the focus timer",
  "widget-notes": "Show or hide the notes pad",

  timer: "Start or pause the focus timer",
  "timer-reset": "Reset the focus timer",
  sound: "Toggle ambient sound",
  "temperature-unit": "Switch between °C and °F",
  "time-format": "Switch between 12h and 24h"
};

/* The order the dropdown offers them in: one group per place you would be
   when you reach for a shortcut. */
const customShortcutGroups = [
  ["Anywhere", ["search", "zen", "settings"]],
  ["Open a settings panel", [
    "panel-wallpaper", "panel-themes", "panel-music", "panel-quotes", "panel-time-weather",
    "panel-widgets", "panel-zen", "panel-shortcuts", "panel-backup"
  ]],
  ["On the new tab", ["widget-clock", "widget-weather", "widget-links", "widget-timer", "widget-notes"]],
  ["Focus timer", ["timer", "timer-reset"]],
  ["Sound and time", ["sound", "temperature-unit", "time-format"]]
];

const customShortcutWidgets = {
  "widget-clock": "clock",
  "widget-weather": "weather-bar",
  "widget-links": "shortcuts",
  "widget-timer": "focus-timer",
  "widget-notes": "notes"
};

const customShortcutPanels = {
  "panel-wallpaper": () => showWallpaperLibrary(),
  "panel-themes": () => showThemesLibrary(),
  "panel-music": () => showMusicLibrary(),
  "panel-quotes": () => showQuotesLibrary(),
  "panel-time-weather": () => showTimeWeatherLibrary(),
  "panel-widgets": () => showWidgetsLibrary(),
  "panel-zen": () => showZenLibrary(),
  "panel-shortcuts": () => showShortcutsLibrary(),
  "panel-backup": () => showBackupLibrary()
};

const customShortcutPicker = document.querySelector("#shortcut-action-select");
const customShortcutMenu = document.querySelector("#shortcut-action-menu");
const customShortcutValue = document.querySelector("#shortcut-action-value");

/* The keys the panel itself lists. Binding one would leave two handlers on the
   same combination, so they stay reserved. */
const builtinShortcutCombos = new Set(["ctrl+k", "alt+z"]);

/* Combinations Chrome handles before the page sees them: a binding here would
   look saved and never run, so the recorder says why instead. */
const chromeOwnedShortcuts = new Set([
  "ctrl+t", "ctrl+shift+t", "ctrl+w", "ctrl+shift+w", "ctrl+n", "ctrl+shift+n",
  "ctrl+shift+tab", "ctrl+l", "ctrl+shift+i", "ctrl+shift+j", "ctrl+shift+c",
  "ctrl+u", "ctrl+d", "ctrl+shift+d", "ctrl+f", "ctrl+g", "ctrl+shift+g",
  "ctrl+h", "ctrl+j", "ctrl+p", "ctrl+r", "ctrl+shift+r", "ctrl+s",
  "ctrl+shift+s", "ctrl+o", "ctrl+shift+o", "ctrl+shift+b", "ctrl+shift+delete",
  "ctrl+f5", "shift+f5", "f5", "f11", "f12", "alt+f4",
  "alt+left", "alt+right", "alt+home", "ctrl+tab"
]);

const shortcutModifierKeys = new Set(["Control", "Alt", "Shift", "Meta", "AltGraph", "CapsLock", "OS", "MetaGraph"]);

function readCustomShortcuts() {
  try {
    const parsed = JSON.parse(localStorage.getItem(customShortcutsKey) || "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((entry) => entry
      && typeof entry.combo === "string"
      && Object.prototype.hasOwnProperty.call(customShortcutActions, entry.action));
  } catch (error) {
    return [];
  }
}

function writeCustomShortcuts(list) {
  localStorage.setItem(customShortcutsKey, JSON.stringify(list));
}

/* Cmd and Ctrl share one spelling so a binding made on a Mac reads the same as
   one made on Windows. */
function shortcutComboFromEvent(event) {
  if (!event.key || shortcutModifierKeys.has(event.key)) return "";
  const modifiers = [];
  if (event.ctrlKey || event.metaKey) modifiers.push("ctrl");
  if (event.altKey) modifiers.push("alt");
  if (event.shiftKey) modifiers.push("shift");
  const key = event.key.length === 1 ? event.key.toLowerCase() : event.key.toLowerCase();
  return [...modifiers, key].join("+");
}

function shortcutComboParts(combo) {
  const parts = String(combo || "").split("+").filter(Boolean);
  const labels = [];
  for (const part of parts) {
    if (part === "ctrl") labels.push("Ctrl");
    else if (part === "alt") labels.push("Alt");
    else if (part === "shift") labels.push("Shift");
    else if (part === " ") labels.push("Space");
    else if (part === "arrowup") labels.push("↑");
    else if (part === "arrowdown") labels.push("↓");
    else if (part === "arrowleft") labels.push("←");
    else if (part === "arrowright") labels.push("→");
    else labels.push(part.length === 1 ? part.toUpperCase() : part[0].toUpperCase() + part.slice(1));
  }
  return labels;
}

function shortcutComboLabel(combo) {
  return shortcutComboParts(combo).join(" + ");
}

function shortcutKeysElement(combo) {
  const keys = document.createElement("span");
  keys.className = "shortcut-keys";
  for (const label of shortcutComboParts(combo)) {
    const cap = document.createElement("kbd");
    cap.textContent = label;
    keys.append(cap);
  }
  return keys;
}

function setCustomShortcutStatus(message, isError = false) {
  if (!customShortcutStatus) return;
  customShortcutStatus.textContent = message || "";
  customShortcutStatus.classList.toggle("is-error", Boolean(isError));
}

function renderCustomShortcuts() {
  if (!customShortcutList) return;
  const shortcuts = readCustomShortcuts();
  if (editingShortcutCombo && !shortcuts.some((entry) => entry.combo === editingShortcutCombo)) {
    editingShortcutCombo = null;
  }
  /* The action picker belongs to the form and a row only borrows it while it
     is being edited, so there is still one listbox to keep working. */
  returnShortcutPickerToForm();
  if (customShortcutForm) customShortcutForm.classList.toggle("is-editing", Boolean(editingShortcutCombo));
  customShortcutList.textContent = "";
  if (!shortcuts.length) {
    const empty = document.createElement("p");
    empty.className = "shortcut-custom-empty";
    empty.textContent = "No shortcuts of your own yet — record one below.";
    customShortcutList.append(empty);
    return;
  }
  for (const entry of shortcuts) {
    customShortcutList.append(editingShortcutCombo === entry.combo
      ? customShortcutEditorRow(entry)
      : customShortcutRow(entry));
  }
  const slot = customShortcutList.querySelector(".shortcut-custom-picker-slot");
  if (slot && customShortcutPickerGroup) slot.append(customShortcutPickerGroup);
}

function customShortcutRow(entry) {
  const row = document.createElement("div");
  row.className = "shortcut-custom-row";
  const action = document.createElement("span");
  action.className = "shortcut-action";
  action.textContent = customShortcutActions[entry.action];
  const buttons = document.createElement("div");
  buttons.className = "shortcut-custom-row-actions";
  const edit = document.createElement("button");
  edit.type = "button";
  edit.className = "shortcut-custom-edit";
  edit.textContent = "Edit";
  edit.addEventListener("click", () => beginShortcutEdit(entry));
  const remove = document.createElement("button");
  remove.type = "button";
  remove.className = "shortcut-custom-remove";
  remove.textContent = "Remove";
  remove.addEventListener("click", () => {
    writeCustomShortcuts(readCustomShortcuts().filter((item) => item.combo !== entry.combo));
    if (editingShortcutCombo === entry.combo) {
      editingShortcutCombo = null;
      customShortcutPending = "";
      setCustomShortcutAction(customShortcutFormAction);
      setCustomShortcutStatus(`Removed ${shortcutComboLabel(entry.combo)}.`);
      renderCustomShortcuts();
      return;
    }
    setCustomShortcutStatus(`Removed ${shortcutComboLabel(entry.combo)}.`);
    renderCustomShortcuts();
  });
  buttons.append(edit, remove);
  row.append(shortcutKeysElement(entry.combo), action, buttons);
  return row;
}

function customShortcutEditorRow(entry) {
  const row = document.createElement("div");
  row.className = "shortcut-custom-row is-editing";
  const editor = document.createElement("div");
  editor.className = "shortcut-custom-editor";
  const keysButton = document.createElement("button");
  keysButton.type = "button";
  keysButton.className = "shortcut-custom-keys-button";
  keysButton.title = "Record a different combination";
  keysButton.setAttribute("aria-label", "Record a different combination");
  const repaint = () => {
    keysButton.textContent = "";
    keysButton.append(shortcutKeysElement(customShortcutPending || entry.combo));
  };
  repaint();
  keysButton.addEventListener("click", () => startCustomShortcutRecording(keysButton, repaint, null));
  const slot = document.createElement("div");
  slot.className = "shortcut-custom-picker-slot";
  const buttons = document.createElement("div");
  buttons.className = "shortcut-custom-row-actions";
  const save = document.createElement("button");
  save.type = "button";
  save.className = "shortcut-custom-save";
  save.textContent = "Save";
  save.addEventListener("click", () => saveShortcutEdit());
  const cancel = document.createElement("button");
  cancel.type = "button";
  cancel.className = "shortcut-custom-remove";
  cancel.textContent = "Cancel";
  cancel.addEventListener("click", () => cancelShortcutEdit());
  buttons.append(save, cancel);
  editor.append(keysButton, slot, buttons);
  row.append(editor);
  return row;
}

function beginShortcutEdit(entry) {
  if (!entry) return;
  customShortcutFormAction = customShortcutAction ? customShortcutAction.value : "search";
  editingShortcutCombo = entry.combo;
  customShortcutPending = entry.combo;
  setCustomShortcutAction(entry.action);
  renderCustomShortcuts();
  setCustomShortcutStatus(`Editing ${shortcutComboLabel(entry.combo)} — press the keys again, pick another action, then Save.`);
  const keys = customShortcutList && customShortcutList.querySelector(".shortcut-custom-keys-button");
  if (keys) keys.focus({ preventScroll: true });
}

function saveShortcutEdit() {
  if (!editingShortcutCombo) return;
  const combo = customShortcutPending || editingShortcutCombo;
  const action = customShortcutAction ? customShortcutAction.value : "search";
  if (!Object.prototype.hasOwnProperty.call(customShortcutActions, action)) return;
  const shortcuts = readCustomShortcuts();
  if (shortcuts.some((entry) => entry.combo === combo && entry.combo !== editingShortcutCombo)) {
    setCustomShortcutStatus(`${shortcutComboLabel(combo)} is already bound to another action. Record a different combination.`, true);
    return;
  }
  writeCustomShortcuts(shortcuts.map((entry) => (
    entry.combo === editingShortcutCombo ? { combo, action } : entry
  )));
  editingShortcutCombo = null;
  customShortcutPending = "";
  stopCustomShortcutRecording();
  setCustomShortcutAction(customShortcutFormAction);
  setCustomShortcutStatus(`Saved ${shortcutComboLabel(combo)} for ${customShortcutActions[action].toLowerCase()}.`);
  renderCustomShortcuts();
}

function cancelShortcutEdit() {
  if (!editingShortcutCombo) return;
  editingShortcutCombo = null;
  customShortcutPending = "";
  stopCustomShortcutRecording();
  setCustomShortcutAction(customShortcutFormAction);
  setCustomShortcutStatus("Editing cancelled — nothing changed.");
  renderCustomShortcuts();
}
function matchCustomShortcut(event) {
  if (isTypingTarget(event.target)) return null;
  const combo = shortcutComboFromEvent(event);
  if (!combo) return null;
  const parts = combo.split("+");
  if (!parts.slice(0, -1).some((part) => part === "ctrl" || part === "alt")) return null;
  return readCustomShortcuts().find((entry) => entry.combo === combo) || null;
}

/* A panel shortcut has to open the dialog first: show*Library() only swaps
   which section is visible inside it. */
async function openShortcutSettingsPanel(open) {
  if (!wallpaperDialog) return;
  if (!wallpaperDialog.open) {
    await Promise.all([wallpaperReady, musicReady]);
    renderWallpaperGrid();
    wallpaperDialog.style.display = "grid";
    wallpaperDialog.showModal();
    setWallpaperMotionPaused(true);
    syncWallpaperLibraryPreviews();
  }
  open();
}

async function runCustomShortcut(entry) {
  if (!entry) return;
  const action = entry.action;
  try {
    if (action === "search") return focusSearchBox();
    if (action === "zen") return setZenActive(!zenActive);
    if (action === "settings") return settingsToggle ? settingsToggle.click() : undefined;
    if (action === "timer") return timerToggle ? timerToggle.click() : undefined;
    if (action === "timer-reset") {
      const reset = document.querySelector("#timer-reset");
      if (reset) reset.click();
      return undefined;
    }
    if (action === "sound") return soundToggle ? soundToggle.click() : undefined;
    if (action === "temperature-unit") return toggleTemperatureUnit();
    if (action === "time-format") return toggleTimeFormat();
    const widget = customShortcutWidgets[action];
    if (widget) {
      /* The checkbox in the Widgets panel is the single switch for a widget, so
         using it keeps the saved layout and the panel in step. */
      const toggle = document.querySelector(`[data-widget-toggle="${widget}"]`);
      if (toggle) toggle.click();
      return undefined;
    }
    const panel = customShortcutPanels[action];
    if (panel) await openShortcutSettingsPanel(panel);
  } catch (error) {
    showToast(`That shortcut couldn't run: ${error.message}`);
  }
}

let editingShortcutCombo = null;
let customShortcutPending = "";
let customShortcutListening = false;
let customShortcutRepaint = null;
let customShortcutAccept = null;
let customShortcutRecordTarget = null;
let customShortcutFormAction = "search";

const customShortcutPickerGroup = customShortcutPicker ? customShortcutPicker.closest(".shortcut-action-picker") : null;
const customShortcutForm = document.querySelector(".shortcut-custom-form");

function returnShortcutPickerToForm() {
  if (!customShortcutPickerGroup || !customShortcutForm) return;
  if (customShortcutForm.contains(customShortcutPickerGroup)) return;
  customShortcutForm.insertBefore(customShortcutPickerGroup, customShortcutRecord || null);
}

function startCustomShortcutRecording(target, repaint, accept) {
  customShortcutListening = true;
  customShortcutRecordTarget = target;
  customShortcutRepaint = repaint || null;
  customShortcutAccept = accept || null;
  if (target === customShortcutRecord) {
    customShortcutPending = "";
    target.textContent = "Listening…";
    if (customShortcutAdd) customShortcutAdd.disabled = true;
  } else if (target) {
    target.classList.add("is-listening");
  }
  setCustomShortcutStatus("Hold Ctrl, Alt or Cmd and press a key. Escape cancels.");
}

function stopCustomShortcutRecording() {
  customShortcutListening = false;
  customShortcutAccept = null;
  const target = customShortcutRecordTarget;
  customShortcutRecordTarget = null;
  if (customShortcutRepaint) {
    customShortcutRepaint();
    customShortcutRepaint = null;
  } else if (customShortcutRecord) {
    customShortcutRecord.textContent = "Press keys…";
  }
  if (target && target.classList) target.classList.remove("is-listening");
}

if (customShortcutRecord) {
  customShortcutRecord.addEventListener("click", () => {
    startCustomShortcutRecording(customShortcutRecord, null, customShortcutAdd);
  });
}

/* Capture phase, so a combination being recorded cannot also run the page
   shortcut it spells. */
document.addEventListener("keydown", (event) => {
  if (!customShortcutListening) return;
  event.preventDefault();
  event.stopPropagation();
  if (event.key === "Escape") {
    customShortcutPending = editingShortcutCombo || "";
    stopCustomShortcutRecording();
    setCustomShortcutStatus("Recording cancelled.");
    return;
  }
  if (shortcutModifierKeys.has(event.key)) return;
  const combo = shortcutComboFromEvent(event);
  if (!combo) return;
  const parts = combo.split("+");
  if (!parts.slice(0, -1).some((part) => part === "ctrl" || part === "alt")) {
    setCustomShortcutStatus("Add Ctrl, Alt or Cmd too — Shift on its own would catch ordinary typing.", true);
    return;
  }
  if (builtinShortcutCombos.has(combo)) {
    setCustomShortcutStatus(`${shortcutComboLabel(combo)} already has a meaning here. Pick another combination.`, true);
    return;
  }
  if (chromeOwnedShortcuts.has(combo) || parts[parts.length - 1].startsWith("f") && parts.length === 1) {
    setCustomShortcutStatus(`Chrome keeps ${shortcutComboLabel(combo)} for itself, so the new tab would never see it. Pick another combination.`, true);
    return;
  }
  if (readCustomShortcuts().some((entry) => entry.combo === combo && entry.combo !== editingShortcutCombo)) {
    setCustomShortcutStatus(`${shortcutComboLabel(combo)} is already bound below. Edit or remove that one first.`, true);
    return;
  }
  customShortcutPending = combo;
  customShortcutListening = false;
  const target = customShortcutRecordTarget;
  customShortcutRecordTarget = null;
  if (customShortcutRepaint) {
    customShortcutRepaint();
    customShortcutRepaint = null;
  } else if (customShortcutRecord) {
    customShortcutRecord.textContent = shortcutComboLabel(combo);
  }
  if (target && target.classList) target.classList.remove("is-listening");
  if (customShortcutAccept) customShortcutAccept.disabled = false;
  setCustomShortcutStatus(editingShortcutCombo
    ? `Ready: ${shortcutComboLabel(combo)}. Press Save to keep it.`
    : `Ready: ${shortcutComboLabel(combo)}. Choose an action and press Add.`);
}, true);

if (customShortcutAdd) {
  customShortcutAdd.addEventListener("click", () => {
    const combo = customShortcutPending;
    if (!combo) return;
    const action = customShortcutAction ? customShortcutAction.value : "search";
    if (!Object.prototype.hasOwnProperty.call(customShortcutActions, action)) return;
    writeCustomShortcuts([...readCustomShortcuts(), { combo, action }]);
    customShortcutPending = "";
    stopCustomShortcutRecording();
    customShortcutAdd.disabled = true;
    setCustomShortcutStatus(`Saved ${shortcutComboLabel(combo)} for ${customShortcutActions[action].toLowerCase()}.`);
    renderCustomShortcuts();
  });
}
/* ---------------------------------------------------------------------------
   The action dropdown

   A native select cannot carry the groups, the accent highlight or the tick
   this list needs, so it is a listbox built from the same action map the
   recorder saves — one source, so a new action appears in the menu and in saved
   shortcuts without a second list to keep in step.
--------------------------------------------------------------------------- */
function setCustomShortcutAction(action) {
  if (!Object.prototype.hasOwnProperty.call(customShortcutActions, action)) return;
  if (customShortcutAction) customShortcutAction.value = action;
  if (customShortcutValue) customShortcutValue.textContent = customShortcutActions[action];
  if (!customShortcutMenu) return;
  for (const option of customShortcutMenu.querySelectorAll("[data-shortcut-action]")) {
    const selected = option.dataset.shortcutAction === action;
    option.classList.toggle("is-selected", selected);
    option.setAttribute("aria-selected", String(selected));
  }
}

function buildCustomShortcutMenu() {
  if (!customShortcutMenu) return;
  customShortcutMenu.textContent = "";
  for (const [label, actions] of customShortcutGroups) {
    const group = document.createElement("div");
    group.className = "shortcut-action-group";
    group.setAttribute("role", "group");
    group.setAttribute("aria-label", label);
    const heading = document.createElement("p");
    heading.className = "shortcut-action-group-label";
    heading.textContent = label;
    group.append(heading);
    for (const action of actions) {
      if (!Object.prototype.hasOwnProperty.call(customShortcutActions, action)) continue;
      const option = document.createElement("button");
      option.type = "button";
      option.className = "shortcut-action-option";
      option.dataset.shortcutAction = action;
      option.setAttribute("role", "option");
      option.setAttribute("aria-selected", "false");
      const text = document.createElement("span");
      text.className = "shortcut-action-option-label";
      text.textContent = customShortcutActions[action];
      const check = document.createElement("span");
      check.className = "shortcut-action-check";
      check.setAttribute("aria-hidden", "true");
      check.textContent = "✓";
      option.append(text, check);
      option.addEventListener("click", () => {
        setCustomShortcutAction(action);
        closeCustomShortcutMenu();
        if (customShortcutPicker) customShortcutPicker.focus();
      });
      group.append(option);
    }
    customShortcutMenu.append(group);
  }
  setCustomShortcutAction(customShortcutAction ? customShortcutAction.value : "search");
}

function openCustomShortcutMenu() {
  if (!customShortcutMenu || !customShortcutPicker) return;
  customShortcutMenu.hidden = false;
  customShortcutPicker.classList.add("is-open");
  customShortcutPicker.setAttribute("aria-expanded", "true");
  const selected = customShortcutMenu.querySelector(".is-selected")
    || customShortcutMenu.querySelector("[data-shortcut-action]");
  if (selected) {
    selected.focus({ preventScroll: true });
    selected.scrollIntoView({ block: "nearest" });
  }
}

function closeCustomShortcutMenu() {
  if (!customShortcutMenu || !customShortcutPicker) return;
  customShortcutMenu.hidden = true;
  customShortcutPicker.classList.remove("is-open");
  customShortcutPicker.setAttribute("aria-expanded", "false");
}

if (customShortcutPicker) {
  customShortcutPicker.addEventListener("click", () => {
    if (customShortcutMenu && customShortcutMenu.hidden) openCustomShortcutMenu();
    else closeCustomShortcutMenu();
  });
  customShortcutPicker.addEventListener("keydown", (event) => {
    if (!["ArrowDown", "ArrowUp", "Enter", " "].includes(event.key)) return;
    if (!customShortcutMenu || !customShortcutMenu.hidden) return;
    event.preventDefault();
    openCustomShortcutMenu();
  });
}

if (customShortcutMenu) {
  customShortcutMenu.addEventListener("keydown", (event) => {
    const options = [...customShortcutMenu.querySelectorAll("[data-shortcut-action]")];
    const index = options.indexOf(document.activeElement);
    if (event.key === "ArrowDown") {
      event.preventDefault();
      options[Math.min(index + 1, options.length - 1)].focus();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      options[Math.max(index - 1, 0)].focus();
    } else if (event.key === "Home") {
      event.preventDefault();
      options[0].focus();
    } else if (event.key === "End") {
      event.preventDefault();
      options[options.length - 1].focus();
    } else if (event.key === "Escape") {
      /* Escape closes the list, not the settings dialog behind it. */
      event.preventDefault();
      event.stopPropagation();
      closeCustomShortcutMenu();
      if (customShortcutPicker) customShortcutPicker.focus();
    } else if (event.key === "Tab") {
      closeCustomShortcutMenu();
    }
  });
}

/* Clicking anywhere else, including another field in the panel, closes the
   list the way a native select would. */
document.addEventListener("click", (event) => {
  if (!customShortcutMenu || customShortcutMenu.hidden) return;
  if (customShortcutPicker && customShortcutPicker.contains(event.target)) return;
  if (customShortcutMenu.contains(event.target)) return;
  closeCustomShortcutMenu();
});

buildCustomShortcutMenu();

/* --- Manga ink frames -----------------------------------------------------
   The reference's panels are drawn by hand, so their edges are sketched too
   rather than declared in CSS. Rough.js (assets/rough.js, MIT) draws each
   frame into an SVG laid over the panel's own border: every slab, tile and
   ring gets a wobbly, double-struck ink rule, and the red sweeps and brush
   arcs are sketched here as well. The CSS box keeps its size, paper and hard
   offset shadow but paints no visible border. Repaints run on a theme change,
   a resize and once the brush fonts have loaded; every seed is fixed, so a
   repaint never reshuffles the strokes. */
const mangaInkSpecs = [
  { selector: "#clock-text", pad: 7, stroke: 6, seed: 101, inner: true, hatch: 2 },
  { selector: ".date", pad: 3, stroke: 3.6, seed: 202, sweep: true, inner: true, hatch: 2 },
  { selector: ".welcome h1", pad: 3, stroke: 3.6, seed: 303, sweep: true, inner: true, hatch: 2 },
  { selector: ".weather-copy", pad: 2, stroke: 2.8, seed: 404, inner: true },
  { selector: ".search", pad: 2, stroke: 4, seed: 505, inner: true, hatch: 2 },
  { selector: ".shortcut", pad: 2, stroke: 3.4, seed: 606, inner: true, hatch: 1 },
  { selector: ".glass-icon", pad: 2, stroke: 2.6, seed: 707 },
  { selector: ".app-widget", pad: 3, stroke: 3.2, seed: 808, inner: true, hatch: 2 },
  { selector: ".timer-ring", pad: 4, stroke: 3.4, seed: 909, ring: true, arcs: true },
  { selector: ".timer-button, .reset-button, .timer-edit-button", pad: 2, stroke: 2.2, seed: 1111, ring: true, slim: true }
];

function mangaSeededRandom(seed) {
  let value = seed % 4294967296;
  return () => {
    value = (value * 1664525 + 1013904223) % 4294967296;
    return value / 4294967296;
  };
}

/* Clipped, nudged corners make each slab feel cut and inked rather than like a
   rectangle with a shaky rule. */
function mangaPanelPoints(width, height, pad, random) {
  const nudge = (value) => value + (random() - 0.5) * 4;
  const left = pad + 2;
  const top = pad + 2;
  const right = width - pad - 2;
  const bottom = height - pad - 2;
  const cut = Math.min(12, Math.max(4, Math.min(width, height) * 0.12));
  return [
    [nudge(left + cut), nudge(top)],
    [nudge(right - cut * 0.65), nudge(top)],
    [nudge(right), nudge(top + cut)],
    [nudge(right), nudge(bottom - cut * 0.7)],
    [nudge(right - cut), nudge(bottom)],
    [nudge(left + cut * 0.65), nudge(bottom)],
    [nudge(left), nudge(bottom - cut)],
    [nudge(left), nudge(top + cut * 0.7)]
  ];
}

function drawMangaInk(el, spec, index) {
  /* A resize or font load can land after the theme has been switched away;
     the sketched frames belong to Manga only. */
  if (document.documentElement.getAttribute("data-theme") !== "manga") {
    if (el.__mangaInkSvg) el.__mangaInkSvg.remove();
    return;
  }
  const pad = spec.pad;
  const width = el.offsetWidth + pad * 2;
  const height = el.offsetHeight + pad * 2;
  if (!width || !height || typeof rough === "undefined") return;
  let svg = el.__mangaInkSvg;
  if (!svg || !svg.isConnected) {
    svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "manga-ink");
    svg.setAttribute("aria-hidden", "true");
    el.appendChild(svg);
    el.__mangaInkSvg = svg;
  }
  svg.setAttribute("width", width);
  svg.setAttribute("height", height);
  svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
  svg.style.left = `${-pad}px`;
  svg.style.top = `${-pad}px`;
  while (svg.firstChild) svg.removeChild(svg.firstChild);
  const rc = rough.svg(svg);
  const seed = spec.seed + index * 71;
  const random = mangaSeededRandom(seed);
  const ink = { stroke: "#111", strokeWidth: spec.stroke, roughness: 1.3, bowing: 1.2, fill: "none" };
  if (spec.ring) {
    svg.appendChild(rc.ellipse(width / 2, height / 2, width - pad * 2 - 3, height - pad * 2 - 3, { ...ink, roughness: spec.slim ? 0.9 : 1.15, bowing: spec.slim ? 0.7 : 1.2, seed }));
    if (!spec.slim) {
      svg.appendChild(rc.ellipse(width / 2, height / 2, width - pad * 2 - 16, height - pad * 2 - 16, { ...ink, strokeWidth: 1.4, roughness: 1.1, seed: seed + 5 }));
    }
  } else {
    svg.appendChild(rc.polygon(mangaPanelPoints(width, height, pad, random), { ...ink, seed }));
    if (spec.inner) {
      svg.appendChild(rc.polygon(mangaPanelPoints(width - 12, height - 12, pad + 6, random), { ...ink, strokeWidth: 1.6, roughness: 1.8, seed: seed + 3 }));
    }
    if (spec.hatch) {
      const hatchInk = { stroke: "#111", strokeWidth: 1.2, roughness: 1.5, bowing: 0.6 };
      for (let i = 0; i < spec.hatch; i += 1) {
        const offset = pad + 8 + i * 5;
        svg.appendChild(rc.line(width - offset, pad + 6, width - offset - 10, pad + 15, { ...hatchInk, seed: seed + 31 + i }));
        svg.appendChild(rc.line(pad + 6, height - offset, pad + 15, height - offset - 10, { ...hatchInk, seed: seed + 41 + i }));
      }
    }
  }
  if (spec.sweep) {
    const y = height - pad - 9;
    svg.appendChild(rc.line(pad + width * 0.13, y, pad + width * 0.66, y - 1.5, { stroke: "#c41f27", strokeWidth: 5, roughness: 2.2, bowing: 1.6, seed: seed + 11 }));
  }
  if (spec.arcs) {
    /* Two brush arcs on the ring: one over the top left shoulder, one under
       the bottom right, drawn as explicit SVG arcs so the angles stay exact. */
    const radius = (width - pad * 2) / 2 - 9;
    const arcPath = (from, to) => {
      const point = (deg) => [
        width / 2 + Math.cos((deg * Math.PI) / 180) * radius,
        height / 2 + Math.sin((deg * Math.PI) / 180) * radius
      ];
      const [x1, y1] = point(from);
      const [x2, y2] = point(to);
      return `M ${x1} ${y1} A ${radius} ${radius} 0 0 1 ${x2} ${y2}`;
    };
    const arcInk = { stroke: "#c41f27", strokeWidth: 5, roughness: 2, bowing: 1.4, seed: seed + 21 };
    svg.appendChild(rc.path(arcPath(128, 184), arcInk));
    svg.appendChild(rc.path(arcPath(308, 364), { ...arcInk, seed: seed + 27 }));
  }
}

const mangaInkObserver = new ResizeObserver((entries) => {
  for (const entry of entries) {
    const el = entry.target;
    if (el.__mangaInkSpec) drawMangaInk(el, el.__mangaInkSpec, el.__mangaInkIndex || 0);
  }
});

function paintMangaInk() {
  const active = document.documentElement.getAttribute("data-theme") === "manga";
  if (!active || typeof rough === "undefined") {
    document.querySelectorAll(".manga-ink").forEach((svg) => svg.remove());
    return;
  }
  for (const spec of mangaInkSpecs) {
    document.querySelectorAll(spec.selector).forEach((el, index) => {
      el.__mangaInkSpec = spec;
      el.__mangaInkIndex = index;
      if (getComputedStyle(el).position === "static") el.classList.add("manga-ink-host");
      drawMangaInk(el, spec, index);
      mangaInkObserver.observe(el);
    });
  }
}

let mangaInkPending = 0;
function queueMangaInkPaint() {
  if (mangaInkPending) cancelAnimationFrame(mangaInkPending);
  mangaInkPending = requestAnimationFrame(() => {
    mangaInkPending = 0;
    paintMangaInk();
  });
}

new MutationObserver(queueMangaInkPaint).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
window.addEventListener("resize", queueMangaInkPaint);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(queueMangaInkPaint);
queueMangaInkPaint();
/* --- Anime impacts (Sakuga VFX) ------------------------------------------
   The Anime theme's motion is Sakuga VFX (assets/sakuga/, MIT): its
   <sakuga-input> is the search field on this theme, so every key kicks up
   dust and shards; its <sakuga-button> sets the focus timer with a squash and
   a burst; and the effects layer throws bursts, speed lines, ticks and glints
   around the page's own controls. Only the Anime theme runs any of it, and
   the library stops drawing by itself when reduced motion is asked for. */
(() => {
  const fx = window.SakugaFX;
  if (!fx) return;

  /* The effects follow the theme's paint: white dust and dark lettering on the
     night page, ink dust and white lettering on the daylight one. */
  const effectPalettes = {
    night: { fill: "#ffffff", shade: "#ffc2dd", line: "#eaf2ff", accent: "#ff3d8b", ink: "#0b0f26", sfx: ["#0b0f26", "#ffffff"] },
    day: { fill: "#101a33", shade: "#ffd0e2", line: "#101a33", accent: "#ff2f7d", ink: "#ffffff", sfx: ["#101a33", "#ffffff"] }
  };
  const syncEffectPalette = () => {
    const day = document.documentElement.classList.contains("anime-day");
    Object.assign(fx.P, day ? effectPalettes.day : effectPalettes.night);
  };
  syncEffectPalette();
  document.addEventListener("anime-look-change", syncEffectPalette);

  const animeThemeOn = () => document.documentElement.getAttribute("data-theme") === "anime";
  const centre = (element) => {
    const box = element.getBoundingClientRect();
    return [box.left + box.width / 2, box.top + box.height / 2];
  };

  /* --- the search field is the library's own input ---------------------- */
  const nativeSearch = document.querySelector("#search-input");
  const searchForm = document.querySelector("#search-form");
  const sakugaSearch = document.querySelector(".sakuga-search");

  if (nativeSearch && searchForm && sakugaSearch) {
    /* The page keeps its own field as the value of record: suggestions,
       history and the submit handler all read it. The Sakuga field mirrors
       into it, and anything written back (a suggested query) mirrors out. */
    const toNative = () => {
      if (nativeSearch.value === sakugaSearch.value) return;
      nativeSearch.value = sakugaSearch.value;
      nativeSearch.dispatchEvent(new Event("input", { bubbles: true }));
    };
    const toSakuga = () => {
      if (sakugaSearch.value !== nativeSearch.value) sakugaSearch.value = nativeSearch.value;
    };

    sakugaSearch.addEventListener("input", toNative);

    sakugaSearch.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        searchForm.requestSubmit();
        return;
      }
      /* Arrow keys walk the suggestion list through the page's own handler. */
      nativeSearch.dispatchEvent(new KeyboardEvent("keydown", {
        key: event.key,
        bubbles: true,
        cancelable: true
      }));
    });

    nativeSearch.addEventListener("focus", () => {
      if (animeThemeOn()) sakugaSearch.focus();
    });

    document.addEventListener("click", (event) => {
      if (event.target.closest("#search-suggestions .suggestion-item")) {
        requestAnimationFrame(toSakuga);
      }
    });

    /* On this theme the visible field is the Sakuga one, so the page's own
       input leaves the tab order and the accessibility tree: otherwise a
       keyboard or screen-reader user meets two search fields. It stays the
       value of record, and other themes get it back untouched. */
    const nativeA11y = {
      tabindex: nativeSearch.getAttribute("tabindex"),
      hidden: nativeSearch.getAttribute("aria-hidden")
    };
    const syncSearchA11y = () => {
      const attributes = [
        ["tabindex", nativeA11y.tabindex],
        ["aria-hidden", nativeA11y.hidden]
      ];
      if (animeThemeOn()) {
        nativeSearch.setAttribute("tabindex", "-1");
        nativeSearch.setAttribute("aria-hidden", "true");
        return;
      }
      for (const [name, value] of attributes) {
        if (value === null) nativeSearch.removeAttribute(name);
        else nativeSearch.setAttribute(name, value);
      }
    };

    new MutationObserver(() => {
      toSakuga();
      syncSearchA11y();
    }).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"]
    });
    toSakuga();
    syncSearchA11y();
  }

  /* A search lands like an impact frame: burst, speed lines, ドン!. */
  if (searchForm) {
    searchForm.addEventListener("submit", () => {
      if (!animeThemeOn()) return;
      const [x, y] = centre(searchForm);
      fx.burst(x, y, { r: 62, spikes: 15 });
      fx.lines(x, y, { n: 6, dir: -Math.PI / 2, len: 70, spread: 34, life: 0.34 });
      fx.sfx("don", x, y - 8, { size: 88, rot: -0.12 });
    });
  }

  /* The timer and the corner controls each get one beat. */
  document.addEventListener("click", (event) => {
    if (!animeThemeOn()) return;
    const timer = event.target.closest("#timer-toggle, #timer-reset, #timer-edit");
    if (timer) {
      const [x, y] = centre(timer);
      fx.ticks(x, y, { n: 4, r: 20, len: 12, dir: -1.1 });
      fx.ring(x, y, { rx: 30, ry: 30, w: 3.5, life: 0.4 });
      return;
    }
    const icon = event.target.closest(".glass-icon");
    if (icon) {
      const [x, y] = centre(icon);
      fx.ticks(x, y, { n: 3, r: 16, len: 10, dir: -0.9 });
    }
  });

  /* A finished focus session gets one beat: a burst at the ring plus a pulse
     around it, while the page's own DONE styling carries the rest. A tab
     coming back to a session that ended while it was away stays quiet, and
     reduced motion is left to the library. */
  document.addEventListener("focuscomplete", () => {
    if (!animeThemeOn() || document.hidden || fx.calm) return;
    const ring = document.querySelector(".timer-ring");
    if (!ring) return;
    const box = ring.getBoundingClientRect();
    const [x, y] = centre(ring);
    const radius = box.width / 2;
    fx.burst(x, y, { r: radius + 16, spikes: 16 });
    fx.ring(x, y, { rx: radius + 6, ry: radius + 6, w: 4, life: 0.55 });
    fx.ring(x, y, { rx: radius * 0.7, ry: radius * 0.7, w: 2.5, life: 0.4 });
  });

  /* A quick link leaves the page before a click effect could show, so its
     puff fires on the press. */
  document.addEventListener("pointerdown", (event) => {
    if (!animeThemeOn()) return;
    const shortcut = event.target.closest(".shortcut");
    if (!shortcut) return;
    const [x, y] = centre(shortcut);
    fx.puff(x, y + 10, { n: 5, size: 9, vy: -26, life: 0.6, spread: 0.9 });
    fx.kira(x + 26, y - 20, { r: 8 });
  });

  /* Glints drift off the clock while the theme is on. */
  let glints = 0;
  const stopGlints = () => {
    if (glints) clearInterval(glints);
    glints = 0;
  };
  const startGlints = () => {
    stopGlints();
    if (!animeThemeOn() || fx.calm || document.hidden || !performanceFeature("ambient")) return;
    glints = setInterval(() => {
      if (!animeThemeOn()) return;
      const clock = document.querySelector("#clock");
      if (!clock) return;
      const box = clock.getBoundingClientRect();
      fx.kira(
        box.left + box.width * (0.18 + Math.random() * 0.64),
        box.top + 8 + Math.random() * 18,
        { r: 6 + Math.random() * 6, life: 0.9 }
      );
    }, 2400);
  };

  /* A background tab runs none of this: the sparkles stop, and the library's
     clock is paused so coming back does not replay the frames it missed. */
  const syncTabVisibility = () => {
    fx.paused = document.hidden;
    if (document.hidden) stopGlints();
    else startGlints();
  };
  document.addEventListener("visibilitychange", syncTabVisibility);
  document.addEventListener("performancechange", startGlints);
  syncTabVisibility();

  /* Arriving on the theme is the one big hit: the burst lands on the clock,
     the lettering sits above its top-right corner so the time stays clear. */
  new MutationObserver(() => {
    if (!animeThemeOn()) {
      stopGlints();
      return;
    }
    const clock = document.querySelector("#clock");
    if (clock) {
      const box = clock.getBoundingClientRect();
      fx.burst(box.left + box.width / 2, box.top + box.height / 2, { r: 90, spikes: 17 });
      fx.sfx(
        "don",
        Math.min(innerWidth - 90, box.right - 55),
        Math.max(78, box.top - 46),
        { size: 96, rot: -0.14 }
      );
    }
    startGlints();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  startGlints();
})();
