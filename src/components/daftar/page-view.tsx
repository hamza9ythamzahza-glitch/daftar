import { useEffect, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, X } from "lucide-react";
import {
  groupOf,
  langMeta,
  LEVELS,
  neighbours,
  unitAnchors,
  unitStats,
  type Page,
  type Unit,
} from "@/lib/curriculum";
import { BlockView, LangProvider, Mixed, Quiz, VocabTable } from "./blocks";
import { unitLang, type Lang } from "@/lib/curriculum/types";
import { Badge, LevelBadge, StatChip } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { PageHeader, type Crumb } from "@/components/ui/page-header";
import { SectionHeader } from "@/components/ui/section";
import { cx } from "@/components/ui/cx";
import { Flag } from "./flags";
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
        <LessonFooter id={page.id} />
      </article>
    </LangProvider>
  );
}

/** Home › language › group › page. */
function crumbsFor(page: Page, lang: Lang): Crumb[] {
  const group = groupOf(page);
  return [
    { label: "الرئيسية", to: "/" },
    { label: langMeta(lang).nameAr, to: "/toc" },
    ...(group ? [{ label: group.label, to: "/toc" }] : []),
  ];
}

function Eyebrow({ badge, kicker, lang }: { badge: string; kicker: string; lang: Lang }) {
  return (
    <>
      <Flag lang={lang} title={langMeta(lang).name} />
      {LEVEL_NAMES.includes(badge) ? (
        <LevelBadge level={badge} />
      ) : (
        <Badge tone="soft">{badge}</Badge>
      )}
      <span dir="auto" className="font-latin text-sm font-semibold text-muted">
        {kicker}
      </span>
    </>
  );
}

/** Consistent gap above each lesson section. */
function Block({ children, className }: { children: ReactNode; className?: string }) {
  return <section className={cx("mt-12 flex flex-col gap-4", className)}>{children}</section>;
}

