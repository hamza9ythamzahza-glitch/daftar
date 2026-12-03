import { sections as legacySections, type Block, type Section } from "../notes";
import { arabicPron } from "./pron";
import { falseFriends, phrasebook, readings } from "./references";
import { tasrif } from "./tasrif";
import type { Lang, Level, Unit } from "./types";
import { unitLang } from "./types";
import { unitsA1 } from "./units-a1";
import { unitsA2 } from "./units-a2";
import { unitsB1 } from "./units-b1";
import { unitsB2 } from "./units-b2";
import { unitsC1 } from "./units-c1";
import { unitsC2 } from "./units-c2";
import { unitsDe } from "./units-de";
import { unitsFr } from "./units-fr";
import { deGuides } from "./guides-de";
import { frGuides } from "./guides-fr";
import { reviewB2, reviewC1, reviewC2 } from "./reviews-upper";

export type { Level, Unit, Lang } from "./types";
export { LEVELS, LANGS, langMeta, unitLang } from "./types";
export { arabicPron };

export const units: Unit[] = [
  ...unitsA1,
  ...unitsA2,
  ...unitsB1,
  ...unitsB2,
  ...unitsC1,
  ...unitsC2,
  ...unitsDe,
  ...unitsFr,
];

export type Page =
  | {
      kind: "unit";
      id: string;
      num: number;
      unit: Unit;
      title: string;
      es: string;
      group: string;
      lang: Lang;
    }
  | {
      kind: "guide";
      id: string;
      section: Section;
      title: string;
      es: string;
      group: string;
      lang: Lang;
    };

export type Group = {
  id: string;
  label: string;
  /** Short line for the home page and the table of contents. */
  blurb: string;
  level?: Level;
  ids: string[];
  /** Defaults to Spanish for the original course groups. */
  lang?: Lang;
};

export function groupLang(group: Group): Lang {
  return group.lang ?? "es";
}

const guideById = new Map<string, Section>(
  [
    ...legacySections,
    reviewB2,
    reviewC1,
    reviewC2,
    tasrif,
    phrasebook,
    falseFriends,
    readings,
    ...deGuides,
    ...frGuides,
  ].map((s) => [s.id, s]),
);

