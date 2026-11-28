/**
 * Progress merge rules (pure, unit-tested in merge.test.ts).
 *
 * Every item (a lesson check or a finished unit) is stored as
 * `{ v: boolean, t: epoch-ms of the last change }`. Merging two copies keeps,
 * per item, the most recent change ("newest wins"). Items that were never
 * timestamped (progress saved before accounts existed) count as t = 0, and on
 * a tie a `true` wins, so old progress is never lost (union of checks).
 */
export type Entry = { v: boolean; t: number };
export type Entries = Record<string, Entry>;

const MAX_ID = 120;
const MAX_ITEMS = 5000;

function isEntry(x: unknown): x is Entry {
  return (
    typeof x === "object" &&
    x !== null &&
    typeof (x as Entry).v === "boolean" &&
    typeof (x as Entry).t === "number" &&
    Number.isFinite((x as Entry).t)
  );
}

/** Drops malformed items from untrusted data (server or storage). */
export function sanitize(input: unknown): Entries {
  const out: Entries = {};
  if (typeof input !== "object" || input === null || Array.isArray(input)) return out;
  let n = 0;
  for (const [id, e] of Object.entries(input as Record<string, unknown>)) {
    if (n >= MAX_ITEMS) break;
    if (id.length === 0 || id.length > MAX_ID || !isEntry(e)) continue;
    out[id] = { v: e.v, t: Math.max(0, e.t) };
    n++;
  }
  return out;
}

/** Local store shape (values + per-item change times) → entries. */
export function toEntries(values: Record<string, boolean>, times: Record<string, number>): Entries {
  const out: Entries = {};
  for (const id of new Set([...Object.keys(values), ...Object.keys(times)])) {
    out[id] = { v: values[id] === true, t: times[id] ?? 0 };
  }
  return out;
}

export function fromEntries(entries: Entries): {
  values: Record<string, boolean>;
  times: Record<string, number>;
} {
  const values: Record<string, boolean> = {};
  const times: Record<string, number> = {};
  for (const [id, e] of Object.entries(entries)) {
    if (e.v) values[id] = true;
    if (e.t > 0) times[id] = e.t;
  }
  return { values, times };
}

export function mergeEntries(a: Entries, b: Entries): Entries {
  const out: Entries = {};
  for (const id of new Set([...Object.keys(a), ...Object.keys(b)])) {
    const x = a[id];
    const y = b[id];
    if (!x) out[id] = y!;
    else if (!y) out[id] = x;
    else if (x.t > y.t) out[id] = x;
    else if (y.t > x.t) out[id] = y;
    else out[id] = { v: x.v || y.v, t: x.t };
  }
  return out;
}

/** True when both copies hold the same values and times. */
export function sameEntries(a: Entries, b: Entries): boolean {
  const ka = Object.keys(a);
  if (ka.length !== Object.keys(b).length) return false;
  return ka.every((id) => b[id] && b[id].v === a[id].v && b[id].t === a[id].t);
}
