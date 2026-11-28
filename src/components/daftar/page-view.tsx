import { useEffect, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Target, X } from "lucide-react";
import {
  groupOf,
  LEVELS,
  neighbours,
  unitAnchors,
  unitStats,
  type Page,
  type Unit,
} from "@/lib/curriculum";
import { BlockView, Mixed, Quiz, VocabTable } from "./blocks";
import { levelTone } from "./tone";
import { useDaftar } from "./store";

const LEVEL_NAMES: string[] = LEVELS;

export function PageView({ page }: { page: Page }) {
  const visit = useDaftar((s) => s.visit);
  const ready = useDaftar((s) => s.ready);
  const hash = useRouterState({ select: (s) => s.location.hash });

  useEffect(() => {
    if (ready) visit(page.id);
  }, [page.id, ready, visit]);

  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(hash);
    if (el) requestAnimationFrame(() => el.scrollIntoView({ block: "start" }));
  }, [hash, page.id]);

  return (
    <article>
      {page.kind === "unit" ? <UnitView page={page} unit={page.unit} /> : <GuideView page={page} />}
      <DoneToggle id={page.id} />
      <Pager id={page.id} />
    </article>
  );
}

function Hero({
  badge,
  kicker,
  title,
  es,
  sub,
  lede,
  children,
}: {
  badge: string;
  kicker: string;
  title: string;
  es?: string;
  sub?: string;
  lede: string;
  children?: ReactNode;
}) {
  return (
    <header className="relative overflow-hidden rounded-3xl border border-line bg-sheet px-5 py-6 shadow-sm sm:px-8 sm:py-8">
      <div
        className="pointer-events-none absolute -top-16 -left-16 size-48 rounded-full bg-terra/10 blur-2xl"
        aria-hidden
      />
      <div className="flex flex-wrap items-center gap-2">
        <span className={`rounded-full px-3 py-1 text-xs font-bold ${levelTone(badge)}`}>
          {LEVEL_NAMES.includes(badge) ? `المستوى ${badge}` : badge}
        </span>
        <span dir="auto" className="font-latin text-sm font-semibold tracking-wide text-terra">
          {kicker}
        </span>
      </div>
      <h1 className="mt-3 font-display text-3xl leading-tight font-bold sm:text-4xl">{title}</h1>
      {es ? (
        <p
          dir="ltr"
          lang="es"
          className="mt-1 text-start font-latin-display text-xl text-muted italic"
        >
          {es}
        </p>
      ) : null}
      {sub ? (
        <p className="mt-3 font-display text-xl font-semibold">
          <Mixed text={sub} />
        </p>
      ) : null}
      <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted">
        <Mixed text={lede} />
      </p>
      {children}
    </header>
  );
}

function SectionTitle({ id, n, children }: { id: string; n: number; children: ReactNode }) {
  return (
    <h2
      id={id}
      className="mt-12 flex scroll-mt-32 items-center gap-3 font-display text-2xl font-bold lg:scroll-mt-20"
    >
      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-terra font-latin text-sm text-on-terra">
        {n}
      </span>
      {children}
    </h2>
  );
}

