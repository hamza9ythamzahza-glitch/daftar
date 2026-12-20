import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Join class names; later Tailwind utilities win over earlier ones. */
export function cx(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
