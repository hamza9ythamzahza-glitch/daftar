/**
 * Verb conjugation data. Regular verbs are generated from their ending;
 * irregular forms are written out by hand and override the generated ones.
 */
export const PERSONS = [
  "yo",
  "tú",
  "él / ella / usted",
  "nosotros/as",
  "vosotros/as",
  "ellos / ellas / ustedes",
] as const;

export const PERSONS_AR = [
  "أنا",
  "أنتَ / أنتِ",
  "هو / هي / حضرتك",
  "نحن",
  "أنتم",
  "هم / هنّ / حضراتكم",
];

export type TenseKey =
  | "presente"
  | "indefinido"
  | "imperfecto"
  | "perfecto"
  | "pluscuamperfecto"
  | "futuro"
  | "futuroPerfecto"
  | "condicional"
  | "condicionalPerfecto"
  | "subjuntivo"
  | "subjPerfecto"
  | "subjImperfecto"
  | "subjPluscuamperfecto";

/** Tenses derived from other forms (compound tenses and the -ra subjunctive). */
type DerivedKey =
  | "pluscuamperfecto"
  | "futuroPerfecto"
  | "condicionalPerfecto"
  | "subjPerfecto"
  | "subjImperfecto"
  | "subjPluscuamperfecto";

type BaseKey = Exclude<TenseKey, DerivedKey>;

export const TENSES: { key: TenseKey; es: string; ar: string; use: string }[] = [
  {
    key: "presente",
    es: "Presente",
    ar: "المضارع",
    use: "ما يحدث الآن أو عادةً: «أعمل في مقهى».",
  },
  {
    key: "indefinido",
    es: "Pretérito indefinido",
    ar: "الماضي التام",
    use: "حدث انتهى في وقت محدد: «أمس اشتريت سيارة».",
  },
  {
    key: "imperfecto",
    es: "Pretérito imperfecto",
    ar: "الماضي المستمر",
    use: "الوصف والعادة في الماضي: «كنت أسكن في فاس».",
  },
  {
    key: "perfecto",
    es: "Pretérito perfecto",
    ar: "الماضي القريب",
    use: "ما حدث في فترة لم تنته بعد أو تجربة: «هذا الأسبوع عملت كثيرًا».",
  },
  {
    key: "pluscuamperfecto",
    es: "Pluscuamperfecto",
    ar: "الماضي الأسبق",
    use: "حدث وقع قبل حدث آخر في الماضي: «كان القطار قد غادر».",
  },
  {
    key: "futuro",
    es: "Futuro simple",
    ar: "المستقبل",
    use: "ما سيحدث أو الاحتمال: «سأسافر غدًا».",
  },
  {
    key: "futuroPerfecto",
    es: "Futuro perfecto",
    ar: "المستقبل التام",
    use: "ما سيكون قد تمّ قبل لحظة في المستقبل، أو احتمال في الماضي القريب: «سأكون قد أنهيت».",
  },
  {
    key: "condicional",
    es: "Condicional",
    ar: "الشرطي",
    use: "التمني والطلب المهذب والنصيحة: «كنت سأشتري… / هل يمكنك…؟».",
  },
  {
    key: "condicionalPerfecto",
    es: "Condicional compuesto",
    ar: "الشرطي التام",
    use: "نتيجة شرط مستحيل في الماضي: «لو درست لكنت نجحت».",
  },
  {
    key: "subjuntivo",
    es: "Presente de subjuntivo",
    ar: "المضارع الافتراضي",
    use: "بعد الرغبة والشك والطلب: «أريد أن تأتي».",
  },
  {
    key: "subjPerfecto",
    es: "Pretérito perfecto de subjuntivo",
    ar: "الماضي القريب الافتراضي",
    use: "حدث سابق بعد فعل رئيسي في الحاضر: «يسعدني أنك جئت».",
  },
  {
    key: "subjImperfecto",
    es: "Pretérito imperfecto de subjuntivo",
    ar: "الماضي الافتراضي",
    use: "بعد فعل رئيسي في الماضي أو الشرطي، ومع si و como si: «لو كان عندي وقت».",
  },
  {
    key: "subjPluscuamperfecto",
    es: "Pluscuamperfecto de subjuntivo",
    ar: "الماضي الأسبق الافتراضي",
    use: "شرط مستحيل في الماضي وندم: «لو كنت أعلم… / ليتني درست».",
  },
];

export type Verb = {
  inf: string;
  ar: string;
  note: string;
  irregular: boolean;
  participle: string;
  gerund: string;
  forms: Record<TenseKey, string[]>;
  /** Affirmative tú, usted, vosotros, ustedes, then negative tú. */
  imperative: [string, string, string, string, string];
};

