import { getSupabase } from "./supabase";

/**
 * Structured error logging (checklist 09). Every error goes to the console as
 * one JSON line (visible in the browser and, for server code, in Vercel logs).
 * A few per session are also stored in Supabase `error_reports` (insert-only
 * table, rate-limited by a DB trigger) so they can be reviewed in the Supabase
 * dashboard. No progress, emails or passwords are ever included.
 */
const MAX_REPORTS_PER_SESSION = 5;
let sent = 0;
let lastKey = "";

function describe(err: unknown): string {
  if (err instanceof Error) return `${err.name}: ${err.message}`.slice(0, 900);
  if (typeof err === "object" && err && "message" in err)
    return String((err as { message: unknown }).message).slice(0, 900);
  return String(err).slice(0, 900);
}

export function logError(source: string, err: unknown, context?: Record<string, string | number>) {
  const message = describe(err);
  const entry = {
    level: "error",
    app: "daftar",
    source,
    message,
    ...context,
    at: new Date().toISOString(),
  };
  console.error(JSON.stringify(entry));
  const key = `${source}|${message}`;
  if (key === lastKey || sent >= MAX_REPORTS_PER_SESSION) return;
  if (typeof navigator !== "undefined" && navigator.onLine === false) return;
  const sb = getSupabase();
  if (!sb) return;
  lastKey = key;
  sent++;
  const ctx = {
    ...context,
    path: typeof location !== "undefined" ? location.pathname.slice(0, 120) : "",
  };
  void sb
    .from("error_reports")
    .insert({ source: source.slice(0, 40), message, context: ctx })
    .then(({ error }) => {
      if (error)
        console.warn(
          JSON.stringify({ level: "warn", app: "daftar", source: "log", message: error.message }),
        );
    });
}

let installed = false;
export function installGlobalErrorLogging() {
  if (installed || typeof window === "undefined") return;
  installed = true;
  window.addEventListener("error", (e) => logError("window", e.error ?? e.message));
  window.addEventListener("unhandledrejection", (e) => logError("promise", e.reason));
}
