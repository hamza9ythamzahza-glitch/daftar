import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { friendlyAuthMessage, isAuthTimeout } from "./auth-errors.ts";

const SIGNUP_TIMEOUT = "تعذّر إرسال رسالة التأكيد الآن. أعد المحاولة بعد قليل.";
const SIGNIN_TIMEOUT = "تعذّر الاتصال الآن. أعد المحاولة بعد قليل.";
const FORGOT_TIMEOUT = "تعذّر إرسال رسالة تغيير كلمة المرور الآن. أعد المحاولة بعد قليل.";

describe("friendlyAuthMessage", () => {
  it("maps 504 and request timeout on signup to a clear confirmation-email message", () => {
    assert.equal(
      friendlyAuthMessage({ status: 504, code: "request_timeout" }, "signup"),
      SIGNUP_TIMEOUT,
    );
    assert.equal(
      friendlyAuthMessage({ status: 504, message: "context deadline exceeded" }, "signup"),
      SIGNUP_TIMEOUT,
    );
    assert.equal(
      friendlyAuthMessage({ message: "Error sending confirmation email" }, "signup"),
      SIGNUP_TIMEOUT,
    );
    assert.equal(isAuthTimeout({ status: 504, code: "request_timeout" }), true);
  });

  it("maps the same timeout on login and password reset without claiming an account was created", () => {
    assert.equal(friendlyAuthMessage({ status: 504 }, "signin"), SIGNIN_TIMEOUT);
    assert.equal(
      friendlyAuthMessage({ status: 408, message: "timed out" }, "forgot"),
      FORGOT_TIMEOUT,
    );
  });

  it("maps already-registered and unconfirmed emails", () => {
    assert.equal(
      friendlyAuthMessage({ code: "email_exists", message: "User already registered" }, "signup"),
      "هذا البريد مسجّل من قبل. سجّل الدخول.",
    );
    assert.equal(
      friendlyAuthMessage(
        { code: "email_not_confirmed", message: "Email not confirmed" },
        "signin",
      ),
      "أكّد بريدك أولًا من الرسالة التي وصلتك.",
    );
  });

  it("maps invalid credentials, weak passwords, and rate limits", () => {
    assert.equal(
      friendlyAuthMessage(
        { code: "invalid_credentials", message: "Invalid login credentials" },
        "signin",
      ),
      "البريد أو كلمة المرور غير صحيحة.",
    );
    assert.equal(
      friendlyAuthMessage(
        { code: "weak_password", message: "Password should be at least 8 characters" },
        "signup",
      ),
      "كلمة المرور ضعيفة: 8 أحرف على الأقل.",
    );
    assert.equal(
      friendlyAuthMessage({ status: 429, message: "email rate limit exceeded" }, "signup"),
      "محاولات كثيرة. انتظر قليلًا ثم أعد المحاولة.",
    );
  });

  it("does not treat a generic password typo in some other message as a weak-password error", () => {
    assert.equal(
      friendlyAuthMessage(
        { message: "Something about password reset failed unexpectedly" },
        "forgot",
      ),
      "حدث خطأ. أعد المحاولة.",
    );
  });
});
