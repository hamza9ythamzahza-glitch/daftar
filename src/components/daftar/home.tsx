import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  BookA,
  BookOpenText,
  Languages,
  Library,
  ListTree,
  MessagesSquare,
  PlayCircle,
  Sparkles,
} from "lucide-react";
import {
  groups,
  groupLang,
  LANGS,
  langMeta,
  pageById,
  pages,
  totals,
  unitStats,
  units,
  type Group,
} from "@/lib/curriculum";
import type { Lang, Level } from "@/lib/curriculum/types";
import { TENSES, VERBS } from "@/lib/curriculum/conjugation";
import { buttonClass } from "@/components/ui/button-class";
import { Card } from "@/components/ui/card";
import { LevelBadge } from "@/components/ui/badge";
import { ProgressBar } from "@/components/ui/progress";
import { Section, SectionHeader } from "@/components/ui/section";
import { Segmented } from "@/components/ui/segmented";
import { Skeleton } from "@/components/ui/empty-state";
import { cx } from "@/components/ui/cx";
import { Flag } from "./flags";
import { AppDownload } from "./app-download";
import { useDaftar } from "./store";

const QUICK = [
  {
    id: "tasrif",
    icon: BookA,
    label: "جداول التصريف",
    note: `${VERBS.length} فعلًا × ${TENSES.length} زمنًا · الإسبانية`,
  },
  { id: "ibarat", icon: MessagesSquare, label: "كتيّب العبارات", note: "الفندق، المطعم، الطوارئ…" },
  { id: "nutq", icon: Languages, label: "نطق الإسبانية", note: "الأبجدية والنبر" },
  { id: "de-nutq", icon: Languages, label: "نطق الألمانية", note: "ä ö ü و ß و ch" },
  { id: "fr-nutq", icon: Languages, label: "نطق الفرنسية", note: "الحركات والأنف و liaison" },
  { id: "khada3", icon: Sparkles, label: "كلمات خادعة", note: "وكلمات من أصل عربي" },
  { id: "qiraa", icon: BookOpenText, label: "نصوص مع الترجمة", note: "من A1 إلى C2" },
  { id: "af3al", icon: Library, label: "قائمة الأفعال", note: "بترتيب الأهمية" },
];

const LANG_INTRO: Record<string, string> = {
  es: "مسار كامل بوحدات مفصّلة: من التحية والأرقام إلى الأساليب الدقيقة ولهجات الإسبانية.",
  de: "درس مركّز لكل مستوى، مع النطق والقواعد والأخطاء الشائعة وحوار وتمارين.",
  fr: "الهيكل نفسه بالفرنسية: من être و avoir إلى المقام والدقة المعجمية.",
};

/** General CEFR can-do paraphrases, not a certificate or an exam promise. */
const LEVEL_CANDO: { level: Level; title: string; text: string }[] = [
  {
    level: "A1",
    title: "الخطوات الأولى",
    text: "تحيي وتقدّم نفسك، وتسأل عن الاسم والبلد والسكن، وتفهم عبارات قصيرة إذا تكلم المخاطِب ببطء ووضوح.",
  },
  {
    level: "A2",
    title: "الحياة اليومية",
    text: "تتدبر مواقف متكررة: التسوق، الاتجاهات، الموعد، وصف روتينك، ورواية حدث قريب في الماضي بجمل قصيرة.",
  },
  {
    level: "B1",
    title: "الرواية والرأي",
    text: "تفهم النقاط الأساسية في حديث واضح عن العمل والسفر والاهتمامات، وتروي تجربة، وتشرح رأيًا موجزًا مع السبب.",
  },
  {
    level: "B2",
    title: "النقاش والحجة",
    text: "تفهم الأفكار الرئيسية في نص أطول في مجال تعرفه، وتبرّر موقفًا، وتتكلم بتلقائية كافية مع الناطقين.",
  },
  {
    level: "C1",
    title: "المرونة والأسلوب",
    text: "تفهم نصوصًا طويلة وفيها معنى ضمني، وتعبّر بطلاقة، وتضبط الأسلوب حسب المقام: رسالة، عرض، نقاش.",
  },
  {
    level: "C2",
    title: "الدقة",
    text: "تميّز الفروق الدقيقة بين المفردات القريبة، وتفهم الأساليب المتنوعة في السياقات التي درستها، وتعبّر بدقة.",
  },
];

