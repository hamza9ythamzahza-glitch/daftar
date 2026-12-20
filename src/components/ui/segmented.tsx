import type { ReactNode } from "react";
import { cx } from "./cx";

export type SegmentOption<T extends string> = { value: T; label: ReactNode };

/**
 * Pill tab bar for switching between a few views (language, sign-in mode).
 * Scrolls horizontally instead of wrapping on narrow screens.
 */
export function Segmented<T extends string>({
  options,
  value,
  onChange,
  label,
  className,
  stretch,
  compact,
}: {
  options: SegmentOption<T>[];
  value: T;
  onChange: (v: T) => void;
  label: string;
  className?: string;
  stretch?: boolean;
  /** Tighter tabs for narrow containers (sidebar). */
  compact?: boolean;
}) {
  return (
    <div
      role="tablist"
      aria-label={label}
      className={cx(
        "no-scrollbar inline-flex max-w-full gap-1 overflow-x-auto rounded-xl border border-line bg-sunken p-1",
        stretch && "flex w-full",
        className,
      )}
    >
      {options.map((o) => {
        const on = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            role="tab"
            aria-selected={on}
            onClick={() => onChange(o.value)}
            className={cx(
              "inline-flex min-h-9 items-center justify-center rounded-lg font-semibold whitespace-nowrap transition-colors",
              compact ? "gap-1 px-1.5 text-[0.82rem]" : "gap-1.5 px-3 text-sm",
              stretch && "flex-1",
              on ? "bg-sheet text-ink shadow-sm" : "text-muted hover:text-ink",
            )}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
