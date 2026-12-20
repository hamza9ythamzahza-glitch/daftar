import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import {
  groups,
  groupLang,
  LANGS,
  langMeta,
  pageById,
  unitAnchors,
  unitStats,
} from "@/lib/curriculum";
import type { Lang } from "@/lib/curriculum/types";
import { LevelBadge } from "@/components/ui/badge";
import { PageHeader } from "@/components/ui/page-header";
import { ProgressBar } from "@/components/ui/progress";
import { SectionHeader } from "@/components/ui/section";
import { Segmented } from "@/components/ui/segmented";
import { cx } from "@/components/ui/cx";
import { Flag } from "./flags";
import { useDaftar } from "./store";

export function TocView() {
  const done = useDaftar((s) => s.done);
  const [lang, setLang] = useState<Lang>("es");
  const list = groups.filter((g) => groupLang(g) === lang);
  const allIds = list.flatMap((g) => g.ids);
  const solved = allIds.filter((id) => done[id]).length;

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        crumbs={[{ label: "الرئيسية", to: "/" }, { label: "الفهرس" }]}
        eyebrow={
          <span className="font-latin text-sm font-semibold text-terra">
            Índice · Inhalt · Sommaire
          </span>
        }
        title="الفهرس الكامل"
        description="الإسبانية والألمانية والفرنسية، من A1 إلى C2، مع الوصول المباشر إلى كل قسم."
      />

      <div className="flex flex-col gap-4 rounded-2xl border border-line bg-sheet p-4 shadow-xs sm:flex-row sm:items-center">
        <Segmented
          label="اختر اللغة"
          value={lang}
          onChange={setLang}
          options={LANGS.map((l) => ({
            value: l.id,
            label: (
              <>
                <Flag lang={l.id} />
                {l.nameAr}
              </>
            ),
          }))}
        />
        <div className="flex-1 sm:ms-4">
          <div className="flex items-baseline justify-between text-sm">
            <span className="text-muted">تقدّمك في {langMeta(lang).nameAr}</span>
            <span className="font-latin font-semibold tabular-nums">
              {solved}/{allIds.length}
            </span>
          </div>
          <ProgressBar value={solved} max={allIds.length} className="mt-2" label="نسبة الإنجاز" />
        </div>
      </div>

      <div className="flex flex-col gap-12">
        {list.map((g) => {
          const finished = g.ids.filter((id) => done[id]).length;
          return (
            <section key={g.id} aria-labelledby={`toc-${g.id}`} className="flex flex-col gap-4">
              <SectionHeader
                id={`toc-${g.id}`}
                title={
                  <span className="flex items-center gap-2.5">
                    {g.level ? <LevelBadge level={g.level} /> : null}
                    {g.label}
                  </span>
                }
                description={g.blurb}
                action={
                  <span className="font-latin text-sm text-muted tabular-nums">
                    {finished}/{g.ids.length}
                  </span>
                }
              />
              <ol className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {g.ids.map((id) => {
                  const p = pageById.get(id);
                  if (!p) return null;
                  const stats = p.kind === "unit" ? unitStats(p.unit) : null;
                  const isDone = Boolean(done[id]);
                  return (
                    <li
                      key={id}
                      className={cx(
                        "lift flex flex-col rounded-2xl border bg-sheet p-4 shadow-xs",
                        isDone ? "border-success/35" : "border-line",
                      )}
                    >
                      <Link to="/u/$id" params={{ id }} className="group flex items-start gap-3">
                        <span
                          className={cx(
                            "grid size-8 shrink-0 place-items-center rounded-lg font-latin text-sm font-semibold tabular-nums",
                            isDone ? "bg-success-soft text-success" : "bg-sunken text-muted",
                          )}
                        >
                          {isDone ? (
                            <Check className="size-4" aria-label="منجز" />
                          ) : p.kind === "unit" ? (
                            p.num
                          ) : (
                            "★"
                          )}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block font-semibold leading-snug group-hover:text-terra">
                            {p.title}
                          </span>
                          <span
                            dir="auto"
                            className="block truncate font-latin text-sm text-muted italic"
                          >
                            {p.es}
                          </span>
                          {stats ? (
                            <span className="mt-1 block text-xs text-subtle">
                              {stats.words} كلمة · {stats.examples} مثالًا · {stats.exercises}{" "}
                              سؤالًا
                            </span>
                          ) : null}
                        </span>
                      </Link>
                      {p.kind === "unit" ? (
                        <ul className="mt-3 flex flex-wrap gap-1.5 border-t border-line pt-3">
                          {unitAnchors(p.unit).map((a) => (
                            <li key={a.id}>
                              <Link
                                to="/u/$id"
                                params={{ id }}
                                hash={a.id}
                                className="inline-block rounded-full border border-line px-2.5 py-0.5 text-xs text-muted hover:border-terra hover:text-terra"
                              >
                                {a.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </li>
                  );
                })}
              </ol>
            </section>
          );
        })}
      </div>
    </div>
  );
}