const TAGLINES: { id: Lang; text: string }[] = [
  { id: "es", text: "Un cuaderno para tres idiomas, del primer hola a un texto pulido" },
  { id: "de", text: "Ein Heft für drei Sprachen, vom ersten Hallo bis zum ausgefeilten Text" },
  { id: "fr", text: "Un cahier pour trois langues, du premier bonjour à un texte maîtrisé" },
];

const HOW = [
  {
    title: "ابدأ بالمفردات",
    text: "اقرأ الكلمة بصوت عالٍ مع عمود النطق، ثم أخفِ العربية واختبر نفسك.",
  },
  {
    title: "افهم القاعدة بالمثال",
    text: "لا تحفظ الجدول وحده. اقرأ الأمثلة وأخطاء الناطقين بالعربية حتى تثبت الصورة.",
  },
  {
    title: "تكلّم ثم اكشف الجواب",
    text: "حلّ التمارين شفهيًّا أو على ورقة أولًا، ثم اكشف الأجوبة. الحوار للتكرار بصوت عالٍ.",
  },
  {
    title: "راجع بعد أسبوع",
    text: "علّم الدرس كمنجز حين تؤديه بلا ورقة، وارجع إليه لاحقًا. البحث (/) يوصلك إلى أي كلمة.",
  },
];

/** How many lessons a level card lists before "show all". */
const LEVEL_PREVIEW = 5;

export function HomeView() {
  return (
    <div className="flex flex-col gap-14">
      <Hero />
      <ContinueCard />
      <LanguagesSection />
      <LevelsSection />
      <QuickRefs />
      <HowSection />
      <CanDoSection />
      <AppDownload />
    </div>
  );
}

/* ---------------- hero ---------------- */

function Hero() {
  const t = totals();
  const unitWords = units.reduce((n, u) => n + unitStats(u).words, 0);
  const firstUnit = pages.find((p) => p.kind === "unit");
  const stats: [number, string][] = [
    [t.units, "وحدة"],
    [unitWords, "كلمة في الوحدات"],
    [t.exercises, "سؤالًا مع الجواب"],
  ];

  return (
    <header className="page-band relative overflow-hidden rounded-3xl border border-line px-5 py-8 shadow-xs sm:px-10 sm:py-12">
      <div className="flex flex-wrap items-center gap-2">
        {LANGS.map((l) => (
          <span
            key={l.id}
            className="inline-flex items-center gap-1.5 rounded-full border border-line bg-sheet px-2.5 py-0.5 font-latin text-xs font-semibold text-muted"
          >
            <Flag lang={l.id} />
            {l.name}
          </span>
        ))}
      </div>

      <h1 className="mt-5 max-w-3xl font-display text-[2rem] leading-[1.25] font-semibold sm:text-5xl sm:leading-[1.2]">
        دفتر لثلاث لغات، <span className="text-terra">من أول سلام إلى نصّ متقن</span>
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
        مسار واضح من A1 إلى C2 بالإسبانية والألمانية والفرنسية. في كل درس: مفردات مع النطق، وقواعد
        بأمثلة، وأخطاء شائعة، وحوار، وتمارين مع أجوبتها.
      </p>

      <ul className="mt-5 hidden max-w-2xl flex-col gap-1 sm:flex" aria-label="الشعار بثلاث لغات">
        {TAGLINES.map((row) => (
          <li
            key={row.id}
            lang={row.id}
            dir="ltr"
            className="flex items-center gap-2 text-start font-latin-display text-[0.98rem] text-subtle italic"
          >
            <Flag lang={row.id} />
            {row.text}
          </li>
        ))}
      </ul>

      <div className="mt-7 flex flex-wrap gap-3">
        {firstUnit ? (
          <Link to="/u/$id" params={{ id: firstUnit.id }} className={buttonClass("primary", "lg")}>
            <PlayCircle className="size-5" />
            ابدأ بالإسبانية
          </Link>
        ) : null}
        <Link to="/toc" className={buttonClass("secondary", "lg")}>
          <ListTree className="size-5" />
          الفهرس الكامل
        </Link>
      </div>

      <dl className="mt-8 grid max-w-xl grid-cols-3 gap-3">
        {stats.map(([n, l]) => (
          <div key={l} className="rounded-2xl border border-line bg-sheet px-3 py-3 sm:px-4">
            <dt className="text-xs text-muted">{l}</dt>
            <dd className="font-latin text-2xl font-bold tabular-nums sm:text-3xl">
              {n.toLocaleString("en")}
            </dd>
          </div>
        ))}
      </dl>
    </header>
  );
}

