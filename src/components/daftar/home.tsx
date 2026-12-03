import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  BookA,
  BookOpenText,
  Languages,
  Library,
  MessagesSquare,
  PlayCircle,
  Sparkles,
} from "lucide-react";
import {
  groups,
  groupLang,
  LANGS,
  pageById,
  pages,
  totals,
  unitStats,
  units,
} from "@/lib/curriculum";
import type { Level } from "@/lib/curriculum/types";
import { Flag } from "./flags";
import { TENSES, VERBS } from "@/lib/curriculum/conjugation";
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

const HERO_TITLES = [
  {
    id: "es" as const,
    tag: "ES",
    lines: ["Un cuaderno para tres idiomas,", "del primer hola a un texto pulido"],
  },
  {
    id: "de" as const,
    tag: "DE",
    lines: ["Ein Heft für drei Sprachen,", "vom ersten Hallo bis zum ausgefeilten Text"],
  },
  {
    id: "fr" as const,
    tag: "FR",
    lines: ["Un cahier pour trois langues,", "du premier bonjour à un texte maîtrisé"],
  },
];

const HOW = [
  {
    n: "1",
    title: "ابدأ بالمفردات",
    text: "اقرأ الكلمة بصوت عالٍ مع عمود النطق، ثم أخفِ العربية واختبر نفسك.",
  },
  {
    n: "2",
    title: "افهم القاعدة بالمثال",
    text: "لا تحفظ الجدول وحده. اقرأ الأمثلة وأخطاء الناطقين بالعربية حتى تثبت الصورة.",
  },
  {
    n: "3",
    title: "تكلّم ثم اكشف الجواب",
    text: "حلّ التمارين شفهيًّا أو على ورقة أولًا، ثم اكشف الأجوبة. الحوار للتكرار بصوت عالٍ.",
  },
  {
    n: "4",
    title: "راجع بعد أسبوع",
    text: "علّم الدرس كمنجز حين تؤديه بلا ورقة، وارجع إليه لاحقًا. البحث (/) يوصلك إلى أي كلمة.",
  },
];

