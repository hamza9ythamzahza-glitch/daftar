import { cx } from "./cx";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger" | "soft";
export type ButtonSize = "sm" | "md" | "lg" | "icon";

const BASE =
  "press inline-flex items-center justify-center gap-2 rounded-xl font-semibold whitespace-nowrap transition-colors disabled:pointer-events-none disabled:opacity-55";

const VARIANTS: Record<ButtonVariant, string> = {
  primary: "bg-terra text-on-terra shadow-xs hover:bg-terra-strong",
  secondary:
    "border border-line-strong bg-sheet text-ink shadow-xs hover:border-terra hover:text-terra",
  ghost: "text-muted hover:bg-sunken hover:text-ink",
  soft: "bg-terra-soft text-terra hover:bg-terra hover:text-on-terra",
  danger: "bg-danger text-white shadow-xs hover:brightness-110",
};

const SIZES: Record<ButtonSize, string> = {
  sm: "min-h-9 px-3 text-sm",
  md: "min-h-11 px-4 text-[0.95rem]",
  lg: "min-h-12 px-5 text-base",
  icon: "size-10 shrink-0",
};

/**
 * Class string for anything that should look like a button (also used on
 * router <Link>s and <a download> so every action shares one look).
 */
export function buttonClass(
  variant: ButtonVariant = "secondary",
  size: ButtonSize = "md",
  extra?: string,
) {
  return cx(BASE, VARIANTS[variant], SIZES[size], extra);
}
