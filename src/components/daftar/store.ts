import { create } from "zustand";

export type Theme = "light" | "dark";

const KEYS = {
  checks: "daftar-checks-v1",
  done: "daftar-done-v1",
  hide: "daftar-hide-ar",
  theme: "daftar-theme",
  last: "daftar-last",
  /** per-item change times, used to merge progress with the account (sync) */
  times: "daftar-sync-times-v1",
} as const;

type Times = { checks: Record<string, number>; done: Record<string, number> };

function readTimes(): Times {
  try {
    const raw = localStorage.getItem(KEYS.times);
    const t = raw ? (JSON.parse(raw) as Partial<Times>) : {};
    return { checks: t.checks ?? {}, done: t.done ?? {} };
  } catch {
    return { checks: {}, done: {} };
  }
}

type State = {
  ready: boolean;
  checks: Record<string, boolean>;
  done: Record<string, boolean>;
  checksT: Record<string, number>;
  doneT: Record<string, number>;
  hideAr: boolean;
  theme: Theme;
  last: string | null;
  searchOpen: boolean;
  hydrate: () => void;
  toggleCheck: (id: string) => void;
  toggleDone: (id: string) => void;
  setHideAr: (v: boolean) => void;
  toggleTheme: () => void;
  visit: (id: string) => void;
  setSearchOpen: (v: boolean) => void;
  /** Replace progress with a merged copy (from cloud sync). */
  applyProgress: (p: {
    checks: Record<string, boolean>;
    checksT: Record<string, number>;
    done: Record<string, boolean>;
    doneT: Record<string, number>;
  }) => void;
  /** Wipe lesson progress on this device (theme / hide-Arabic stay). */
  clearProgress: () => void;
};

function readJson(key: string): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
  } catch {
    return {};
  }
}

function save(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* storage full or blocked */
  }
}

export const useDaftar = create<State>((set, get) => ({
  ready: false,
  checks: {},
  done: {},
  checksT: {},
  doneT: {},
  hideAr: false,
  theme: "light",
  last: null,
  searchOpen: false,
  hydrate: () => {
    if (get().ready) return;
    let theme: Theme = "light";
    let hideAr = false;
    let last: string | null = null;
    try {
      const t = localStorage.getItem(KEYS.theme);
      if (t === "dark" || t === "light") theme = t;
      hideAr = localStorage.getItem(KEYS.hide) === "1";
      last = localStorage.getItem(KEYS.last);
    } catch {
      /* ignore */
    }
    const times = readTimes();
    set({
      ready: true,
      checks: readJson(KEYS.checks),
      done: readJson(KEYS.done),
      checksT: times.checks,
      doneT: times.done,
      theme,
      hideAr,
      last,
    });
  },
  toggleCheck: (id) => {
    const checks = { ...get().checks, [id]: !get().checks[id] };
    const checksT = { ...get().checksT, [id]: Date.now() };
    set({ checks, checksT });
    save(KEYS.checks, JSON.stringify(checks));
    save(KEYS.times, JSON.stringify({ checks: checksT, done: get().doneT }));
  },
  toggleDone: (id) => {
    const done = { ...get().done, [id]: !get().done[id] };
    const doneT = { ...get().doneT, [id]: Date.now() };
    set({ done, doneT });
    save(KEYS.done, JSON.stringify(done));
    save(KEYS.times, JSON.stringify({ checks: get().checksT, done: doneT }));
  },
  applyProgress: ({ checks, checksT, done, doneT }) => {
    set({ checks, checksT, done, doneT });
    save(KEYS.checks, JSON.stringify(checks));
    save(KEYS.done, JSON.stringify(done));
    save(KEYS.times, JSON.stringify({ checks: checksT, done: doneT }));
  },
  clearProgress: () => {
    set({ checks: {}, checksT: {}, done: {}, doneT: {}, last: null });
    save(KEYS.checks, "{}");
    save(KEYS.done, "{}");
    save(KEYS.times, JSON.stringify({ checks: {}, done: {} }));
    try {
      localStorage.removeItem(KEYS.last);
    } catch {
      /* ignore */
    }
  },
  setHideAr: (hideAr) => {
    set({ hideAr });
    save(KEYS.hide, hideAr ? "1" : "0");
  },
  toggleTheme: () => {
    const theme: Theme = get().theme === "dark" ? "light" : "dark";
    set({ theme });
    save(KEYS.theme, theme);
  },
  visit: (id) => {
    if (get().last === id) return;
    set({ last: id });
    save(KEYS.last, id);
  },
  setSearchOpen: (searchOpen) => set({ searchOpen }),
}));
