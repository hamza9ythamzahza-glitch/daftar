import type { ReactNode } from "react";
import { cx } from "./cx";

/**
 * Standard section heading: eyebrow > title > description, with an optional
 * action aligned to the end. Every page section uses this so hierarchy is the
 * same across the app.
 */
export function SectionHeader({
  id,
  eyebrow,
  title,
  description,
  action,
  index,
  className,
}: {
  id?: string;
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  /** Small number badge before the title (lesson sections). */
  index?: number;
  className?: string;
}) {
  return (
    <div className={cx("flex flex-wrap items-end justify-between gap-x-4 gap-y-2", className)}>
      <div className="min-w-0 max-w-2xl">
        {eyebrow ? (
          <p className="mb-1 text-xs font-semibold tracking-wide text-terra uppercase">{eyebrow}</p>
        ) : null}
        <h2
          id={id}
          className="flex scroll-mt-36 items-center gap-3 font-display text-2xl leading-tight font-semibold lg:scroll-mt-24"
        >
          {index !== undefined ? (
            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-terra-soft font-latin text-sm font-bold text-terra tabular-nums">
              {index}
            </span>
          ) : null}
          {title}
        </h2>
        {description ? (
          <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted">{description}</p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

/** Vertical rhythm wrapper: a section with its header and content. */
export function Section({
  children,
  className,
  labelledBy,
}: {
  children: ReactNode;
  className?: string;
  labelledBy?: string;
}) {
  return (
    <section aria-labelledby={labelledBy} className={cx("flex flex-col gap-5", className)}>
      {children}
    </section>
  );
}
