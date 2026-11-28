import { test } from "node:test";
import assert from "node:assert/strict";
import { fromEntries, mergeEntries, sameEntries, sanitize, toEntries } from "./merge.ts";

test("union: legacy local checks and server checks are both kept", () => {
  const local = toEntries({ a: true, b: true }, {});
  const remote = { c: { v: true, t: 100 } };
  const m = mergeEntries(local, remote);
  assert.deepEqual(fromEntries(m).values, { a: true, b: true, c: true });
});

test("newest change wins (an uncheck on another device)", () => {
  const local = { a: { v: true, t: 100 } };
  const remote = { a: { v: false, t: 200 } };
  assert.equal(mergeEntries(local, remote).a.v, false);
  assert.equal(mergeEntries(remote, local).a.v, false);
});

test("newer local check beats older server uncheck", () => {
  const m = mergeEntries({ a: { v: true, t: 300 } }, { a: { v: false, t: 200 } });
  assert.deepEqual(m.a, { v: true, t: 300 });
});

test("tie keeps true (never lose progress)", () => {
  const m = mergeEntries({ a: { v: false, t: 0 } }, { a: { v: true, t: 0 } });
  assert.equal(m.a.v, true);
});

test("legacy untimestamped true loses to a timestamped server uncheck", () => {
  const m = mergeEntries(toEntries({ a: true }, {}), { a: { v: false, t: 5 } });
  assert.equal(m.a.v, false);
});

test("merge is commutative and idempotent", () => {
  const a = { x: { v: true, t: 1 }, y: { v: false, t: 9 } };
  const b = { x: { v: false, t: 4 }, z: { v: true, t: 2 } };
  const ab = mergeEntries(a, b);
  assert.ok(sameEntries(ab, mergeEntries(b, a)));
  assert.ok(sameEntries(ab, mergeEntries(ab, b)));
});

test("sanitize drops malformed server data", () => {
  const s = sanitize({
    ok: { v: true, t: 1 },
    bad: { v: "yes", t: 1 },
    n: null,
    "": { v: true, t: 1 },
  });
  assert.deepEqual(Object.keys(s), ["ok"]);
  assert.deepEqual(sanitize([1, 2]), {});
  assert.deepEqual(sanitize(null), {});
});

test("fromEntries round-trips values and times", () => {
  const { values, times } = fromEntries({ a: { v: true, t: 3 }, b: { v: false, t: 4 } });
  assert.deepEqual(values, { a: true });
  assert.deepEqual(times, { a: 3, b: 4 });
  assert.ok(sameEntries(toEntries(values, times), { a: { v: true, t: 3 }, b: { v: false, t: 4 } }));
});
