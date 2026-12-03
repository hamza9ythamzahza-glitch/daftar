/**
 * Current app downloads (Android APK, Windows, Linux), shown in the download
 * section on the home page. Files are assets of one GitHub Release on the
 * public repo; update these fields together whenever a new release is
 * published. (This module is tree-shaken out of the offline app builds.)
 */
export const APP_VERSION = "1.2.2";
export const DESKTOP_VERSION = "1.1.0";

export type AppFile = {
  label: string;
  file: string;
  url: string;
  sizeBytes: number;
  sha256: string;
};

export const APK: AppFile = {
  label: "APK",
  file: "daftar-1.2.2.apk",
  url: "https://github.com/hamza9ythamzahza-glitch/daftar/releases/download/v1.2.2/daftar-1.2.2.apk",
  sizeBytes: 4847803,
  sha256: "8f3b93f6a1da37d255080375c13c76fb9f6052b978d1f0c4d7997601646fdb97",
};

export const WINDOWS_INSTALLER: AppFile = {
  label: "Windows (Setup)",
  file: "Daftar-Setup-1.1.0-x64.exe",
  url: "https://github.com/hamza9ythamzahza-glitch/daftar/releases/download/v1.1.0/Daftar-Setup-1.1.0-x64.exe",
  sizeBytes: 99678798,
  sha256: "7e103f0ca994ad10a7bd6fe44f6a0abc93d54d15b176ef387fdd7482e733cf26",
};

export const WINDOWS_PORTABLE: AppFile = {
  label: "Windows (Portable)",
  file: "Daftar-1.1.0-x64-portable.exe",
  url: "https://github.com/hamza9ythamzahza-glitch/daftar/releases/download/v1.1.0/Daftar-1.1.0-x64-portable.exe",
  sizeBytes: 91296900,
  sha256: "7f9d5a48ada363378e8c058bb7ea71ce0688f2674e20f24997820b166923a2a8",
};

export const LINUX_APPIMAGE: AppFile = {
  label: "Linux (AppImage)",
  file: "Daftar-1.1.0-x86_64.AppImage",
  url: "https://github.com/hamza9ythamzahza-glitch/daftar/releases/download/v1.1.0/Daftar-1.1.0-x86_64.AppImage",
  sizeBytes: 85043838,
  sha256: "242c6d1a783f694e791b59ae9725099cbb7fa8a0488a41b0c95be967f8c1d104",
};

export const MIN_ANDROID = "7.0";
