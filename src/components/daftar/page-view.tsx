import { useEffect, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, X } from "lucide-react";
import {
  groupOf,
  LEVELS,
  neighbours,
  unitAnchors,
  unitStats,
  type Page,
  type Unit,
} from "@/lib/curriculum";
import { BlockView, LangProvider, Mixed, Quiz, VocabTable } from "./blocks";
import { unitLang, type Lang } from "@/lib/curriculum/types";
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

  const lang: Lang = page.kind === "unit" ? unitLang(page.unit) : (groupOf(page)?.lang ?? "es");
  return (
    <LangProvider lang={lang}>
      <article>
        {page.kind === "unit" ? (
          <UnitView page={page} unit={page.unit} />
        ) : (
          <GuideView page={page} />
        )}
        <DoneToggle id={page.id} />
        <Pager id={page.id} />
      </article>
    </LangProvider>
  );
}

function Hero({
  badge,
  kicker,
  title,
  es,
  sub,
  lede,
  lang = "es",
  children,
}: {
  badge: string;
  kicker: string;
  title: string;
  es?: string;
  sub?: string;
  lede: string;
  lang?: Lang;
  children?: ReactNode;
}) {
  return (
    <header className="stagger relative overflow-hidden rounded-3xl border border-line bg-sheet px-5 py-7 shadow-md sm:px-8 sm:py-9">
      <div
        className="hero-glow pointer-events-none absolute -top-16 -left-16 size-56 rounded-full bg-terra/12 blur-2xl"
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
      <h1 className="mt-3 font-display text-3xl leading-[1.3] font-semibold sm:text-4xl">
        {title}
      </h1>
      {es ? (
        <p dir="ltr" lang={lang} className="mt-1 text-start font-latin-display text-xl text-muted">
          {es}
        </p>
      ) : null}
      {sub ? (
        <p className="mt-3 font-display text-xl font-medium">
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
      className="reveal mt-14 flex scroll-mt-32 items-center gap-3 font-display text-2xl font-semibold lg:scroll-mt-20"
    >
      <span className="section-badge grid size-9 shrink-0 place-items-center rounded-full font-display text-sm text-on-terra">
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
        lang={unitLang(unit)}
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
        className="sticky top-16 z-20 -mx-4 mt-4 overflow-x-auto border-b border-line bg-paper/85 px-4 py-2.5 backdrop-blur-md lg:top-0"
      >
        <ul className="flex gap-1.5 whitespace-nowrap">
          {anchors.map((a) => (
            <li key={a.id}>
              <a
                href={`#${a.id}`}
                className="press inline-block rounded-full border border-line bg-sheet px-3.5 py-1 text-sm shadow-xs hover:border-terra hover:bg-terra-soft hover:text-terra"
              >
                {a.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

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
          <li
            key={m.wrong}
            className="reveal rounded-2xl border border-line bg-sheet px-4 py-3 shadow-sm"
          >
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
        lang={group?.lang ?? "es"}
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
        className={`press inline-flex min-h-12 items-center gap-2 rounded-2xl border px-5 text-base font-semibold shadow-sm transition-colors ${
          on
            ? "border-terra bg-terra text-on-terra shadow-[0_8px_20px_-6px_rgb(194_59_34_/_0.6)]"
            : "border-line bg-sheet hover:border-terra"
        }`}
      >
        <Check key={String(on)} className={`size-5 ${on ? "anim-check" : ""}`} />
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
      className={`lift group flex items-center gap-3 rounded-2xl border border-line bg-sheet px-4 py-3 text-start shadow-sm ${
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
