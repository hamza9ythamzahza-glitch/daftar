import { useEffect, useState } from "react";

/** Once-per-session flag. A new key — existing progress keys are left alone. */
const KEY = "daftar-intro-seen";

/** Total time on screen, including the fade-out (must stay ≤ 1.5 s). */
const TOTAL_MS = 1450;
const FADE_MS = 280;

type Phase = "off" | "in" | "out";

/**
 * Survives React Strict Mode's remount so the splash is not skipped or
 * replayed in development, and survives route changes because this module
 * lives at the root (not inside a per-route AppShell).
 */
let inflight: Phase | "pending" = "pending";

function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function alreadySeen(): boolean {
  try {
    return sessionStorage.getItem(KEY) === "1";
  } catch {
    // If storage is blocked, skip the splash rather than showing it every time.
    return true;
  }
}

function markSeen() {
  try {
    sessionStorage.setItem(KEY, "1");
  } catch {
    /* ignore */
  }
}

export function IntroSplash() {
  const [phase, setPhase] = useState<Phase>(() => (inflight === "pending" ? "off" : inflight));

  useEffect(() => {
    if (inflight !== "pending") {
      setPhase(inflight === "in" || inflight === "out" ? inflight : "off");
      return;
    }
    if (alreadySeen() || prefersReducedMotion()) {
      markSeen();
      inflight = "off";
      setPhase("off");
      return;
    }
    markSeen();
    inflight = "in";
    setPhase("in");
  }, []);

  useEffect(() => {
    if (phase !== "in") return;
    const t = window.setTimeout(() => {
      inflight = "out";
      setPhase("out");
    }, TOTAL_MS - FADE_MS);
    return () => window.clearTimeout(t);
  }, [phase]);

  useEffect(() => {
    if (phase !== "out") return;
    const t = window.setTimeout(() => {
      inflight = "off";
      setPhase("off");
    }, FADE_MS);
    return () => window.clearTimeout(t);
  }, [phase]);

  function dismiss() {
    if (phase !== "in") return;
    inflight = "out";
    setPhase("out");
  }

  if (phase === "off") return null;

  return (
    <div
      className={`intro-splash${phase === "out" ? " is-leaving" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="دفتر الإسبانية"
      tabIndex={0}
      autoFocus
      onClick={dismiss}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " " || e.key === "Escape") {
          e.preventDefault();
          dismiss();
        }
      }}
    >
      <p className="intro-kicker font-latin">Español · العربية</p>
      <p className="intro-name font-latin">Daftar</p>
      <p className="intro-tag">دفتر الإسبانية من الصفر إلى C2</p>
      <p className="intro-hint">اضغط للمتابعة</p>
    </div>
  );
}
