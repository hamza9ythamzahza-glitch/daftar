import { sections as legacySections, type Block, type Section } from "../notes";
import { arabicPron } from "./pron";
import { falseFriends, phrasebook, readings } from "./references";
import { tasrif } from "./tasrif";
import type { Level, Unit } from "./types";
import { unitsA1 } from "./units-a1";
import { unitsA2 } from "./units-a2";
import { unitsB1 } from "./units-b1";
import { unitsB2 } from "./units-b2";
import { unitsC1 } from "./units-c1";
import { unitsC2 } from "./units-c2";
import { reviewB2, reviewC1, reviewC2 } from "./reviews-upper";

export type { Level, Unit } from "./types";
export { LEVELS } from "./types";
export { arabicPron };

export const units: Unit[] = [
  ...unitsA1,
  ...unitsA2,
  ...unitsB1,
  ...unitsB2,
  ...unitsC1,
  ...unitsC2,
];

export type Page =
  | { kind: "unit"; id: string; num: number; unit: Unit; title: string; es: string; group: string }
  | { kind: "guide"; id: string; section: Section; title: string; es: string; group: string };

export type Group = {
  id: string;
  label: string;
  /** Short line for the home page and the table of contents. */
  blurb: string;
  level?: Level;
  ids: string[];
};

const guideById = new Map<string, Section>(
  [...legacySections, reviewB2, reviewC1, reviewC2, tasrif, phrasebook, falseFriends, readings].map(
    (s) => [s.id, s],
  ),
);

export const groups: Group[] = [
  {
    id: "start",
    label: "ابدأ هنا",
    blurb: "الطريق من الصفر إلى C2، والنطق، وبرنامج يومي.",
    ids: ["tariq", "nutq", "program"],
  },
  {
    id: "a1",
    label: "المستوى A1",
    blurb: "التحية، الأرقام، الوقت، العائلة، الوصف، البيت، الطعام، الروتين.",
    level: "A1",
    ids: [...unitsA1.map((u) => u.id), "a1"],
  },
  {
    id: "a2",
    label: "المستوى A2",
    blurb: "التسوق، السفر، الاتجاهات، الطقس، الهوايات، الصحة، الماضي التام.",
    level: "A2",
    ids: [...unitsA2.map((u) => u.id), "a2"],
  },
  {
    id: "b1",
    label: "المستوى B1",
    blurb: "الذكريات، العمل، المستقبل، الرأي، النصائح، الحكايات.",
    level: "B1",
    ids: [...unitsB1.map((u) => u.id), "b1"],
  },
  {
    id: "b2",
    label: "المستوى B2",
    blurb: "subjuntivo بكل استعمالاته، الشرط، المبني للمجهول، أدوات الربط، نقل الكلام.",
    level: "B2",
    ids: [...unitsB2.map((u) => u.id), "b2"],
  },
  {
    id: "c1",
    label: "المستوى C1",
    blurb: "مستويات اللغة، الفروق الدقيقة، التعابير الاصطلاحية، الجمل المركّبة، الكتابة الرسمية.",
    level: "C1",
    ids: [...unitsC1.map((u) => u.id), "c1"],
  },
  {
    id: "c2",
    label: "المستوى C2",
    blurb: "الأساليب الأدبية، لهجات الإسبانية، الأمثال، الدقة في المفردات والقواعد.",
    level: "C2",
    ids: [...unitsC2.map((u) => u.id), "c2"],
  },
  {
    id: "ref",
    label: "المراجع",
    blurb: "جداول التصريف، قائمة الأفعال، العبارات الجاهزة، الكلمات الخادعة.",
    ids: ["tasrif", "af3al", "ibarat", "khada3"],
  },
  {
    id: "practice",
    label: "القراءة والتدريب",
    blurb: "نصوص مع الترجمة، كلمات، جمل، حوارات، وتمارين مراجعة.",
    ids: ["qiraa", "nusus", "kalimat", "jomal", "hiwar", "tamarin"],
  },
  {
    id: "exam",
    label: "الامتحان والمصادر",
    blurb: "اعرف هل أتممت المستوى، وأين تكمل.",
    ids: ["imtihan", "masadir"],
  },
];

/** Short Arabic names and Spanish labels for the guide pages. */
const GUIDE_NAMES: Record<string, [title: string, es: string]> = {
  tariq: ["الطريق من الصفر إلى C2", "El camino"],
  nutq: ["دليل النطق", "Pronunciación"],
  program: ["البرنامج اليومي", "Plan diario"],
  a1: ["خلاصة A1 واختباره", "Repaso del nivel A1"],
  a2: ["خلاصة A2 واختباره", "Repaso del nivel A2"],
  b1: ["خلاصة B1 واختباره", "Repaso del nivel B1"],
  b2: ["خلاصة B2 واختباره", "Repaso del nivel B2"],
  c1: ["خلاصة C1 واختباره", "Repaso del nivel C1"],
  c2: ["خلاصة C2 واختباره", "Repaso del nivel C2"],
  tasrif: ["جداول التصريف", "Conjugación"],
  af3al: ["قائمة الأفعال", "Los verbos más usados"],
  ibarat: ["كتيّب العبارات", "Guía de conversación"],
  khada3: ["كلمات خادعة وعربية الأصل", "Falsos amigos y arabismos"],
  qiraa: ["نصوص مع الترجمة", "Lecturas"],
  nusus: ["نصوص أولى", "Primeros textos"],
  kalimat: ["الكلمات الأساسية", "Vocabulario básico"],
  jomal: ["جمل جاهزة", "Frases útiles"],
  hiwar: ["حوارات", "Diálogos"],
  tamarin: ["تمارين مراجعة", "Ejercicios de repaso"],
  imtihan: ["هل أتممت المستوى؟", "Autoevaluación"],
  masadir: ["المصادر", "Recursos"],
};

