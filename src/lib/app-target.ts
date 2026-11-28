/**
 * True inside the Android app build (`npm run app:build`, VITE_DAFTAR_APP=1):
 * the bundle is served from the APK, offline, so it uses self-hosted fonts and
 * hides the "download the app" section.
 */
export const IS_ANDROID_APP = import.meta.env.VITE_DAFTAR_APP === "1";
