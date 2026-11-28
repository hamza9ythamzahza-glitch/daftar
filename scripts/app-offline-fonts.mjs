#!/usr/bin/env node
/**
 * Self-host the Google Fonts used by Daftar inside the Android app bundle so
 * typography works offline. Downloads the woff2 files (latin, latin-ext and
 * arabic subsets only) into dist/client/fonts/ and writes fonts.css there.
 * Runs after `vite build` in `npm run app:build`. If the network is down the
 * app still works with system fonts; this script then fails loudly so the
 * release build is not shipped silently without fonts.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";

const CSS_URL =
  "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,520;0,9..144,640;1,9..144,520&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Noto+Naskh+Arabic:wght@500;600;700&family=Source+Sans+3:ital,wght@0,400;0,600;0,700;1,400&display=swap";
const KEEP = new Set(["latin", "latin-ext", "arabic"]);
const outDir = join("dist", "client", "fonts");
mkdirSync(outDir, { recursive: true });

const UA =
  "Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Mobile Safari/537.36";
const css = await (await fetch(CSS_URL, { headers: { "user-agent": UA } })).text();
const blocks = [...css.matchAll(/\/\*\s*([\w-]+)\s*\*\/\s*(@font-face\s*{[^}]*})/g)];
if (blocks.length === 0) throw new Error("No @font-face blocks in Google Fonts response");

const cache = new Map();
let out = "";
for (const [, subset, block] of blocks) {
  if (!KEEP.has(subset)) continue;
  const url = /url\((https:[^)]+)\)/.exec(block)?.[1];
  if (!url) continue;
  let name = cache.get(url);
  if (!name) {
    const buf = Buffer.from(await (await fetch(url)).arrayBuffer());
    name = `${createHash("sha1").update(url).digest("hex").slice(0, 12)}.woff2`;
    writeFileSync(join(outDir, name), buf);
    cache.set(url, name);
  }
  out += `/* ${subset} */\n${block.replace(url, `/fonts/${name}`)}\n`;
}
writeFileSync(join(outDir, "fonts.css"), out);
console.log(`[app-fonts] ${cache.size} font files → ${outDir}`);
