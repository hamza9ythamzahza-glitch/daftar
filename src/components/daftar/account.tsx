import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { CloudOff, LogOut, RefreshCw, ShieldCheck, Trash2, UserRound } from "lucide-react";
import { CLOUD_ENABLED } from "@/lib/cloud/config";
import { emailRedirectUrl } from "@/lib/cloud/redirect";
import { writeLastUserId } from "@/lib/cloud/ownership";
import { getSupabase } from "@/lib/cloud/supabase";
import { startCloud, syncNow, useCloud, type SyncStatus } from "@/lib/cloud/sync";
import { logError } from "@/lib/cloud/log";
import { useDaftar } from "./store";

type Mode = "signin" | "signup" | "forgot";

const input =
  "w-full rounded-xl border border-line bg-sheet px-3 py-2.5 font-latin text-base outline-none focus:border-terra";
const primary =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-terra px-4 font-semibold text-on-terra disabled:opacity-60";
const secondary =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-line bg-sheet px-4 font-semibold hover:border-terra disabled:opacity-60";

const STATUS: Record<SyncStatus, string> = {
  off: "المزامنة غير مفعّلة",
  idle: "في الانتظار",
  syncing: "جارٍ المزامنة…",
  ok: "تمت المزامنة",
  offline: "بدون إنترنت: سيُزامَن تقدّمك عند الاتصال",
  error: "تعذّرت المزامنة، سنحاول لاحقًا",
};

/** Where email links (confirmation, password reset) send the user back to. */
function redirectUrl() {
  return emailRedirectUrl(window.location.origin);
}

/** Arabic text for common auth errors (never shows raw server details). */
function friendly(err: { message?: string; status?: number } | null | undefined): string {
  const m = (err?.message ?? "").toLowerCase();
  if (err?.status === 429 || m.includes("rate limit") || m.includes("too many"))
    return "محاولات كثيرة. انتظر قليلًا ثم أعد المحاولة.";
  if (m.includes("invalid login")) return "البريد أو كلمة المرور غير صحيحة.";
  if (m.includes("email not confirmed")) return "أكّد بريدك أولًا من الرسالة التي وصلتك.";
  if (m.includes("already registered") || m.includes("already been registered"))
    return "هذا البريد مسجّل من قبل. سجّل الدخول.";
  if (m.includes("password")) return "كلمة المرور ضعيفة: 8 أحرف على الأقل.";
  if (m.includes("fetch") || m.includes("network")) return "لا يوجد اتصال بالإنترنت.";
  return "حدث خطأ. أعد المحاولة.";
}

function Card({ children }: { children: ReactNode }) {
  return (
    <section className="rounded-2xl border border-line bg-sheet p-5 shadow-sm sm:p-6">
      {children}
    </section>
  );
}

export function AccountView() {
  const session = useCloud((s) => s.session);
  const recovery = useCloud((s) => s.recovery);
  useEffect(() => startCloud(), []);

  return (
    <div className="flex flex-col gap-6">
      <header>
        <h1 className="font-display text-3xl font-bold">حسابي</h1>
        <p className="mt-2 leading-relaxed text-muted">
          الحساب اختياري. بدونه يبقى دفترك يعمل كاملًا ويُحفظ تقدّمك على هذا الجهاز. مع الحساب
          يُزامَن تقدّمك بين الموقع وتطبيق الهاتف وتطبيق الحاسوب.
        </p>
      </header>
      {!CLOUD_ENABLED ? (
        <Card>
          <p className="flex items-center gap-2 text-muted">
            <CloudOff className="size-5" /> الحسابات غير متاحة في هذه النسخة.
          </p>
        </Card>
      ) : recovery && session ? (
        <NewPassword />
      ) : session ? (
        <SignedIn email={session.user.email ?? ""} />
      ) : (
        <>
          <SignedOut />
          <LocalProgressOffer />
        </>
      )}
      <p className="text-sm text-muted">
        <ShieldCheck className="me-1 inline size-4" />
        اقرأ{" "}
        <Link to="/privacy" className="font-semibold text-terra underline">
          سياسة الخصوصية
        </Link>{" "}
        لتعرف ما نحفظه وكيف تحذفه.
      </p>
    </div>
  );
}

