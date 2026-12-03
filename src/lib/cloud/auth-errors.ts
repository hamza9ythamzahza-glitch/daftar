/**
 * Map Supabase Auth errors (and fetch/timeouts around them) to short Arabic
 * messages for the account form. Never includes raw server text.
 */

export type AuthKind = "signin" | "signup" | "forgot";

export type AuthIssue = {
  message?: string;
  status?: number;
  code?: string;
  name?: string;
};

function textOf(err: AuthIssue | null | undefined): string {
  return (err?.message ?? "").toLowerCase();
}

function codeOf(err: AuthIssue | null | undefined): string {
  return (err?.code ?? "").toLowerCase();
}

/** True when the confirmation/reset email timed out (typically SMTP hanging). */
export function isAuthTimeout(err: AuthIssue | null | undefined): boolean {
  const status = err?.status;
  const code = codeOf(err);
  const m = textOf(err);
  const name = (err?.name ?? "").toLowerCase();
  return (
    status === 504 ||
    status === 408 ||
    code === "request_timeout" ||
    name.includes("retryable") ||
    m.includes("timeout") ||
    m.includes("timed out") ||
    m.includes("deadline") ||
    m.includes("504") ||
    m.includes("error sending confirmation email") ||
    m.includes("error sending")
  );
}

export function friendlyAuthMessage(
  err: AuthIssue | null | undefined,
  kind: AuthKind = "signin",
): string {
  const status = err?.status;
  const code = codeOf(err);
  const m = textOf(err);

  if (
    status === 429 ||
    code.includes("rate_limit") ||
    m.includes("rate limit") ||
    m.includes("too many")
  )
    return "محاولات كثيرة. انتظر قليلًا ثم أعد المحاولة.";

  if (
    code === "email_exists" ||
    code === "user_already_exists" ||
    m.includes("already registered") ||
    m.includes("already been registered") ||
    m.includes("user already exists")
  )
    return "هذا البريد مسجّل من قبل. سجّل الدخول.";

  if (code === "email_not_confirmed" || m.includes("email not confirmed"))
    return "أكّد بريدك أولًا من الرسالة التي وصلتك.";

  if (
    code === "invalid_credentials" ||
    code === "invalid_grant" ||
    m.includes("invalid login") ||
    m.includes("invalid credentials")
  )
    return "البريد أو كلمة المرور غير صحيحة.";

  if (
    code === "weak_password" ||
    m.includes("password should") ||
    m.includes("password is known") ||
    m.includes("weak password") ||
    (m.includes("password") &&
      (m.includes("short") || m.includes("least") || m.includes("weak") || m.includes("8")))
  )
    return "كلمة المرور ضعيفة: 8 أحرف على الأقل.";

  if (isAuthTimeout(err)) {
    if (kind === "signup") return "تعذّر إرسال رسالة التأكيد الآن. أعد المحاولة بعد قليل.";
    if (kind === "forgot")
      return "تعذّر إرسال رسالة تغيير كلمة المرور الآن. أعد المحاولة بعد قليل.";
    return "تعذّر الاتصال الآن. أعد المحاولة بعد قليل.";
  }

  if (m.includes("fetch") || m.includes("network") || nameOf(err).includes("fetch"))
    return "لا يوجد اتصال بالإنترنت.";

  return "حدث خطأ. أعد المحاولة.";
}

function nameOf(err: AuthIssue | null | undefined): string {
  return (err?.name ?? "").toLowerCase();
}
