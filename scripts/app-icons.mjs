#!/usr/bin/env node
// Render the Daftar notebook logo (resources/*.svg) into the PNG sources
// @capacitor/assets expects, then generate Android launcher/adaptive icons
// and splash screens: `npm run app:icons`.
import sharp from "sharp";
import { execFileSync } from "node:child_process";
import { mkdirSync } from "node:fs";

mkdirSync("assets", { recursive: true });
const jobs = [
  ["resources/icon-only.svg", "assets/icon-only.png", 1024],
  ["resources/icon-foreground.svg", "assets/icon-foreground.png", 1024],
  ["resources/icon-background.svg", "assets/icon-background.png", 1024],
  ["resources/splash.svg", "assets/splash.png", 2732],
  ["resources/splash.svg", "assets/splash-dark.png", 2732],
];
for (const [src, out, size] of jobs) {
  await sharp(src, { density: 300 }).resize(size, size).png().toFile(out);
}
execFileSync("npx", ["capacitor-assets", "generate", "--android"], { stdio: "inherit" });