function SignedOut() {
  const [mode, setMode] = useState<Mode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  async function submit(e: FormEvent) {
    e.preventDefault();
    const sb = getSupabase();
    if (!sb || busy) return;
    setBusy(true);
    setMsg(null);
    try {
      const mail = email.trim();
      if (mode === "signin") {
        const { error } = await sb.auth.signInWithPassword({ email: mail, password });
        if (error) setMsg({ ok: false, text: friendly(error) });
      } else if (mode === "signup") {
        if (password.length < 8) {
          setMsg({ ok: false, text: "كلمة المرور: 8 أحرف على الأقل." });
          return;
        }
        const { data, error } = await sb.auth.signUp({
          email: mail,
          password,
          options: { emailRedirectTo: redirectUrl() },
        });
        if (error) setMsg({ ok: false, text: friendly(error) });
        else if (!data.session)
          setMsg({ ok: true, text: "أرسلنا لك رسالة تأكيد. افتحها ثم عد وسجّل الدخول." });
      } else {
        const { error } = await sb.auth.resetPasswordForEmail(mail, { redirectTo: redirectUrl() });
        if (error) setMsg({ ok: false, text: friendly(error) });
        else setMsg({ ok: true, text: "إذا كان البريد مسجّلًا، ستصلك رسالة لتغيير كلمة المرور." });
      }
    } catch (err) {
      logError("auth", err, { mode });
      setMsg({ ok: false, text: friendly(err as Error) });
    } finally {
      setBusy(false);
    }
  }

  const tabs: [Mode, string][] = [
    ["signin", "تسجيل الدخول"],
    ["signup", "حساب جديد"],
  ];

  return (
    <Card>
      <div className="mb-5 flex gap-2" role="tablist">
        {tabs.map(([m, label]) => (
          <button
            key={m}
            type="button"
            role="tab"
            aria-selected={mode === m}
            onClick={() => {
              setMode(m);
              setMsg(null);
            }}
            className={`flex-1 rounded-xl px-3 py-2 font-semibold ${
              mode === m ? "bg-terra text-on-terra" : "border border-line"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <form onSubmit={submit} className="flex flex-col gap-4" data-testid="auth-form">
        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-semibold">البريد الإلكتروني</span>
          <input
            className={input}
            type="email"
            dir="ltr"
            autoComplete="email"
            required
            maxLength={254}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            name="email"
          />
        </label>
        {mode !== "forgot" ? (
          <label className="flex flex-col gap-1.5">
            <span className="text-sm font-semibold">كلمة المرور</span>
            <input
              className={input}
              type="password"
              dir="ltr"
              autoComplete={mode === "signup" ? "new-password" : "current-password"}
              required
              minLength={mode === "signup" ? 8 : 1}
              maxLength={72}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              name="password"
            />
          </label>
        ) : null}
        {msg ? (
          <p role="status" className={msg.ok ? "text-green-700 dark:text-green-400" : "text-terra"}>
            {msg.text}
          </p>
        ) : null}
        <button type="submit" className={primary} disabled={busy}>
          {busy
            ? "لحظة…"
            : mode === "signin"
              ? "دخول"
              : mode === "signup"
                ? "إنشاء الحساب"
                : "أرسل رابط تغيير كلمة المرور"}
        </button>
        <button
          type="button"
          className="text-sm text-muted underline"
          onClick={() => {
            setMode(mode === "forgot" ? "signin" : "forgot");
            setMsg(null);
          }}
        >
          {mode === "forgot" ? "رجوع لتسجيل الدخول" : "نسيت كلمة المرور؟"}
        </button>
      </form>
    </Card>
  );
}

function clearLocalProgress() {
  useDaftar.getState().clearProgress();
  writeLastUserId(null);
}

function LocalProgressOffer() {
  const ready = useDaftar((s) => s.ready);
  const done = useDaftar((s) => s.done);
  const checks = useDaftar((s) => s.checks);
  const present = ready && (Object.keys(done).length > 0 || Object.keys(checks).length > 0);
  const [cleared, setCleared] = useState(false);
  if (!present || cleared) return null;
  return (
    <Card>
      <p className="leading-relaxed text-muted">
        هذا الجهاز فيه تقدّم محفوظ. عند الدخول بنفس الحساب يُزامَن معه، ولن يُدمَج مع حساب آخر.
      </p>
      <button
        type="button"
        className={`${secondary} mt-3`}
        onClick={() => {
          clearLocalProgress();
          setCleared(true);
        }}
        data-testid="clear-local"
      >
        مسح البيانات المحلية
      </button>
    </Card>
  );
}

function SignedIn({ email }: { email: string }) {
  const status = useCloud((s) => s.status);
  const lastSync = useCloud((s) => s.lastSync);
  const accountSwitch = useCloud((s) => s.accountSwitch);
  const setAccountSwitch = useCloud((s) => s.setAccountSwitch);
  const doneCount = useDaftar((s) => Object.keys(s.done).length);
  const [confirm, setConfirm] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function signOut(clearLocal: boolean) {
    if (clearLocal) clearLocalProgress();
    await getSupabase()?.auth.signOut();
  }

  async function deleteAccount() {
    const sb = getSupabase();
    if (!sb || confirm !== "حذف") return;
    setBusy(true);
    setErr(null);
    try {
      const { error } = await sb.rpc("delete_my_account");
      if (error) throw error;
      writeLastUserId(null);
      await sb.auth.signOut({ scope: "local" });
    } catch (e) {
      logError("delete-account", e);
      setErr("تعذّر حذف الحساب. أعد المحاولة.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <Card>
        <div className="flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-full bg-terra-soft text-terra">
            <UserRound className="size-5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm text-muted">مسجّل باسم</p>
            <p className="truncate font-latin font-semibold" dir="ltr" data-testid="account-email">
              {email}
            </p>
          </div>
        </div>
        <p className="mt-4 text-sm" data-testid="sync-status">
          {STATUS[status]}
          {status === "ok" && lastSync
            ? ` · ${new Date(lastSync).toLocaleTimeString("ar-MA", { hour: "2-digit", minute: "2-digit" })}`
            : ""}
          {" · "}الدروس المنجزة: <span className="font-latin">{doneCount}</span>
        </p>
        {accountSwitch ? (
          <p role="status" className="mt-3 text-sm text-muted">
            تم تحميل تقدّم هذا الحساب. تقدّم حساب سابق على هذا الجهاز لم يُدمَج معه.
            <button
              type="button"
              className="ms-2 underline"
              onClick={() => setAccountSwitch(false)}
            >
              حسناً
            </button>
          </p>
        ) : null}
        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" className={secondary} onClick={() => void syncNow()}>
            <RefreshCw className="size-4" /> زامِن الآن
          </button>
          <button type="button" className={secondary} onClick={() => void signOut(false)}>
            <LogOut className="size-4" /> تسجيل الخروج
          </button>
          <button
            type="button"
            className={secondary}
            onClick={() => void signOut(true)}
            data-testid="signout-clear"
          >
            خروج ومسح البيانات المحلية
          </button>
        </div>
        <p className="mt-3 text-sm text-muted">
          عند الخروج يبقى تقدّمك محفوظًا على هذا الجهاز، إلا إذا اخترت مسحه. لن يُدمَج مع حساب آخر.
        </p>
      </Card>
      <Card>
        <h2 className="flex items-center gap-2 font-display text-xl font-bold text-terra">
          <Trash2 className="size-5" /> حذف الحساب
        </h2>
        <p className="mt-2 leading-relaxed text-muted">
          يحذف حسابك وبريدك وتقدّمك المحفوظ على الخادم نهائيًا. التقدّم المحفوظ على هذا الجهاز يبقى.
          اكتب كلمة <b>حذف</b> للتأكيد.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <input
            className={`${input} max-w-40 font-sans`}
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            aria-label="اكتب حذف للتأكيد"
            name="confirm-delete"
          />
          <button
            type="button"
            className={`${primary} bg-red-700`}
            disabled={confirm !== "حذف" || busy}
            onClick={() => void deleteAccount()}
          >
            {busy ? "لحظة…" : "احذف حسابي"}
          </button>
        </div>
        {err ? <p className="mt-2 text-terra">{err}</p> : null}
      </Card>
    </>
  );
}

function NewPassword() {
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const setRecovery = useCloud((s) => s.setRecovery);

  async function submit(e: FormEvent) {
    e.preventDefault();
    const sb = getSupabase();
    if (!sb) return;
    if (password.length < 8) {
      setMsg({ ok: false, text: "كلمة المرور: 8 أحرف على الأقل." });
      return;
    }
    const { error } = await sb.auth.updateUser({ password });
    if (error) setMsg({ ok: false, text: friendly(error) });
    else {
      setMsg({ ok: true, text: "تم تغيير كلمة المرور." });
      setTimeout(() => setRecovery(false), 1200);
    }
  }

  return (
    <Card>
      <form onSubmit={submit} className="flex flex-col gap-4">
        <h2 className="font-display text-xl font-bold">كلمة مرور جديدة</h2>
        <input
          className={input}
          type="password"
          dir="ltr"
          autoComplete="new-password"
          minLength={8}
          maxLength={72}
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {msg ? <p className={msg.ok ? "text-green-700" : "text-terra"}>{msg.text}</p> : null}
        <button type="submit" className={primary}>
          حفظ
        </button>
      </form>
    </Card>
  );
}
