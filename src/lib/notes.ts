import { practiceSections } from "./study-pack";
import { extraSections } from "./extra-sections";
import type { VocabRow } from "./curriculum/types";

export type Example = { es: string; ar: string };
export type Line = { es: string; ar: string };
export type Check = { id: string; text: string };
export type LinkItem = { label: string; href: string; note: string };
export type QuizItem = { q: string; a: string; hint?: string };

export type Block =
  | { type: "p"; text: string }
  | { type: "h"; text: string }
  | { type: "callout"; title: string; text: string; tone?: "rule" | "tip" | "warn" }
  | { type: "list"; items: string[] }
  | { type: "checks"; items: Check[] }
  | { type: "table"; caption?: string; headers: string[]; rows: string[][]; ltr?: boolean }
  | { type: "links"; items: LinkItem[] }
  | { type: "examples"; items: Example[] }
  | { type: "pairs"; caption?: string; items: Line[] }
  | { type: "dialogue"; title: string; lines: { who: string; es: string; ar: string }[] }
  | { type: "reading"; level: string; title: string; es: string; ar: string }
  | { type: "quiz"; title: string; intro?: string; items: QuizItem[] }
  | { type: "vocab"; title: string; rows: VocabRow[] }
  | { type: "verbs" };

export type Section = {
  id: string;
  nav: string;
  kicker: string;
  title: string;
  lede: string;
  blocks: Block[];
};