type Partial6 = Partial<Record<BaseKey, string[]>>;

type Spec = {
  inf: string;
  ar: string;
  note?: string;
  forms?: Partial6;
  futureStem?: string;
  participle?: string;
  gerund?: string;
  imperative?: [string, string, string, string];
};

const HABER = ["he", "has", "ha", "hemos", "habéis", "han"];
const HABIA = ["había", "habías", "había", "habíamos", "habíais", "habían"];
const HABRE = ["habré", "habrás", "habrá", "habremos", "habréis", "habrán"];
const HABRIA = ["habría", "habrías", "habría", "habríamos", "habríais", "habrían"];
const HAYA = ["haya", "hayas", "haya", "hayamos", "hayáis", "hayan"];
const HUBIERA = ["hubiera", "hubieras", "hubiera", "hubiéramos", "hubierais", "hubieran"];

const ACCENT: Record<string, string> = { a: "á", e: "é", i: "í", o: "ó", u: "ú" };

/** Imperfect subjunctive (-ra) from the ellos form of the preterite: hablaron → hablara. */
function imperfectSubjunctive(ellosPreterite: string) {
  const stem = ellosPreterite.slice(0, -3);
  const last = stem.slice(-1);
  const stressed = stem.slice(0, -1) + (ACCENT[last] ?? last);
  return [`${stem}ra`, `${stem}ras`, `${stem}ra`, `${stressed}ramos`, `${stem}rais`, `${stem}ran`];
}

function derived(indefinido: string[], participle: string): Record<DerivedKey, string[]> {
  return {
    pluscuamperfecto: HABIA.map((h) => `${h} ${participle}`),
    futuroPerfecto: HABRE.map((h) => `${h} ${participle}`),
    condicionalPerfecto: HABRIA.map((h) => `${h} ${participle}`),
    subjPerfecto: HAYA.map((h) => `${h} ${participle}`),
    subjImperfecto: imperfectSubjunctive(indefinido[5]),
    subjPluscuamperfecto: HUBIERA.map((h) => `${h} ${participle}`),
  };
}

function regular(inf: string, futureStem: string, participle: string) {
  const stem = inf.slice(0, -2);
  const end = inf.slice(-2);
  const ar = end === "ar";
  const ir = end === "ir";
  const fut = ["é", "ás", "á", "emos", "éis", "án"].map((e) => futureStem + e);
  const cond = ["ía", "ías", "ía", "íamos", "íais", "ían"].map((e) => futureStem + e);
  const base = {
    presente: (ar
      ? ["o", "as", "a", "amos", "áis", "an"]
      : ir
        ? ["o", "es", "e", "imos", "ís", "en"]
        : ["o", "es", "e", "emos", "éis", "en"]
    ).map((e) => stem + e),
    indefinido: (ar
      ? ["é", "aste", "ó", "amos", "asteis", "aron"]
      : ["í", "iste", "ió", "imos", "isteis", "ieron"]
    ).map((e) => stem + e),
    imperfecto: (ar
      ? ["aba", "abas", "aba", "ábamos", "abais", "aban"]
      : ["ía", "ías", "ía", "íamos", "íais", "ían"]
    ).map((e) => stem + e),
    perfecto: HABER.map((h) => `${h} ${participle}`),
    futuro: fut,
    condicional: cond,
    subjuntivo: (ar
      ? ["e", "es", "e", "emos", "éis", "en"]
      : ["a", "as", "a", "amos", "áis", "an"]
    ).map((e) => stem + e),
  } satisfies Record<BaseKey, string[]>;
  return { ...base, ...derived(base.indefinido, participle) } satisfies Record<TenseKey, string[]>;
}

function build(spec: Spec): Verb {
  const stem = spec.inf.slice(0, -2);
  const end = spec.inf.slice(-2);
  const participle = spec.participle ?? stem + (end === "ar" ? "ado" : "ido");
  const gerund = spec.gerund ?? stem + (end === "ar" ? "ando" : "iendo");
  const base = regular(spec.inf, spec.futureStem ?? spec.inf, participle);
  const merged = { ...base, ...spec.forms } as Record<TenseKey, string[]>;
  const forms: Record<TenseKey, string[]> = {
    ...merged,
    ...derived(merged.indefinido, participle),
  };
  if (spec.futureStem && !spec.forms?.condicional) {
    forms.condicional = ["ía", "ías", "ía", "íamos", "íais", "ían"].map((e) => spec.futureStem + e);
  }
  const s = forms.subjuntivo;
  const vos = spec.inf.slice(0, -1) + "d";
  const imp = spec.imperative ?? [forms.presente[2], s[2], vos, s[5]];
  return {
    inf: spec.inf,
    ar: spec.ar,
    note: spec.note ?? "",
    irregular: Boolean(spec.forms || spec.futureStem || spec.participle || spec.imperative),
    participle,
    gerund,
    forms,
    imperative: [imp[0], imp[1], imp[2], imp[3], `no ${s[1]}`],
  };
}

