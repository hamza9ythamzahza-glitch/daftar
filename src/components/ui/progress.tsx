import { cx } from "./cx";

/** Thin progress bar with an accessible value. */
export function ProgressBar({
  value,
  max,
  label,
  className,
  tone = "brand",
}: {
  value: number;
  max: number;
  label?: string;
  className?: string;
  tone?: "brand" | "success";
}) {
  const pct = max > 0 ? Math.round((value / max) * 100) : 0;
  return (
    <div
      className={cx("h-1.5 overflow-hidden rounded-full bg-sunken", className)}
      role="progressbar"
      aria-label={label}
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={cx(
          "bar-fill h-full rounded-full transition-[width] duration-700",
          tone === "success" ? "bg-success" : "bg-terra",
        )}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