/* ---------------- continue ---------------- */

function ContinueCard() {
  const ready = useDaftar((s) => s.ready);
  const last = useDaftar((s) => s.last);
  const lastPage = last ? pageById.get(last) : undefined;

  if (!ready) {
    return (
      <Card className="flex items-center gap-4" aria-busy>
        <Skeleton className="size-12 rounded-xl" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-5 w-56" />
        </div>
      </Card>
    );
  }
  if (!lastPage) return null;

  return (
    <Card
      as="section"
      aria-label="تابع من حيث توقفت"
      className="flex flex-col gap-4 border-terra/30 sm:flex-row sm:items-center"
    >
      <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-terra-soft text-terra">
        <PlayCircle className="size-6" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="flex items-center gap-1.5 text-sm text-muted">
          <Flag lang={lastPage.lang} />
          تابع من حيث توقفت · {langMeta(lastPage.lang).nameAr}
          {lastPage.kind === "unit" ? ` · الوحدة ${lastPage.num}` : ""}
        </p>
        <p className="truncate font-display text-xl font-semibold">{lastPage.title}</p>
      </div>
      <Link to="/u/$id" params={{ id: lastPage.id }} className={buttonClass("primary", "md")}>
        تابع الدرس
        <ArrowLeft className="size-4" />
      </Link>
    </Card>
  );
}

/* ---------------- languages ---------------- */

function LanguagesSection() {
  const done = useDaftar((s) => s.done);
  const ready = useDaftar((s) => s.ready);
  return (
    <Section labelledBy="langs">
      <SectionHeader
        id="langs"
        eyebrow="الخطوة الأولى"
        title="اختر لغتك"
        description="ثلاثة مسارات مستقلّة من A1 إلى C2. تقدّمك في لغة لا يُمسّ تقدّمك في الأخرى."
      />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {LANGS.map((lang) => {
          const langUnits = units.filter((u) => (u.lang ?? "es") === lang.id);
          const words = langUnits.reduce((n, u) => n + unitStats(u).words, 0);
          const langPages = pages.filter((p) => p.lang === lang.id);
          const solved = langPages.filter((p) => done[p.id]).length;
          const next = langPages.find((p) => !done[p.id]) ?? langPages[0];
          const started = ready && solved > 0;
          return (
            <Card key={lang.id} as="article" pad="md" interactive className="flex flex-col">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-latin text-sm font-semibold text-muted">
                  <Flag lang={lang.id} title={lang.name} />
                  {lang.name}
                </span>
                <span className="font-latin text-xs text-subtle tabular-nums">
                  {ready ? solved : "–"}/{langPages.length}
                </span>
              </div>
              <h3 className="mt-3 font-display text-2xl font-semibold">{lang.nameAr}</h3>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted">
                {LANG_INTRO[lang.id]}
              </p>
              <p className="mt-4 text-xs text-subtle">
                <span className="font-latin tabular-nums">{langUnits.length}</span> وحدة ·{" "}
                <span className="font-latin tabular-nums">{words}</span> كلمة في الوحدات
              </p>
              <ProgressBar
                value={ready ? solved : 0}
                max={langPages.length}
                className="mt-2"
                label={`الإنجاز في ${lang.nameAr}`}
              />
              {next ? (
                <Link
                  to="/u/$id"
                  params={{ id: next.id }}
                  className={buttonClass(started ? "secondary" : "primary", "md", "mt-5 w-full")}
                >
                  {started ? `تابع ${lang.nameAr}` : `ابدأ ${lang.nameAr}`}
                </Link>
              ) : null}
            </Card>
          );
        })}
      </div>
    </Section>
  );
}

/* ---------------- levels ---------------- */

function LevelsSection() {
  const [lang, setLang] = useState<Lang>("es");
  const levelGroups = groups.filter((g) => g.level && groupLang(g) === lang);
  return (
    <Section labelledBy="levels">
      <SectionHeader
        id="levels"
        eyebrow="المسار"
        title="الدروس حسب المستوى"
        description={
          lang === "es"
            ? "الوحدات الكاملة حسب المستوى، مع خلاصة واختبار في نهاية كل مرحلة."
            : "درس لكل مستوى، وقبلها صفحة الطريق ودليل النطق."
        }
        action={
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
        }
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {levelGroups.map((g) => (
          <LevelCard key={g.id} group={g} />
        ))}
      </div>
    </Section>
  );
}