const core: Section[] = [
  {
    id: "tariq",
    nav: "الطريق",
    kicker: "من الصفر",
    title: "لا تبدأ بمستوى B1",
    lede: "الطريق واحد: A1 جيدًا، ثم A2 جيدًا، ثم B1. إذا خلطت بينها فستتعثر في الأزمنة.",
    blocks: [
      {
        type: "p",
        text: "الهدف في مستوى B1 ليس أن تتكلم مثل الإسبان، بل أن تفهم من يتحدث بوضوح، وأن تروي قصة في الماضي، وأن تعبّر عن رأيك مع ذكر السبب، وأن تكتب رسالة بريد إلكتروني عادية دون أن تترجم كلمة بكلمة.",
      },
      {
        type: "callout",
        tone: "rule",
        title: "قاعدة المدرّب",
        text: "لا تبدأ صيغة subjuntivo حتى تستطيع أن تروي حكاية فيها fui و era دون تفكير. وإذا استطعت إنجاز اختبار المستوى بصوت عالٍ ومن دون ورقة، فقد أتممته وانتقل إلى ما بعده.",
      },
      {
        type: "table",
        caption: "ماذا يغطي كل مستوى",
        headers: ["المستوى", "ما تستطيع فعله", "المدة مع المواظبة"],
        rows: [
          [
            "A1",
            "تدبّر يوم بسيط: التحية، التعريف بنفسك، البيت، الطعام، الروتين اليومي",
            "≈ 3 أشهر",
          ],
          ["A2", "تحكي ما حدث، وتقارن، وتشتري، وتعطي تعليمات", "≈ 3 إلى 4 أشهر"],
          [
            "B1",
            "تناقش، وتعبّر عن رأيك، وتميّز بين أزمنة الماضي، وتستعمل المستقبل والشرط",
            "≈ 4 إلى 6 أشهر",
          ],
          [
            "B2",
            "تدافع عن رأيك بطلاقة، وتستعمل subjuntivo بكل أنواعه والشرط والمبني للمجهول",
            "≈ 6 إلى 9 أشهر",
          ],
          [
            "C1",
            "تختار المستوى المناسب للمقام، وتفهم التعابير الاصطلاحية، وتكتب نصًّا رسميًّا متماسكًا",
            "≈ 9 إلى 12 شهرًا",
          ],
          [
            "C2",
            "تقرأ الأدب، وتفهم لهجات الإسبانية والأمثال، وتعبّر بدقة تقارب الناطق المثقف",
            "سنة أو أكثر مع انغماس",
          ],
        ],
      },
      {
        type: "p",
        text: "المدة الواقعية من الصفر إلى B1 هي 10 إلى 12 شهرًا، بمعدل 45 إلى 70 دقيقة يوميًا. ستة أشهر تكفي للوصول إلى A2 جيد أو بداية B1، وليس إلى الطلاقة.",
      },
      {
        type: "p",
        text: "بعد B1 يتباطأ التقدّم: الانتقال إلى B2 ثم C1 يحتاج قراءة كثيرة واستماعًا يوميًّا إلى محتوى حقيقي (أخبار، بودكاست، مسلسلات). أما C2 فيتطلب عادةً سنوات من الاستعمال أو العيش في بلد ناطق بالإسبانية. وحدات B2 و C1 و C2 هنا خريطة لهذا الطريق، لا بديل عن الممارسة.",
      },
      { type: "h", text: "لماذا هذه اللهجة؟" },
      {
        type: "p",
        text: "اخترنا إسبانية إسبانيا: فهي قريبة منك، وهي التي يعتمدها معهد ثربانتس (Instituto Cervantes) وامتحان DELE. يُنطق حرف z وحرف c قبل e و i مثل th في الكلمة الإنجليزية think، أما في أمريكا اللاتينية فيُنطقان s. لا تخلط بين النطقين في الجملة نفسها.",
      },
      { type: "h", text: "الفرنسية تساعدك وقد تخدعك" },
      {
        type: "examples",
        items: [
          { es: "familia, importante, posible", ar: "كلمات قريبة من الفرنسية، فاستفد منها." },
          { es: "embarazada", ar: "حامل، وليست «محرَجة»." },
          { es: "constipado", ar: "مصاب بالزكام، وليس «مصابًا بالإمساك»." },
          { es: "largo", ar: "طويل، وليس «واسع»." },
          { es: "soportar", ar: "يتحمّل، وليس «يدعم» فقط." },
          { es: "la carta", ar: "الرسالة، وأيضًا قائمة الطعام في المطعم." },
          { es: "salir", ar: "يخرج، وليس «يوسّخ» كما في الفرنسية." },
          { es: "la firma", ar: "التوقيع، وأيضًا الشركة." },
        ],
      },
      { type: "h", text: "كيف تستعمل هذا الدفتر" },
      {
        type: "list",
        items: [
          "اقرأ درس المستوى أولًا، ثم انتقل إلى «كلمات» و«جمل» من المستوى نفسه.",
          "في نهاية كل درس تمرين قصير: أجب في ذهنك أو على ورقة، ثم اضغط «أظهر الجواب».",
          "زر «إخفاء العربية» يخفي الترجمة، فتختبر نفسك قبل أن تراها.",
          "علّم على المربعات عندما تتقن نقطة ما؛ يُحفظ تقدّمك على هذا الجهاز.",
        ],
      },
      {
        type: "checks",
        items: [
          { id: "t1", text: "قررت أن أُتمّ A1 قبل أن أفتح A2" },
          { id: "t2", text: "سأتعلم إسبانية إسبانيا ولن أخلطها بغيرها" },
          { id: "t3", text: "45 دقيقة على الأقل كل يوم، حتى يوم الأحد" },
        ],
      },
    ],
  },
  {
    id: "a1",
    nav: "A1",
    kicker: "Acceso",
    title: "A1 — تدبّر يومًا بسيطًا",
    lede: "تفهم جملًا قصيرة وتقولها ببطء، عن نفسك وعمّن حولك. إذا لم تستطع أن تقدّم نفسك لمدة دقيقة دون ورقة، فأنت لم تُتمّ A1 بعد.",
    blocks: [
      { type: "h", text: "النطق من اليوم الأول" },
      {
        type: "p",
        text: "الحروف المتحركة الخمسة a e i o u صافية وقصيرة، فلا تمدّها كما في العربية. أما حرف p فيُخرج بالشفتين، والعربية لا تعرف هذا الصوت. وحرف rr راءٌ مكررة طويلة، وهو أصعب الأصوات. (التفاصيل في قسم «النطق».)",
      },
      {
        type: "table",
        caption: "الأصوات التي يخطئ فيها الناطقون بالعربية",
        headers: ["الحرف", "النطق", "مثال"],
        rows: [
          ["h", "لا يُنطق", "hola = أولا"],
          ["j / ge / gi", "خ، وليس ج", "jamón, gente"],
          ["ñ", "ني", "España, niño"],
          ["ll", "ي في إسبانيا", "calle, me llamo"],
          ["r", "راء خفيفة", "pero"],
          ["rr أو r في أول الكلمة", "راء مكررة", "perro, rosa"],
          ["z / ce / ci", "th (في إسبانيا)", "zapato, cena, cinco"],
          ["p", "باء شفوية بلا جهر", "papá, España"],
          ["v", "مثل b تمامًا", "vivir, Valencia"],
          ["qu", "ك", "queso, quién"],
        ],
      },
      {
        type: "checks",
        items: [
          { id: "a1p1", text: "نطقت hola, jamón, España, perro, zapato بصوت عالٍ" },
          { id: "a1p2", text: "ميّزت بين r الخفيفة و rr المكررة" },
          { id: "a1p3", text: "أخرجت p في papá بالشفتين" },
        ],
      },
      { type: "h", text: "الاسم والجنس وأدوات التعريف" },
      {
        type: "examples",
        items: [
          { es: "el libro / los libros", ar: "مذكر: مفرد / جمع" },
          { es: "la mesa / las mesas", ar: "مؤنث: مفرد / جمع" },
          { es: "un café / una casa", ar: "نكرة: قهوةٌ ما / بيتٌ ما" },
          { es: "una casa grande", ar: "الصفة تأتي بعد الاسم وتطابقه" },
          { es: "el problema, el día, la mano", ar: "استثناءات: احفظها كما هي" },
        ],
      },
      {
        type: "table",
        caption: "كيف تعرف الجنس غالبًا",
        headers: ["النهاية", "الجنس", "أمثلة"],
        rows: [
          ["-o", "مذكر غالبًا", "el libro, el vaso"],
          ["-a", "مؤنث غالبًا", "la casa, la silla"],
          ["-ción / -sión / -dad", "مؤنث", "la estación, la televisión, la ciudad"],
          ["-ma (من أصل يوناني)", "مذكر", "el problema, el idioma, el sistema"],
          ["-e أو حرف ساكن", "احفظ مع الأداة", "el coche, la noche, el hotel, la flor"],
        ],
      },
      {
        type: "p",
        text: "الجمع: أضف s بعد الحرف المتحرك (casa → casas)، وأضف es بعد الحرف الساكن (ciudad → ciudades). وتندمج الأداة مع حرف الجر: a + el = al، و de + el = del. مثال: Voy al mercado (أذهب إلى السوق). Vengo del trabajo (أعود من العمل).",
      },
      { type: "h", text: "ser أم estar" },
      {
        type: "callout",
        tone: "warn",
        title: "الفخ رقم 1",
        text: "ser للهوية والمهنة والوقت والأصل. estar للمكان والحالة المؤقتة. إذا ترددت فاسأل: «ما هو؟» ← ser. «أين هو؟ أو كيف حاله الآن؟» ← estar.",
      },
      {
        type: "table",
        headers: ["ser", "estar"],
        ltr: true,
        rows: [
          ["Soy marroquí.", "Estoy en Beni Mellal."],
          ["Soy estudiante.", "Estoy cansado."],
          ["Es médico.", "Está en casa."],
          ["Son las tres.", "Está nublado."],
          ["La casa es grande.", "La tienda está cerrada."],
        ],
      },
      {
        type: "table",
        caption: "تصريف ser و estar في المضارع",
        headers: ["الضمير", "ser", "estar"],
        rows: [
          ["yo (أنا)", "soy", "estoy"],
          ["tú (أنتَ/أنتِ)", "eres", "estás"],
          ["él / ella / usted (هو / هي / حضرتك)", "es", "está"],
          ["nosotros (نحن)", "somos", "estamos"],
          ["vosotros (أنتم)", "sois", "estáis"],
          ["ellos / ustedes (هم / حضراتكم)", "son", "están"],
        ],
      },
      { type: "h", text: "المضارع المنتظم" },
      {
        type: "table",
        caption: "النهايات: احفظ السطر، لا كل فعل على حدة.",
        headers: ["", "-ar hablar", "-er comer", "-ir vivir"],
        rows: [
          ["yo", "hablo", "como", "vivo"],
          ["tú", "hablas", "comes", "vives"],
          ["él / ella", "habla", "come", "vive"],
          ["nosotros", "hablamos", "comemos", "vivimos"],
          ["vosotros", "habláis", "coméis", "vivís"],
          ["ellos", "hablan", "comen", "viven"],
        ],
      },
      {
        type: "p",
        text: "صيغة yo تنتهي بـ o، وصيغة tú تنتهي بـ s. ضمير vosotros يُستعمل في إسبانيا فقط، فاحتفظ به لأننا اخترنا هذه اللهجة. والنفي سهل: ضع no قبل الفعل. مثال: No hablo francés (لا أتكلم الفرنسية). وغالبًا يُحذف الضمير لأن النهاية تدل عليه: Hablo árabe بدل Yo hablo árabe.",
      },
      { type: "h", text: "أفعال يتغيّر جذرها" },
      {
        type: "p",
        text: "في بعض الأفعال يتغير الحرف المتحرك في الجذر عندما يقع عليه النبر، أي في كل الصيغ ما عدا nosotros و vosotros. ثلاثة أنماط تكفيك الآن:",
      },
      {
        type: "table",
        caption: "e → ie، o → ue، e → i",
        headers: ["", "querer (e→ie)", "poder (o→ue)", "pedir (e→i)"],
        rows: [
          ["yo", "quiero", "puedo", "pido"],
          ["tú", "quieres", "puedes", "pides"],
          ["él / ella", "quiere", "puede", "pide"],
          ["nosotros", "queremos", "podemos", "pedimos"],
          ["vosotros", "queréis", "podéis", "pedís"],
          ["ellos", "quieren", "pueden", "piden"],
        ],
      },
      {
        type: "list",
        items: [
          "مثل querer: pensar (pienso)، empezar (empiezo)، preferir (prefiero)، entender (entiendo)، cerrar (cierro).",
          "مثل poder: dormir (duermo)، volver (vuelvo)، costar (cuesta)، encontrar (encuentro). ويُلحق بها jugar: juego.",
          "مثل pedir: repetir (repito)، servir (sirvo)، vestirse (me visto).",
        ],
      },
      { type: "h", text: "أفعال A1 التي لا تحتمل التأجيل" },
      {
        type: "table",
        caption: "yo / tú / él / nosotros",
        headers: ["الفعل", "التصريف", "المعنى"],
        rows: [
          ["tener", "tengo, tienes, tiene, tenemos", "يملك / عنده"],
          ["ir", "voy, vas, va, vamos", "يذهب"],
          ["hacer", "hago, haces, hace, hacemos", "يفعل / يصنع"],
          ["poder", "puedo, puedes, puede, podemos", "يستطيع"],
          ["querer", "quiero, quieres, quiere, queremos", "يريد / يحب"],
          ["venir", "vengo, vienes, viene, venimos", "يأتي"],
          ["decir", "digo, dices, dice, decimos", "يقول"],
          ["salir", "salgo, sales, sale, salimos", "يخرج"],
          ["poner", "pongo, pones, pone, ponemos", "يضع"],
          ["ver", "veo, ves, ve, vemos", "يرى"],
          ["dar", "doy, das, da, damos", "يعطي"],
          ["saber", "sé, sabes, sabe, sabemos", "يعرف (معلومة)"],
          ["conocer", "conozco, conoces, conoce, conocemos", "يعرف (شخصًا أو مكانًا)"],
          ["hay", "hay", "يوجد / هناك"],
        ],
      },
      {
        type: "examples",
        items: [
          { es: "Tengo 25 años.", ar: "عمري 25 سنة. (حرفيًا: عندي 25 سنة)" },
          { es: "Voy al trabajo.", ar: "أذهب إلى العمل." },
          { es: "No puedo hoy.", ar: "لا أستطيع اليوم." },
          { es: "Quiero un café.", ar: "أريد قهوة." },
          { es: "Hay un banco allí.", ar: "يوجد مصرف هناك." },
          { es: "Voy a estudiar.", ar: "سأدرس. ir a + مصدر = المستقبل القريب." },
          { es: "No sé. / No conozco Madrid.", ar: "لا أعرف. / لا أعرف مدريد (لم أزرها)." },
        ],
      },
      { type: "h", text: "الأفعال الانعكاسية: levantarse" },
      {
        type: "table",
        caption: "الضمير يسبق الفعل المصرَّف",
        headers: ["الضمير", "levantarse (ينهض)", "llamarse (يُسمّى)"],
        rows: [
          ["yo", "me levanto", "me llamo"],
          ["tú", "te levantas", "te llamas"],
          ["él / ella", "se levanta", "se llama"],
          ["nosotros", "nos levantamos", "nos llamamos"],
          ["vosotros", "os levantáis", "os llamáis"],
          ["ellos", "se levantan", "se llaman"],
        ],
      },
      { type: "h", text: "gustar ليس «أنا أحب»" },
      {
        type: "p",
        text: "الشيء المحبوب هو الفاعل، وأنت تأخذ فقط الضمير me / te / le / nos / os / les. يكون الفعل مفردًا (gusta) إذا كان المحبوب شيئًا واحدًا أو فعلًا، وجمعًا (gustan) إذا كان شيئين أو أكثر. تمامًا مثل العربية: «يعجبني الكتاب» و«تعجبني الكتب».",
      },
      {
        type: "examples",
        items: [
          { es: "Me gusta el café.", ar: "تعجبني القهوة." },
          { es: "Me gustan los libros.", ar: "تعجبني الكتب." },
          { es: "No me gusta madrugar.", ar: "لا يعجبني الاستيقاظ باكرًا." },
          { es: "¿Te gusta esta ciudad?", ar: "هل تعجبك هذه المدينة؟" },
          { es: "A mi hermana le gusta leer.", ar: "أختي تحب القراءة." },
          { es: "Me encanta el fútbol.", ar: "أعشق كرة القدم. encantar يعمل مثل gustar." },
        ],
      },
      { type: "h", text: "أدوات الاستفهام والملكية والإشارة" },
      {
        type: "table",
        headers: ["الأداة", "المعنى", "مثال"],
        rows: [
          ["qué", "ماذا / ما", "¿Qué haces?"],
          ["quién", "من", "¿Quién es?"],
          ["dónde", "أين", "¿Dónde vives?"],
          ["cuándo", "متى", "¿Cuándo es la clase?"],
          ["cómo", "كيف", "¿Cómo estás?"],
          ["cuánto", "كم", "¿Cuánto cuesta?"],
          ["cuál", "أيّ", "¿Cuál prefieres?"],
          ["por qué / porque", "لماذا / لأن", "¿Por qué? Porque trabajo."],
        ],
      },
      {
        type: "table",
        caption: "صفات الملكية: تطابق الشيء المملوك لا المالك",
        headers: ["المالك", "مفرد", "جمع"],
        rows: [
          ["أنا", "mi casa", "mis libros"],
          ["أنت", "tu casa", "tus libros"],
          ["هو / هي / حضرتك", "su casa", "sus libros"],
          ["نحن", "nuestro piso / nuestra casa", "nuestros / nuestras"],
          ["أنتم", "vuestro piso / vuestra casa", "vuestros / vuestras"],
          ["هم", "su casa", "sus libros"],
        ],
      },
      {
        type: "examples",
        items: [
          { es: "este libro / esta mesa", ar: "هذا الكتاب / هذه الطاولة (قريب)" },
          { es: "ese coche / esa calle", ar: "تلك السيارة / ذلك الشارع (متوسط البعد)" },
          { es: "aquel pueblo", ar: "تلك القرية البعيدة" },
          { es: "Me llamo Hamza.", ar: "اسمي حمزة. (من الفعل llamarse)" },
        ],
      },
      { type: "h", text: "الوقت والأيام والأرقام" },
      {
        type: "list",
        items: [
          "0–15: cero, uno, dos, tres, cuatro, cinco, seis, siete, ocho, nueve, diez, once, doce, trece, catorce, quince.",
          "16–19: dieciséis, diecisiete, dieciocho, diecinueve.",
          "20–29: veinte, veintiuno, veintidós… veintinueve. ومن 30 فصاعدًا بكلمتين: treinta y uno.",
          "40 cuarenta، 50 cincuenta، 60 sesenta، 70 setenta، 80 ochenta، 90 noventa، 100 cien.",
          "101 ciento uno، 200 doscientos، 300 trescientos، 500 quinientos، 700 setecientos، 900 novecientos، 1000 mil، 2000 dos mil.",
          "الساعة: Es la una. Son las tres. Son las tres y cuarto. Son las tres y media. Son las tres menos cuarto (الثالثة إلا ربعًا).",
          "الأيام: lunes, martes, miércoles, jueves, viernes, sábado, domingo. وتُكتب بحرف صغير.",
          "الشهور: enero, febrero, marzo, abril, mayo, junio, julio, agosto, septiembre, octubre, noviembre, diciembre.",
          "التاريخ: Hoy es 18 de noviembre. ويوم الاثنين القادم: el lunes. وكل اثنين: los lunes.",
        ],
      },
      { type: "h", text: "كلمات تستعملها فورًا" },
      {
        type: "table",
        headers: ["الموضوع", "الكلمات"],
        rows: [
          [
            "التحية",
            "hola, buenos días, buenas tardes, buenas noches, adiós, hasta luego, por favor, gracias, de nada, perdón",
          ],
          [
            "التعريف بالنفس",
            "me llamo, soy, tengo … años, vivo en, trabajo, estudio, de Marruecos",
          ],
          ["العائلة", "madre, padre, hermano, hermana, hijo, hija, abuelo, abuela"],
          ["البيت", "casa, piso, habitación, cocina, baño, salón, cama, mesa, silla"],
          [
            "المدينة",
            "calle, plaza, estación, autobús, derecha, izquierda, todo recto, cerca, lejos",
          ],
          ["الطعام", "agua, café, té, pan, carne, pescado, fruta, la cuenta, la carta"],
          ["الروتين", "levantarse, ducharse, desayunar, trabajar, comer, volver, cenar, acostarse"],
        ],
      },
      {
        type: "examples",
        items: [
          { es: "Me levanto a las siete.", ar: "أستيقظ في السابعة." },
          { es: "¿Dónde está la estación?", ar: "أين المحطة؟" },
          { es: "Todo recto y a la derecha.", ar: "إلى الأمام مباشرة ثم إلى اليمين." },
          { es: "La cuenta, por favor.", ar: "الحساب من فضلك." },
        ],
      },
      {
        type: "quiz",
        title: "تمرين A1",
        intro: "أكمل الفراغ، ثم اضغط لترى الجواب.",
        items: [
          { q: "Yo ___ marroquí.", a: "soy", hint: "هوية ← ser" },
          { q: "Madrid ___ en España.", a: "está", hint: "مكان ← estar" },
          { q: "Nosotros ___ cansados.", a: "estamos", hint: "حالة مؤقتة ← estar" },
          { q: "Ella ___ profesora.", a: "es", hint: "مهنة ← ser" },
          { q: "Me ___ los libros.", a: "gustan", hint: "المحبوب جمع" },
          { q: "¿Dónde ___ tú? (vivir)", a: "vives" },
          { q: "Yo ___ 25 años. (tener)", a: "tengo" },
          { q: "Yo no ___ ir hoy. (poder)", a: "puedo", hint: "o → ue" },
          { q: "___ casa es grande. (بيتي)", a: "Mi" },
          { q: "Son las tres y ___. (3:30)", a: "media" },
          { q: "Mañana ___ a estudiar. (ir, yo)", a: "voy" },
          { q: "Ellos ___ francés. (hablar)", a: "hablan" },
        ],
      },
      {
        type: "callout",
        tone: "tip",
        title: "اختبار A1",
        text: "سجّل دقيقة واحدة دون ورقة: اسمك، ومن أين أنت، وماذا تعمل، وأين تسكن، وماذا يعجبك، وماذا ستفعل غدًا. إذا توقفت لتترجم، فأعد الأسبوع ولا تنتقل.",
      },
      {
        type: "checks",
        items: [
          { id: "a1g1", text: "ser و estar: عشر جمل دون خطأ" },
          { id: "a1g2", text: "كتبت المضارع لأفعال -ar -er -ir دون جدول" },
          { id: "a1g3", text: "tengo / voy / hago / quiero / puedo تخرج تلقائيًا" },
          { id: "a1g4", text: "gustar: المفرد والجمع" },
          { id: "a1g5", text: "الأرقام حتى 100 وقراءة الساعة" },
          { id: "a1g6", text: "سجّلت تقديم الدقيقة واستمعت إليه" },
        ],
      },
    ],
  },
  {
    id: "a2",
    nav: "A2",
    kicker: "Plataforma",
    title: "A2 — احكِ ما حدث",
    lede: "هنا تبدأ الإسبانية الحقيقية: الماضي، والمقارنة، والضمائر، والأمر. ويبقى A1 أساسك، فلا تهمله.",
    blocks: [
      { type: "h", text: "Pretérito indefinido — الحدث المنتهي" },
      {
        type: "p",
        text: "يُستعمل لحدث وقع وانتهى في زمن محدد: أمس، السنة الماضية، في 2020، مرة واحدة وانتهت.",
      },
      {
        type: "table",
        caption: "النهايات المنتظمة",
        headers: ["", "hablar", "comer", "vivir"],
        rows: [
          ["yo", "hablé", "comí", "viví"],
          ["tú", "hablaste", "comiste", "viviste"],
          ["él / ella", "habló", "comió", "vivió"],
          ["nosotros", "hablamos", "comimos", "vivimos"],
          ["vosotros", "hablasteis", "comisteis", "vivisteis"],
          ["ellos", "hablaron", "comieron", "vivieron"],
        ],
      },
      {
        type: "callout",
        tone: "tip",
        title: "انتبه للنبر",
        text: "hablo (أتكلم الآن) غير habló (هو تكلّم). العلامة فوق الحرف تغيّر المعنى، فانطقها بوضوح. وفي صيغة yo تتغير الكتابة لحفظ الصوت: buscar → busqué، llegar → llegué، empezar → empecé.",
      },
      {
        type: "examples",
        items: [
          { es: "Ayer trabajé.", ar: "عملتُ أمس." },
          { es: "Ella comió tarde.", ar: "أكلَت متأخرة." },
          { es: "Vivimos en Rabat en 2019.", ar: "عشنا في الرباط سنة 2019." },
        ],
      },
      {
        type: "table",
        caption: "الماضي الشاذ: احفظ عمودي yo و él.",
        headers: ["الفعل", "yo", "él / ella", "ellos"],
        rows: [
          ["ir / ser", "fui", "fue", "fueron"],
          ["tener", "tuve", "tuvo", "tuvieron"],
          ["hacer", "hice", "hizo", "hicieron"],
          ["estar", "estuve", "estuvo", "estuvieron"],
          ["poder", "pude", "pudo", "pudieron"],
          ["poner", "puse", "puso", "pusieron"],
          ["querer", "quise", "quiso", "quisieron"],
          ["venir", "vine", "vino", "vinieron"],
          ["decir", "dije", "dijo", "dijeron"],
          ["saber", "supe", "supo", "supieron"],
          ["dar / ver", "di / vi", "dio / vio", "dieron / vieron"],
        ],
      },
      { type: "h", text: "Imperfecto — الوصف والعادة" },
      {
        type: "p",
        text: "لا يجيب عن «ماذا حدث مرة؟» بل عن «كيف كان الحال؟» أو «ماذا كنت أفعل عادةً؟». نهاياته سهلة، والأفعال الشاذة فيه ثلاثة فقط: ser و ir و ver.",
      },
      {
        type: "table",
        caption: "تصريف imperfecto",
        headers: ["", "hablar", "comer / vivir", "ser", "ir", "ver"],
        rows: [
          ["yo", "hablaba", "comía", "era", "iba", "veía"],
          ["tú", "hablabas", "comías", "eras", "ibas", "veías"],
          ["él / ella", "hablaba", "comía", "era", "iba", "veía"],
          ["nosotros", "hablábamos", "comíamos", "éramos", "íbamos", "veíamos"],
          ["vosotros", "hablabais", "comíais", "erais", "ibais", "veíais"],
          ["ellos", "hablaban", "comían", "eran", "iban", "veían"],
        ],
      },
      {
        type: "examples",
        items: [
          { es: "De pequeño vivía aquí.", ar: "كنت أسكن هنا وأنا صغير." },
          { es: "Era alto y tenía un coche rojo.", ar: "كان طويلًا وكانت عنده سيارة حمراء." },
          { es: "Todos los días iba al colegio.", ar: "كان يذهب إلى المدرسة كل يوم." },
          { es: "Eran las cinco y llovía.", ar: "كانت الساعة الخامسة وكانت تمطر." },
        ],
      },
      { type: "h", text: "Pretérito perfecto — التجربة و«هذه الفترة»" },
      {
        type: "p",
        text: "يتكوّن من he / has / ha / hemos / habéis / han + اسم المفعول. المنتظم ينتهي بـ -ado (hablado) أو -ido (comido، vivido). والشاذ الأكثر تكرارًا: hecho، dicho، visto، puesto، escrito، vuelto، roto، abierto.",
      },
      {
        type: "examples",
        items: [
          { es: "Hoy he comido tarde.", ar: "أكلت اليوم متأخرًا." },
          { es: "¿Has estado en España?", ar: "هل سبق أن زرت إسبانيا؟" },
          { es: "Nunca he visto ese pueblo.", ar: "لم أرَ تلك القرية قط." },
          { es: "Todavía no he terminado.", ar: "لم أنتهِ بعد." },
        ],
      },
      {
        type: "table",
        caption: "كلمات تدلّك على الزمن",
        headers: ["الزمن", "كلمات مفتاحية"],
        rows: [
          [
            "indefinido",
            "ayer, anoche, el lunes pasado, la semana pasada, el año pasado, en 2019, hace dos días",
          ],
          [
            "imperfecto",
            "antes, de pequeño, siempre, todos los días, normalmente, a menudo, mientras",
          ],
          [
            "perfecto",
            "hoy, esta mañana, esta semana, este año, ya, todavía no, alguna vez, nunca",
          ],
        ],
      },
      {
        type: "callout",
        tone: "warn",
        title: "لا تخلط بينها الآن",
        text: "في A2: indefinido للحدث المنتهي (ayer fui)، و imperfecto للعادة والوصف (iba، era)، و perfecto لما يرتبط بالحاضر (hoy he ido، alguna vez he ido). أما الحكاية الكاملة التي تجمع بينها فتأتي في B1.",
      },
      { type: "h", text: "صيغة الأمر للمخاطَب tú" },
      {
        type: "list",
        items: [
          "الأمر المثبت يشبه صيغة él في المضارع: habla، come، vive.",
          "النهي يأخذ نهاية معاكسة: -ar ← -es، و -er/-ir ← -as: no hables، no comas، no vivas.",
          "أفعال شاذة في المثبت، احفظها في جمل: di، haz، ve، pon، sal، ten، ven، sé.",
          "نهيها يُبنى على صيغة yo في المضارع: no digas، no hagas، no pongas، no salgas، no tengas، no vengas. ومن الشاذ: no vayas، no seas.",
          "الضمير يلتصق بالأمر المثبت ويسبق النهي: Siéntate. / No te sientes.",
        ],
      },
      {
        type: "examples",
        items: [
          { es: "Habla más despacio, por favor.", ar: "تكلّم ببطء أكثر من فضلك." },
          { es: "No hables así.", ar: "لا تتكلم هكذا." },
          { es: "Ven aquí. No vengas tarde.", ar: "تعالَ إلى هنا. لا تأتِ متأخرًا." },
        ],
      },
      { type: "h", text: "الضمائر و a الشخصية" },
      {
        type: "table",
        caption: "ضمائر المفعول به",
        headers: ["الشخص", "مفعول مباشر", "مفعول غير مباشر (له)"],
        rows: [
          ["yo", "me", "me"],
          ["tú", "te", "te"],
          ["él / ella / usted", "lo / la", "le (← se قبل lo/la)"],
          ["nosotros", "nos", "nos"],
          ["vosotros", "os", "os"],
          ["ellos / ellas", "los / las", "les (← se قبل lo/la)"],
        ],
      },
      {
        type: "examples",
        items: [
          { es: "Veo a María.", ar: "أرى ماريا. تُضاف a قبل الشخص." },
          { es: "La veo.", ar: "أراها. la = هي في موضع المفعول به." },
          { es: "Le doy el libro.", ar: "أعطيه الكتاب. le = له." },
          { es: "Se lo doy.", ar: "أعطيه إياه. تصبح le هي se قبل lo." },
          { es: "Me levanto a las siete.", ar: "أستيقظ في السابعة. الضمير قبل الفعل المصرَّف." },
          { es: "Quiero verte. / Te quiero ver.", ar: "أريد أن أراك. مع المصدر يجوز الموضعان." },
        ],
      },
      { type: "h", text: "المقارنة والوجوب والاستمرار" },
      {
        type: "examples",
        items: [
          { es: "Madrid es más grande que Fez.", ar: "مدريد أكبر من فاس." },
          { es: "Este es menos caro.", ar: "هذا أقل ثمنًا." },
          { es: "Es tan alto como su hermano.", ar: "هو طويل مثل أخيه." },
          { es: "Es el mejor restaurante de la ciudad.", ar: "إنه أفضل مطعم في المدينة." },
          { es: "Tengo que trabajar.", ar: "يجب أن أعمل." },
          { es: "Hay que estudiar.", ar: "يجب الدراسة. صيغة عامة بلا فاعل محدد." },
          { es: "Estoy estudiando.", ar: "أنا أدرس الآن. estar + gerundio." },
        ],
      },
      {
        type: "p",
        text: "الصيغ الشاذة للمقارنة: bueno → mejor، malo → peor، grande (في العمر) → mayor، pequeño (في العمر) → menor. واسم الفاعل المستمر (gerundio): -ar ← -ando (hablando)، و -er/-ir ← -iendo (comiendo، viviendo). ومن الشاذ: leyendo، durmiendo، diciendo.",
      },
      { type: "h", text: "موضوعات A2" },
      {
        type: "list",
        items: [
          "التسوق والملابس والأسعار والشكوى البسيطة: Es muy caro. ¿Tiene otra talla?",
          "الصحة: me duele la cabeza, estoy enfermo, necesito una farmacia.",
          "السفر: el tren, el billete, la reserva, el hotel, la maleta.",
          "الدعوة والاعتذار: ¿Quieres venir? Lo siento, no puedo.",
          "النصيحة البسيطة: Puedes ir en autobús. Tienes que descansar.",
        ],
      },
      {
        type: "quiz",
        title: "تمرين A2",
        intro: "صرّف الفعل بين القوسين في الزمن المناسب.",
        items: [
          { q: "Ayer yo ___ al cine. (ir)", a: "fui", hint: "حدث منتهٍ" },
          { q: "De pequeño ___ en Fez. (vivir, yo)", a: "vivía", hint: "عادة في الماضي" },
          { q: "Hoy ___ tarde. (comer, yo)", a: "he comido", hint: "hoy ← perfecto" },
          { q: "Ella ___ la cena anoche. (hacer)", a: "hizo" },
          { q: "Mientras ___, yo leía. (llover)", a: "llovía", hint: "وصف الخلفية" },
          { q: "Yo ___ el autobús a las ocho. (coger)", a: "cogí" },
          { q: "¿___ estado en España? (tú)", a: "Has" },
          { q: "___ aquí, por favor. (venir, tú — أمر)", a: "Ven" },
          { q: "No ___ así. (hablar, tú — نهي)", a: "hables" },
          { q: "Veo a María. → ___ veo.", a: "La" },
          { q: "Madrid es ___ grande ___ Fez.", a: "más … que" },
          { q: "Ahora estoy ___ . (leer)", a: "leyendo" },
        ],
      },
      {
        type: "callout",
        tone: "tip",
        title: "اختبار A2",
        text: "تحدّث 90 ثانية عن يوم أمس: ماذا حدث (fui، comí، hice)، وكيف كان الجو والمكان (era، hacía، estaba). ثم قارن بين مدينتين باستعمال más… que.",
      },
      {
        type: "checks",
        items: [
          { id: "a2c1", text: "عشرة أفعال منتظمة في indefinido دون جدول" },
          { id: "a2c2", text: "fui, tuve, hice, estuve, dije تخرج تلقائيًا" },
          { id: "a2c3", text: "جملة عادة بـ imperfecto وجملة حدث بـ indefinido" },
          { id: "a2c4", text: "he estado / he hecho / he visto" },
          { id: "a2c5", text: "الأمر لـ tú مثبتًا ومنفيًا، مع ven و no vengas" },
          { id: "a2c6", text: "قارنت بين مكانين بصوت عالٍ" },
        ],
      },
    ],
  },
  {
    id: "b1",
    nav: "B1",
    kicker: "Umbral",
    title: "B1 — ناقِش وعبّر عن رأيك",
    lede: "تفهم النص الواضح عن العمل والسفر والأخبار البسيطة. تروي، وتعلّل، وتتمنى أن يفعل شخص آخر شيئًا.",
    blocks: [
      { type: "h", text: "الحكاية: indefinido مع imperfecto" },
      {
        type: "p",
        text: "الخلفية والعادة ← imperfecto. والحدث الذي قطعها ← indefinido. هذا هو الفرق الذي يُتمّ به B1 في أزمنة الماضي.",
      },
      {
        type: "examples",
        items: [
          {
            es: "Cuando era pequeño, vivía en un pueblo. Un día fui al mercado con mi padre y compré pan.",
            ar: "الوصف بـ era/vivía، والحدث بـ fui/compré.",
          },
          {
            es: "Llovía y no tenía paraguas. Entré en un café.",
            ar: "كانت تمطر (وصف). دخلتُ (حدث).",
          },
          {
            es: "Mientras estudiaba, sonó el teléfono.",
            ar: "بينما كنت أدرس، رنّ الهاتف.",
          },
        ],
      },
      { type: "h", text: "المستقبل والشرطي" },
      {
        type: "p",
        text: "تُضاف النهايات إلى المصدر كاملًا. المستقبل: é، ás، á، emos، éis، án. والشرطي: ía، ías، ía، íamos، íais، ían. والأفعال الشاذة يتغير جذرها، وهو الجذر نفسه في الزمنين: tendr-، har-، podr-، saldr-، vendr-، dir-، pondr-، querr-، sabr-، habr-.",
      },
      {
        type: "table",
        caption: "hablar في المستقبل والشرطي، و tener كمثال شاذ",
        headers: ["", "المستقبل", "الشرطي", "tener (مستقبل)"],
        rows: [
          ["yo", "hablaré", "hablaría", "tendré"],
          ["tú", "hablarás", "hablarías", "tendrás"],
          ["él / ella", "hablará", "hablaría", "tendrá"],
          ["nosotros", "hablaremos", "hablaríamos", "tendremos"],
          ["vosotros", "hablaréis", "hablaríais", "tendréis"],
          ["ellos", "hablarán", "hablarían", "tendrán"],
        ],
      },
      {
        type: "examples",
        items: [
          { es: "Mañana trabajaré.", ar: "سأعمل غدًا. مستقبل بسيط." },
          { es: "Me gustaría vivir en España.", ar: "أودّ أن أعيش في إسبانيا. صيغة مهذبة." },
          { es: "Podría ayudarte.", ar: "يمكنني أن أساعدك. احتمال بصيغة مهذبة." },
          { es: "Tendré tiempo el viernes.", ar: "سيكون لديّ وقت يوم الجمعة." },
          { es: "¿Podría repetir, por favor?", ar: "هل يمكنك أن تعيد من فضلك؟ (بأدب)" },
        ],
      },
      { type: "h", text: "Subjuntivo المضارع — للاستعمال اليومي فقط" },
      {
        type: "p",
        text: "لا تحفظه جدولًا جامدًا، بل احفظ الجمل. القاعدة: خذ صيغة yo في المضارع، واحذف o، ثم «اعكس» الحرف: أفعال -ar تأخذ e (hable)، وأفعال -er/-ir تأخذ a (coma، viva).",
      },
      {
        type: "table",
        caption: "subjuntivo المنتظم",
        headers: ["", "hablar", "comer", "vivir"],
        rows: [
          ["yo", "hable", "coma", "viva"],
          ["tú", "hables", "comas", "vivas"],
          ["él / ella", "hable", "coma", "viva"],
          ["nosotros", "hablemos", "comamos", "vivamos"],
          ["vosotros", "habléis", "comáis", "viváis"],
          ["ellos", "hablen", "coman", "vivan"],
        ],
      },
      {
        type: "table",
        caption: "الشاذ الضروري",
        headers: ["القاعدة", "الأمثلة"],
        rows: [
          [
            "من صيغة yo",
            "tengo → tenga، hago → haga، salgo → salga، digo → diga، pongo → ponga، vengo → venga، puedo → pueda، quiero → quiera، duermo → duerma",
          ],
          [
            "شاذ تمامًا",
            "ser → sea، ir → vaya، estar → esté، saber → sepa، haber → haya، dar → dé",
          ],
        ],
      },
      {
        type: "table",
        caption: "أين تستعمله في B1",
        headers: ["الحالة", "الجملة"],
        rows: [
          ["تريد أن يفعل شخص آخر شيئًا", "Quiero que vengas."],
          ["نصيحة أو أهمية", "Es importante que estudies."],
          ["شك أو نفي الرأي", "No creo que sea verdad."],
          ["تمنٍّ", "Ojalá tenga tiempo."],
          ["شعور", "Me alegra que estés bien."],
          ["مستقبل بعد cuando", "Cuando llegue, te llamo."],
          ["هدف مع شخص آخر", "Te lo explico para que lo entiendas."],
          ["رأي مؤكَّد ← indicativo", "Creo que es verdad. (بلا subjuntivo)"],
        ],
      },
      {
        type: "callout",
        tone: "warn",
        title: "الخطأ الذي يكشف أنك ما زلت في A2",
        text: "Quiero que vienes خطأ، والصواب Quiero que vengas. إذا كان الفاعل أنت نفسك فاستعمل المصدر: Quiero venir. وإذا كان الفاعل شخصًا آخر فاستعمل que + subjuntivo.",
      },
      { type: "h", text: "por أم para" },
      {
        type: "table",
        headers: ["por", "para"],
        rows: [
          ["السبب: Estoy aquí por el trabajo.", "الهدف: Estudio para trabajar."],
          ["المرور عبر: Caminamos por el parque.", "الوجهة: Salgo para casa."],
          ["المدة: Viajé por dos semanas.", "الموعد النهائي: Es para el lunes."],
          ["المقابل والشكر: Gracias por tu ayuda.", "المستفيد: Este regalo es para ti."],
          ["الوسيلة: Te llamo por teléfono.", "الرأي: Para mí, es fácil."],
        ],
      },
      { type: "h", text: "أدوات الربط التي تجعل كلامك B1" },
      {
        type: "examples",
        items: [
          { es: "porque / por eso", ar: "لأن / لذلك" },
          { es: "aunque", ar: "مع أنّ / رغم أنّ" },
          { es: "sin embargo", ar: "ومع ذلك" },
          { es: "mientras", ar: "بينما / في حين" },
          { es: "además", ar: "بالإضافة إلى ذلك" },
          { es: "por un lado… por otro lado…", ar: "من جهة… ومن جهة أخرى…" },
          { es: "cuando + مضارع", ar: "عندما… للعادة: Cuando tengo tiempo, leo." },
          { es: "cuando + subjuntivo", ar: "عندما… للمستقبل: Cuando tenga tiempo, leeré." },
          { es: "antes de / después de + مصدر", ar: "قبل أن / بعد أن. Antes de salir." },
          { es: "Si tengo tiempo, iré.", ar: "إذا كان لديّ وقت فسأذهب." },
          { es: "Se habla español aquí.", ar: "يُتكلَّم الإسبانية هنا. se للتعميم." },
        ],
      },
      { type: "h", text: "التعبير عن الرأي" },
      {
        type: "table",
        headers: ["العبارة", "المعنى", "الصيغة بعدها"],
        rows: [
          ["Creo que / Pienso que", "أظن أن / أعتقد أن", "indicativo"],
          ["Me parece que", "يبدو لي أن", "indicativo"],
          ["No creo que / No pienso que", "لا أظن أن", "subjuntivo"],
          ["En mi opinión, / Para mí,", "في رأيي", "—"],
          ["Estoy de acuerdo con…", "أنا موافق على…", "—"],
          ["Depende de…", "يتوقف على…", "—"],
          ["Lo bueno / Lo malo es que…", "الجيد / السيئ أن…", "indicativo"],
        ],
      },
      { type: "h", text: "عمّ تتحدث" },
      {
        type: "list",
        items: [
          "العمل والدراسة: horario, jefe, compañeros, experiencia, currículum.",
          "العلاقات والمشكلات: discutir, estar de acuerdo, proponer, solucionar.",
          "الأخبار البسيطة: según el artículo, el problema es que…",
          "البريد الإلكتروني الرسمي: Estimado/a… Le escribo para… Un saludo. وغير الرسمي: Hola… Un abrazo.",
        ],
      },
      {
        type: "quiz",
        title: "تمرين B1",
        intro: "اختر الصيغة الصحيحة أو صرّف الفعل.",
        items: [
          { q: "Quiero que tú ___ . (venir)", a: "vengas", hint: "فاعل آخر ← subjuntivo" },
          { q: "Creo que ___ verdad. (ser)", a: "es", hint: "رأي مؤكَّد" },
          { q: "No creo que ___ verdad. (ser)", a: "sea", hint: "نفي الرأي" },
          { q: "Mañana ___ tiempo. (tener, yo)", a: "tendré" },
          { q: "Me ___ viajar a Sevilla. (gustar — شرطي)", a: "gustaría" },
          {
            q: "Cuando ___ a casa, te llamaré. (llegar, yo)",
            a: "llegue",
            hint: "cuando + مستقبل",
          },
          { q: "Si ___ tiempo, iré. (tener, yo)", a: "tengo", hint: "si + مضارع" },
          { q: "Estudio ___ aprobar el examen.", a: "para", hint: "هدف" },
          { q: "Gracias ___ todo.", a: "por", hint: "شكر" },
          { q: "Ojalá ___ sol mañana. (hacer)", a: "haga" },
          { q: "Cuando era niño, ___ al fútbol. (jugar)", a: "jugaba" },
          {
            q: "Es importante que ___ cada día. (practicar, tú)",
            a: "practiques",
            hint: "c ← qu قبل e",
          },
        ],
      },
      {
        type: "callout",
        tone: "tip",
        title: "اختبار B1",
        text: "تحدّث دقيقتين برأيك في موضوع تعرفه. يجب أن يتضمن كلامك: الماضي (قصة قصيرة فقط)، ورأيًا بـ creo que، وسببًا بـ porque، واعتراضًا بـ aunque، وأمنية بـ quiero que أو ojalá + subjuntivo. ثم لخّص نصًا قصيرًا بكلماتك دون أن تقرأه.",
      },
      {
        type: "checks",
        items: [
          { id: "b1c1", text: "حكاية فيها era/llovía و fui/entré" },
          { id: "b1c2", text: "trabajaré و me gustaría دون خلط" },
          { id: "b1c3", text: "Quiero que vengas و Quiero venir، كلتاهما صحيحة" },
          { id: "b1c4", text: "خمس صيغ شاذة: sea, tenga, vaya, haga, pueda" },
          { id: "b1c5", text: "جملتان بـ por وجملتان بـ para" },
          { id: "b1c6", text: "سجّلت رأيًا مدته دقيقتان" },
        ],
      },
    ],
  },
  {
    id: "af3al",
    nav: "الأفعال",
    kicker: "احفظ هذه",
    title: "قائمة الأفعال بالترتيب",
    lede: "لا تحفظ 500 فعل. أتقن هذه الأفعال، والباقي سيأتي من الاستماع.",
    blocks: [
      {
        type: "table",
        caption: "A1 — المضارع",
        headers: ["الفعل", "المعنى", "ملاحظة"],
        rows: [
          ["ser", "يكون (هوية)", "soy, eres, es"],
          ["estar", "يكون (حالة / مكان)", "estoy, estás, está"],
          ["tener", "يملك / عنده", "tengo, tienes"],
          ["ir", "يذهب", "voy, vas, va"],
          ["hacer", "يفعل", "hago"],
          ["haber", "يوجد", "hay"],
          ["poder", "يستطيع", "puedo (o→ue)"],
          ["querer", "يريد", "quiero (e→ie)"],
          ["venir", "يأتي", "vengo, vienes"],
          ["decir", "يقول", "digo, dices"],
          ["salir", "يخرج", "salgo"],
          ["poner", "يضع", "pongo"],
          ["ver", "يرى", "veo"],
          ["dar", "يعطي", "doy"],
          ["saber / conocer", "يعرف (معلومة) / يعرف (شخصًا)", "sé / conozco"],
          ["hablar / vivir / trabajar / estudiar", "يتكلم / يعيش / يعمل / يدرس", "منتظمة"],
          ["llamarse / gustar", "يُسمّى / يعجب", "مع ضمير"],
        ],
      },
      {
        type: "table",
        caption: "A2 — أضف الماضي والأمر",
        headers: ["الفعل", "indefinido", "ملاحظة"],
        rows: [
          ["ir / ser", "fui, fue", "الصيغة نفسها"],
          ["tener", "tuve, tuvo", ""],
          ["hacer", "hice, hizo", "hizo بحرف z"],
          ["estar", "estuve, estuvo", ""],
          ["decir", "dije, dijo", ""],
          ["poner", "puse, puso", ""],
          ["poder / querer", "pude / quise", ""],
          ["venir", "vine, vino", ""],
          ["imperfecto", "hablaba / comía / era / iba / veía", "الوصف"],
          ["perfecto", "he hablado, he hecho, he visto", "اليوم والتجربة"],
        ],
      },
      {
        type: "table",
        caption: "B1 — أضف هذه الصيغ فقط",
        headers: ["الصيغة", "مثال"],
        rows: [
          ["المستقبل", "hablaré, tendré, haré, podré"],
          ["الشرطي", "hablaría, me gustaría, podría"],
          ["subjuntivo", "hable, sea, esté, tenga, vaya, haga"],
          ["الشرط", "Si tengo tiempo, iré."],
        ],
      },
      {
        type: "table",
        caption: "فعل واحد في كل الأزمنة: tener (yo)",
        headers: ["الزمن", "الصيغة", "المعنى"],
        rows: [
          ["presente", "tengo", "عندي"],
          ["indefinido", "tuve", "كان عندي (مرة وانتهت)"],
          ["imperfecto", "tenía", "كان عندي (وصف / عادة)"],
          ["perfecto", "he tenido", "كان لديّ (حتى الآن)"],
          ["futuro", "tendré", "سيكون عندي"],
          ["condicional", "tendría", "سيكون عندي (لو…)"],
          ["subjuntivo", "(que) tenga", "أن يكون عندي"],
          ["imperativo (tú)", "ten / no tengas", "Ten cuidado = انتبه. No tengas miedo = لا تخف."],
        ],
      },
      {
        type: "links",
        items: [
          {
            label: "Conjuguemos",
            href: "https://conjuguemos.com",
            note: "صرّف فعلًا واحدًا كل يوم في 5 دقائق.",
          },
          {
            label: "StudySpanish — الأفعال",
            href: "https://studyspanish.com",
            note: "دروس مجانية مع الصوت.",
          },
          {
            label: "SpanishDict — التصريف",
            href: "https://www.spanishdict.com",
            note: "اكتب أي فعل وشاهد كل أزمنته.",
          },
        ],
      },
    ],
  },
  {
    id: "masadir",
    nav: "المصادر",
    kicker: "المصادر بالتحديد",
    title: "أين تتعلم كل شيء",
    lede: "لا تستعمل عشرة تطبيقات. هذه القائمة هي الطريق، ولكل رابط وظيفة واحدة.",
    blocks: [
      {
        type: "callout",
        tone: "rule",
        title: "الستة التي تكفيك",
        text: "Language Transfer للقواعد. Dreaming Spanish للاستماع. ¿Cómo se dice…? الكتاب الذي فيه ترجمة عربية. SpanishDict للقاموس. StudySpanish و Conjuguemos للتمارين. DELE لتعرف هل أتممت المستوى.",
      },
      {
        type: "links",
        items: [
          {
            label: "Language Transfer — Complete Spanish",
            href: "https://www.languagetransfer.org/complete-spanish",
            note: "90 درسًا صوتيًا مجانيًا من الصفر. أوقِف التسجيل وأجب بصوت عالٍ. هذا هو كتاب القواعد الخاص بك.",
          },
          {
            label: "Dreaming Spanish — Superbeginner",
            href: "https://www.youtube.com/playlist?list=PLlpPf-YgbU7GbOHc3siOGQ5KmVSngZucl",
            note: "الاستماع من الصفر: فيديوهات كاملة بالإسبانية مع الرسم. إذا لم تفهم نحو 70٪ فارجع إلى فيديو أسهل.",
          },
          {
            label: "Dreaming Spanish — الموقع",
            href: "https://www.dreaming.com",
            note: "المحتوى نفسه مرتبًا حسب المستوى. النسخة المجانية تكفي في البداية.",
          },
          {
            label: "¿Cómo se dice…? A1 و A2",
            href: "https://todoele.net/manuales-editoriales/fundacion-montemadrid",
            note: "كتاب من مؤسسة Fundación Montemadrid. مستوى A1 فيه ترجمة إلى العربية، ويوجد A2 أيضًا. النص الكامل والتسجيلات الصوتية متاحة من الفهرس.",
          },
          {
            label: "SpanishDict",
            href: "https://www.spanishdict.com",
            note: "قاموس ونطق وأمثلة وتصريف. استعمله كل يوم.",
          },
          {
            label: "SpanishDict — دليل القواعد",
            href: "https://www.spanishdict.com/guide",
            note: "شرح القواعد بالترتيب مع تمارين.",
          },
          {
            label: "StudySpanish",
            href: "https://studyspanish.com",
            note: "دروس مجانية في القواعد والنطق والأفعال.",
          },
          {
            label: "Conjuguemos",
            href: "https://conjuguemos.com",
            note: "تدريب على التصريف. فعل واحد يوميًا أفضل من 40 فعلًا مرة في الشهر.",
          },
          {
            label: "Plan curricular — Instituto Cervantes",
            href: "https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/plan.htm",
            note: "الخريطة الرسمية للمستويات، موجهة للأساتذة لا للطلاب. ارجع إليها إذا أردت أن تعرف هل موضوع ما من مستواك.",
          },
          {
            label: "نماذج DELE A1 A2 B1",
            href: "https://examenes.cervantes.es/es/dele/preparar-prueba",
            note: "الامتحان الرسمي. حُلّ نموذج A1 فقط بعد أن تُتمّ A1، وكذلك A2 و B1.",
          },
          {
            label: "WordReference",
            href: "https://www.wordreference.com",
            note: "قاموس ثانٍ، ومنتداه مفيد إذا كانت للكلمة معانٍ عدة.",
          },
          {
            label: "قاموس RAE",
            href: "https://dle.rae.es",
            note: "القاموس الرسمي للأكاديمية الملكية الإسبانية. مناسب من B1 فما فوق؛ ما زال مبكرًا عليك الآن.",
          },
          {
            label: "Easy Spanish",
            href: "https://www.youtube.com/@EasySpanish",
            note: "حوارات في الشارع. ابدأ بها من A2، لا من اليوم الأول.",
          },
          {
            label: "Instituto Cervantes Casablanca",
            href: "https://casablanca.cervantes.es",
            note: "إذا أردت دروسًا حضورية. توجد مراكز أخرى في المغرب، ولا يوجد مركز في بني ملال.",
          },
        ],
      },
      { type: "h", text: "كتاب ورقي واحد إن أردت" },
      {
        type: "p",
        text: "كتاب Gramática de uso del español A1-A2 لمؤلفيه Luis Aragonés و Ramón Palencia، دار Editorial SM، ثم الجزء B1-B2. هذا ما يستعمله الأساتذة. لا تشترِ عشرة كتب؛ فالباقي كله مجاني في الروابط أعلاه.",
      },
      {
        type: "list",
        items: [
          "على YouTube من A2: قناة Butterfly Spanish إذا أردت الشرح بالإنجليزية.",
          "من B1: قناة Español con Juan، بإسبانية إسبانيا وبنطق واضح.",
          "Anki إذا أردت البطاقات: مجموعة «Spanish 5000» للكلمات الأكثر تكرارًا. عشر بطاقات جديدة يوميًا، لا خمسين.",
        ],
      },
    ],
  },
  {
    id: "program",
    nav: "البرنامج",
    kicker: "كل يوم",
    title: "من 45 إلى 70 دقيقة",
    lede: "الروتين نفسه حتى يصبح عادة. التنقل بين التطبيقات هو ما يقتل التقدم.",
    blocks: [
      {
        type: "table",
        caption: "اليوم الثابت",
        headers: ["المدة", "ماذا تفعل", "أين"],
        rows: [
          [
            "20 د",
            "درس واحد. أوقِف التسجيل وأجب بصوت عالٍ، ولا تستمع صامتًا.",
            "Language Transfer",
          ],
          ["15 د", "فيديو تفهم معظمه دون ترجمة.", "Dreaming Spanish"],
          [
            "15 د",
            "درس من الكتاب أو من SpanishDict، ثم اكتب 5 جمل عن يومك وانطقها.",
            "¿Cómo se dice…?",
          ],
          ["5 د", "صرّف فعلًا واحدًا: اليوم في المضارع، ثم في الماضي.", "Conjuguemos"],
        ],
      },
      {
        type: "p",
        text: "كل يوم أحد: سجّل صوتك دقيقة واحدة واستمع إليه، فهذا هو التصحيح. إذا كان نطقك غير مفهوم فارجع إلى النطق ولا تُضِف قواعد جديدة.",
      },
      { type: "h", text: "الأسبوع الأول يومًا بيوم" },
      {
        type: "checks",
        items: [
          { id: "w1d1", text: "اليوم 1: h j ñ rr p + عشر تحيات بصوت عالٍ" },
          { id: "w1d2", text: "اليوم 2: soy / eres / es + الجنسية والاسم. ثماني جمل" },
          { id: "w1d3", text: "اليوم 3: estoy en… والبيت والمدينة" },
          { id: "w1d4", text: "اليوم 4: el/la وعشرون اسمًا مع صفاتها بعدها" },
          { id: "w1d5", text: "اليوم 5: الأرقام حتى 100 و Tengo … años" },
          { id: "w1d6", text: "اليوم 6: hablar, estudiar, trabajar في المضارع" },
          { id: "w1d7", text: "اليوم 7: تسجيل تقديم مدته 45 ثانية + 15 دقيقة استماع" },
        ],
      },
      { type: "h", text: "بعد الأسبوع الأول" },
      {
        type: "list",
        items: [
          "الأسبوع 2: comer و vivir، ثم tener و hacer.",
          "الأسبوع 3: ir, querer, poder, gustar, voy a.",
          "الأسبوع 4: الوقت والاتجاهات والبيت.",
          "الأسبوع 5: الطعام والمطعم والروتين مع me levanto.",
          "الأسبوع 6: أسئلة كاملة ونص قصير عن نفسك. اطّلع على نموذج القراءة في DELE A1 دون أن تحله كاملًا.",
          "الأسبوعان 7–8: ثبّت A1. أعد Language Transfer من البداية بسرعة. اختبار الدقيقة.",
          "A2: شهر لـ indefinido، وشهر لـ imperfecto و perfecto، وأسبوعان للأمر والضمائر.",
          "B1: لا تبدأه حتى تنجح في اختبار A2. شهر للحكايات، وشهر للمستقبل والشرطي، وشهر لـ subjuntivo اليومي.",
        ],
      },
      {
        type: "callout",
        tone: "tip",
        title: "التكرار المتباعد",
        text: "راجع ما تعلمته بعد يوم، ثم بعد ثلاثة أيام، ثم بعد أسبوع، ثم بعد شهر. المراجعة القصيرة في الوقت المناسب أنفع من ساعة كاملة مرة واحدة.",
      },
      {
        type: "checks",
        items: [
          { id: "p1", text: "ثبّت Language Transfer على الهاتف" },
          { id: "p2", text: "حفظت قائمة Superbeginner" },
          { id: "p3", text: "فتحت فهرس ¿Cómo se dice…?" },
          { id: "p4", text: "يوم الأحد فيه تسجيل، وليس راحة كاملة" },
        ],
      },
    ],
  },
  {
    id: "imtihan",
    nav: "الاختبار",
    kicker: "دون ورقة",
    title: "اعرف هل أتممت المستوى",
    lede: "الامتحان ليس هو الدراسة. لا تجتزه إلا في النهاية، لتكتشف الثغرات.",
    blocks: [
      {
        type: "table",
        headers: ["بعد", "افعل هذا بصوت عالٍ", "ثم حُلّ"],
        rows: [
          ["A1", "تقديم دقيقة: الاسم، البلد، العمل، السكن، ما تحب، خطة الغد", "نموذج DELE A1"],
          ["A2", "90 ثانية عن يوم أمس + مقارنة بين مدينتين", "نموذج DELE A2"],
          ["B1", "دقيقتان من الرأي مع porque و aunque و quiero que", "نموذج DELE B1"],
        ],
      },
      {
        type: "table",
        caption: "أقسام امتحان DELE",
        headers: ["القسم", "ماذا يقيس"],
        rows: [
          ["Comprensión de lectura", "فهم المقروء: نصوص قصيرة وإعلانات ورسائل"],
          ["Comprensión auditiva", "فهم المسموع: حوارات وإعلانات صوتية"],
          ["Expresión e interacción escritas", "التعبير الكتابي: رسالة أو نص قصير"],
          ["Expresión e interacción orales", "التعبير الشفهي: تقديم ووصف صورة وحوار مع الممتحِن"],
        ],
      },
      {
        type: "links",
        items: [
          {
            label: "نماذج الامتحان والتسجيلات الصوتية",
            href: "https://examenes.cervantes.es/es/dele/preparar-prueba",
            note: "من معهد ثربانتس: قراءة واستماع وكتابة ومحادثة، مع التصحيح.",
          },
        ],
      },
      {
        type: "list",
        items: [
          "الكتابة: 60 إلى 80 كلمة في A2، ونحو 120 إلى 150 في B1. اكتب دون مترجم، ثم صحّح خمسة أخطاء فقط.",
          "الاستماع: مرة دون نص، ومرة مع النص، ومرة ثالثة دون نص. لا تقرأ النص أولًا.",
          "إذا رسبت في قسم ما فلا تُعِد المستوى كله. ارجع إلى الثغرة فقط، وهي غالبًا الأزمنة أو الضمائر.",
        ],
      },
      {
        type: "callout",
        tone: "warn",
        title: "علامة أنك لم تصل بعد",
        text: "إذا كنت تفكر بالعربية ثم تترجم، فما زلت في الطريق. الجملة التي تخرج وحدها، حتى لو فيها خطأ صغير، أفضل من جملة مترجمة كاملة. الخطأ الصغير يُصحَّح، أما الترجمة فتقيّدك.",
      },
    ],
  },
];

/** The original notebook pages, kept as guides and level reviews. */
export const sections: Section[] = [
  core[0],
  extraSections.nutq,
  ...core.slice(1, 4),
  ...practiceSections,
  extraSections.tamarin,
  ...core.slice(4),
];