function UnitView({ page, unit }: { page: Extract<Page, { kind: "unit" }>; unit: Unit }) {
  const stats = unitStats(unit);
  const anchors = unitAnchors(unit);
  const hideAr = useDaftar((s) => s.hideAr);
  const lang = unitLang(unit);
  let n = 0;
  const next = () => ++n;

  return (
    <>
      <PageHeader
        crumbs={crumbsFor(page, lang)}
        eyebrow={<Eyebrow badge={unit.level} kicker={`الوحدة ${page.num}`} lang={lang} />}
        title={unit.title}
        subtitle={unit.es}
        subtitleLang={lang}
        description={<Mixed text={unit.lede} />}
        meta={
          <>
            <StatChip value={stats.words} label="كلمة" />
            <StatChip value={stats.examples} label="مثالًا" />
            <StatChip value={stats.exercises} label="سؤالًا مع الجواب" />
          </>
        }
      />

      <nav
        aria-label="أقسام الوحدة"
        className="sticky top-16 z-20 -mx-4 mt-4 border-b border-line bg-paper/90 px-4 py-2.5 backdrop-blur-md sm:-mx-6 sm:px-6 lg:-mx-10 lg:px-10"
      >
        <ul className="no-scrollbar flex gap-1.5 overflow-x-auto whitespace-nowrap">
          {anchors.map((a, i) => (
            <li key={a.id}>
              <a
                href={`#${a.id}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-sheet px-3 py-1 text-sm text-muted hover:border-terra hover:text-terra"
              >
                <span className="font-latin text-xs text-subtle tabular-nums">{i + 1}</span>
                {a.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <Block>
        <SectionHeader
          id="mufradat"
          index={next()}
          title="المفردات"
          description="اضغط «إخفاء العربية» في الأعلى لتختبر نفسك، ثم اكشف المعنى كلمة كلمة. النطق مكتوب بحروف عربية على وجه التقريب."
        />
        {unit.vocab.map((g) => (
          <VocabTable key={g.title} title={g.title} rows={g.rows} />
        ))}
      </Block>

      <Block>
        <SectionHeader id="qawaid" index={next()} title="القواعد" />
        {unit.grammar.map((b, i) => (
          <BlockView key={`${unit.id}-g-${i}`} block={b} />
        ))}
      </Block>

      <Block>
        <SectionHeader id="amthila" index={next()} title="أمثلة" />
        <BlockView block={{ type: "examples", items: unit.examples }} />
      </Block>

      <Block>
        <SectionHeader id="akhta" index={next()} title="أخطاء شائعة عند الناطقين بالعربية" />
        <ul className="grid grid-cols-1 gap-3">
          {unit.mistakes.map((m) => (
            <Card as="li" key={m.wrong} pad="none" className="overflow-hidden">
              <div className="flex flex-col gap-1 px-4 py-3">
                <p className="flex items-start gap-2">
                  <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-danger-soft text-danger">
                    <X className="size-3.5" aria-label="خطأ" />
                  </span>
                  <span
                    dir="auto"
                    className="font-latin text-lg text-muted line-through decoration-danger/50"
                  >
                    <Mixed text={m.wrong} />
                  </span>
                </p>
                <p className="flex items-start gap-2">
                  <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-success-soft text-success">
                    <Check className="size-3.5" aria-label="صواب" />
                  </span>
                  <span dir="auto" className="font-latin text-lg font-semibold">
                    <Mixed text={m.right} />
                  </span>
                </p>
              </div>
              {hideAr ? null : (
                <p className="border-t border-line bg-sunken/60 px-4 py-2.5 text-[0.95rem] leading-relaxed text-muted">
                  <Mixed text={m.why} />
                </p>
              )}
            </Card>
          ))}
        </ul>
      </Block>

      {unit.dialogue ? (
        <Block>
          <SectionHeader id="hiwar" index={next()} title="حوار" />
          <BlockView
            block={{ type: "dialogue", title: unit.dialogue.title, lines: unit.dialogue.lines }}
          />
        </Block>
      ) : null}

      <Block>
        <SectionHeader
          id="tamarin"
          index={next()}
          title="تمارين مع الأجوبة"
          description="أجب بصوت عالٍ أو على ورقة أولًا، ثم اكشف الجواب."
        />
        {unit.exercises.map((ex, i) => (
          <Quiz
            key={ex.title}
            title={`${i + 1}. ${ex.title}`}
            intro={ex.intro}
            items={ex.items}
            hideAr={hideAr}
          />
        ))}
      </Block>
    </>
  );
}

function GuideView({ page }: { page: Extract<Page, { kind: "guide" }> }) {
  const s = page.section;
  const group = groupOf(page);
  const lang = group?.lang ?? "es";
  return (
    <>
      <PageHeader
        crumbs={crumbsFor(page, lang)}
        eyebrow={
          <Eyebrow
            badge={
              LEVEL_NAMES.includes(s.nav) && s.id === s.nav.toLowerCase()
                ? s.nav
                : (group?.label ?? s.nav)
            }
            kicker={s.kicker}
            lang={lang}
          />
        }
        title={page.title}
        subtitle={page.es}
        subtitleLang={lang}
        description={
          <>
            {page.title === s.title ? null : (
              <span className="mb-2 block font-display text-xl font-medium text-ink">
                <Mixed text={s.title} />
              </span>
            )}
            <Mixed text={s.lede} />
          </>
        }
      />
      <div className="mt-8 flex flex-col gap-6">
        {s.blocks.map((b, i) => (
          <BlockView key={`${s.id}-${i}`} block={b} />
        ))}
      </div>
    </>
  );
}

function LessonFooter({ id }: { id: string }) {
  return (
    <div className="mt-14 flex flex-col gap-4">
      <DoneToggle id={id} />
      <Pager id={id} />
    </div>
  );
}

function DoneToggle({ id }: { id: string }) {
  const on = useDaftar((s) => Boolean(s.done[id]));
  const toggle = useDaftar((s) => s.toggleDone);
  return (
    <Card
      className={cx(
        "flex flex-col items-center gap-3 text-center sm:flex-row sm:text-start",
        on && "border-success/40 bg-success-soft",
      )}
    >
      <div className="flex-1">
        <p className="font-display text-lg font-semibold">
          {on ? "أحسنت! هذا الدرس منجز." : "هل أتممت هذا الدرس؟"}
        </p>
        <p className="text-sm text-muted">
          {on
            ? "يظهر الآن في تقدّمك. يمكنك إلغاء التعليم في أي وقت."
            : "علّمه كمنجز حين تؤدي تمارينه بلا ورقة."}
        </p>
      </div>
      <button
        type="button"
        aria-pressed={on}
        onClick={() => toggle(id)}
        className={cx(
          "press inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl px-4 font-semibold shadow-xs",
          on
            ? "bg-success text-white hover:brightness-110"
            : "bg-terra text-on-terra hover:bg-terra-strong",
        )}
      >
        <Check key={String(on)} className={cx("size-5", on && "anim-check")} />
        {on ? "أنهيت هذا الدرس" : "علّم هذا الدرس كمنجز"}
      </button>
    </Card>
  );
}

function Pager({ id }: { id: string }) {
  const { prev, next } = neighbours(id);
  return (
    <nav className="grid grid-cols-1 gap-3 sm:grid-cols-2" aria-label="التنقل بين الدروس">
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
      className={cx(
        "lift group flex items-center gap-3 rounded-2xl border border-line bg-sheet px-4 py-3 text-start shadow-xs",
        dir === "next" && "sm:col-start-2 sm:flex-row-reverse sm:text-end",
      )}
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
