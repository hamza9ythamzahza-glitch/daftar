import { Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { groups, groupLang, langMeta, pageById, unitAnchors, unitStats } from "@/lib/curriculum";
import { Flag } from "./flags";
import { useDaftar } from "./store";

export function TocView() {
  const done = useDaftar((s) => s.done);
  return (
    <div>
      <header className="stagger relative overflow-hidden rounded-3xl border border-line bg-sheet px-5 py-7 shadow-sm sm:px-8">
        <p className="font-latin text-sm font-semibold tracking-wide text-terra">
          Índice · Inhalt · Sommaire
        </p>
        <h1 className="mt-1 font-display text-3xl font-semibold sm:text-4xl">الفهرس الكامل</h1>
        <p className="mt-2 text-lg text-muted">
          الإسبانية والألمانية والفرنسية، من A1 إلى C2، مع الوصول المباشر إلى كل قسم.
        </p>
      </header>
      <div className="mt-8 flex flex-col gap-10">
        {groups.map((g, i) => (
          <section key={g.id} aria-labelledby={`toc-${g.id}`}>
            {groupLang(g) !== (i > 0 ? groupLang(groups[i - 1]!) : undefined) ? (
              <p className="mb-3 flex items-center gap-2 font-display text-lg font-semibold text-terra">
                <Flag lang={groupLang(g)} title={langMeta(groupLang(g)).name} />
                {langMeta(groupLang(g)).nameAr}
              </p>
            ) : null}
            <h2
              id={`toc-${g.id}`}
              className="flex items-center gap-3 font-display text-2xl font-semibold"
            >
              <span className="h-6 w-1.5 rounded-full bg-terra" aria-hidden />
              {g.label}
            </h2>
            <p className="mt-1 text-sm text-muted">{g.blurb}</p>
            <ol className="mt-4 flex flex-col gap-3">
              {g.ids.map((id) => {
                const p = pageById.get(id);
                if (!p) return null;
                const stats = p.kind === "unit" ? unitStats(p.unit) : null;
                return (
                  <li
                    key={id}
                    className="reveal lift rounded-2xl border border-line bg-sheet px-4 py-3 shadow-sm"
                  >
                    <Link to="/u/$id" params={{ id }} className="group flex items-start gap-3">
                      <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full bg-paper font-latin text-sm font-semibold text-muted">
                        {p.kind === "unit" ? p.num : "★"}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-lg font-semibold transition-colors group-hover:text-terra">
                          {p.title}
                        </span>
                        <span dir="auto" className="block font-latin text-sm text-muted italic">
                          {p.es}
                        </span>
                        {stats ? (
                          <span className="mt-1 block text-xs text-muted">
                            {stats.words} كلمة · {stats.examples} مثالًا · {stats.exercises} سؤالًا
                          </span>
                        ) : null}
                      </span>
                      {done[id] ? (
                        <Check className="anim-check mt-1 size-5 text-terra" aria-label="منجز" />
                      ) : null}
                    </Link>
                    {p.kind === "unit" ? (
                      <ul className="mt-2 flex flex-wrap gap-1.5 ps-11">
                        {unitAnchors(p.unit).map((a) => (
                          <li key={a.id}>
                            <Link
                              to="/u/$id"
                              params={{ id }}
                              hash={a.id}
                              className="inline-block rounded-full border border-line px-2.5 py-0.5 text-xs text-muted hover:border-terra hover:bg-terra-soft hover:text-terra"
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
        ))}
      </div>
    </div>
  );
}
