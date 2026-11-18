import { useEffect, useMemo, useState, type ReactNode } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";
import {
  allChecks,
  navGroups,
  sections,
  type Block,
  type QuizItem,
  type Section,
} from "@/lib/notes";

const STORAGE_KEY = "daftar-checks-v1";
const HIDE_KEY = "daftar-hide-ar";
const THEME_KEY = "daftar-theme";

type Theme = "light" | "dark";

function sectionBlob(section: Section) {
  return JSON.stringify(section).toLowerCase();
}

function sectionChecks(section: Section) {
  return section.blocks.flatMap((b) => (b.type === "checks" ? b.items : []));
}

function levelTone(nav: string) {
  if (nav === "A1" || nav === "A2" || nav === "B1") return "bg-terra text-on-terra";
  return "bg-terra-soft text-terra";
}

export function Notebook() {
  const checks = useMemo(() => allChecks(), []);
  const [active, setActive] = useState(sections[0].id);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState<Record<string, boolean>>({});
  const [hideAr, setHideAr] = useState(false);
  const [theme, setTheme] = useState<Theme>("light");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setDone(JSON.parse(raw) as Record<string, boolean>);
      setHideAr(localStorage.getItem(HIDE_KEY) === "1");
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === "dark" || saved === "light") setTheme(saved);
    } catch {
      /* ignore broken storage */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(done));
    localStorage.setItem(HIDE_KEY, hideAr ? "1" : "0");
    localStorage.setItem(THEME_KEY, theme);
  }, [done, ready, hideAr, theme]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  const q = query.trim().toLowerCase();
  const visible = q ? sections.filter((s) => sectionBlob(s).includes(q)) : sections;
  const current = visible.find((s) => s.id === active) ?? visible[0];
  const solved = checks.filter((c) => done[c.id]).length;
  const percent = checks.length ? Math.round((solved / checks.length) * 100) : 0;
  const index = current ? sections.findIndex((s) => s.id === current.id) : -1;
  const prev = index > 0 ? sections[index - 1] : undefined;
  const next = index >= 0 && index < sections.length - 1 ? sections[index + 1] : undefined;

  function go(id: string) {
    setActive(id);
    setOpen(false);
    setQuery("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function toggle(id: string) {
    setDone((p) => ({ ...p, [id]: !p[id] }));
  }

  const nav = <SideNav current={current} q={q} visible={visible} done={done} onGo={go} />;

  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-white/10 bg-night px-4 py-3 text-on-ink lg:hidden">
        <button
          type="button"
          className="grid size-11 place-items-center rounded-xl border border-on-ink/20"
          onClick={() => setOpen(true)}
          aria-label="فتح الفهرس"
        >
          <Menu className="size-5" />
        </button>
        <div className="min-w-0 flex-1">
          <p className="font-latin text-lg leading-none font-semibold">Daftar</p>
          <p className="text-sm text-on-ink/70">دفتر الإسبانية من A1 إلى B1</p>
        </div>
        <ThemeButton
          theme={theme}
          onToggle={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
          dark
        />
      </header>

      {open ? (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-black/50"
            aria-label="إغلاق الفهرس"
            onClick={() => setOpen(false)}
          />
          <div className="absolute inset-y-0 right-0 flex w-[min(100%,20rem)] flex-col bg-night text-on-ink shadow-2xl">
            <div className="flex items-center justify-between px-4 py-3">
              <p className="font-display text-xl">الفهرس</p>
              <button
                type="button"
                className="grid size-11 place-items-center"
                onClick={() => setOpen(false)}
                aria-label="إغلاق"
              >
                <X className="size-5" />
              </button>
            </div>
            <Progress solved={solved} total={checks.length} percent={percent} />
            {nav}
          </div>
        </div>
      ) : null}

      <div className="lg:grid lg:grid-cols-[18rem_minmax(0,1fr)]">
        <aside className="sticky top-0 hidden h-screen flex-col bg-night text-on-ink lg:flex">
          <div className="px-5 pt-7 pb-4">
            <p className="font-latin text-xs tracking-[0.2em] text-saffron uppercase">
              Español · العربية
            </p>
            <h1 className="font-latin text-4xl leading-none font-semibold">Daftar</h1>
            <p className="mt-2 text-sm text-on-ink/70">دفتر الإسبانية من الصفر إلى B1</p>
          </div>
          <Progress solved={solved} total={checks.length} percent={percent} />
          {nav}
          <div className="px-5 py-4">
            <ThemeButton
              theme={theme}
              onToggle={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
              dark
              wide
            />
          </div>
        </aside>

        <main className="mx-auto w-full max-w-3xl px-4 py-6 sm:px-8 sm:py-10">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row">
            <label className="flex flex-1 items-center gap-2 rounded-2xl border border-line bg-sheet px-4 py-2.5 shadow-sm focus-within:border-terra">
              <Search className="size-4 shrink-0 text-muted" aria-hidden />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="ابحث: ser، gustar، DELE…"
                className="w-full bg-transparent text-base text-ink outline-none placeholder:text-muted"
              />
            </label>
            <button
              type="button"
              aria-pressed={hideAr}
              onClick={() => setHideAr((v) => !v)}
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-line bg-sheet px-4 py-2.5 text-sm font-semibold text-ink shadow-sm hover:border-terra"
            >
              {hideAr ? <Eye className="size-4" /> : <EyeOff className="size-4" />}
              {hideAr ? "إظهار العربية" : "إخفاء العربية"}
            </button>
          </div>

          {!current ? (
            <p className="rounded-2xl border border-line bg-sheet px-5 py-8 text-muted">
              لا يوجد درس يحتوي على «{query}». جرّب ser أو gustar أو DELE.
            </p>
          ) : (
            <article>
              <SectionHero section={current} done={done} />
              <div className="mt-8 flex flex-col gap-6">
                {current.blocks.map((block, i) => (
                  <BlockView
                    key={`${current.id}-${i}`}
                    block={block}
                    done={done}
                    hideAr={hideAr}
                    onToggle={toggle}
                  />
                ))}
              </div>
              {!q ? (
                <nav
                  className="mt-12 grid gap-3 border-t border-line pt-6 sm:grid-cols-2"
                  aria-label="التنقل بين الدروس"
                >
                  {prev ? (
                    <PagerButton section={prev} dir="prev" onClick={() => go(prev.id)} />
                  ) : (
                    <span />
                  )}
                  {next ? (
                    <PagerButton section={next} dir="next" onClick={() => go(next.id)} />
                  ) : null}
                </nav>
              ) : null}
            </article>
          )}
          <footer className="mt-12 pb-6 text-center text-sm text-muted">
            تقدّمك محفوظ على هذا الجهاز فقط.
          </footer>
        </main>
      </div>
    </div>
  );
}

function SideNav({
  current,
  q,
  visible,
  done,
  onGo,
}: {
  current: Section | undefined;
  q: string;
  visible: Section[];
  done: Record<string, boolean>;
  onGo: (id: string) => void;
}) {
  return (
    <nav className="flex flex-1 flex-col gap-5 overflow-y-auto px-3 pb-6">
      {navGroups.map((group) => (
        <div key={group.label}>
          <p className="px-3 pb-1.5 text-xs font-semibold tracking-wide text-on-ink/45">
            {group.label}
          </p>
          <div className="flex flex-col gap-0.5">
            {group.ids.map((id) => {
              const section = sections.find((s) => s.id === id);
              if (!section) return null;
              const hidden = q.length > 0 && !visible.some((s) => s.id === id);
              const items = sectionChecks(section);
              const complete = items.length > 0 && items.every((c) => done[c.id]);
              const isActive = current?.id === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onGo(id)}
                  className={`flex min-h-11 items-center gap-3 rounded-xl px-3 text-start text-base transition-colors ${
                    hidden ? "opacity-35" : ""
                  } ${isActive ? "bg-terra text-on-terra" : "text-on-ink/85 hover:bg-white/8"}`}
                >
                  <span className="flex-1">{section.nav}</span>
                  {complete ? (
                    <Check
                      className={`size-4 ${isActive ? "text-on-terra" : "text-saffron"}`}
                      aria-label="مكتمل"
                    />
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );
}

function Progress({ solved, total, percent }: { solved: number; total: number; percent: number }) {
  return (
    <div className="mx-5 mb-4 rounded-xl bg-white/6 px-4 py-3">
      <div className="flex items-baseline justify-between text-sm">
        <span className="text-on-ink/70">التقدّم</span>
        <span className="font-latin tabular-nums text-on-ink/90">
          {solved}/{total}
        </span>
      </div>
      <div
        className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10"
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="h-full rounded-full bg-saffron transition-[width]"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}

function ThemeButton({
  theme,
  onToggle,
  dark,
  wide,
}: {
  theme: Theme;
  onToggle: () => void;
  dark?: boolean;
  wide?: boolean;
}) {
  const label = theme === "dark" ? "الوضع الفاتح" : "الوضع الداكن";
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={label}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border px-3 text-sm ${
        dark ? "border-on-ink/20 text-on-ink/85 hover:bg-white/8" : "border-line"
      } ${wide ? "w-full" : "size-11 px-0"}`}
    >
      {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
      {wide ? label : null}
    </button>
  );
}

function SectionHero({ section, done }: { section: Section; done: Record<string, boolean> }) {
  const items = sectionChecks(section);
  const count = items.filter((c) => done[c.id]).length;
  const isLevel = ["A1", "A2", "B1"].includes(section.nav);
  return (
    <header className="relative overflow-hidden rounded-3xl border border-line bg-sheet px-5 py-6 shadow-sm sm:px-8 sm:py-8">
      <div
        className="pointer-events-none absolute -top-16 -left-16 size-48 rounded-full bg-terra/10 blur-2xl"
        aria-hidden
      />
      <div className="flex flex-wrap items-center gap-2">
        <span className={`rounded-full px-3 py-1 text-xs font-bold ${levelTone(section.nav)}`}>
          {isLevel ? `المستوى ${section.nav}` : section.nav}
        </span>
        <span dir="auto" className="font-latin text-sm font-semibold tracking-wide text-terra">
          {section.kicker}
        </span>
      </div>
      <h2 className="mt-3 font-display text-3xl leading-tight font-bold sm:text-4xl">
        {section.title}
      </h2>
      <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted">{section.lede}</p>
      {items.length ? (
        <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-paper px-3 py-1 text-sm text-muted">
          <Check className="size-4 text-terra" />
          أتقنت {count} من {items.length} في هذا الدرس
        </p>
      ) : null}
    </header>
  );
}

function PagerButton({
  section,
  dir,
  onClick,
}: {
  section: Section;
  dir: "prev" | "next";
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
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
        </span>
        <span className="block truncate font-semibold">{section.title}</span>
      </span>
    </button>
  );
}

function Quiz({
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
    <section className="overflow-hidden rounded-2xl border-2 border-saffron/50 bg-sheet shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-saffron/10 px-4 py-3">
        <div>
          <h3 className="font-display text-xl font-bold">{title}</h3>
          {intro ? <p className="text-sm text-muted">{intro}</p> : null}
        </div>
        <button
          type="button"
          onClick={() => setShown(all ? {} : Object.fromEntries(items.map((_, i) => [i, true])))}
          className="rounded-xl border border-line bg-paper px-3 py-1.5 text-sm font-semibold hover:border-terra"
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
              <span className="font-latin grid size-7 shrink-0 place-items-center rounded-full bg-paper text-sm font-semibold text-muted">
                {i + 1}
              </span>
              <div className="min-w-0 flex-1">
                <p dir="auto" className="text-start text-lg leading-snug">
                  {item.q}
                </p>
                {open ? (
                  <p className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span
                      dir="auto"
                      className="font-latin rounded-lg bg-a1/12 px-2 py-0.5 font-semibold text-terra"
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
                className="shrink-0 rounded-xl border border-line px-3 py-1.5 text-sm whitespace-nowrap text-muted hover:border-terra hover:text-ink"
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
const LATIN_RUN = /[¿¡("«]*[A-Za-zÀ-ÖØ-öø-ÿ0-9][A-Za-zÀ-ÖØ-öø-ÿ0-9\s'’/.,;:¿?¡!()«»…+=-]*/g;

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

function Mixed({ text }: { text: string }) {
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

function BlockView({
  block,
  done,
  hideAr,
  onToggle,
}: {
  block: Block;
  done: Record<string, boolean>;
  hideAr: boolean;
  onToggle: (id: string) => void;
}) {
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

  if (block.type === "quiz") {
    return <Quiz title={block.title} intro={block.intro} items={block.items} hideAr={hideAr} />;
  }

  if (block.type === "callout") {
    const tone = block.tone ?? "rule";
    const styles =
      tone === "tip"
        ? "border-a1/30 bg-a1/8 [&_.t]:text-terra"
        : tone === "warn"
          ? "border-terra/35 bg-terra-soft [&_.t]:text-terra"
          : "border-a2/30 bg-a2/8 [&_.t]:text-a2";
    const icon = tone === "tip" ? "💡" : tone === "warn" ? "⚠️" : "📌";
    return (
      <aside className={`rounded-2xl border px-5 py-4 ${styles}`}>
        <p className="t flex items-center gap-2 font-bold">
          <span aria-hidden>{icon}</span>
          <Mixed text={block.title} />
        </p>
        <p className="mt-1.5 leading-relaxed">
          <Mixed text={block.text} />
        </p>
      </aside>
    );
  }

  if (block.type === "list") {
    return (
      <ul className="flex flex-col gap-2.5">
        {block.items.map((item) => (
          <li key={item} className="relative rounded-xl bg-sheet/60 py-1 ps-5 leading-relaxed">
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
      <ul className="overflow-hidden rounded-2xl border border-line bg-sheet shadow-sm">
        {block.items.map((item) => (
          <li
            key={item.es}
            className="grid gap-1 border-b border-line px-4 py-3 last:border-b-0 sm:grid-cols-2 sm:items-baseline sm:gap-6"
          >
            <span dir="ltr" className="text-start font-latin-display text-xl leading-snug italic">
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
    );
  }

  if (block.type === "table") {
    return (
      <figure className="overflow-x-auto rounded-2xl border border-line bg-sheet shadow-sm">
        {block.caption ? (
          <figcaption className="border-b border-line bg-paper/60 px-4 py-2.5 text-sm font-semibold text-muted">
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
                className="border-b border-line last:border-b-0 even:bg-paper/40"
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
            className="rounded-2xl border border-line bg-sheet px-4 py-3 shadow-sm"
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
      <figure className="overflow-hidden rounded-2xl border border-line bg-sheet shadow-sm">
        {block.caption ? (
          <figcaption className="border-b border-line bg-paper/60 px-4 py-2.5 font-display text-lg font-bold">
            {block.caption}
          </figcaption>
        ) : null}
        <ul>
          {block.items.map((item) => (
            <li
              key={item.es}
              className="grid gap-1 border-b border-line px-4 py-2.5 last:border-b-0 sm:grid-cols-2 sm:items-baseline sm:gap-6"
            >
              <span dir="ltr" className="text-start font-latin font-semibold">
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
      <section className="overflow-hidden rounded-2xl border border-line bg-sheet shadow-sm">
        <h3 className="border-b border-line bg-paper/60 px-4 py-3 font-display text-xl font-bold">
          {block.title}
        </h3>
        <ul className="flex flex-col gap-3 p-4">
          {block.lines.map((line, i) => {
            const me = line.who === "Hamza";
            return (
              <li
                key={`${line.who}-${i}`}
                className={`max-w-[92%] rounded-2xl px-4 py-2.5 ${
                  me ? "self-end bg-terra-soft" : "self-start bg-paper"
                }`}
              >
                <p className="font-latin text-xs font-bold text-terra">{line.who}</p>
                <p dir="ltr" className="text-start font-latin-display text-lg leading-snug italic">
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
      <article className="rounded-2xl border border-line bg-sheet px-5 py-5 shadow-sm">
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
                    : "border-line bg-paper text-transparent"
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
