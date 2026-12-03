#!/usr/bin/env node
/**
 * Copy the self-hosted 1.1.0 APK font stack into the Capacitor bundle
 * (dist/client/fonts/) so typography works offline. The site already ships
 * Source Sans 3, IBM Plex Sans Arabic, Noto Naskh Arabic and Fraunces under
 * public/fonts (SIL OFL). This script copies those files — it does not
 * download from Google Fonts.
 *
 * Runs after `vite build` in `npm run app:build`. Fails loudly if required
 * files are missing so a release is not shipped silently without fonts.
 */
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const srcDir = join("public", "fonts");
const outDir = join("dist", "client", "fonts");

const REQUIRED_FILES = [
  "fonts.css",
  "source-sans-3-400-700-latin.woff2",
  "source-sans-3-400-700-latin-ext.woff2",
  "source-sans-3-400-italic-latin.woff2",
  "source-sans-3-400-italic-latin-ext.woff2",
  "plex-ar-400-arabic.woff2",
  "noto-naskh-500-700-arabic.woff2",
  "fraunces-520-640-latin.woff2",
];

const REQUIRED_FAMILIES = [
  "Source Sans 3",
  "IBM Plex Sans Arabic",
  "Noto Naskh Arabic",
  "Fraunces",
];

if (!existsSync(srcDir)) {
  throw new Error(`[app-fonts] missing source directory ${srcDir}`);
}

mkdirSync(outDir, { recursive: true });
cpSync(srcDir, outDir, { recursive: true });

for (const name of REQUIRED_FILES) {
  if (!existsSync(join(outDir, name))) {
    throw new Error(`[app-fonts] missing required font: ${name}`);
  }
}

const css = readFileSync(join(outDir, "fonts.css"), "utf8");
for (const family of REQUIRED_FAMILIES) {
  if (!css.includes(family)) {
    throw new Error(`[app-fonts] fonts.css does not declare ${family}`);
  }
}
if (/fonts\.googleapis\.com|fonts\.gstatic\.com/.test(css)) {
  throw new Error("[app-fonts] fonts.css must stay self-hosted (no Google Fonts URLs)");
}

const woff2 = readdirSync(outDir).filter((f) => f.endsWith(".woff2"));
console.log(`[app-fonts] ${woff2.length} font files copied → ${outDir}`);
