import { test } from "node:test";
import assert from "node:assert/strict";
import { progressAfterSignIn, signInStrategy } from "./ownership.ts";

const local = { a: { v: true, t: 10 }, onlyLocal: { v: true, t: 1 } };
const remote = { a: { v: false, t: 20 }, onlyRemote: { v: true, t: 2 } };

test("anonymous local progress merges with the first account", () => {
  assert.equal(signInStrategy(null, "user-a"), "merge");
  assert.equal(signInStrategy("", "user-a"), "merge");
  const m = progressAfterSignIn({ lastUserId: null, incomingUserId: "user-a", local, remote });
  assert.equal(m.onlyLocal.v, true);
  assert.equal(m.onlyRemote.v, true);
  assert.equal(m.a.v, false); // newer remote uncheck wins
});

test("the same user signs back in: merge (newest wins)", () => {
  assert.equal(signInStrategy("user-a", "user-a"), "merge");
  const m = progressAfterSignIn({ lastUserId: "user-a", incomingUserId: "user-a", local, remote });
  assert.equal(m.onlyLocal.v, true);
  assert.equal(m.a.v, false);
});

test("a different account does not inherit the previous account's local progress", () => {
  assert.equal(signInStrategy("user-a", "user-b"), "replace-remote");
  const m = progressAfterSignIn({ lastUserId: "user-a", incomingUserId: "user-b", local, remote });
  assert.deepEqual(m, remote);
  assert.equal("onlyLocal" in m, false);
});
