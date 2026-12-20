import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "./cx";

type Pad = "none" | "sm" | "md" | "lg";

const PAD: Record<Pad, string> = {
  none: "",
  sm: "p-4",
  md: "p-5",
  lg: "p-5 sm:p-7",
};

/** The one surface used for every grouped block of content. */
export function Card({
  as: Tag = "div",
  pad = "md",
  interactive,
  className,
  ...rest
}: HTMLAttributes<HTMLElement> & {
  as?: "div" | "section" | "article" | "aside" | "li" | "figure";
  pad?: Pad;
  interactive?: boolean;
}) {
  return (
    <Tag
      className={cx(
        "rounded-2xl border border-line bg-sheet shadow-xs",
        PAD[pad],
        interactive && "lift",
        className,
      )}
      {...rest}
    />
  );
}

/** Title row inside a card with an optional trailing action. */
export function CardHeader({
  title,
  description,
  icon,
  action,
  className,
}: {
  title: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cx("flex flex-wrap items-start gap-3", className)}>
      {icon ? (
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-terra-soft text-terra">
          {icon}
        </span>
      ) : null}
      <div className="min-w-0 flex-1">
        <h3 className="font-display text-lg leading-snug font-semibold">{title}</h3>
        {description ? (
          <p className="mt-0.5 text-sm leading-relaxed text-muted">{description}</p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