export const groups: Group[] = [
  {
    id: "start",
    lang: "es",
    label: "ابدأ هنا",
    blurb: "الطريق من الصفر إلى C2، والنطق، وبرنامج يومي.",
    ids: ["tariq", "nutq", "program"],
  },
  {
    id: "a1",
    lang: "es",
    label: "المستوى A1",
    blurb: "التحية، الأرقام، الوقت، العائلة، الوصف، البيت، الطعام، الروتين.",
    level: "A1",
    ids: [...unitsA1.map((u) => u.id), "a1"],
  },
  {
    id: "a2",
    lang: "es",
    label: "المستوى A2",
    blurb: "التسوق، السفر، الاتجاهات، الطقس، الهوايات، الصحة، الماضي التام.",
    level: "A2",
    ids: [...unitsA2.map((u) => u.id), "a2"],
  },
  {
    id: "b1",
    lang: "es",
    label: "المستوى B1",
    blurb: "الذكريات، العمل، المستقبل، الرأي، النصائح، الحكايات.",
    level: "B1",
    ids: [...unitsB1.map((u) => u.id), "b1"],
  },
  {
    id: "b2",
    lang: "es",
    label: "المستوى B2",
    blurb: "subjuntivo بكل استعمالاته، الشرط، المبني للمجهول، أدوات الربط، نقل الكلام.",
    level: "B2",
    ids: [...unitsB2.map((u) => u.id), "b2"],
  },
  {
    id: "c1",
    lang: "es",
    label: "المستوى C1",
    blurb: "مستويات اللغة، الفروق الدقيقة، التعابير الاصطلاحية، الجمل المركّبة، الكتابة الرسمية.",
    level: "C1",
    ids: [...unitsC1.map((u) => u.id), "c1"],
  },
  {
    id: "c2",
    lang: "es",
    label: "المستوى C2",
    blurb: "الأساليب الأدبية، لهجات الإسبانية، الأمثال، الدقة في المفردات والقواعد.",
    level: "C2",
    ids: [...unitsC2.map((u) => u.id), "c2"],
  },
  {
    id: "ref",
    lang: "es",
    label: "المراجع",
    blurb: "جداول التصريف، قائمة الأفعال، العبارات الجاهزة، الكلمات الخادعة.",
    ids: ["tasrif", "af3al", "ibarat", "khada3"],
  },
  {
    id: "practice",
    lang: "es",
    label: "القراءة والتدريب",
    blurb: "نصوص مع الترجمة، كلمات، جمل، حوارات، وتمارين مراجعة.",
    ids: ["qiraa", "nusus", "kalimat", "jomal", "hiwar", "tamarin"],
  },
  {
    id: "exam",
    lang: "es",
    label: "الامتحان والمصادر",
    blurb: "اعرف هل أتممت المستوى، وأين تكمل.",
    ids: ["imtihan", "masadir"],
  },
  {
    id: "de-start",
    lang: "de",
    label: "ابدأ الألمانية",
    blurb: "الطريق من A1 إلى C2، ودليل النطق.",
    ids: ["de-tariq", "de-nutq"],
  },
  {
    id: "de-a1",
    lang: "de",
    label: "الألمانية A1",
    blurb: "التحية، التعارف، sein و haben، الأدوات، وترتيب الفعل.",
    level: "A1",
    ids: ["de-a1"],
  },
  {
    id: "de-a2",
    lang: "de",
    label: "الألمانية A2",
    blurb: "التسوق، السفر، Perfekt، الأفعال المنفصلة و modal.",
    level: "A2",
    ids: ["de-a2"],
  },
  {
    id: "de-b1",
    lang: "de",
    label: "الألمانية B1",
    blurb: "الرواية، الرأي، als و wenn، والجمل النسبية.",
    level: "B1",
    ids: ["de-b1"],
  },
  {
    id: "de-b2",
    lang: "de",
    label: "الألمانية B2",
    blurb: "Plusquamperfekt، المبني للمجهول، الربط، ومركبات da-.",
    level: "B2",
    ids: ["de-b2"],
  },
  {
    id: "de-c1",
    lang: "de",
    label: "الألمانية C1",
    blurb: "الأسلوب، التسمية الاسمية، وشرط الماضي.",
    level: "C1",
    ids: ["de-c1"],
  },
  {
    id: "de-c2",
    lang: "de",
    label: "الألمانية C2",
    blurb: "الدقة المعجمية، المقام، وتعابير ثابتة.",
    level: "C2",
    ids: ["de-c2"],
  },
  {
    id: "fr-start",
    lang: "fr",
    label: "ابدأ الفرنسية",
    blurb: "الطريق من A1 إلى C2، ودليل النطق.",
    ids: ["fr-tariq", "fr-nutq"],
  },
  {
    id: "fr-a1",
    lang: "fr",
    label: "الفرنسية A1",
    blurb: "التحية، التعارف، être و avoir، والأدوات.",
    level: "A1",
    ids: ["fr-a1"],
  },
  {
    id: "fr-a2",
    lang: "fr",
    label: "الفرنسية A2",
    blurb: "الحياة اليومية، passé composé، و futur proche.",
    level: "A2",
    ids: ["fr-a2"],
  },
  {
    id: "fr-b1",
    lang: "fr",
    label: "الفرنسية B1",
    blurb: "imparfait و passé composé، الشرط، والصلة، و subjonctif.",
    level: "B1",
    ids: ["fr-b1"],
  },
  {
    id: "fr-b2",
    lang: "fr",
    label: "الفرنسية B2",
    blurb: "الحجاج، plus-que-parfait، وتوسيع subjonctif.",
    level: "B2",
    ids: ["fr-b2"],
  },
  {
    id: "fr-c1",
    lang: "fr",
    label: "الفرنسية C1",
    blurb: "المقام، الكتابة الرسمية، والصياغة الدقيقة.",
    level: "C1",
    ids: ["fr-c1"],
  },
  {
    id: "fr-c2",
    lang: "fr",
    label: "الفرنسية C2",
    blurb: "الدقة المعجمية وتنوّع الفرنسية.",
    level: "C2",
    ids: ["fr-c2"],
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
  "de-tariq": ["الألمانية من A1 إلى C2", "Der Weg"],
  "de-nutq": ["نطق الألمانية", "Aussprache"],
  "fr-tariq": ["الفرنسية من A1 إلى C2", "Le chemin"],
  "fr-nutq": ["نطق الفرنسية", "Prononciation"],
};

function buildPages(): Page[] {
  const out: Page[] = [];
  const nums: Record<Lang, number> = { es: 0, de: 0, fr: 0 };
  for (const group of groups) {
    const lang = groupLang(group);
    for (const id of group.ids) {
      const unit = units.find((u) => u.id === id);
      if (unit) {
        const unitL = unitLang(unit);
        nums[unitL] += 1;
        out.push({
          kind: "unit",
          id,
          num: nums[unitL],
          unit,
          title: unit.title,
          es: unit.es,
          group: group.id,
          lang: unitL,
        });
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
        lang,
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
    { id: "mufradat", label: "المفردات" },
    { id: "qawaid", label: "القواعد" },
    { id: "amthila", label: "أمثلة" },
    { id: "akhta", label: "أخطاء شائعة" },
    ...(unit.dialogue ? [{ id: "hiwar", label: "حوار" }] : []),
    { id: "tamarin", label: "تمارين" },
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
