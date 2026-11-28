import type { CapacitorConfig } from "@capacitor/cli";

/**
 * Android app (APK) for Daftar. The web bundle is the offline SPA build
 * (`npm run app:build` → `dist/client`), shipped inside the APK — the app
 * works without internet. Progress stays in the phone's localStorage and, when
 * the user signs in and is online, syncs with Supabase (see src/lib/cloud).
 */
const config: CapacitorConfig = {
  appId: "app.daftar.notebook",
  appName: "Daftar",
  webDir: "dist/client",
  backgroundColor: "#1c1814",
  android: {
    allowMixedContent: false,
  },
};

export default config;
