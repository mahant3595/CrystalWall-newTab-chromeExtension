/* Builds the shippable copy of the extension.
 *
 *   npm run build     once
 *   npm run watch     again on every source change (scripts/watch.mjs)
 *
 * crystalWall-release/ is the extension folder itself - manifest.json sits at
 * its root - so the person you share it with opens chrome://extensions, turns
 * on Developer mode, clicks "Load unpacked" and picks crystalWall-release/.
 *
 * It contains minified code, the bundled images, and the README and LICENSE
 * copied over from the source: no dev server, no installer, no source maps.
 */
import { build as esbuild } from "esbuild";
import { minify as minifyHtml } from "html-minifier-terser";
import JavaScriptObfuscator from "javascript-obfuscator";
import { cp, mkdir, readFile, readdir, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const releaseDir = path.join(root, "crystalWall-release");

/* Copied into crystalWall-release/ as-is. LICENSE ships with the published folder so its
   repository and zip are self-describing. site/ is the download page: it travels with
   the release so the published repository can also host it (Vercel, Pages) without a
   second copy of the page drifting out of step. */
const COPY = ["assets", "LICENSE", "site"];

/* The source README is written for whoever maintains the code (npm scripts,
   project layout), so the released folder gets its own: README.release.md is
   rendered to crystalWall-release/README.md with the version substituted in. */
const RELEASE_README = "README.release.md";

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

async function sizeOf(file) {
  const info = await stat(file).catch(() => null);
  return info ? info.size : 0;
}

export async function build({ quiet = false } = {}) {
  const log = (...args) => {
    if (!quiet) console.log(...args);
  };
  log("Building Crystal Wall into crystalWall-release/ …");
  await mkdir(releaseDir, { recursive: true });
  /* Clear the previous build entry by entry instead of deleting the folder:
     the published copy has its own git repository inside it, and removing the
     folder would take .git (and the release history) with it. */
  for (const entry of await readdir(releaseDir)) {
    if (entry === ".git") continue;
    await rm(path.join(releaseDir, entry), { recursive: true, force: true });
  }

  for (const name of COPY) {
    await cp(path.join(root, name), path.join(releaseDir, name), { recursive: true });
  }

  /* The manifest is already JSON; strip the indentation so the release copy
     is one line like the rest of the build output. */
  const manifest = JSON.parse(await readFile(path.join(root, "manifest.json"), "utf8"));
  await writeFile(path.join(releaseDir, "manifest.json"), `${JSON.stringify(manifest)}\n`);

  const releaseReadme = await readFile(path.join(root, RELEASE_README), "utf8");
  await writeFile(
    path.join(releaseDir, "README.md"),
    releaseReadme.replaceAll("{{version}}", manifest.version)
  );

  /* app.js is a classic script with page-level event wiring, so it is minified
     rather than bundled: no module wrapper, no renaming across files. */
  const appJsOut = path.join(releaseDir, "app.js");
  await esbuild({
    entryPoints: [path.join(root, "app.js")],
    outfile: appJsOut,
    bundle: false,
    minify: true,
    legalComments: "none",
    target: ["chrome110"],
    logLevel: "warning"
  });

  /* Minified JS is still readable after a pretty-print, so the release copy is
     obfuscated as well: strings become a rotated, base64-encoded array and the
     control flow is flattened into a state machine. Deliberately no eval and no
     `new Function` (selfDefending / debugProtection are off), because Manifest
     V3's CSP would refuse them. Set CW_SKIP_OBFUSCATE=1 for a plain minified
     build while debugging a release-only problem. */
  if (!process.env.CW_SKIP_OBFUSCATE) {
    const started = Date.now();
    const source = await readFile(appJsOut, "utf8");
    const obfuscated = JavaScriptObfuscator.obfuscate(source, {
      compact: true,
      controlFlowFlattening: true,
      controlFlowFlatteningThreshold: 0.4,
      numbersToExpressions: true,
      simplify: true,
      stringArray: true,
      /* Every string goes into the encoded array: a partial threshold leaves a
         quarter of them (storage keys included) readable in the file. */
      stringArrayThreshold: 1,
      stringArrayEncoding: ["base64"],
      stringArrayRotate: true,
      stringArrayShuffle: true,
      /* Splitting strings leaves readable fragments like "stillroom-da" in the
         output, so the array alone does the hiding. */
      splitStrings: false,
      identifierNamesGenerator: "hexadecimal",
      /* The page loads this one script and nothing reaches into it by name
         (no inline handlers, no window.* assignment), so the top-level names
         are renamed too - otherwise every function kept a readable name that
         described what the code does. */
      renameGlobals: true,
      selfDefending: false,
      debugProtection: false,
      disableConsoleOutput: false,
      unicodeEscapeSequence: false,
      transformObjectKeys: false
    }).getObfuscatedCode();
    await writeFile(appJsOut, obfuscated);
    log(`\nObfuscated app.js in ${Date.now() - started} ms.`);
  } else {
    log("\nCW_SKIP_OBFUSCATE set - app.js is only minified.");
  }

  await esbuild({
    entryPoints: [path.join(root, "styles.css")],
    outfile: path.join(releaseDir, "styles.css"),
    bundle: false,
    minify: true,
    legalComments: "none",
    target: ["chrome110"],
    logLevel: "warning"
  });

  const html = await readFile(path.join(root, "index.html"), "utf8");
  const minifiedHtml = await minifyHtml(html, {
    collapseWhitespace: "conservative",
    conservativeCollapse: true,
    removeComments: true,
    removeRedundantAttributes: true,
    removeEmptyAttributes: false,
    useShortDoctype: true,
    minifyCSS: false,
    minifyJS: false,
    caseSensitive: true
  });
  await writeFile(path.join(releaseDir, "index.html"), minifiedHtml);

  const report = [
    ["index.html", await sizeOf(path.join(root, "index.html")), await sizeOf(path.join(releaseDir, "index.html"))],
    ["app.js", await sizeOf(path.join(root, "app.js")), await sizeOf(path.join(releaseDir, "app.js"))],
    ["styles.css", await sizeOf(path.join(root, "styles.css")), await sizeOf(path.join(releaseDir, "styles.css"))]
  ];
  log("\nMinified:");
  for (const [name, before, after] of report) {
    const saved = before ? Math.round((1 - after / before) * 100) : 0;
    log(`  ${name.padEnd(12)} ${formatBytes(before).padStart(9)} → ${formatBytes(after).padStart(9)}  (-${saved}%)`);
  }
  log(`\nLoad this folder: ${releaseDir}`);
}

/* `node scripts/build.mjs` still works on its own. */
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  build().catch((error) => {
    console.error("Build failed:", error);
    process.exitCode = 1;
  });
}
