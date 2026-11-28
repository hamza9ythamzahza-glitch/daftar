/**
 * True inside the offline app builds (Android APK and desktop; VITE_DAFTAR_APP=1):
 * the bundle is served from the app, offline, so it uses self-hosted fonts and
 * hides the "download the app" section.
 */
export const IS_ANDROID_APP = import.meta.env.VITE_DAFTAR_APP === "1";
