import type { ReactNode } from "react";
import { cx } from "./cx";

export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: {
  icon?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cx("empty-state", className)} role="status">
      {icon ? (
        <span className="empty-icon" aria-hidden>
          {icon}
        </span>
      ) : null}
      <p className="empty-title">{title}</p>
      {description ? <p className="max-w-sm text-sm leading-relaxed">{description}</p> : null}
      {action ? <div className="mt-3">{action}</div> : null}
    </div>
  );
}

/** Placeholder block while client-only data (saved progress) loads. */
export function Skeleton({ className }: { className?: string }) {
  return <span className={cx("block animate-pulse rounded-lg bg-sunken", className)} aria-hidden />;
}
