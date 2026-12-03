import { useEffect, useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  Check,
  Cloud,
  Eye,
  EyeOff,
  Home,
  ListTree,
  Menu,
  Moon,
  Search,
  Sun,
  UserRound,
  X,
} from "lucide-react";
import { CLOUD_ENABLED } from "@/lib/cloud/config";
import { installGlobalErrorLogging } from "@/lib/cloud/log";
import { startCloud, useCloud } from "@/lib/cloud/sync";
import { groups, groupLang, langMeta, pageById, pages } from "@/lib/curriculum";
import { Flag } from "./flags";
import { useDaftar } from "./store";
import { SearchPalette } from "./search";

export function AppShell({ children }: { children: ReactNode }) {
  const hydrate = useDaftar((s) => s.hydrate);
  const theme = useDaftar((s) => s.theme);
  const setSearchOpen = useDaftar((s) => s.setSearchOpen);
  const [drawer, setDrawer] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    hydrate();
    installGlobalErrorLogging();
    startCloud();
  }, [hydrate]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  useEffect(() => setDrawer(false), [pathname]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null;
      const typing = target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName);
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        setSearchOpen(true);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setSearchOpen]);

  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="sticky top-0 z-30 flex h-16 items-center gap-2 border-b border-white/10 bg-night/92 px-3 text-on-ink backdrop-blur-md lg:hidden">
        <button
          type="button"
          className="grid size-11 place-items-center rounded-xl border border-on-ink/20"
          onClick={() => setDrawer(true)}
          aria-label="فتح الفهرس"
        >
          <Menu className="size-5" />
        </button>
        <Link to="/" className="min-w-0 flex-1 px-1">
          <span className="block font-latin text-lg leading-none font-semibold">Daftar</span>
          <span className="block truncate text-xs text-on-ink/70">
            الإسبانية · الألمانية · الفرنسية · من A1 إلى C2
          </span>
        </Link>
        <button
          type="button"
          className="grid size-11 place-items-center rounded-xl border border-on-ink/20"
          onClick={() => setSearchOpen(true)}
          aria-label="بحث"
        >
          <Search className="size-5" />
        </button>
        {CLOUD_ENABLED ? <AccountLink compact tone="night" /> : null}
        <ThemeButton />
      </header>

      {drawer ? (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button
            type="button"
            className="anim-fade absolute inset-0 bg-black/50 backdrop-blur-[2px]"
            aria-label="إغلاق الفهرس"
            onClick={() => setDrawer(false)}
          />
          <div className="anim-drawer absolute inset-y-0 right-0 flex w-[min(100%,21rem)] flex-col bg-night text-on-ink shadow-2xl">
            <div className="flex items-center justify-between px-4 py-3">
              <p className="font-display text-xl">الفهرس</p>
              <button
                type="button"
                className="grid size-11 place-items-center"
                onClick={() => setDrawer(false)}
                aria-label="إغلاق"
              >
                <X className="size-5" />
              </button>
            </div>
            <Progress />
            <SideNav />
            {CLOUD_ENABLED ? (
              <div className="px-5 py-4">
                <AccountLink wide tone="night" />
              </div>
            ) : null}
          </div>
        </div>
      ) : null}

      <div className="lg:grid lg:grid-cols-[19rem_minmax(0,1fr)]">
        <aside className="sticky top-0 hidden h-screen flex-col bg-night text-on-ink lg:flex">
          <Link to="/" className="block px-5 pt-7 pb-4">
            <span className="block font-latin text-xs tracking-[0.2em] text-saffron uppercase">
              Español · Deutsch · Français
            </span>
            <span className="block font-latin text-4xl leading-none font-semibold">Daftar</span>
            <span className="mt-2 block text-sm text-on-ink/70">
              دفتر الإسبانية والألمانية والفرنسية من A1 إلى C2
            </span>
          </Link>
          <div className="px-5 pb-3">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="flex w-full items-center gap-2 rounded-xl border border-on-ink/15 bg-white/5 px-3 py-2 text-sm text-on-ink/70 hover:bg-white/10"
            >
              <Search className="size-4" />
              <span className="flex-1 text-start">ابحث عن كلمة أو درس في اللغات الثلاث</span>
              <kbd className="rounded border border-on-ink/20 px-1.5 font-latin text-[0.7rem]">
                /
              </kbd>
            </button>
          </div>
          <Progress />
          <SideNav />
          <div className="flex gap-2 px-5 py-4">
            <ThemeButton wide />
          </div>
        </aside>

        <main className="mx-auto w-full max-w-3xl px-4 py-6 sm:px-8 sm:py-10">
          <TopBar />
          {/* Re-keyed per route so each page eases in (transform/opacity only). */}
          <div key={pathname} className="page-enter">
            {children}
          </div>
          <footer className="mt-14 border-t border-line pt-6 pb-6 text-center text-sm text-muted">
            {CLOUD_ENABLED
              ? "تقدّمك محفوظ على هذا الجهاز، ومع حسابك يُزامَن بين أجهزتك."
              : "تقدّمك محفوظ على هذا الجهاز فقط."}{" "}
            · اضغط <kbd className="font-latin">/</kbd> للبحث. ·{" "}
            <Link to="/privacy" className="underline hover:text-terra">
              سياسة الخصوصية
            </Link>
          </footer>
        </main>
      </div>
      <SearchPalette />
    </div>
  );
}

