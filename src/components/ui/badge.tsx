import type { ReactNode } from "react";
import { cx } from "./cx";

type Tone = "brand" | "soft" | "neutral" | "success";

const TONES: Record<Tone, string> = {
  brand: "bg-terra text-on-terra",
  soft: "bg-terra-soft text-terra",
  neutral: "border border-line bg-sunken text-muted",
  success: "bg-success-soft text-success",
};

export function Badge({
  tone = "neutral",
  className,
  children,
}: {
  tone?: Tone;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={cx(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap",
        TONES[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

/** CEFR level chip (A1…C2). */
export function LevelBadge({ level, className }: { level: string; className?: string }) {
  return (
    <span
      className={cx(
        "inline-grid h-6 min-w-9 place-items-center rounded-md bg-terra px-1.5 font-latin text-xs font-bold text-on-terra",
        className,
      )}
    >
      {level}
    </span>
  );
}

/** Number + label pill, used for lesson stats. */
export function StatChip({ value, label }: { value: ReactNode; label: string }) {
  return (
    <span className="inline-flex items-baseline gap-1.5 rounded-full border border-line bg-sheet px-3 py-1 text-sm text-muted">
      <span className="font-latin font-semibold text-ink tabular-nums">{value}</span>
      {label}
    </span>
  );
}