function UnitView({ page, unit }: { page: Extract<Page, { kind: "unit" }>; unit: Unit }) {
  const stats = unitStats(unit);
  const anchors = unitAnchors(unit);
  const hideAr = useDaftar((s) => s.hideAr);
  let n = 0;
  const next = () => ++n;

  return (
    <>
      <Hero
        badge={unit.level}
        kicker={`الوحدة ${page.num}`}
        title={unit.title}
        es={unit.es}
        lede={unit.lede}
      >
        <ul className="mt-5 flex flex-wrap gap-2 text-sm">
          <li className="rounded-full bg-paper px-3 py-1 text-muted">
            <span className="font-latin font-semibold text-ink tabular-nums">{stats.words}</span>{" "}
            كلمة
          </li>
          <li className="rounded-full bg-paper px-3 py-1 text-muted">
            <span className="font-latin font-semibold text-ink tabular-nums">{stats.examples}</span>{" "}
            مثالًا
          </li>
          <li className="rounded-full bg-paper px-3 py-1 text-muted">
            <span className="font-latin font-semibold text-ink tabular-nums">
              {stats.exercises}
            </span>{" "}
            سؤالًا مع الجواب
          </li>
        </ul>
      </Hero>

      <nav
        aria-label="أقسام الوحدة"
        className="sticky top-16 z-20 -mx-4 mt-4 overflow-x-auto border-b border-line bg-paper/95 px-4 py-2 backdrop-blur lg:top-0"
      >
        <ul className="flex gap-1.5 whitespace-nowrap">
          {anchors.map((a) => (
            <li key={a.id}>
              <a
                href={`#${a.id}`}
                className="inline-block rounded-full border border-line bg-sheet px-3 py-1 text-sm hover:border-terra hover:text-terra"
              >
                {a.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <SectionTitle id="ahdaf" n={next()}>
        الأهداف
      </SectionTitle>
      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
        {unit.objectives.map((o) => (
          <li
            key={o}
            className="flex items-start gap-2.5 rounded-2xl border border-line bg-sheet px-4 py-3"
          >
            <Target className="mt-1 size-4 shrink-0 text-terra" aria-hidden />
            <span className="leading-relaxed">
              <Mixed text={o} />
            </span>
          </li>
        ))}
      </ul>

      <SectionTitle id="mufradat" n={next()}>
        المفردات
      </SectionTitle>
      <p className="mt-2 text-sm text-muted">
        اضغط «إخفاء العربية» في الأعلى لتختبر نفسك، ثم اكشف المعنى كلمة كلمة. النطق مكتوب بحروف
        عربية على وجه التقريب.
      </p>
      <div className="mt-4 flex flex-col gap-5">
        {unit.vocab.map((g) => (
          <VocabTable key={g.title} title={g.title} rows={g.rows} />
        ))}
      </div>

      <SectionTitle id="qawaid" n={next()}>
        القواعد
      </SectionTitle>
      <div className="mt-4 flex flex-col gap-5">
        {unit.grammar.map((b, i) => (
          <BlockView key={`${unit.id}-g-${i}`} block={b} />
        ))}
      </div>

      <SectionTitle id="amthila" n={next()}>
        أمثلة
      </SectionTitle>
      <div className="mt-4">
        <BlockView block={{ type: "examples", items: unit.examples }} />
      </div>

      <SectionTitle id="akhta" n={next()}>
        أخطاء شائعة عند الناطقين بالعربية
      </SectionTitle>
      <ul className="mt-4 flex flex-col gap-3">
        {unit.mistakes.map((m) => (
          <li key={m.wrong} className="rounded-2xl border border-line bg-sheet px-4 py-3 shadow-sm">
            <p className="flex items-start gap-2">
              <X className="mt-1.5 size-4 shrink-0 text-terra" aria-label="خطأ" />
              <span
                dir="auto"
                className="font-latin text-lg text-muted line-through decoration-terra/60"
              >
                <Mixed text={m.wrong} />
              </span>
            </p>
            <p className="mt-1 flex items-start gap-2">
              <Check className="mt-1.5 size-4 shrink-0 text-ink" aria-label="صواب" />
              <span dir="auto" className="font-latin text-lg font-semibold">
                <Mixed text={m.right} />
              </span>
            </p>
            {hideAr ? null : (
              <p className="mt-2 border-t border-line pt-2 text-[0.95rem] leading-relaxed text-muted">
                <Mixed text={m.why} />
              </p>
            )}
          </li>
        ))}
      </ul>

      {unit.dialogue ? (
        <>
          <SectionTitle id="hiwar" n={next()}>
            حوار
          </SectionTitle>
          <div className="mt-4">
            <BlockView
              block={{ type: "dialogue", title: unit.dialogue.title, lines: unit.dialogue.lines }}
            />
          </div>
        </>
      ) : null}

      <SectionTitle id="tamarin" n={next()}>
        تمارين مع الأجوبة
      </SectionTitle>
      <p className="mt-2 text-sm text-muted">أجب بصوت عالٍ أو على ورقة أولًا، ثم اكشف الجواب.</p>
      <div className="mt-4 flex flex-col gap-5">
        {unit.exercises.map((ex, i) => (
          <Quiz
            key={ex.title}
            title={`${i + 1}. ${ex.title}`}
            intro={ex.intro}
            items={ex.items}
            hideAr={hideAr}
          />
        ))}
      </div>

      <SectionTitle id="khulasa" n={next()}>
        الخلاصة
      </SectionTitle>
      <aside className="mt-4 rounded-2xl border border-terra/30 bg-terra-soft px-5 py-4">
        <ul className="flex flex-col gap-2">
          {unit.summary.map((s) => (
            <li key={s} className="flex items-start gap-2.5 leading-relaxed">
              <CheckCircle2 className="mt-1 size-4 shrink-0 text-terra" aria-hidden />
              <span>
                <Mixed text={s} />
              </span>
            </li>
          ))}
        </ul>
      </aside>
    </>
  );
}

function GuideView({ page }: { page: Extract<Page, { kind: "guide" }> }) {
  const s = page.section;
  const group = groupOf(page);
  return (
    <>
      <Hero
        badge={
          LEVEL_NAMES.includes(s.nav) && s.id === s.nav.toLowerCase()
            ? s.nav
            : (group?.label ?? s.nav)
        }
        kicker={s.kicker}
        title={page.title}
        es={page.es}
        sub={page.title === s.title ? undefined : s.title}
        lede={s.lede}
      />
      <div className="mt-8 flex flex-col gap-6">
        {s.blocks.map((b, i) => (
          <BlockView key={`${s.id}-${i}`} block={b} />
        ))}
      </div>
    </>
  );
}

function DoneToggle({ id }: { id: string }) {
  const on = useDaftar((s) => Boolean(s.done[id]));
  const toggle = useDaftar((s) => s.toggleDone);
  return (
    <div className="mt-10 flex justify-center">
      <button
        type="button"
        aria-pressed={on}
        onClick={() => toggle(id)}
        className={`inline-flex min-h-12 items-center gap-2 rounded-2xl border px-5 text-base font-semibold shadow-sm transition-colors ${
          on ? "border-terra bg-terra text-on-terra" : "border-line bg-sheet hover:border-terra"
        }`}
      >
        <Check className="size-5" />
        {on ? "أنهيت هذا الدرس" : "علّم هذا الدرس كمنجز"}
      </button>
    </div>
  );
}

function Pager({ id }: { id: string }) {
  const { prev, next } = neighbours(id);
  return (
    <nav
      className="mt-8 grid gap-3 border-t border-line pt-6 sm:grid-cols-2"
      aria-label="التنقل بين الدروس"
    >
      {prev ? <PagerLink page={prev} dir="prev" /> : <span className="hidden sm:block" />}
      {next ? <PagerLink page={next} dir="next" /> : null}
    </nav>
  );
}

function PagerLink({ page, dir }: { page: Page; dir: "prev" | "next" }) {
  return (
    <Link
      to="/u/$id"
      params={{ id: page.id }}
      className={`group flex items-center gap-3 rounded-2xl border border-line bg-sheet px-4 py-3 text-start shadow-sm hover:border-terra ${
        dir === "next" ? "sm:col-start-2 sm:flex-row-reverse sm:text-end" : ""
      }`}
    >
      {dir === "prev" ? (
        <ArrowRight className="size-5 shrink-0 text-terra" />
      ) : (
        <ArrowLeft className="size-5 shrink-0 text-terra" />
      )}
      <span className="min-w-0">
        <span className="block text-xs text-muted">
          {dir === "prev" ? "الدرس السابق" : "الدرس التالي"}
          {page.kind === "unit" ? ` · الوحدة ${page.num}` : ""}
        </span>
        <span className="block truncate font-semibold">{page.title}</span>
      </span>
    </Link>
  );
}
