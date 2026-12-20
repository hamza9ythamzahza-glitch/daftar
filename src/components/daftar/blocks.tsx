import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { Check, Lightbulb, Pin, TriangleAlert } from "lucide-react";
import type { Block, QuizItem } from "@/lib/notes";
import { arabicPron } from "@/lib/curriculum";
import { langMeta, type Lang, type VocabRow } from "@/lib/curriculum/types";
import { SpeakButton } from "./speak-button";

const LangContext = createContext<Lang>("es");

export function LangProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>;
}

function usePageLang(): Lang {
  return useContext(LangContext);
}
import {
  PERSONS,
  PERSONS_AR,
  REFLEXIVE,
  TENSES,
  VERBS,
  regularForms,
  type TenseKey,
} from "@/lib/curriculum/conjugation";
import { levelTone } from "./tone";
import { useDaftar } from "./store";

export function Quiz({
  title,
  intro,
  items,
  hideAr,
}: {
  title: string;
  intro?: string;
  items: QuizItem[];
  hideAr: boolean;
}) {
  const [shown, setShown] = useState<Record<number, boolean>>({});
  const all = items.every((_, i) => shown[i]);
  return (
    <section className="overflow-hidden rounded-2xl border border-line bg-sheet shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-sunken/70 px-4 py-3">
        <div>
          <h3 className="font-display text-lg font-semibold">{title}</h3>
          {intro ? <p className="text-sm text-muted">{intro}</p> : null}
        </div>
        <button
          type="button"
          onClick={() => setShown(all ? {} : Object.fromEntries(items.map((_, i) => [i, true])))}
          className="rounded-xl border border-line-strong bg-sheet px-3 py-1.5 text-sm font-semibold hover:border-terra hover:bg-terra-soft"
        >
          {all ? "إخفاء الأجوبة" : "إظهار كل الأجوبة"}
        </button>
      </div>
      <ol className="divide-y divide-line">
        {items.map((item, i) => {
          const open = Boolean(shown[i]);
          return (
            <li
              key={`${item.q}-${i}`}
              className="flex items-start gap-3 px-4 py-3 sm:items-center sm:gap-4"
            >
              <span className="font-latin grid size-7 shrink-0 place-items-center rounded-full bg-sunken text-sm font-semibold text-muted">
                {i + 1}
              </span>
              <div className="min-w-0 flex-1">
                <p dir="auto" className="text-start text-lg leading-snug">
                  {item.q}
                </p>
                {open ? (
                  <p className="anim-answer mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span
                      dir="auto"
                      className="font-latin rounded-lg bg-success-soft px-2 py-0.5 font-semibold text-success"
                    >
                      {item.a}
                    </span>
                    {item.hint && !hideAr ? (
                      <span className="text-sm text-muted">
                        <Mixed text={item.hint} />
                      </span>
                    ) : null}
                  </p>
                ) : null}
              </div>
              <button
                type="button"
                aria-expanded={open}
                onClick={() => setShown((p) => ({ ...p, [i]: !p[i] }))}
                className="shrink-0 rounded-xl border border-line px-3 py-1.5 text-sm whitespace-nowrap text-muted hover:border-terra hover:bg-terra-soft hover:text-ink"
              >
                {open ? "إخفاء" : "أظهر الجواب"}
              </button>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

// Latin (Spanish) runs inside Arabic text, isolated so ¿…? and () keep LTR order.
const LATIN_RUN = /[¿¡("«]*[A-Za-zÀ-ÖØ-öø-ÿ0-9][A-Za-zÀ-ÖØ-öø-ÿ0-9\s'’/.,;:¿?¡!()«»…+=→-]*/g;

function trimRun(run: string) {
  let core = run;
  while (/[\s.,;:/=+(¿¡«-]$/.test(core)) core = core.slice(0, -1);
  const opens = (core.match(/\(/g) ?? []).length;
  let closes = (core.match(/\)/g) ?? []).length;
  while (closes > opens && core.endsWith(")")) {
    core = core.slice(0, -1);
    closes--;
  }
  while (/[\s.,;:/=+(¿¡«-]$/.test(core)) core = core.slice(0, -1);
  return core;
}

export function Mixed({ text }: { text: string }) {
  if (!/[\u0600-\u06FF]/.test(text)) return <>{text}</>;
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(LATIN_RUN)) {
    const start = m.index ?? 0;
    const core = trimRun(m[0]);
    if (!/[A-Za-zÀ-ÿ]/.test(core)) continue;
    if (start > last) out.push(text.slice(last, start));
    out.push(
      <bdi key={start} dir="ltr" className="font-latin">
        {core}
      </bdi>,
    );
    last = start + core.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}

export function BlockView({ block }: { block: Block }) {
  const hideAr = useDaftar((s) => s.hideAr);
  const done = useDaftar((s) => s.checks);
  const onToggle = useDaftar((s) => s.toggleCheck);
  const lang = usePageLang();
  if (block.type === "p")
    return (
      <p className="text-lg leading-loose">
        <Mixed text={block.text} />
      </p>
    );

  if (block.type === "h") {
    return (
      <h3 className="mt-4 flex items-center gap-3 font-display text-2xl leading-tight font-bold">
        <span className="h-6 w-1.5 shrink-0 rounded-full bg-terra" aria-hidden />
        {block.text}
      </h3>
    );
  }

  if (block.type === "vocab") {
    return <VocabTable title={block.title} rows={block.rows} />;
  }

  if (block.type === "verbs") {
    return <VerbExplorer />;
  }

  if (block.type === "quiz") {
    return <Quiz title={block.title} intro={block.intro} items={block.items} hideAr={hideAr} />;
  }

  if (block.type === "callout") {
    const tone = block.tone ?? "rule";
    const styles =
      tone === "tip"
        ? "border-success/25 bg-success-soft [&_.t]:text-success"
        : tone === "warn"
          ? "border-terra/30 bg-terra-soft [&_.t]:text-terra"
          : "border-line bg-sunken/70 [&_.t]:text-ink";
    const Icon = tone === "tip" ? Lightbulb : tone === "warn" ? TriangleAlert : Pin;
    const label = tone === "tip" ? "نصيحة" : tone === "warn" ? "انتبه" : "قاعدة";
    return (
      <aside className={`flex gap-3 rounded-2xl border px-4 py-4 sm:px-5 ${styles}`}>
        <Icon className="t mt-1 size-5 shrink-0" aria-label={label} />
        <div className="min-w-0">
          <p className="t font-semibold">
            <Mixed text={block.title} />
          </p>
          <p className="mt-1 leading-relaxed">
            <Mixed text={block.text} />
          </p>
        </div>
      </aside>
    );
  }

  if (block.type === "list") {
    return (
      <ul className="flex flex-col gap-2.5">
        {block.items.map((item) => (
          <li key={item} className="relative py-0.5 ps-5 leading-relaxed">
            <span
              className="absolute top-3.5 start-1.5 size-1.5 rounded-full bg-terra"
              aria-hidden
            />
            <Mixed text={item} />
          </li>
        ))}
      </ul>
    );
  }

  if (block.type === "examples") {
    return (
      <ul className="overflow-hidden rounded-2xl border border-line bg-sheet shadow-xs">
        {block.items.map((item) => (
          <li
            key={item.es}
            className="grid gap-1 border-b border-line px-4 py-3 last:border-b-0 sm:grid-cols-2 sm:items-baseline sm:gap-6"
          >
            <span className="flex items-start gap-1.5">
              <span
                dir="ltr"
                lang={lang}
                className="text-start font-latin-display text-xl leading-snug italic"
              >
                {item.es}
              </span>
              <SpeakButton text={item.es} lang={lang} />
            </span>
            {hideAr ? null : (
              <span className="text-muted">
                <Mixed text={item.ar} />
              </span>
            )}
          </li>
        ))}
      </ul>
    );
  }

  if (block.type === "table") {
    return (
      <figure className="overflow-x-auto rounded-2xl border border-line bg-sheet shadow-xs">
        {block.caption ? (
          <figcaption className="border-b border-line bg-sunken/70 px-4 py-2.5 text-sm font-semibold text-muted">
            {block.caption}
          </figcaption>
        ) : null}
        <table
          className={`w-full border-collapse text-start text-[0.95rem] sm:text-base ${
            block.headers.length > 3 ? "min-w-[30rem]" : ""
          }`}
        >
          <thead>
            <tr className="border-b border-line text-sm text-terra">
              {block.headers.map((header, i) => (
                <th
                  key={`${header}-${i}`}
                  dir="auto"
                  className="px-2.5 py-2.5 text-start font-bold sm:px-3"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row) => (
              <tr
                key={row.join("|")}
                className="border-b border-line last:border-b-0 even:bg-sunken/50"
              >
                {row.map((cell, i) => (
                  <td
                    key={`${cell}-${i}`}
                    dir={block.ltr ? "ltr" : "auto"}
                    className={`px-2.5 py-2.5 align-top text-start sm:px-3 ${i === 0 ? "font-semibold" : ""}`}
                  >
                    {block.ltr ? cell : <Mixed text={cell} />}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </figure>
    );
  }

  if (block.type === "links") {
    return (
      <ul className="grid gap-3 sm:grid-cols-2">
        {block.items.map((item) => (
          <li
            key={item.href}
            className="lift rounded-2xl border border-line bg-sheet px-4 py-3 shadow-xs"
          >
            <a
              href={item.href}
              target="_blank"
              rel="noreferrer"
              dir="auto"
              className="inline-block font-semibold text-terra underline decoration-terra/40 underline-offset-4"
            >
              {item.label}
            </a>
            <p className="mt-1 text-sm leading-relaxed text-muted">{item.note}</p>
          </li>
        ))}
      </ul>
    );
  }

  if (block.type === "pairs") {
    return (
      <figure className="overflow-hidden rounded-2xl border border-line bg-sheet shadow-xs">
        {block.caption ? (
          <figcaption className="border-b border-line bg-sunken/70 px-4 py-2.5 font-display text-lg font-bold">
            {block.caption}
          </figcaption>
        ) : null}
        <ul>
          {block.items.map((item) => (
            <li
              key={item.es}
              className="grid gap-1 border-b border-line px-4 py-2.5 last:border-b-0 sm:grid-cols-2 sm:items-baseline sm:gap-6"
            >
              <span dir="ltr" lang={lang} className="text-start font-latin font-semibold">
                {item.es}
              </span>
              {hideAr ? null : (
                <span className="text-muted">
                  <Mixed text={item.ar} />
                </span>
              )}
            </li>
          ))}
        </ul>
      </figure>
    );
  }

  if (block.type === "dialogue") {
    return (
      <section className="overflow-hidden rounded-2xl border border-line bg-sheet shadow-xs">
        <h3 className="border-b border-line bg-sunken/70 px-4 py-3 font-display text-xl font-bold">
          {block.title}
        </h3>
        <ul className="flex flex-col gap-3 p-4">
          {block.lines.map((line, i) => {
            const me = line.who === "Hamza";
            return (
              <li
                key={`${line.who}-${i}`}
                className={`max-w-[92%] rounded-2xl px-4 py-2.5 ${
                  me ? "self-end bg-terra-soft" : "self-start bg-sunken"
                }`}
              >
                <p className="font-latin text-xs font-bold text-terra">{line.who}</p>
                <p
                  dir="ltr"
                  lang={lang}
                  className="text-start font-latin-display text-lg leading-snug italic"
                >
                  {line.es}
                </p>
                {hideAr ? null : <p className="text-sm text-muted">{line.ar}</p>}
              </li>
            );
          })}
        </ul>
      </section>
    );
  }

  if (block.type === "reading") {
    return (
      <article className="rounded-2xl border border-line bg-sheet px-5 py-5 shadow-xs">
        <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${levelTone(block.level)}`}>
          {block.level}
        </span>
        <h3 dir="ltr" className="mt-2 text-start font-latin-display text-2xl font-semibold">
          {block.title}
        </h3>
        <p
          dir="ltr"
          className="mt-3 text-start font-latin-display text-xl leading-relaxed whitespace-pre-line"
        >
          {block.es}
        </p>
        {hideAr ? null : (
          <p className="mt-4 border-t border-line pt-3 leading-loose whitespace-pre-line text-muted">
            {block.ar}
          </p>
        )}
      </article>
    );
  }

  return (
    <ul className="flex flex-col gap-2">
      {block.items.map((item) => {
        const on = Boolean(done[item.id]);
        return (
          <li key={item.id}>
            <button
              type="button"
              aria-pressed={on}
              onClick={() => onToggle(item.id)}
              className={`flex w-full items-start gap-3 rounded-2xl border px-4 py-3 text-start transition-colors ${
                on ? "border-terra/40 bg-terra-soft" : "border-line bg-sheet hover:border-terra/50"
              }`}
            >
              <span
                className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border ${
                  on
                    ? "border-terra bg-terra text-on-terra"
                    : "border-line bg-sheet text-transparent"
                }`}
              >
                <Check className="size-3.5" />
              </span>
              <span className={on ? "text-muted line-through" : ""}>
                <Mixed text={item.text} />
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

export function VocabTable({ title, rows }: { title: string; rows: VocabRow[] }) {
  const hideAr = useDaftar((s) => s.hideAr);
  const lang = usePageLang();
  const [shown, setShown] = useState<Record<number, boolean>>({});
  return (
    <figure className="overflow-hidden rounded-2xl border border-line bg-sheet shadow-xs">
      <figcaption className="flex items-baseline justify-between gap-3 border-b border-line bg-sunken/70 px-4 py-2.5">
        <span className="font-display text-lg font-bold">{title}</span>
        <span className="font-latin text-xs text-muted tabular-nums">{rows.length}</span>
      </figcaption>
      <div
        className="hidden grid-cols-[minmax(0,1.15fr)_minmax(0,0.95fr)_minmax(0,1.2fr)] gap-4 border-b border-line px-4 py-1.5 text-xs font-semibold text-muted sm:grid"
        aria-hidden
      >
        <span>{langMeta(lang).adjectiveAr}</span>
        <span>النطق التقريبي</span>
        <span>المعنى</span>
      </div>
      <ul>
        {rows.map(([es, ar, note, pron], i) => {
          const hidden = hideAr && !shown[i];
          return (
            <li
              key={`${es}-${i}`}
              className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-3 gap-y-0.5 border-b border-line px-4 py-2.5 last:border-b-0 even:bg-sunken/40 sm:grid-cols-[minmax(0,1.15fr)_minmax(0,0.95fr)_minmax(0,1.2fr)] sm:gap-4"
            >
              <span className="flex items-baseline gap-1.5">
                <span
                  dir="ltr"
                  lang={lang}
                  className="text-start font-latin text-[1.05rem] font-semibold"
                >
                  {es}
                </span>
                <SpeakButton text={es} lang={lang} />
              </span>
              <span className="text-end text-sm text-muted sm:text-start sm:text-base" lang="ar">
                {pron ?? (lang === "es" ? arabicPron(es) : "—")}
              </span>
              <span className="col-span-2 sm:col-span-1">
                {hidden ? (
                  <button
                    type="button"
                    onClick={() => setShown((p) => ({ ...p, [i]: true }))}
                    className="rounded-lg border border-dashed border-line px-2 py-0.5 text-sm text-muted hover:border-terra hover:text-ink"
                  >
                    أظهر المعنى
                  </button>
                ) : (
                  <>
                    <Mixed text={ar} />
                    {note ? (
                      <span className="block text-sm leading-snug text-muted">
                        <Mixed text={note} />
                      </span>
                    ) : null}
                  </>
                )}
              </span>
            </li>
          );
        })}
      </ul>
    </figure>
  );
}

function VerbTable({
  headers,
  rows,
  irregular,
}: {
  headers: string[];
  rows: string[][];
  irregular?: (row: number, col: number) => boolean;
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-start text-[0.95rem]">
        <thead>
          <tr className="border-b border-line text-sm text-terra">
            {headers.map((h, i) => (
              <th
                key={`${h}-${i}`}
                dir="auto"
                className="px-3 py-2 text-start font-bold whitespace-nowrap"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={r} className="border-b border-line last:border-b-0 even:bg-sunken/50">
              {row.map((cell, c) => (
                <td
                  key={c}
                  dir={c === 0 ? "auto" : "ltr"}
                  className={`px-3 py-2 text-start whitespace-nowrap ${
                    c === 0 ? "text-sm text-muted" : "font-latin"
                  } ${irregular?.(r, c) ? "font-semibold text-terra" : ""}`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function VerbExplorer() {
  const [inf, setInf] = useState("hablar");
  const [tense, setTense] = useState<TenseKey | "all">("presente");
  const verb = VERBS.find((v) => v.inf === inf) ?? VERBS[0];
  const regular = useMemo(() => regularForms(verb.inf), [verb.inf]);
  const tenses = tense === "all" ? TENSES : TENSES.filter((t) => t.key === tense);
  const info = TENSES.find((t) => t.key === tense);

  return (
    <section className="overflow-hidden rounded-2xl border border-line bg-sheet shadow-xs">
      <div className="border-b border-line bg-sunken/70 px-4 py-3">
        <h3 className="font-display text-xl font-bold">مستكشف التصريف</h3>
        <p className="text-sm text-muted">
          {VERBS.length} فعلًا × {TENSES.length} زمنًا، مع الأمر واسم المفعول.
        </p>
      </div>
      <div className="flex flex-col gap-3 px-4 py-4">
        <div className="flex flex-wrap gap-1.5" role="listbox" aria-label="اختر الفعل">
          {VERBS.map((v) => (
            <button
              key={v.inf}
              type="button"
              role="option"
              aria-selected={v.inf === inf}
              onClick={() => setInf(v.inf)}
              dir="ltr"
              className={`rounded-full border px-3 py-1 font-latin text-sm transition-colors ${
                v.inf === inf
                  ? "border-terra bg-terra text-on-terra"
                  : "border-line bg-sheet hover:border-terra"
              }`}
            >
              {v.inf}
              {v.irregular ? <span className="ms-1 opacity-60">*</span> : null}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="اختر الزمن">
          {[
            ...TENSES.map((t) => ({ key: t.key as TenseKey | "all", label: t.ar })),
            { key: "all" as const, label: "كل الأزمنة" },
          ].map((t) => (
            <button
              key={t.key}
              type="button"
              role="tab"
              aria-selected={tense === t.key}
              onClick={() => setTense(t.key)}
              className={`rounded-xl border px-3 py-1.5 text-sm font-semibold transition-colors ${
                tense === t.key
                  ? "border-terra bg-terra text-on-terra"
                  : "border-line bg-sheet hover:border-terra"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>
      <div className="border-t border-line px-4 py-3">
        <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span dir="ltr" className="font-latin-display text-2xl font-semibold">
            {verb.inf}
          </span>
          <span className="text-muted">{verb.ar}</span>
        </p>
        {verb.note ? (
          <p className="mt-1 text-sm text-muted">
            <Mixed text={verb.note} />
          </p>
        ) : null}
        {info ? (
          <p className="mt-2 text-sm">
            <span dir="ltr" className="font-latin font-semibold">
              {info.es}
            </span>
            {" — "}
            {info.use}
          </p>
        ) : null}
      </div>
      <VerbTable
        headers={["", ...tenses.map((t) => (tense === "all" ? t.es : "الصيغة"))]}
        rows={PERSONS.map((p, r) => [
          `${p} · ${PERSONS_AR[r]}`,
          ...tenses.map((t) => verb.forms[t.key][r]),
        ])}
        irregular={(r, c) =>
          c > 0 && verb.forms[tenses[c - 1].key][r] !== regular[tenses[c - 1].key][r]
        }
      />
      <div className="grid gap-3 border-t border-line px-4 py-3 text-sm sm:grid-cols-3">
        <p>
          <span className="block text-xs text-muted">الأمر (tú · usted · vosotros · ustedes)</span>
          <span dir="ltr" className="font-latin font-semibold">
            {verb.imperative.slice(0, 4).join(" · ")}
          </span>
        </p>
        <p>
          <span className="block text-xs text-muted">النهي مع tú</span>
          <span dir="ltr" className="font-latin font-semibold">
            {verb.imperative[4]}
          </span>
        </p>
        <p>
          <span className="block text-xs text-muted">اسم المفعول · gerundio</span>
          <span dir="ltr" className="font-latin font-semibold">
            {verb.participle} · {verb.gerund}
          </span>
        </p>
      </div>
      <p className="border-t border-line bg-sunken/70 px-4 py-2 text-xs text-muted">
        الأشكال الملوّنة تختلف عن التصريف المنتظم. النجمة * تعني أن الفعل شاذ في زمن واحد على الأقل.
        مثال الانعكاسي:{" "}
        <bdi dir="ltr" className="font-latin">
          {REFLEXIVE.presente.join(", ")}
        </bdi>
        .
      </p>
    </section>
  );
}
