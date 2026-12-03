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
  langMeta,
  pageById,
  pages,
  totals,
  unitStats,
  units,
} from "@/lib/curriculum";
import { Flag } from "./flags";
import { TENSES, VERBS } from "@/lib/curriculum/conjugation";
import { AppDownload } from "./app-download";
import { useDaftar } from "./store";

const QUICK = [
  {
    id: "tasrif",
    icon: BookA,
    label: "جداول التصريف",
    note: `${VERBS.length} فعلًا × ${TENSES.length} زمنًا`,
  },
  { id: "ibarat", icon: MessagesSquare, label: "كتيّب العبارات", note: "الفندق، المطعم، الطوارئ…" },
  { id: "nutq", icon: Languages, label: "نطق الإسبانية", note: "الأبجدية والنبر" },
  { id: "de-nutq", icon: Languages, label: "نطق الألمانية", note: "ä ö ü و ß و ch" },
  { id: "fr-nutq", icon: Languages, label: "نطق الفرنسية", note: "الحركات والأنف و liaison" },
  { id: "khada3", icon: Sparkles, label: "كلمات خادعة", note: "وكلمات من أصل عربي" },
  { id: "qiraa", icon: BookOpenText, label: "نصوص مع الترجمة", note: "من A1 إلى C2" },
  { id: "af3al", icon: Library, label: "قائمة الأفعال", note: "بترتيب الأهمية" },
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
    <div className="flex flex-col gap-10">
      <header className="hero-night stagger relative overflow-hidden rounded-3xl px-6 py-9 text-on-ink sm:px-10 sm:py-14">
        <div
          className="hero-glow pointer-events-none absolute -top-24 -left-24 size-72 rounded-full bg-terra/35 blur-3xl"
          aria-hidden
        />
        <p className="relative font-latin text-xs tracking-[0.2em] text-saffron uppercase">
          Español · Deutsch · Français · العربية
        </p>
        <h1 className="relative mt-3 font-display text-[2.1rem] leading-[1.25] font-semibold sm:text-5xl">
          دفتر الإسبانية والألمانية والفرنسية من الصفر إلى C2
        </h1>
        <p className="relative mt-4 max-w-xl text-lg leading-relaxed text-on-ink/75">
          ثلاث لغات، من A1 إلى C2. الإسبانية كاملة بالوحدات المفصّلة؛ والألمانية والفرنسية بدروس
          مركّزة لكل مستوى: المفردات، والقواعد، والأمثلة، والأخطاء الشائعة، وحوار، وتمارين مع
          أجوبتها.
        </p>
        <dl className="relative mt-7 grid max-w-lg grid-cols-3 gap-3">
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
        <div className="relative mt-7 flex flex-wrap gap-3">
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
              ابدأ الوحدة 1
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

      <AppDownload />

      <section aria-labelledby="langs" className="flex flex-col gap-4">
        <h2 id="langs" className="font-display text-2xl font-semibold">
          اللغات الثلاث
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {LANGS.map((lang) => {
            const langUnits = units.filter((u) => (u.lang ?? "es") === lang.id);
            const words = langUnits.reduce((n, u) => n + unitStats(u).words, 0);
            const first = pages.find((p) => p.lang === lang.id);
            return (
              <article
                key={lang.id}
                className="reveal lift flex flex-col rounded-[1.25rem] border border-line bg-sheet p-5 shadow-sm"
              >
                <div className="flex items-center gap-2">
                  <Flag lang={lang.id} title={lang.name} />
                  <p className="font-latin text-sm font-semibold tracking-wide text-terra">
                    {lang.name}
                  </p>
                </div>
                <h3 className="mt-2 font-display text-xl font-semibold">{lang.nameAr}</h3>
                <p className="mt-1 text-sm text-muted">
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

      {LANGS.map((lang) => (
        <section key={lang.id} aria-labelledby={`levels-${lang.id}`}>
          <h2
            id={`levels-${lang.id}`}
            className="flex items-center gap-2 font-display text-2xl font-semibold"
          >
            <Flag lang={lang.id} title={lang.name} />
            {lang.nameAr} · المستويات
          </h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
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

      <section aria-labelledby="refs">
        <h2 id="refs" className="font-display text-2xl font-semibold">
          مراجع سريعة
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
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

      <section
        aria-labelledby="how"
        className="reveal rounded-[1.25rem] border border-line bg-sheet p-5 shadow-sm sm:p-6"
      >
        <h2 id="how" className="font-display text-2xl font-semibold">
          كيف تدرس بهذا الدفتر
        </h2>
        <ol className="mt-3 flex list-decimal flex-col gap-2 ps-5 leading-relaxed">
          <li>وحدة واحدة كل يومين أو ثلاثة: ابدأ بالمفردات بصوت عالٍ مع عمود النطق.</li>
          <li>افهم القواعد والأمثلة، واقرأ الأخطاء الشائعة كي لا تقع فيها.</li>
          <li>أخفِ العربية وحُلّ التمارين شفهيًّا، ثم اكشف الأجوبة.</li>
          <li>علّم الدرس كمنجز، وارجع إلى الوحدة بعد أسبوع.</li>
          <li>
            استعمل البحث (<kbd className="font-latin">/</kbd>) للوصول إلى أي كلمة أو قاعدة في ثانية.
          </li>
        </ol>
      </section>
    </div>
  );
}
