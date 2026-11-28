import { create } from "zustand";
import type { Session } from "@supabase/supabase-js";
import { useDaftar } from "@/components/daftar/store";
import { getSupabase } from "./supabase";
import { fromEntries, mergeEntries, sameEntries, sanitize, toEntries } from "./merge";
import { logError } from "./log";

/**
 * Progress sync (offline-first). Without an account nothing changes: progress
 * lives in localStorage. When signed in:
 *   1. on sign-in / app start / coming back online: pull the account's
 *      progress, merge it with this device's (merge.ts), save locally, and
 *      push the merged copy if the server copy differs;
 *   2. on every change: the same pull-merge-push, debounced (2 s) and
 *      throttled (at most one request every 5 s) — checklist 08 client side.
 */
export type SyncStatus = "off" | "idle" | "syncing" | "ok" | "offline" | "error";

type CloudState = {
  session: Session | null;
  status: SyncStatus;
  lastSync: number | null;
  recovery: boolean;
  setRecovery: (v: boolean) => void;
};

export const useCloud = create<CloudState>((set) => ({
  session: null,
  status: "off",
  lastSync: null,
  recovery: false,
  setRecovery: (recovery) => set({ recovery }),
}));

const DEBOUNCE_MS = 2000;
const MIN_INTERVAL_MS = 5000;
let timer: ReturnType<typeof setTimeout> | null = null;
let lastRun = 0;
let running: Promise<void> | null = null;
let again = false;
let applying = false;

function online() {
  return typeof navigator === "undefined" || navigator.onLine !== false;
}

async function syncOnce(): Promise<void> {
  const sb = getSupabase();
  const session = useCloud.getState().session;
  if (!sb || !session) return;
  if (!online()) {
    useCloud.setState({ status: "offline" });
    return;
  }
  useCloud.setState({ status: "syncing" });
  lastRun = Date.now();
  const userId = session.user.id;
  try {
    const { data, error } = await sb
      .from("progress")
      .select("checks, done")
      .eq("user_id", userId)
      .maybeSingle();
    if (error) throw error;
    const remoteChecks = sanitize(data?.checks);
    const remoteDone = sanitize(data?.done);

    useDaftar.getState().hydrate(); // never merge before local progress is loaded
    const st = useDaftar.getState();
    const checks = mergeEntries(toEntries(st.checks, st.checksT), remoteChecks);
    const done = mergeEntries(toEntries(st.done, st.doneT), remoteDone);

    const c = fromEntries(checks);
    const d = fromEntries(done);
    applying = true;
    try {
      useDaftar.getState().applyProgress({
        checks: c.values,
        checksT: c.times,
        done: d.values,
        doneT: d.times,
      });
    } finally {
      applying = false;
    }

    if (!data || !sameEntries(checks, remoteChecks) || !sameEntries(done, remoteDone)) {
      const { error: upErr } = await sb
        .from("progress")
        .upsert({ user_id: userId, checks, done }, { onConflict: "user_id" });
      if (upErr) throw upErr;
    }
    useCloud.setState({ status: "ok", lastSync: Date.now() });
  } catch (err) {
    useCloud.setState({ status: online() ? "error" : "offline" });
    logError("sync", err);
  }
}

/** Run a sync now (coalesces concurrent calls). */
export function syncNow(): Promise<void> {
  if (running) {
    again = true;
    return running;
  }
  running = syncOnce().finally(() => {
    running = null;
    if (again) {
      again = false;
      scheduleSync();
    }
  });
  return running;
}

/** Debounced + throttled sync after a local change. */
export function scheduleSync() {
  if (!useCloud.getState().session) return;
  if (timer) clearTimeout(timer);
  const wait = Math.max(DEBOUNCE_MS, lastRun + MIN_INTERVAL_MS - Date.now());
  timer = setTimeout(() => {
    timer = null;
    void syncNow();
  }, wait);
}

let started = false;

/** Start auth listening + sync. Safe to call many times; no-op offline-only. */
export function startCloud() {
  if (started || typeof window === "undefined") return;
  const sb = getSupabase();
  if (!sb) return;
  started = true;
  useCloud.setState({ status: "idle" });

  sb.auth.onAuthStateChange((event, session) => {
    useCloud.setState({ session });
    if (event === "PASSWORD_RECOVERY") useCloud.setState({ recovery: true });
    if (event === "SIGNED_OUT") {
      useCloud.setState({ status: "idle", lastSync: null });
      return;
    }
    if (session && (event === "INITIAL_SESSION" || event === "SIGNED_IN")) {
      // Defer: supabase-js must not be awaited inside this callback.
      setTimeout(() => void syncNow(), 0);
    }
  });

  let prev = useDaftar.getState();
  useDaftar.subscribe((s) => {
    const changed = s.checksT !== prev.checksT || s.doneT !== prev.doneT;
    prev = s;
    if (!changed || applying) return; // ignore our own merge results
    if (running) again = true;
    else scheduleSync();
  });

  window.addEventListener("online", () => void syncNow());
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && Date.now() - lastRun > 60_000) void syncNow();
  });
}