function buildPages(): Page[] {
  const out: Page[] = [];
  let num = 0;
  for (const group of groups) {
    for (const id of group.ids) {
      const unit = units.find((u) => u.id === id);
      if (unit) {
        num += 1;
        out.push({ kind: "unit", id, num, unit, title: unit.title, es: unit.es, group: group.id });
        continue;
      }
      const section = guideById.get(id);
      if (!section) throw new Error(`Unknown page id: ${id}`);
      out.push({
        kind: "guide",
        id,
        section,
        title: GUIDE_NAMES[id]?.[0] ?? section.title,
        es: GUIDE_NAMES[id]?.[1] ?? section.kicker,
        group: group.id,
      });
    }
  }
  return out;
}

export const pages: Page[] = buildPages();

export const pageById = new Map(pages.map((p) => [p.id, p]));

export function groupOf(page: Page) {
  return groups.find((g) => g.id === page.group);
}

export function neighbours(id: string) {
  const i = pages.findIndex((p) => p.id === id);
  return { prev: i > 0 ? pages[i - 1] : undefined, next: i >= 0 ? pages[i + 1] : undefined };
}

/** Anchors of a unit page, in display order. */
export function unitAnchors(unit: Unit) {
  return [
    { id: "ahdaf", label: "الأهداف" },
    { id: "mufradat", label: "المفردات" },
    { id: "qawaid", label: "القواعد" },
    { id: "amthila", label: "أمثلة" },
    { id: "akhta", label: "أخطاء شائعة" },
    ...(unit.dialogue ? [{ id: "hiwar", label: "حوار" }] : []),
    { id: "tamarin", label: "تمارين" },
    { id: "khulasa", label: "الخلاصة" },
  ];
}

export function unitStats(unit: Unit) {
  return {
    words: unit.vocab.reduce((n, g) => n + g.rows.length, 0),
    exercises: unit.exercises.reduce((n, e) => n + e.items.length, 0),
    examples: unit.examples.length,
  };
}

function blockStats(blocks: Block[]) {
  let words = 0;
  let exercises = 0;
  for (const b of blocks) {
    if (b.type === "vocab") words += b.rows.length;
    if (b.type === "pairs") words += b.items.length;
    if (b.type === "quiz") exercises += b.items.length;
  }
  return { words, exercises };
}

export function totals() {
  let words = 0;
  let exercises = 0;
  for (const p of pages) {
    const s = p.kind === "unit" ? unitStats(p.unit) : blockStats(p.section.blocks);
    words += s.words;
    exercises += s.exercises;
  }
  return { pages: pages.length, units: units.length, words, exercises };
}

/* ---------------- search ---------------- */

export type SearchHit = {
  pageId: string;
  anchor?: string;
  label: string;
  sub: string;
  kind: "page" | "heading" | "word";
};

type Entry = SearchHit & { hay: string };

export function normalize(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[\u064B-\u0652\u0640]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/[¿?¡!.,;:«»()]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

let index: Entry[] | null = null;

function buildIndex(): Entry[] {
  const out: Entry[] = [];
  const add = (hit: SearchHit, ...text: string[]) =>
    out.push({ ...hit, hay: normalize(text.join(" ")) });
  for (const p of pages) {
    add({ pageId: p.id, label: p.title, sub: p.es, kind: "page" }, p.title, p.es);
    if (p.kind === "unit") {
      const u = p.unit;
      for (const g of u.vocab) {
        for (const [es, ar] of g.rows) {
          add(
            {
              pageId: p.id,
              anchor: "mufradat",
              label: es,
              sub: `${ar} · ${p.title}`,
              kind: "word",
            },
            es,
            ar,
          );
        }
      }
      for (const b of u.grammar) {
        if (b.type === "h") {
          add(
            { pageId: p.id, anchor: "qawaid", label: b.text, sub: p.title, kind: "heading" },
            b.text,
          );
        }
      }
    } else {
      for (const b of p.section.blocks) {
        if (b.type === "h") {
          add({ pageId: p.id, label: b.text, sub: p.title, kind: "heading" }, b.text);
        }
        if (b.type === "vocab") {
          for (const [es, ar] of b.rows) {
            add({ pageId: p.id, label: es, sub: `${ar} · ${p.title}`, kind: "word" }, es, ar);
          }
        }
        if (b.type === "pairs") {
          for (const it of b.items) {
            add(
              { pageId: p.id, label: it.es, sub: `${it.ar} · ${p.title}`, kind: "word" },
              it.es,
              it.ar,
            );
          }
        }
      }
    }
  }
  return out;
}

export function search(query: string, limit = 40): SearchHit[] {
  const q = normalize(query);
  if (!q) return [];
  index ??= buildIndex();
  const scored: { hit: Entry; score: number }[] = [];
  for (const e of index) {
    const at = e.hay.indexOf(q);
    if (at < 0) continue;
    const label = normalize(e.label);
    let score = e.kind === "page" ? 0 : e.kind === "heading" ? 1 : 2;
    if (label === q) score -= 3;
    else if (label.startsWith(q)) score -= 1.5;
    else if (at === 0) score -= 0.5;
    scored.push({ hit: e, score });
  }
  scored.sort((a, b) => a.score - b.score);
  const seen = new Set<string>();
  const out: SearchHit[] = [];
  for (const { hit } of scored) {
    const key = `${hit.pageId}|${hit.label}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const { hay: _hay, ...rest } = hit;
    out.push(rest);
    if (out.length >= limit) break;
  }
  return out;
}
