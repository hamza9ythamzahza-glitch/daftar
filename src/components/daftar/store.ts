import { create } from "zustand";

export type Theme = "light" | "dark";

const KEYS = {
  checks: "daftar-checks-v1",
  done: "daftar-done-v1",
  hide: "daftar-hide-ar",
  theme: "daftar-theme",
  last: "daftar-last",
} as const;

type State = {
  ready: boolean;
  checks: Record<string, boolean>;
  done: Record<string, boolean>;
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
    set({
      ready: true,
      checks: readJson(KEYS.checks),
      done: readJson(KEYS.done),
      theme,
      hideAr,
      last,
    });
  },
  toggleCheck: (id) => {
    const checks = { ...get().checks, [id]: !get().checks[id] };
    set({ checks });
    save(KEYS.checks, JSON.stringify(checks));
  },
  toggleDone: (id) => {
    const done = { ...get().done, [id]: !get().done[id] };
    set({ done });
    save(KEYS.done, JSON.stringify(done));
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
