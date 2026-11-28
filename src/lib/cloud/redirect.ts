/**
 * Destination of confirmation / password-reset emails.
 *
 * In the APK and desktop app the page origin is localhost or app://, which
 * must never appear in those emails — always the production site. On the web,
 * the current origin is used only when it is the production site or a Daftar
 * Vercel preview; anything else falls back to production.
 */
const SITE_URL = "https://daftar-psi-six.vercel.app";

export function emailRedirectUrl(origin: string): string {
  const fallback = `${SITE_URL}/account`;
  let u: URL;
  try {
    u = new URL(origin);
  } catch {
    return fallback;
  }
  if (u.protocol !== "https:") return fallback;
  const host = u.hostname.toLowerCase();
  if (host === "localhost" || host === "127.0.0.1") return fallback;
  if (host === "daftar-psi-six.vercel.app") return `${origin.replace(/\/$/, "")}/account`;
  // Preview deployments of this project (https only; no generic *.vercel.app).
  if (/^daftar-[a-z0-9-]+\.vercel\.app$/.test(host)) return `${origin.replace(/\/$/, "")}/account`;
  return fallback;
}
