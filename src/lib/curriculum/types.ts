import type { Block, Example, QuizItem } from "../notes";

export type Level = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";

export const LEVELS: Level[] = ["A1", "A2", "B1", "B2", "C1", "C2"];

export type Lang = "es" | "de" | "fr";

export const LANGS: { id: Lang; name: string; nameAr: string; adjectiveAr: string }[] = [
  { id: "es", name: "Español", nameAr: "الإسبانية", adjectiveAr: "الإسبانية" },
  { id: "de", name: "Deutsch", nameAr: "الألمانية", adjectiveAr: "الألمانية" },
  { id: "fr", name: "Français", nameAr: "الفرنسية", adjectiveAr: "الفرنسية" },
];

export function langMeta(lang: Lang = "es") {
  return LANGS.find((l) => l.id === lang) ?? LANGS[0];
}

/** [target-language form, Arabic meaning, optional note, optional Arabic-letter pronunciation]. */
export type VocabRow = [term: string, ar: string, note?: string, pron?: string];

export type VocabGroup = { title: string; rows: VocabRow[] };

export type Mistake = { wrong: string; right: string; why: string };

export type DialogueLine = { who: string; es: string; ar: string };

export type Exercise = { title: string; intro?: string; items: QuizItem[] };

export type Unit = {
  id: string;
  level: Level;
  /** Title in the language being taught, shown LTR. */
  es: string;
  /** Arabic title. */
  title: string;
  lede: string;
  objectives: string[];
  vocab: VocabGroup[];
  grammar: Block[];
  examples: Example[];
  mistakes: Mistake[];
  dialogue?: { title: string; lines: DialogueLine[] };
  exercises: Exercise[];
  summary: string[];
  /** Defaults to Spanish so existing units keep their IDs and shape. */
  lang?: Lang;
};

export function unitLang(unit: { lang?: Lang }): Lang {
  return unit.lang ?? "es";
}
