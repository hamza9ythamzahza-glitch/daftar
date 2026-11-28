import type { Block, Example, QuizItem } from "../notes";

export type Level = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";

export const LEVELS: Level[] = ["A1", "A2", "B1", "B2", "C1", "C2"];

/** [Spanish, Arabic meaning, optional note]. Pronunciation is derived from the spelling. */
export type VocabRow = [es: string, ar: string, note?: string, pron?: string];

export type VocabGroup = { title: string; rows: VocabRow[] };

export type Mistake = { wrong: string; right: string; why: string };

export type DialogueLine = { who: string; es: string; ar: string };

export type Exercise = { title: string; intro?: string; items: QuizItem[] };

export type Unit = {
  id: string;
  level: Level;
  /** Spanish title, shown LTR. */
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
};