function LevelCard({ group }: { group: Group }) {
  const done = useDaftar((s) => s.done);
  const [all, setAll] = useState(false);
  const total = group.ids.length;
  const finished = group.ids.filter((id) => done[id]).length;
  const ids = all ? group.ids : group.ids.slice(0, LEVEL_PREVIEW);
  const hidden = total - LEVEL_PREVIEW;

  return (
    <Card as="article" className="flex flex-col">
      <div className="flex items-center justify-between">
        <LevelBadge level={group.level!} />
        <span className="font-latin text-sm text-muted tabular-nums">
          {finished}/{total}
        </span>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-muted">{group.blurb}</p>
      <ProgressBar value={finished} max={total} className="mt-3" label={`إنجاز ${group.label}`} />
      <ol className="mt-4 flex flex-1 flex-col gap-0.5">
        {ids.map((id) => {
          const p = pageById.get(id);
          if (!p) return null;
          return (
            <li key={id}>
              <Link
                to="/u/$id"
                params={{ id }}
                className="flex items-baseline gap-2 rounded-lg px-2 py-1.5 text-[0.95rem] hover:bg-sunken"
              >
                <span className="w-5 shrink-0 font-latin text-xs text-subtle tabular-nums">
                  {p.kind === "unit" ? p.num : "★"}
                </span>
                <span className={cx("flex-1 leading-snug", done[id] && "text-subtle line-through")}>
                  {p.title}
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
      {hidden > 0 ? (
        <button
          type="button"
          onClick={() => setAll(!all)}
          aria-expanded={all}
          className="mt-2 self-start rounded-lg px-2 py-1 text-sm font-semibold text-terra hover:bg-terra-soft"
        >
          {all ? "عرض أقل" : `عرض كل الدروس (${total})`}
        </button>
      ) : null}
    </Card>
  );
}

/* ---------------- quick refs ---------------- */

function QuickRefs() {
  return (
    <Section labelledBy="refs">
      <SectionHeader
        id="refs"
        eyebrow="أدوات"
        title="مراجع سريعة"
        description="صفحات ترجع إليها في أي وقت، خارج تسلسل الدروس."
      />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {QUICK.map(({ id, icon: Icon, label, note }) => (
          <Link
            key={id}
            to="/u/$id"
            params={{ id }}
            className="lift group flex items-center gap-3 rounded-2xl border border-line bg-sheet p-4 shadow-xs"
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-terra-soft text-terra">
              <Icon className="size-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-semibold leading-snug">{label}</span>
              <span className="block truncate text-sm text-muted">{note}</span>
            </span>
          </Link>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- how to study ---------------- */

function HowSection() {
  return (
    <Section labelledBy="how">
      <SectionHeader id="how" eyebrow="الطريقة" title="كيف تدرس بهذا الدفتر" />
      <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {HOW.map((step, i) => (
          <li key={step.title} className="rounded-2xl border border-line bg-sheet p-5 shadow-xs">
            <span className="grid size-8 place-items-center rounded-lg bg-terra font-latin text-sm font-bold text-on-terra">
              {i + 1}
            </span>
            <h3 className="mt-3 font-display text-lg font-semibold">{step.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-muted">{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

/* ---------------- CEFR ---------------- */

function CanDoSection() {
  return (
    <Section labelledBy="cando">
      <SectionHeader
        id="cando"
        eyebrow="الإطار الأوروبي (CEFR)"
        title="ماذا تستطيع في كل مستوى"
        description="وصف عام لما يُتوقَّع في كل مستوى. ليس شهادة رسمية، ولا وعدًا بنتيجة امتحان."
      />
      <Card pad="none" className="overflow-hidden">
        <ul className="grid grid-cols-1 gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
          {LEVEL_CANDO.map((item) => (
            <li key={item.level} className="bg-sheet p-5">
              <div className="flex items-center gap-2">
                <LevelBadge level={item.level} />
                <h3 className="font-display text-base font-semibold">{item.title}</h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </Card>
    </Section>
  );
}
