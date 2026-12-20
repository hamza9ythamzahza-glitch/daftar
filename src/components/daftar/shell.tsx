import { useEffect, useRef, useState, type ReactNode } from "react";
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
import { groups, groupLang, LANGS, langMeta, pageById, pages } from "@/lib/curriculum";
import type { Lang } from "@/lib/curriculum/types";
import { cx } from "@/components/ui/cx";
import { ProgressBar } from "@/components/ui/progress";
import { Segmented } from "@/components/ui/segmented";
import { Flag } from "./flags";
import { useDaftar } from "./store";
import { SearchPalette } from "./search";

/** Language of the page at `pathname`, if it is a lesson page. */
function langOfPath(pathname: string): Lang | undefined {
  const m = /^\/u\/([^/]+)/.exec(pathname);
  if (!m) return undefined;
  return pageById.get(decodeURIComponent(m[1]!))?.lang;
}

export function AppShell({ children }: { children: ReactNode }) {
  const hydrate = useDaftar((s) => s.hydrate);
  const theme = useDaftar((s) => s.theme);
  const setSearchOpen = useDaftar((s) => s.setSearchOpen);
  const [drawer, setDrawer] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [navLang, setNavLang] = useState<Lang>(() => langOfPath(pathname) ?? "es");

  useEffect(() => {
    hydrate();
    installGlobalErrorLogging();
    startCloud();
  }, [hydrate]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  useEffect(() => {
    setDrawer(false);
    const lang = langOfPath(pathname);
    if (lang) setNavLang(lang);
  }, [pathname]);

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

  useEffect(() => {
    if (!drawer) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDrawer(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [drawer]);

  return (
    <div className="min-h-screen bg-paper text-ink">
      <a
        href="#main"
        className="sr-only z-50 rounded-xl bg-terra px-4 py-2 text-on-terra focus:not-sr-only focus:fixed focus:top-3 focus:start-3"
      >
        تخطَّ إلى المحتوى
      </a>

      <Header onMenu={() => setDrawer(true)} />

      {drawer ? (
        <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal aria-label="الفهرس">
          <button
            type="button"
            className="anim-fade absolute inset-0 bg-black/45 backdrop-blur-[2px]"
            aria-label="إغلاق الفهرس"
            onClick={() => setDrawer(false)}
          />
          <div className="anim-drawer absolute inset-y-0 right-0 flex w-[min(100%,22rem)] flex-col border-s border-line bg-sheet shadow-2xl">
            <div className="flex h-16 shrink-0 items-center justify-between border-b border-line px-4">
              <p className="font-display text-lg font-semibold">الدروس</p>
              <button
                type="button"
                className="grid size-10 place-items-center rounded-xl text-muted hover:bg-sunken hover:text-ink"
                onClick={() => setDrawer(false)}
                aria-label="إغلاق"
              >
                <X className="size-5" />
              </button>
            </div>
            <div className="flex gap-2 border-b border-line p-3">
              <DrawerLink to="/" icon={<Home className="size-4" />} label="الرئيسية" exact />
              <DrawerLink to="/toc" icon={<ListTree className="size-4" />} label="الفهرس" />
            </div>
            <SideContent lang={navLang} onLang={setNavLang} />
            {CLOUD_ENABLED ? (
              <div className="border-t border-line p-4">
                <AccountLink wide />
              </div>
            ) : null}
          </div>
        </div>
      ) : null}

      <div className="mx-auto max-w-[90rem] lg:grid lg:grid-cols-[20rem_minmax(0,1fr)]">
        <aside
          aria-label="قائمة الدروس"
          className="sticky top-16 hidden h-[calc(100vh-4rem)] flex-col border-e border-line bg-sheet/60 lg:flex"
        >
          <SideContent lang={navLang} onLang={setNavLang} />
        </aside>

        <div className="min-w-0">
          <main id="main" className="mx-auto w-full max-w-4xl px-4 py-6 sm:px-6 sm:py-8 lg:px-10">
            {/* Re-keyed per route so each page fades in (opacity only). */}
            <div key={pathname} className="page-enter">
              {children}
            </div>
          </main>
          <Footer />
        </div>
      </div>
      <SearchPalette />
    </div>
  );
}

/* ---------------- header ---------------- */

function Header({ onMenu }: { onMenu: () => void }) {
  const setSearchOpen = useDaftar((s) => s.setSearchOpen);
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-sheet/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[90rem] items-center gap-2 px-3 sm:px-4 lg:gap-4 lg:px-6">
        <IconButton label="فتح قائمة الدروس" onClick={onMenu} className="lg:hidden">
          <Menu className="size-5" />
        </IconButton>

        <Link
          to="/"
          className="flex min-w-0 items-center gap-2.5 rounded-xl pe-1"
          aria-label="Daftar — الرئيسية"
        >
          <img
            src="/favicon.svg"
            alt=""
            className="size-8 shrink-0 rounded-lg"
            width={32}
            height={32}
          />
          <span className="min-w-0">
            <span className="block font-latin text-lg leading-none font-bold tracking-tight">
              Daftar
            </span>
            <span className="hidden truncate text-xs text-muted sm:block">
              الإسبانية · الألمانية · الفرنسية
            </span>
          </span>
        </Link>

        <nav aria-label="التنقل الرئيسي" className="ms-2 hidden items-center gap-1 md:flex">
          <NavLink to="/" label="الرئيسية" exact />
          <NavLink to="/toc" label="الفهرس" />
        </nav>

        <div className="flex-1" />

        <button
          type="button"
          onClick={() => setSearchOpen(true)}
          className="hidden h-10 w-64 items-center gap-2 rounded-xl border border-line bg-paper px-3 text-sm text-muted hover:border-line-strong hover:text-ink md:flex xl:w-80"
        >
          <Search className="size-4 shrink-0" />
          <span className="flex-1 truncate text-start">ابحث عن كلمة أو درس…</span>
          <kbd className="rounded-md border border-line bg-sheet px-1.5 font-latin text-[0.7rem]">
            /
          </kbd>
        </button>
        <IconButton label="بحث" onClick={() => setSearchOpen(true)} className="md:hidden">
          <Search className="size-5" />
        </IconButton>

        <HideArabicToggle />
        <ThemeButton />
        {CLOUD_ENABLED ? <AccountLink prominent /> : null}
      </div>
    </header>
  );
}

function NavLink({ to, label, exact }: { to: "/" | "/toc"; label: string; exact?: boolean }) {
  return (
    <Link
      to={to}
      className="rounded-lg px-3 py-2 text-sm font-semibold text-muted hover:bg-sunken hover:text-ink"
      activeProps={{ className: "bg-terra-soft !text-terra" }}
      activeOptions={{ exact }}
    >
      {label}
    </Link>
  );
}

function DrawerLink({
  to,
  icon,
  label,
  exact,
}: {
  to: "/" | "/toc";
  icon: ReactNode;
  label: string;
  exact?: boolean;
}) {
  return (
    <Link
      to={to}
      className="inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-xl border border-line text-sm font-semibold hover:border-terra"
      activeProps={{ className: "border-terra bg-terra-soft text-terra" }}
      activeOptions={{ exact }}
    >
      {icon}
      {label}
    </Link>
  );
}

function IconButton({
  label,
  onClick,
  className,
  pressed,
  children,
}: {
  label: string;
  onClick: () => void;
  className?: string;
  pressed?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      aria-pressed={pressed}
      className={cx(
        "grid size-10 shrink-0 place-items-center rounded-xl text-muted hover:bg-sunken hover:text-ink",
        pressed && "bg-terra-soft text-terra hover:bg-terra-soft hover:text-terra",
        className,
      )}
    >
      {children}
    </button>
  );
}

function HideArabicToggle() {
  const hideAr = useDaftar((s) => s.hideAr);
  const setHideAr = useDaftar((s) => s.setHideAr);
  const label = hideAr ? "إظهار العربية" : "إخفاء العربية";
  return (
    <button
      type="button"
      aria-pressed={hideAr}
      onClick={() => setHideAr(!hideAr)}
      title="أخفِ الترجمة العربية لتختبر نفسك"
      aria-label={label}
      className={cx(
        "inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl px-2.5 text-sm font-semibold xl:px-3",
        hideAr ? "bg-terra-soft text-terra" : "text-muted hover:bg-sunken hover:text-ink",
      )}
    >
      {hideAr ? <Eye className="size-5 xl:size-4" /> : <EyeOff className="size-5 xl:size-4" />}
      <span className="hidden xl:inline">{label}</span>
    </button>
  );
}

function ThemeButton() {
  const theme = useDaftar((s) => s.theme);
  const toggle = useDaftar((s) => s.toggleTheme);
  const label = theme === "dark" ? "الوضع الفاتح" : "الوضع الداكن";
  return (
    <IconButton label={label} onClick={toggle}>
      {theme === "dark" ? <Sun className="size-5" /> : <Moon className="size-5" />}
    </IconButton>
  );
}

function AccountLink({ wide, prominent }: { wide?: boolean; prominent?: boolean }) {
  const session = useCloud((s) => s.session);
  const label = session ? "حسابي" : "دخول";
  return (
    <Link
      to="/account"
      aria-label={label}
      title={label}
      className={cx(
        "inline-flex min-h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl px-3 text-sm font-semibold",
        prominent
          ? "bg-terra text-on-terra shadow-xs hover:bg-terra-strong"
          : "border border-line-strong text-ink hover:border-terra hover:text-terra",
        wide && "w-full min-h-11",
      )}
      activeProps={
        prominent
          ? { className: "ring-2 ring-terra/30" }
          : { className: "border-terra bg-terra-soft text-terra" }
      }
      data-testid={prominent ? "account-link-top" : "account-link"}
    >
      {session ? <Cloud className="size-4 shrink-0" /> : <UserRound className="size-4 shrink-0" />}
      <span className={prominent ? "hidden sm:inline" : undefined}>{label}</span>
    </Link>
  );
}

/* ---------------- sidebar ---------------- */

function SideContent({ lang, onLang }: { lang: Lang; onLang: (l: Lang) => void }) {
  return (
    <>
      <div className="shrink-0 px-4 pt-4 pb-3">
        <Segmented
          label="لغة الدروس"
          value={lang}
          onChange={onLang}
          stretch
          compact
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
      </div>
      <LangProgress lang={lang} />
      <SideNav lang={lang} />
    </>
  );
}

function LangProgress({ lang }: { lang: Lang }) {
  const done = useDaftar((s) => s.done);
  const ready = useDaftar((s) => s.ready);
  const list = pages.filter((p) => p.lang === lang);
  const solved = list.filter((p) => done[p.id]).length;
  return (
    <div className="mx-4 mb-3 shrink-0 rounded-xl border border-line bg-sheet px-3.5 py-3">
      <div className="flex items-baseline justify-between text-sm">
        <span className="text-muted">الدروس المنجزة في {langMeta(lang).nameAr}</span>
        <span className="font-latin font-semibold tabular-nums">
          {ready ? solved : "–"}/{list.length}
        </span>
      </div>
      <ProgressBar
        value={ready ? solved : 0}
        max={list.length}
        className="mt-2"
        label="نسبة الإنجاز"
      />
    </div>
  );
}

function SideNav({ lang }: { lang: Lang }) {
  const done = useDaftar((s) => s.done);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const navRef = useRef<HTMLElement>(null);
  const list = groups.filter((g) => groupLang(g) === lang);

  // Keep the current lesson visible in the (long) list.
  useEffect(() => {
    const active = navRef.current?.querySelector<HTMLElement>('[data-status="active"]');
    active?.scrollIntoView({ block: "nearest" });
  }, [pathname, lang]);

  return (
    <nav
      ref={navRef}
      className="flex flex-1 flex-col gap-4 overflow-y-auto px-3 pb-6"
      aria-label="الدروس"
    >
      {list.map((group) => (
        <div key={group.id}>
          <p className="flex items-center justify-between px-3 pb-1 text-xs font-semibold tracking-wide text-subtle">
            <span>{group.label}</span>
            <span className="font-latin tabular-nums">
              {group.ids.filter((id) => done[id]).length}/{group.ids.length}
            </span>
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
                  className="group flex min-h-9 items-center gap-2.5 rounded-lg px-3 py-1 text-start text-[0.93rem] text-ink/85 hover:bg-sunken hover:text-ink"
                  activeProps={{ className: "!bg-terra-soft !text-terra font-semibold" }}
                >
                  <span className="w-5 shrink-0 text-center font-latin text-xs text-subtle tabular-nums">
                    {page.kind === "unit" ? page.num : "•"}
                  </span>
                  <span className="flex-1 leading-snug">{page.title}</span>
                  {done[id] ? (
                    <Check className="size-4 shrink-0 text-success" aria-label="منجز" />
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

/* ---------------- footer ---------------- */

function Footer() {
  return (
    <footer className="mx-auto w-full max-w-4xl px-4 pb-8 sm:px-6 lg:px-10">
      <div className="flex flex-col gap-3 border-t border-line pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          {CLOUD_ENABLED
            ? "تقدّمك محفوظ على هذا الجهاز، ومع حسابك يُزامَن بين أجهزتك."
            : "تقدّمك محفوظ على هذا الجهاز فقط."}
          <span className="hidden md:inline">
            {" "}
            · اضغط <kbd className="font-latin">/</kbd> للبحث.
          </span>
        </p>
        <nav aria-label="روابط" className="flex gap-4">
          <Link to="/toc" className="hover:text-terra">
            الفهرس
          </Link>
          <Link to="/privacy" className="hover:text-terra">
            سياسة الخصوصية
          </Link>
        </nav>
      </div>
    </footer>
  );
}
