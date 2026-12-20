import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronLeft } from "lucide-react";
import { cx } from "./cx";

export type Crumb = { label: string; to?: string; params?: Record<string, string> };

/**
 * Top of every page: breadcrumbs > eyebrow > title > subtitle > description,
 * then meta chips and actions. Same structure on home, lessons, index, account.
 */
export function PageHeader({
  crumbs,
  eyebrow,
  title,
  subtitle,
  subtitleLang,
  description,
  meta,
  actions,
  className,
  children,
}: {
  crumbs?: Crumb[];
  eyebrow?: ReactNode;
  title: ReactNode;
  /** Foreign-language title, shown LTR in the display face. */
  subtitle?: string;
  subtitleLang?: string;
  description?: ReactNode;
  meta?: ReactNode;
  actions?: ReactNode;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <header
      className={cx(
        "page-band rounded-3xl border border-line px-5 py-6 shadow-xs sm:px-8 sm:py-8",
        className,
      )}
    >
      {crumbs && crumbs.length ? (
        <nav aria-label="مسار الصفحة" className="mb-4">
          <ol className="flex flex-wrap items-center gap-1 text-sm text-muted">
            {crumbs.map((c, i) => (
              <li key={`${c.label}-${i}`} className="flex items-center gap-1">
                {i > 0 ? <ChevronLeft className="size-3.5 text-subtle" aria-hidden /> : null}
                {c.to ? (
                  <Link
                    to={c.to}
                    params={c.params as never}
                    className="rounded px-0.5 hover:text-terra"
                  >
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-ink">
                    {c.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
      ) : null}
      {eyebrow ? <div className="mb-2 flex flex-wrap items-center gap-2">{eyebrow}</div> : null}
      <h1 className="font-display text-3xl leading-[1.3] font-semibold sm:text-[2.35rem]">
        {title}
      </h1>
      {subtitle ? (
        <p
          dir="ltr"
          lang={subtitleLang}
          className="mt-1 text-end font-latin-display text-lg text-muted italic sm:text-xl"
        >
          {subtitle}
        </p>
      ) : null}
      {description ? (
        <p className="mt-3 max-w-2xl text-[1.05rem] leading-relaxed text-muted">{description}</p>
      ) : null}
      {meta ? <div className="mt-5 flex flex-wrap gap-2">{meta}</div> : null}
      {actions ? <div className="mt-6 flex flex-wrap gap-3">{actions}</div> : null}
      {children}
    </header>
  );
}
