import { useEffect, useState } from "react";

/** Once-per-session flag. A new key — existing progress keys are left alone. */
const KEY = "daftar-intro-seen";

/** On-screen time including the exit. A–C stay ≤ 1.5 s; D is slower (~4 s) at Hamza's request. */
const TIMING = {
  a: { total: 1450, exit: 280 },
  b: { total: 1450, exit: 280 },
  c: { total: 1450, exit: 280 },
  // 6 letters × 300 ms stagger + 650 ms drop + 700 ms logo + 600 ms hold + 500 ms exit ≈ 4 s.
  d: { total: 3950, exit: 500 },
} as const;

type Phase = "off" | "in" | "out";
export type MotionStyle = "a" | "b" | "c" | "d";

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

/** Demo switch: set by the inline script in <head> from ?motion=a|b|c|d. */
function currentStyle(): MotionStyle {
  const v = document.documentElement.getAttribute("data-motion");
  return v === "a" || v === "b" || v === "c" || v === "d" ? v : "d";
}

const TAGLINE = "دفتر الإسبانية والألمانية والفرنسية من الصفر إلى C2";

export function IntroSplash() {
  const [phase, setPhase] = useState<Phase>(() => (inflight === "pending" ? "off" : inflight));
  const [style, setStyle] = useState<MotionStyle>("d");

  useEffect(() => {
    if (inflight !== "pending") {
      setPhase(inflight === "in" || inflight === "out" ? inflight : "off");
      setStyle(currentStyle());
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
    setStyle(currentStyle());
    setPhase("in");
  }, []);

  useEffect(() => {
    if (phase !== "in") return;
    const { total, exit } = TIMING[style];
    const t = window.setTimeout(() => {
      inflight = "out";
      setPhase("out");
    }, total - exit);
    return () => window.clearTimeout(t);
  }, [phase, style]);

  useEffect(() => {
    if (phase !== "out") return;
    const t = window.setTimeout(() => {
      inflight = "off";
      setPhase("off");
    }, TIMING[style].exit);
    return () => window.clearTimeout(t);
  }, [phase, style]);

  function dismiss() {
    if (phase !== "in") return;
    inflight = "out";
    setPhase("out");
  }

  if (phase === "off") return null;

  return (
    <div
      className={`intro-splash intro-${style}${phase === "out" ? " is-leaving" : ""}`}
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
      {style === "a" ? (
        <CalmIntro />
      ) : style === "b" ? (
        <NotebookIntro />
      ) : style === "c" ? (
        <BoldIntro />
      ) : (
        <DropIntro />
      )}
      {style === "d" ? null : <p className="intro-hint">اضغط للمتابعة</p>}
    </div>
  );
}

/** A — Calm: a thin ring draws, the name fades in with a faint scale. No glow. */
function CalmIntro() {
  return (
    <div className="ia-stack">
      <svg className="ia-mark" viewBox="0 0 64 64" aria-hidden>
        <circle className="ia-ring" cx="32" cy="32" r="29" pathLength="1" />
        <path className="ia-line" d="M22 26h20M22 33h20M22 40h12" pathLength="1" />
      </svg>
      <p className="ia-name font-latin">Daftar</p>
      <p className="ia-tag">{TAGLINE}</p>
    </div>
  );
}

/** B — Notebook: ruled page, margin line, the name is "written" left to right, pen underline. */
function NotebookIntro() {
  return (
    <div className="ib-page">
      <span className="ib-margin" aria-hidden />
      <div className="ib-body">
        <p className="ib-name font-latin" dir="ltr">
          <span>Daftar</span>
        </p>
        <svg className="ib-pen" viewBox="0 0 240 16" aria-hidden>
          <path d="M4 10 C 40 3, 78 14, 120 8 S 196 5, 236 9" pathLength="1" />
        </svg>
        <p className="ib-tag">{TAGLINE}</p>
      </div>
    </div>
  );
}

/** C — Bold: a terra panel sweeps in, the letters rise through a mask, a rule snaps under them. */
function BoldIntro() {
  const letters = "Daftar".split("");
  return (
    <>
      <span className="ic-sweep" aria-hidden />
      <div className="ic-stack">
        <p className="ic-name font-latin" dir="ltr" aria-hidden>
          {letters.map((l, i) => (
            <span key={i} className="ic-l">
              <span style={{ ["--i" as string]: i }}>{l}</span>
            </span>
          ))}
        </p>
        <p className="ic-ar">
          <span>دفتر</span>
        </p>
        <span className="ic-rule" aria-hidden />
        <p className="ic-tag">{TAGLINE}</p>
      </div>
    </>
  );
}

/** D — Letters drop one by one, then the existing app icon sits above the word. No other text. */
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
