import type { Lang } from "@/lib/curriculum/types";

const SIZE = { width: "1.15em", height: "0.8em" };

/** Small, accurate civic flags for UI badges. Spain is the civil 1:2:1 flag, without arms. */
export function Flag({ lang, title }: { lang: Lang; title?: string }) {
  if (lang === "es") {
    return (
      <svg
        viewBox="0 0 9 6"
        width={SIZE.width}
        height={SIZE.height}
        className="inline-block shrink-0 rounded-[2px] shadow-[0_0_0_1px_rgb(0_0_0_/_0.12)]"
        aria-hidden={title ? undefined : true}
        role={title ? "img" : undefined}
      >
        {title ? <title>{title}</title> : null}
        <rect width="9" height="6" fill="#AA151B" />
        <rect y="1.5" width="9" height="3" fill="#F1BF00" />
      </svg>
    );
  }
  if (lang === "de") {
    return (
      <svg
        viewBox="0 0 9 6"
        width={SIZE.width}
        height={SIZE.height}
        className="inline-block shrink-0 rounded-[2px] shadow-[0_0_0_1px_rgb(0_0_0_/_0.12)]"
        aria-hidden={title ? undefined : true}
        role={title ? "img" : undefined}
      >
        {title ? <title>{title}</title> : null}
        <rect width="9" height="2" fill="#000000" />
        <rect y="2" width="9" height="2" fill="#DD0000" />
        <rect y="4" width="9" height="2" fill="#FFCE00" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 9 6"
      width={SIZE.width}
      height={SIZE.height}
      className="inline-block shrink-0 rounded-[2px] shadow-[0_0_0_1px_rgb(0_0_0_/_0.12)]"
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
    >
      {title ? <title>{title}</title> : null}
      <rect width="3" height="6" fill="#002395" />
      <rect x="3" width="3" height="6" fill="#FFFFFF" />
      <rect x="6" width="3" height="6" fill="#ED2939" />
    </svg>
  );
}
