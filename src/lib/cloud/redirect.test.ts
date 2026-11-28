import { test } from "node:test";
import assert from "node:assert/strict";
import { emailRedirectUrl } from "./redirect.ts";

const PROD = "https://daftar-psi-six.vercel.app/account";

test("apps and local origins always use the production site", () => {
  for (const o of [
    "https://localhost",
    "http://localhost",
    "http://localhost:8080",
    "https://127.0.0.1",
    "capacitor://localhost",
    "app://daftar",
    "file://",
    "not-a-url",
  ]) {
    assert.equal(emailRedirectUrl(o), PROD, o);
  }
});

test("production and Daftar previews keep their own origin", () => {
  assert.equal(emailRedirectUrl("https://daftar-psi-six.vercel.app"), PROD);
  assert.equal(
    emailRedirectUrl("https://daftar-ory5nbfrj-hamza9ythamzahza-7329s-projects.vercel.app"),
    "https://daftar-ory5nbfrj-hamza9ythamzahza-7329s-projects.vercel.app/account",
  );
});

test("foreign or insecure hosts fall back to production", () => {
  assert.equal(emailRedirectUrl("https://evil.com"), PROD);
  assert.equal(emailRedirectUrl("https://evil.vercel.app"), PROD);
  assert.equal(emailRedirectUrl("http://daftar-psi-six.vercel.app"), PROD);
});
