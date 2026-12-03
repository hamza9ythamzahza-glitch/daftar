import { useEffect, useState } from "react";

/** Once-per-session flag. A new key — existing progress keys are left alone. */
const KEY = "daftar-intro-seen";

/** On-screen time including the exit. Slowed (~4 s) at Hamza's request. */
const TIMING = { total: 3950, exit: 500 } as const;

type Phase = "off" | "in" | "out";

/** Module-level so React Strict Mode's remount and route changes never replay it. */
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
    }, TIMING.total - TIMING.exit);
    return () => window.clearTimeout(t);
  }, [phase]);

  useEffect(() => {
    if (phase !== "out") return;
    const t = window.setTimeout(() => {
      inflight = "off";
      setPhase("off");
    }, TIMING.exit);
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
      className={`intro-splash intro-d${phase === "out" ? " is-leaving" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Daftar، دفتر الإسبانية والألمانية والفرنسية"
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
      <DropIntro />
    </div>
  );
}

/** Letters drop one by one, then the app icon sits above the word. No other text. */
function DropIntro() {
  const letters = "Daftar".split("");
  return (
    <div className="id-stack">
      <img className="id-logo" src="/favicon.svg" alt="" width={64} height={64} />
      <p className="id-name font-display" dir="ltr">
        {letters.map((l, i) => (
          <span key={i} className="id-l" style={{ ["--i" as string]: i }}>
            {l}
          </span>
        ))}
      </p>
    </div>
  );
}
