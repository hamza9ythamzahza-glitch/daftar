#!/usr/bin/env node
/**
 * Desktop app (Electron) packaging helper — `npm run desktop:pack -- <win|linux|dir>`.
 * 1. builds the offline web bundle exactly like the Android app (app:build minus
 *    `cap sync`), 2. copies it to desktop/app, 3. renders desktop/build/icon.png
 *    from resources/icon-only.svg, 4. runs electron-builder in desktop/.
 * Outputs go to desktop/release (git-ignored). Unsigned builds.
 */
import sharp from "sharp";
import { execFileSync } from "node:child_process";
import { cpSync, mkdirSync, rmSync } from "node:fs";

const target = process.argv[2] ?? "dir";
if (!["win", "linux", "dir"].includes(target)) {
  console.error("usage: node scripts/desktop-build.mjs <win|linux|dir>");
  process.exit(2);
}
const run = (cmd, args, opts = {}) => execFileSync(cmd, args, { stdio: "inherit", ...opts });

run("node", ["scripts/with-app-env.mjs", "vite", "build"], {
  env: { ...process.env, DAFTAR_APP: "1", VITE_DAFTAR_APP: "1" },
});
run("node", ["scripts/app-offline-fonts.mjs"]);

rmSync("desktop/app", { recursive: true, force: true });
cpSync("dist/client", "desktop/app", { recursive: true });
mkdirSync("desktop/build", { recursive: true });
await sharp("resources/icon-only.svg", { density: 300 })
  .resize(1024, 1024)
  .png()
  .toFile("desktop/build/icon.png");

run("npm", ["install", "--no-audit", "--no-fund"], { cwd: "desktop" });
run(
  "npx",
  [
    "electron-builder",
    ...(target === "dir"
      ? ["--linux", "dir", "--x64"]
      : [`--${target}`, ...(target === "win" ? ["nsis", "portable"] : ["AppImage"]), "--x64"]),
  ],
  {
    cwd: "desktop",
  },
);