function TopBar() {
  const hideAr = useDaftar((s) => s.hideAr);
  const setHideAr = useDaftar((s) => s.setHideAr);
  const setSearchOpen = useDaftar((s) => s.setSearchOpen);
  return (
    <div className="mb-6 flex flex-wrap items-center gap-2">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-sheet px-3 py-2 text-sm font-semibold shadow-sm hover:border-terra"
        activeProps={{ className: "border-terra text-terra" }}
        activeOptions={{ exact: true }}
      >
        <Home className="size-4" />
        الرئيسية
      </Link>
      <Link
        to="/toc"
        className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-sheet px-3 py-2 text-sm font-semibold shadow-sm hover:border-terra"
        activeProps={{ className: "border-terra text-terra" }}
      >
        <ListTree className="size-4" />
        الفهرس
      </Link>
      <button
        type="button"
        onClick={() => setSearchOpen(true)}
        className="hidden flex-1 items-center gap-2 rounded-xl border border-line bg-sheet px-3 py-2 text-sm text-muted shadow-sm hover:border-terra sm:inline-flex"
      >
        <Search className="size-4" />
        ابحث: ser، gustar، الطقس…
      </button>
      {CLOUD_ENABLED ? <AccountLink /> : null}
      <button
        type="button"
        aria-pressed={hideAr}
        onClick={() => setHideAr(!hideAr)}
        className="ms-auto inline-flex items-center gap-1.5 rounded-xl border border-line bg-sheet px-3 py-2 text-sm font-semibold shadow-sm hover:border-terra sm:ms-0"
        title="أخفِ الترجمة العربية لتختبر نفسك"
      >
        {hideAr ? <Eye className="size-4" /> : <EyeOff className="size-4" />}
        {hideAr ? "إظهار العربية" : "إخفاء العربية"}
      </button>
    </div>
  );
}

function AccountLink({
  compact,
  wide,
  tone = "sheet",
}: {
  compact?: boolean;
  wide?: boolean;
  tone?: "sheet" | "night";
}) {
  const session = useCloud((s) => s.session);
  const label = session ? "حسابي" : "دخول";
  const night = tone === "night";
  return (
    <Link
      to="/account"
      aria-label={label}
      title={label}
      className={
        compact
          ? `grid size-11 place-items-center rounded-xl border ${
              night
                ? "border-on-ink/20 text-on-ink/85 hover:bg-white/8"
                : "border-line bg-sheet shadow-sm hover:border-terra"
            }`
          : `inline-flex items-center justify-center gap-1.5 rounded-xl border text-sm font-semibold ${
              wide ? "w-full min-h-11 px-3" : "px-3 py-2"
            } ${
              night
                ? "border-on-ink/20 text-on-ink/85 hover:bg-white/8"
                : "border-line bg-sheet shadow-sm hover:border-terra"
            }`
      }
      activeProps={
        night
          ? { className: "bg-terra text-on-terra border-terra hover:bg-terra" }
          : { className: "border-terra text-terra" }
      }
      data-testid="account-link"
    >
      {session ? <Cloud className="size-4" /> : <UserRound className="size-4" />}
      {compact ? null : label}
    </Link>
  );
}

function Progress() {
  const done = useDaftar((s) => s.done);
  const solved = pages.filter((p) => done[p.id]).length;
  const percent = Math.round((solved / pages.length) * 100);
  return (
    <div className="mx-5 mb-4 rounded-xl bg-white/6 px-4 py-3">
      <div className="flex items-baseline justify-between text-sm">
        <span className="text-on-ink/70">الدروس المنجزة</span>
        <span className="font-latin text-on-ink/90 tabular-nums">
          {solved}/{pages.length}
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
          className="bar-fill h-full rounded-full bg-saffron transition-[width] duration-700"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}

function SideNav() {
  const done = useDaftar((s) => s.done);
  return (
    <nav className="flex flex-1 flex-col gap-5 overflow-y-auto px-3 pb-6" aria-label="الدروس">
      {groups.map((group, i) => (
        <div key={group.id}>
          {groupLang(group) !== (i > 0 ? groupLang(groups[i - 1]!) : undefined) ? (
            <p className="flex items-center gap-2 px-3 pt-1 pb-2 text-sm font-semibold text-on-ink/80">
              <Flag lang={groupLang(group)} title={langMeta(groupLang(group)).name} />
              {langMeta(groupLang(group)).nameAr}
            </p>
          ) : null}
          <p className="px-3 pb-1.5 text-xs font-semibold tracking-wide text-on-ink/45">
            {group.label}
          </p>
          <div className="flex flex-col gap-0.5">
            {group.ids.map((id) => {
              const page = pageById.get(id);
              if (!page) return null;
              return (
                <Link
                  key={id}
                  to="/u/$id"
                  params={{ id }}
                  className="flex min-h-10 items-center gap-2.5 rounded-xl px-3 text-start text-[0.95rem] text-on-ink/85 transition-colors hover:bg-white/8"
                  activeProps={{ className: "bg-terra text-on-terra hover:bg-terra" }}
                >
                  {page.kind === "unit" ? (
                    <span className="w-5 shrink-0 font-latin text-xs opacity-60 tabular-nums">
                      {page.num}
                    </span>
                  ) : (
                    <span className="w-5 shrink-0 text-center text-xs opacity-50">·</span>
                  )}
                  <span className="flex-1 leading-snug">{page.title}</span>
                  {done[id] ? (
                    <Check className="size-4 shrink-0 text-saffron" aria-label="منجز" />
                  ) : null}
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );
}

function ThemeButton({ wide }: { wide?: boolean }) {
  const theme = useDaftar((s) => s.theme);
  const toggle = useDaftar((s) => s.toggleTheme);
  const label = theme === "dark" ? "الوضع الفاتح" : "الوضع الداكن";
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-on-ink/20 text-sm text-on-ink/85 hover:bg-white/8 ${
        wide ? "w-full px-3" : "size-11"
      }`}
    >
      {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
      {wide ? label : null}
    </button>
  );
}
