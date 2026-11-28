/**
 * Public Supabase settings, injected at build time from env vars
 * (VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY — see .env.example). The anon /
 * publishable key is designed to be public: every table is protected by Row
 * Level Security. Server-only keys (service role, DB password) must NEVER be
 * put in a VITE_ variable, because those end up in the site, APK and desktop app.
 *
 * Without these vars the app simply runs offline-only (no account features).
 */
export const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL as string | undefined) ?? "";
export const SUPABASE_ANON_KEY =
  (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined) ?? "";
export const CLOUD_ENABLED =
  /^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(SUPABASE_URL) && SUPABASE_ANON_KEY.length > 20;

/** Public site, used for email links when running inside the APK/desktop app. */
export const SITE_URL = "https://daftar-psi-six.vercel.app";