export function HomeView() {
  const done = useDaftar((s) => s.done);
  const last = useDaftar((s) => s.last);
  const ready = useDaftar((s) => s.ready);
  const t = totals();
  const unitWords = units.reduce((n, u) => n + unitStats(u).words, 0);
  const lastPage = last ? pageById.get(last) : undefined;
  const firstUnit = pages.find((p) => p.kind === "unit");
  const resume = ready && lastPage ? lastPage : undefined;

  return (
    <div className="flex flex-col gap-16">
      <header className="hero-night stagger relative overflow-hidden rounded-3xl px-6 py-10 text-on-ink sm:px-10 sm:py-16">
        <div
          className="hero-glow pointer-events-none absolute -top-24 -left-24 size-72 rounded-full bg-terra/35 blur-3xl"
          aria-hidden
        />
        <div className="relative max-w-3xl">
          <h1 className="flex flex-col gap-4 sm:gap-5">
            {HERO_TITLES.map((row) => (
              <span
                key={row.id}
                lang={row.id}
                dir="ltr"
                className="flex items-start gap-2.5 sm:gap-3"
              >
                <span className="mt-[0.4em] flex shrink-0 items-center gap-1.5" aria-hidden>
                  <span className="inline-flex overflow-hidden rounded-[2px] ring-1 ring-white/35">
                    <Flag lang={row.id} />
                  </span>
                  <span className="font-latin text-[0.62rem] font-semibold tracking-[0.14em] text-saffron uppercase">
                    {row.tag}
                  </span>
                </span>
                <span className="font-latin-display text-[1.2rem] leading-[1.28] font-semibold text-pretty sm:text-[1.85rem] sm:leading-[1.22] lg:text-[2.25rem]">
                  {row.lines[0]}{" "}
                  <span className="block font-medium text-on-ink/92">{row.lines[1]}</span>
                </span>
              </span>
            ))}
          </h1>
          <p className="mt-6 font-display text-xl leading-snug font-semibold sm:text-2xl">
            دفتر لثلاث لغات، <span className="whitespace-nowrap">من أول سلام إلى نصّ متقن</span>
          </p>
          <p className="mt-4 text-lg leading-relaxed text-on-ink/78">
            مسار واضح من A1 إلى C2 بالإسبانية والألمانية والفرنسية. في كل درس: مفردات مع النطق،
            وقواعد بأمثلة، وأخطاء شائعة، وحوار، وتمارين مع أجوبتها.
          </p>
        </div>
        <dl className="relative mt-8 grid max-w-lg grid-cols-3 gap-3">
          {[
            [t.units, "وحدة"],
            [unitWords, "كلمة في الوحدات"],
            [t.exercises, "سؤالًا مع الجواب"],
          ].map(([n, l]) => (
            <div key={String(l)} className="chip-stat rounded-2xl px-3 py-3">
              <dt className="sr-only">{l}</dt>
              <dd className="font-display text-2xl font-semibold tabular-nums">{n}</dd>
              <dd className="text-xs text-on-ink/65">{l}</dd>
            </div>
          ))}
        </dl>
        <div className="relative mt-8 flex flex-wrap gap-3">
          {resume ? (
            <Link
              to="/u/$id"
              params={{ id: resume.id }}
              className="press inline-flex min-h-12 items-center gap-2 rounded-2xl bg-terra px-5 font-semibold text-on-terra shadow-[0_8px_20px_-6px_rgb(194_59_34_/_0.7)] hover:brightness-110"
            >
              <PlayCircle className="size-5" />
              تابع: {resume.title}
            </Link>
          ) : firstUnit ? (
            <Link
              to="/u/$id"
              params={{ id: firstUnit.id }}
              className="press inline-flex min-h-12 items-center gap-2 rounded-2xl bg-terra px-5 font-semibold text-on-terra shadow-[0_8px_20px_-6px_rgb(194_59_34_/_0.7)] hover:brightness-110"
            >
              <PlayCircle className="size-5" />
              ابدأ بالإسبانية
            </Link>
          ) : null}
          <Link
            to="/toc"
            className="press inline-flex min-h-12 items-center gap-2 rounded-2xl border border-on-ink/25 px-5 font-semibold hover:bg-white/10"
          >
            الفهرس الكامل
          </Link>
        </div>
      </header>

      <section aria-labelledby="langs">
        <div className="max-w-2xl">
          <h2 id="langs" className="font-display text-2xl font-semibold sm:text-3xl">
            اختر لغتك
          </h2>
          <p className="mt-2 text-muted">
            ثلاث مسارات مستقلّة من A1 إلى C2. تقدّمك في لغة لا يُمسّ تقدّمك في الأخرى.
          </p>
        </div>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {LANGS.map((lang) => {
            const langUnits = units.filter((u) => (u.lang ?? "es") === lang.id);
            const words = langUnits.reduce((n, u) => n + unitStats(u).words, 0);
            const first = pages.find((p) => p.lang === lang.id);
            return (
              <article
                key={lang.id}
                className="reveal lift flex flex-col rounded-[1.25rem] border border-line bg-sheet p-6 shadow-sm"
              >
                <div className="flex items-center gap-2">
                  <Flag lang={lang.id} title={lang.name} />
                  <p className="font-latin text-sm font-semibold tracking-wide text-terra">
                    {lang.name}
                  </p>
                </div>
                <h3 className="mt-3 font-display text-2xl font-semibold">{lang.nameAr}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                  {LANG_INTRO[lang.id]}
                </p>
                <p className="mt-4 font-latin text-xs text-muted tabular-nums">
                  {langUnits.length} وحدة · {words} كلمة في الوحدات
                </p>
                {first ? (
                  <Link
                    to="/u/$id"
                    params={{ id: first.id }}
                    className="press mt-4 inline-flex min-h-11 items-center justify-center rounded-2xl bg-terra px-4 font-semibold text-on-terra hover:brightness-110"
                  >
                    ابدأ {lang.nameAr}
                  </Link>
                ) : null}
              </article>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="cando">
        <div className="max-w-2xl">
          <h2 id="cando" className="font-display text-2xl font-semibold sm:text-3xl">
            ماذا تستطيع في كل مستوى
          </h2>
          <p className="mt-2 text-muted">
            وصف عام لما يُتوقَّع في الإطار الأوروبي المشترك (CEFR). ليس شهادة رسمية، ولا وعدًا
            بنتيجة امتحان.
          </p>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {LEVEL_CANDO.map((item) => (
            <article
              key={item.level}
              className="reveal rounded-[1.25rem] border border-line bg-sheet p-5 shadow-sm"
            >
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-terra px-2.5 py-0.5 font-latin text-sm font-bold text-on-terra">
                  {item.level}
                </span>
                <h3 className="font-display text-lg font-semibold">{item.title}</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      {LANGS.map((lang) => (
        <section key={lang.id} aria-labelledby={`levels-${lang.id}`}>
          <h2
            id={`levels-${lang.id}`}
            className="flex items-center gap-2 font-display text-2xl font-semibold sm:text-3xl"
          >
            <Flag lang={lang.id} title={lang.name} />
            دروس {lang.nameAr}
          </h2>
          <p className="mt-2 max-w-2xl text-muted">
            {lang.id === "es"
              ? "الوحدات الكاملة حسب المستوى، مع خلاصة واختبار في نهاية كل مرحلة."
              : "درس لكل مستوى، وقبلهما صفحة الطريق ودليل النطق."}
          </p>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {groups
              .filter((g) => g.level && groupLang(g) === lang.id)
              .map((g) => {
                const total = g.ids.length;
                const finished = g.ids.filter((id) => done[id]).length;
                const pct = Math.round((finished / total) * 100);
                return (
                  <article
                    key={g.id}
                    className="reveal lift flex flex-col rounded-[1.25rem] border border-line bg-sheet p-5 shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-terra px-3 py-1 font-latin text-sm font-bold text-on-terra">
                        {g.level}
                      </span>
                      <span className="font-latin text-sm text-muted tabular-nums">
                        {finished}/{total}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{g.blurb}</p>
                    <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-line" aria-hidden>
                      <div
                        className="bar-fill h-full rounded-full bg-terra"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <ol className="mt-4 flex flex-col gap-1">
                      {g.ids.map((id) => {
                        const p = pageById.get(id);
                        if (!p) return null;
                        return (
                          <li key={id}>
                            <Link
                              to="/u/$id"
                              params={{ id }}
                              className="flex items-baseline gap-2 rounded-lg px-1.5 py-1 transition-colors hover:bg-terra-soft"
                            >
                              <span className="w-5 shrink-0 font-latin text-xs text-muted tabular-nums">
                                {p.kind === "unit" ? p.num : "★"}
                              </span>
                              <span
                                className={`flex-1 ${done[id] ? "text-muted line-through" : ""}`}
                              >
                                {p.title}
                              </span>
                            </Link>
                          </li>
                        );
                      })}
                    </ol>
                  </article>
                );
              })}
          </div>
        </section>
      ))}

      <section aria-labelledby="how">
        <h2 id="how" className="font-display text-2xl font-semibold sm:text-3xl">
          كيف تدرس بهذا الدفتر
        </h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {HOW.map((step) => (
            <article
              key={step.n}
              className="reveal rounded-[1.25rem] border border-line bg-sheet p-5 shadow-sm"
            >
              <span className="grid size-9 place-items-center rounded-full bg-terra font-display text-sm font-bold text-on-terra">
                {step.n}
              </span>
              <h3 className="mt-3 font-display text-lg font-semibold">{step.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="refs">
        <h2 id="refs" className="font-display text-2xl font-semibold sm:text-3xl">
          مراجع سريعة
        </h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {QUICK.map(({ id, icon: Icon, label, note }) => (
            <Link
              key={id}
              to="/u/$id"
              params={{ id }}
              className="reveal lift group flex items-center gap-3 rounded-2xl border border-line bg-sheet px-4 py-3 shadow-sm"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-terra-soft text-terra">
                <Icon className="size-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold">{label}</span>
                <span className="block truncate text-sm text-muted">{note}</span>
              </span>
              <ArrowLeft className="size-4 text-muted transition-transform group-hover:-translate-x-1 group-hover:text-terra" />
            </Link>
          ))}
        </div>
      </section>

      <AppDownload />
    </div>
  );
}
