"use strict";
/**
 * Daftar desktop (Electron). Serves the offline web bundle (desktop/app, a copy
 * of `npm run app:build` output) from a private `app://daftar/` origin, so
 * absolute asset paths (/assets/…) and localStorage (progress) work and no
 * network server is needed. The lessons work fully offline. The ONLY network
 * access allowed is HTTPS/WSS to Daftar's Supabase project (optional account
 * + progress sync); every other request is blocked. External links open in
 * the system browser.
 */
const { app, BrowserWindow, Menu, protocol, session, shell } = require("electron");
const fs = require("node:fs");
const path = require("node:path");
const { pathToFileURL } = require("node:url");

const ORIGIN = "app://daftar";
/** Daftar's Supabase project (public API host; protected by Row Level Security). */
const SUPABASE_HOST = "axywjobzprjaflhuhcrj.supabase.co";
const ROOT = path.join(__dirname, "app");
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".txt": "text/plain; charset=utf-8",
};

protocol.registerSchemesAsPrivileged([
  {
    scheme: "app",
    privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true },
  },
]);

function resolveFile(pathname) {
  let rel;
  try {
    rel = decodeURIComponent(pathname);
  } catch {
    return null;
  }
  const file = path.normalize(path.join(ROOT, rel));
  if (file !== ROOT && !file.startsWith(ROOT + path.sep)) return null; // no traversal
  try {
    if (fs.statSync(file).isFile()) return file;
  } catch {
    /* fall through to SPA shell */
  }
  // Unknown path without an extension: single-page app route → index.html.
  return path.extname(rel) ? null : path.join(ROOT, "index.html");
}

function registerAppProtocol() {
  protocol.handle("app", async (request) => {
    const url = new URL(request.url);
    if (url.host !== "daftar") return new Response("Forbidden", { status: 403 });
    const file = resolveFile(url.pathname);
    if (!file) return new Response("Not found", { status: 404 });
    const body = await fs.promises.readFile(file);
    return new Response(body, {
      headers: {
        "content-type": MIME[path.extname(file).toLowerCase()] || "application/octet-stream",
        "cache-control": "no-cache",
        "content-security-policy": "default-src 'self' app://daftar; script-src 'self' 'unsafe-inline' app://daftar; style-src 'self' 'unsafe-inline' app://daftar; font-src 'self' app://daftar data:; img-src 'self' app://daftar data: blob:; connect-src 'self' app://daftar https://axywjobzprjaflhuhcrj.supabase.co wss://axywjobzprjaflhuhcrj.supabase.co; object-src 'none'; base-uri 'self' app://daftar; form-action 'self' app://daftar; frame-ancestors 'none'; worker-src 'none'",
        "x-content-type-options": "nosniff",
        "referrer-policy": "no-referrer",
        "x-frame-options": "DENY",
      },
    });
  });
}

function isSupabase(url) {
  try {
    const u = new URL(url);
    return (u.protocol === "https:" || u.protocol === "wss:") && u.host === SUPABASE_HOST;
  } catch {
    return false;
  }
}

function isInternal(url) {
  return url.startsWith(ORIGIN + "/") || url === ORIGIN;
}

function openExternal(url) {
  try {
    const u = new URL(url);
    if (u.protocol === "https:" || u.protocol === "http:" || u.protocol === "mailto:") {
      shell.openExternal(u.toString());
    }
  } catch {
    /* ignore malformed URLs */
  }
}

let win = null;

function createWindow() {
  win = new BrowserWindow({
    width: 1180,
    height: 820,
    minWidth: 820,
    minHeight: 600,
    show: false,
    title: "Daftar",
    backgroundColor: "#1c1814",
    autoHideMenuBar: true,
    icon: path.join(__dirname, "build", "icon.png"),
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      spellcheck: false,
      devTools: !app.isPackaged || process.env.DAFTAR_DEBUG === "1",
    },
  });
  win.once("ready-to-show", () => win.show());
  win.webContents.setWindowOpenHandler(({ url }) => {
    openExternal(url);
    return { action: "deny" };
  });
  win.webContents.on("will-navigate", (event, url) => {
    if (isInternal(url)) return;
    event.preventDefault();
    openExternal(url);
  });
  win.on("page-title-updated", () => {}); // keep the page's own title
  win.on("closed", () => {
    win = null;
  });
  win.loadURL(ORIGIN + "/");
}

function buildMenu() {
  const isMac = process.platform === "darwin";
  const template = [
    ...(isMac ? [{ role: "appMenu" }] : []),
    {
      label: "Daftar",
      submenu: [
        { role: "reload" },
        { type: "separator" },
        { role: "resetZoom" },
        { role: "zoomIn" },
        { role: "zoomOut" },
        { role: "togglefullscreen" },
        { type: "separator" },
        isMac ? { role: "close" } : { role: "quit" },
      ],
    },
    { role: "editMenu" },
  ];
  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}

const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  app.on("second-instance", () => {
    if (win) {
      if (win.isMinimized()) win.restore();
      win.focus();
    }
  });
  app.whenReady().then(() => {
    registerAppProtocol();
    // Only the private app:// origin (and devtools/data/blob) plus Supabase may load.
    session.defaultSession.webRequest.onBeforeRequest((details, callback) => {
      const u = details.url;
      const ok =
        isInternal(u) ||
        isSupabase(u) ||
        u.startsWith("data:") ||
        u.startsWith("blob:") ||
        u.startsWith("devtools:");
      callback({ cancel: !ok });
    });
    session.defaultSession.setPermissionRequestHandler((_wc, _perm, cb) => cb(false));
    buildMenu();
    createWindow();
    app.on("activate", () => {
      if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
  });
  app.on("window-all-closed", () => {
    if (process.platform !== "darwin") app.quit();
  });
}