export const VERBS: Verb[] = [
  build({ inf: "hablar", ar: "تكلّم", note: "نموذج الأفعال المنتهية بـ -ar" }),
  build({ inf: "comer", ar: "أكل", note: "نموذج الأفعال المنتهية بـ -er" }),
  build({ inf: "vivir", ar: "سكن، عاش", note: "نموذج الأفعال المنتهية بـ -ir" }),
  build({
    inf: "ser",
    ar: "كان (الهوية والصفة الدائمة)",
    note: "شاذ تمامًا. ماضيه التام مثل ماضي ir.",
    forms: {
      presente: ["soy", "eres", "es", "somos", "sois", "son"],
      indefinido: ["fui", "fuiste", "fue", "fuimos", "fuisteis", "fueron"],
      imperfecto: ["era", "eras", "era", "éramos", "erais", "eran"],
      subjuntivo: ["sea", "seas", "sea", "seamos", "seáis", "sean"],
    },
    gerund: "siendo",
    imperative: ["sé", "sea", "sed", "sean"],
  }),
  build({
    inf: "estar",
    ar: "كان (الحالة والمكان)",
    note: "النبر على النهاية: estás، está، están.",
    forms: {
      presente: ["estoy", "estás", "está", "estamos", "estáis", "están"],
      indefinido: ["estuve", "estuviste", "estuvo", "estuvimos", "estuvisteis", "estuvieron"],
      subjuntivo: ["esté", "estés", "esté", "estemos", "estéis", "estén"],
    },
    imperative: ["está", "esté", "estad", "estén"],
  }),
  build({
    inf: "ir",
    ar: "ذهب",
    note: "شاذ تمامًا. ir a + مصدر = سوف.",
    forms: {
      presente: ["voy", "vas", "va", "vamos", "vais", "van"],
      indefinido: ["fui", "fuiste", "fue", "fuimos", "fuisteis", "fueron"],
      imperfecto: ["iba", "ibas", "iba", "íbamos", "ibais", "iban"],
      subjuntivo: ["vaya", "vayas", "vaya", "vayamos", "vayáis", "vayan"],
    },
    gerund: "yendo",
    imperative: ["ve", "vaya", "id", "vayan"],
  }),
  build({
    inf: "tener",
    ar: "ملك، عنده",
    note: "yo tengo، وتغيّر e → ie. tener que + مصدر = يجب.",
    forms: {
      presente: ["tengo", "tienes", "tiene", "tenemos", "tenéis", "tienen"],
      indefinido: ["tuve", "tuviste", "tuvo", "tuvimos", "tuvisteis", "tuvieron"],
      subjuntivo: ["tenga", "tengas", "tenga", "tengamos", "tengáis", "tengan"],
    },
    futureStem: "tendr",
    imperative: ["ten", "tenga", "tened", "tengan"],
  }),
  build({
    inf: "hacer",
    ar: "فعل، صنع",
    note: "hice، hizo (بحرف z)، واسم المفعول hecho.",
    forms: {
      presente: ["hago", "haces", "hace", "hacemos", "hacéis", "hacen"],
      indefinido: ["hice", "hiciste", "hizo", "hicimos", "hicisteis", "hicieron"],
      subjuntivo: ["haga", "hagas", "haga", "hagamos", "hagáis", "hagan"],
    },
    futureStem: "har",
    participle: "hecho",
    imperative: ["haz", "haga", "haced", "hagan"],
  }),
  build({
    inf: "poder",
    ar: "استطاع",
    note: "o → ue في المضارع، وماضيه pude بلا نبر.",
    forms: {
      presente: ["puedo", "puedes", "puede", "podemos", "podéis", "pueden"],
      indefinido: ["pude", "pudiste", "pudo", "pudimos", "pudisteis", "pudieron"],
      subjuntivo: ["pueda", "puedas", "pueda", "podamos", "podáis", "puedan"],
    },
    futureStem: "podr",
    gerund: "pudiendo",
    imperative: ["—", "—", "—", "—"],
  }),
  build({
    inf: "querer",
    ar: "أراد، أحبّ",
    note: "e → ie، وماضيه quise.",
    forms: {
      presente: ["quiero", "quieres", "quiere", "queremos", "queréis", "quieren"],
      indefinido: ["quise", "quisiste", "quiso", "quisimos", "quisisteis", "quisieron"],
      subjuntivo: ["quiera", "quieras", "quiera", "queramos", "queráis", "quieran"],
    },
    futureStem: "querr",
    imperative: ["quiere", "quiera", "quered", "quieran"],
  }),
  build({
    inf: "decir",
    ar: "قال",
    note: "digo، dije، dicho. ماضيه للجمع dijeron وليس dijieron.",
    forms: {
      presente: ["digo", "dices", "dice", "decimos", "decís", "dicen"],
      indefinido: ["dije", "dijiste", "dijo", "dijimos", "dijisteis", "dijeron"],
      subjuntivo: ["diga", "digas", "diga", "digamos", "digáis", "digan"],
    },
    futureStem: "dir",
    participle: "dicho",
    gerund: "diciendo",
    imperative: ["di", "diga", "decid", "digan"],
  }),
  build({
    inf: "venir",
    ar: "جاء",
    note: "vengo، vine. لا تخلطه بـ ver.",
    forms: {
      presente: ["vengo", "vienes", "viene", "venimos", "venís", "vienen"],
      indefinido: ["vine", "viniste", "vino", "vinimos", "vinisteis", "vinieron"],
      subjuntivo: ["venga", "vengas", "venga", "vengamos", "vengáis", "vengan"],
    },
    futureStem: "vendr",
    gerund: "viniendo",
    imperative: ["ven", "venga", "venid", "vengan"],
  }),
  build({
    inf: "poner",
    ar: "وضع",
    note: "pongo، puse، puesto.",
    forms: {
      presente: ["pongo", "pones", "pone", "ponemos", "ponéis", "ponen"],
      indefinido: ["puse", "pusiste", "puso", "pusimos", "pusisteis", "pusieron"],
      subjuntivo: ["ponga", "pongas", "ponga", "pongamos", "pongáis", "pongan"],
    },
    futureStem: "pondr",
    participle: "puesto",
    imperative: ["pon", "ponga", "poned", "pongan"],
  }),
  build({
    inf: "saber",
    ar: "عرف (معلومة)، أتقن",
    note: "yo sé بنبر، وماضيه supe.",
    forms: {
      presente: ["sé", "sabes", "sabe", "sabemos", "sabéis", "saben"],
      indefinido: ["supe", "supiste", "supo", "supimos", "supisteis", "supieron"],
      subjuntivo: ["sepa", "sepas", "sepa", "sepamos", "sepáis", "sepan"],
    },
    futureStem: "sabr",
  }),
  build({
    inf: "salir",
    ar: "خرج",
    note: "salgo، saldré، وأمره sal.",
    forms: {
      presente: ["salgo", "sales", "sale", "salimos", "salís", "salen"],
      subjuntivo: ["salga", "salgas", "salga", "salgamos", "salgáis", "salgan"],
    },
    futureStem: "saldr",
    imperative: ["sal", "salga", "salid", "salgan"],
  }),
  build({
    inf: "dar",
    ar: "أعطى",
    note: "doy، وماضيه di، dio بلا نبر.",
    forms: {
      presente: ["doy", "das", "da", "damos", "dais", "dan"],
      indefinido: ["di", "diste", "dio", "dimos", "disteis", "dieron"],
      subjuntivo: ["dé", "des", "dé", "demos", "deis", "den"],
    },
  }),
  build({
    inf: "ver",
    ar: "رأى، شاهد",
    note: "veo، veía، visto. vi و vio بلا نبر.",
    forms: {
      presente: ["veo", "ves", "ve", "vemos", "veis", "ven"],
      indefinido: ["vi", "viste", "vio", "vimos", "visteis", "vieron"],
      imperfecto: ["veía", "veías", "veía", "veíamos", "veíais", "veían"],
      subjuntivo: ["vea", "veas", "vea", "veamos", "veáis", "vean"],
    },
    participle: "visto",
    gerund: "viendo",
    imperative: ["ve", "vea", "ved", "vean"],
  }),
  build({
    inf: "conocer",
    ar: "عرف (شخصًا أو مكانًا)",
    note: "yo conozco، والباقي منتظم.",
    forms: {
      presente: ["conozco", "conoces", "conoce", "conocemos", "conocéis", "conocen"],
      subjuntivo: ["conozca", "conozcas", "conozca", "conozcamos", "conozcáis", "conozcan"],
    },
  }),
  build({
    inf: "pedir",
    ar: "طلب",
    note: "e → i في المضارع، وفي الماضي للغائب فقط: pidió، pidieron.",
    forms: {
      presente: ["pido", "pides", "pide", "pedimos", "pedís", "piden"],
      indefinido: ["pedí", "pediste", "pidió", "pedimos", "pedisteis", "pidieron"],
      subjuntivo: ["pida", "pidas", "pida", "pidamos", "pidáis", "pidan"],
    },
    gerund: "pidiendo",
  }),
  build({
    inf: "dormir",
    ar: "نام",
    note: "o → ue في المضارع، و o → u في الماضي للغائب: durmió.",
    forms: {
      presente: ["duermo", "duermes", "duerme", "dormimos", "dormís", "duermen"],
      indefinido: ["dormí", "dormiste", "durmió", "dormimos", "dormisteis", "durmieron"],
      subjuntivo: ["duerma", "duermas", "duerma", "durmamos", "durmáis", "duerman"],
    },
    gerund: "durmiendo",
  }),
  build({
    inf: "volver",
    ar: "رجع",
    note: "o → ue، واسم المفعول vuelto.",
    forms: {
      presente: ["vuelvo", "vuelves", "vuelve", "volvemos", "volvéis", "vuelven"],
      subjuntivo: ["vuelva", "vuelvas", "vuelva", "volvamos", "volváis", "vuelvan"],
    },
    participle: "vuelto",
  }),
  build({
    inf: "jugar",
    ar: "لعب",
    note: "u → ue، و jugué بحرف u للحفاظ على صوت g.",
    forms: {
      presente: ["juego", "juegas", "juega", "jugamos", "jugáis", "juegan"],
      indefinido: ["jugué", "jugaste", "jugó", "jugamos", "jugasteis", "jugaron"],
      subjuntivo: ["juegue", "juegues", "juegue", "juguemos", "juguéis", "jueguen"],
    },
  }),
  build({
    inf: "empezar",
    ar: "بدأ",
    note: "e → ie، و z تصير c قبل e: empecé.",
    forms: {
      presente: ["empiezo", "empiezas", "empieza", "empezamos", "empezáis", "empiezan"],
      indefinido: ["empecé", "empezaste", "empezó", "empezamos", "empezasteis", "empezaron"],
      subjuntivo: ["empiece", "empieces", "empiece", "empecemos", "empecéis", "empiecen"],
    },
  }),
  build({
    inf: "preferir",
    ar: "فضّل",
    note: "e → ie في المضارع، و e → i في الماضي للغائب.",
    forms: {
      presente: ["prefiero", "prefieres", "prefiere", "preferimos", "preferís", "prefieren"],
      indefinido: [
        "preferí",
        "preferiste",
        "prefirió",
        "preferimos",
        "preferisteis",
        "prefirieron",
      ],
      subjuntivo: ["prefiera", "prefieras", "prefiera", "prefiramos", "prefiráis", "prefieran"],
    },
    gerund: "prefiriendo",
  }),
  build({
    inf: "leer",
    ar: "قرأ",
    note: "leyó، leyeron، leyendo: الياء بين حرفين متحركين.",
    forms: {
      indefinido: ["leí", "leíste", "leyó", "leímos", "leísteis", "leyeron"],
    },
    participle: "leído",
    gerund: "leyendo",
  }),
  build({
    inf: "escribir",
    ar: "كتب",
    note: "منتظم إلا اسم المفعول escrito.",
    participle: "escrito",
  }),
];

/** Reflexive model: levantarse. */
export const REFLEXIVE = {
  inf: "levantarse",
  ar: "نهض من النوم",
  pronouns: ["me", "te", "se", "nos", "os", "se"],
  presente: [
    "me levanto",
    "te levantas",
    "se levanta",
    "nos levantamos",
    "os levantáis",
    "se levantan",
  ],
  indefinido: [
    "me levanté",
    "te levantaste",
    "se levantó",
    "nos levantamos",
    "os levantasteis",
    "se levantaron",
  ],
  perfecto: [
    "me he levantado",
    "te has levantado",
    "se ha levantado",
    "nos hemos levantado",
    "os habéis levantado",
    "se han levantado",
  ],
  imperative: ["levántate", "levántese", "levantaos", "levántense", "no te levantes"],
};

/** The forms a verb would have if it were fully regular, used to highlight irregular ones. */
export function regularForms(inf: string): Record<TenseKey, string[]> {
  const end = inf.slice(-2);
  const participle = inf.slice(0, -2) + (end === "ar" ? "ado" : "ido");
  return regular(inf, inf, participle);
}

export function verbById(inf: string) {
  return VERBS.find((v) => v.inf === inf);
}
