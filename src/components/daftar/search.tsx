import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { BookOpen, Hash, Search, SearchX, Type, X } from "lucide-react";
import { search, type SearchHit } from "@/lib/curriculum";
import { Mixed } from "./blocks";
import { useDaftar } from "./store";

const AR = /[\u0600-\u06FF]/;

const SUGGESTIONS = [
  "ser",
  "gustar",
  "الطقس",
  "pretérito",
  "subjuntivo",
  "الأرقام",
  "embarazada",
  "doler",
];

export function SearchPalette() {
  const open = useDaftar((s) => s.searchOpen);
  const setOpen = useDaftar((s) => s.setSearchOpen);
  if (!open) return null;
  return <Palette onClose={() => setOpen(false)} />;
}

function Palette({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const navigate = useNavigate();
  const hits = useMemo(() => search(query), [query]);

  useEffect(() => {
    input.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  useEffect(() => setActive(0), [query]);

  useEffect(() => {
    list.current
      ?.querySelector<HTMLElement>(`[data-i="${active}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [active]);

  function go(hit: SearchHit) {
    onClose();
    void navigate({ to: "/u/$id", params: { id: hit.pageId }, hash: hit.anchor });
  }

  function onKey(e: React.KeyboardEvent) {
    if (e.key === "Escape") onClose();
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, hits.length - 1));
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    }
    if (e.key === "Enter" && hits[active]) go(hits[active]);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center p-3 pt-[8vh]"
      role="dialog"
      aria-modal
      aria-label="بحث"
    >
      <button
        type="button"
        className="anim-fade absolute inset-0 bg-black/45 backdrop-blur-[2px]"
        aria-label="إغلاق"
        onClick={onClose}
      />
      <div className="anim-pop relative flex max-h-[80vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-line bg-sheet shadow-2xl">
        <div className="flex items-center gap-2 border-b border-line px-4">
          <Search className="size-5 shrink-0 text-muted" aria-hidden />
          <input
            ref={input}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onKey}
            placeholder="ابحث عن كلمة بالعربية أو الإسبانية أو الألمانية أو الفرنسية…"
            className="h-14 w-full bg-transparent text-lg text-ink outline-none placeholder:text-muted"
            aria-label="نص البحث"
          />
          <button
            type="button"
            onClick={onClose}
            className="grid size-9 place-items-center text-muted"
            aria-label="إغلاق"
          >
            <X className="size-5" />
          </button>
        </div>
        {query.trim() === "" ? (
          <div className="px-4 py-4">
            <p className="text-sm text-muted">جرّب:</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setQuery(s)}
                  className="rounded-full border border-line bg-sunken px-3 py-1 text-sm hover:border-terra hover:text-terra"
                >
                  <bdi>{s}</bdi>
                </button>
              ))}
            </div>
          </div>
        ) : hits.length === 0 ? (
          <div className="empty-state" role="status">
            <span className="empty-icon" aria-hidden>
              <SearchX className="size-7" />
            </span>
            <p className="empty-title">لا نتائج لـ «{query}»</p>
            <p className="max-w-xs text-sm">
              جرّب كلمة أقصر، أو اكتبها بالعربية أو بإحدى اللغات الثلاث.
            </p>
          </div>
        ) : (
          <ul ref={list} className="overflow-y-auto py-2" role="listbox">
            {hits.map((hit, i) => {
              const Icon = hit.kind === "page" ? BookOpen : hit.kind === "heading" ? Hash : Type;
              return (
                <li key={`${hit.pageId}-${hit.label}-${i}`}>
                  <button
                    type="button"
                    data-i={i}
                    role="option"
                    aria-selected={i === active}
                    onMouseMove={() => setActive(i)}
                    onClick={() => go(hit)}
                    className={`flex w-full items-start gap-3 px-4 py-2.5 text-start ${
                      i === active ? "bg-terra-soft" : ""
                    }`}
                  >
                    <Icon className="mt-1 size-4 shrink-0 text-terra" aria-hidden />
                    <span className="min-w-0">
                      <span
                        dir={AR.test(hit.label) ? "rtl" : "ltr"}
                        className="block truncate text-start font-semibold"
                      >
                        <Mixed text={hit.label} />
                      </span>
                      <span
                        dir={AR.test(hit.sub) ? "rtl" : "ltr"}
                        className="block truncate text-start text-sm text-muted"
                      >
                        <Mixed text={hit.sub} />
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
        <p className="hidden border-t border-line bg-sunken/70 px-4 py-2 text-xs text-muted sm:block">
          ↑ ↓ للتنقل · Enter للفتح · Esc للإغلاق
        </p>
      </div>
    </div>
  );
}
