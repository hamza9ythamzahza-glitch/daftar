import type { Section } from "@/lib/notes";

const nutq: Section = {
  id: "nutq",
  nav: "النطق",
  kicker: "Pronunciación",
  title: "النطق والنبر",
  lede: "الإسبانية تُكتب كما تُنطق تقريبًا. إذا أتقنت القواعد القليلة في هذه الصفحة، استطعت قراءة أي كلمة بصوت صحيح.",
  blocks: [
    { type: "h", text: "الحروف المتحركة الخمسة" },
    {
      type: "p",
      text: "في الإسبانية خمسة أصوات متحركة فقط، وكلها قصيرة وصافية: a كالفتحة، e بين الفتحة والكسرة، i كالكسرة، o بين الفتحة والضمة، u كالضمة. والعربية لا تميّز بين e و i ولا بين o و u، لذلك يخلط الناطقون بها بينها؛ فانتبه، لأن المعنى يتغير.",
    },
    {
      type: "examples",
      items: [
        { es: "peso / piso", ar: "وزن / شقة" },
        { es: "mesa / misa", ar: "طاولة / قدّاس" },
        { es: "oso / uso", ar: "دب / استعمال" },
        { es: "pero / perro", ar: "لكن / كلب (r خفيفة مقابل rr مكررة)" },
        { es: "caro / carro", ar: "غالٍ / عربة" },
      ],
    },
    { type: "h", text: "حرفا c و g: كل شيء يتوقف على الحرف الذي بعدهما" },
    {
      type: "table",
      caption: "اقرأ الجدول أفقيًا",
      headers: ["الكتابة", "الصوت", "أمثلة"],
      rows: [
        ["ca, co, cu", "ك", "casa, cosa, cuna"],
        ["ce, ci / za, zo, zu", "th (ث) في إسبانيا", "cena, cine, zapato, zumo"],
        ["que", "كِ (كسرة)، والـ u صامتة", "queso, querer"],
        ["qui", "كي، والـ u صامتة", "quince, química"],
        ["ga, go, gu", "غ خفيفة (g)", "gato, goma, gusto"],
        ["ge, gi / ja, je, ji, jo, ju", "خ", "gente, girar, jamón, jefe"],
        ["gue, gui", "g، والـ u صامتة", "guerra, guitarra"],
        ["güe, güi", "gw، والـ u تُنطق", "pingüino, vergüenza"],
      ],
    },
    { type: "h", text: "أصوات أخرى" },
    {
      type: "list",
      items: [
        "h لا تُنطق أبدًا: hola، hablar، ahora.",
        "ch مثل «تش»: chico، mucho، noche.",
        "ll و y تُنطقان «ي» في معظم إسبانيا: llamar، yo، playa.",
        "d بين حرفين متحركين أو في آخر الكلمة خفيفة جدًا تشبه «ذ»: cansado، Madrid.",
        "b و v صوت واحد: «ب» في أول الكلمة، وأخفّ بين حرفين متحركين: vaso، beber، uva.",
        "x بين حرفين متحركين تُنطق «كس»: taxi، examen. وفي México تُنطق «خ».",
        "ñ مثل «ني» الملتصقة: año، mañana، España.",
      ],
    },
    { type: "h", text: "النبر: أين تضغط على الكلمة؟" },
    {
      type: "table",
      caption: "ثلاث قواعد تكفي لكل الكلمات",
      headers: ["القاعدة", "أين النبر", "أمثلة"],
      rows: [
        ["الكلمة تنتهي بحرف متحرك أو n أو s", "المقطع قبل الأخير", "CA-sa, HA-blan, LI-bros"],
        ["الكلمة تنتهي بحرف ساكن غير n و s", "المقطع الأخير", "ha-BLAR, ciu-DAD, es-pa-ÑOL"],
        ["عليها علامة (´)", "حيث العلامة دائمًا", "ca-FÉ, ÁR-bol, te-LÉ-fo-no, can-CIÓN"],
      ],
    },
    {
      type: "callout",
      tone: "tip",
      title: "علامة النبر تفرّق بين كلمتين",
      text: "tú (أنت) / tu (ـك للملكية). él (هو) / el (أداة التعريف). sí (نعم) / si (إذا). sé (أعرف) / se (ضمير). más (أكثر) / mas (لكن، نادرة). té (الشاي) / te (ضمير). qué، dónde، cómo تأخذ العلامة في السؤال فقط.",
    },
    { type: "h", text: "علامات الترقيم والتنغيم" },
    {
      type: "p",
      text: "يبدأ السؤال بعلامة مقلوبة وينتهي بعلامة عادية: ¿Cómo estás? وكذلك التعجب: ¡Qué bien! وفي السؤال الذي جوابه «نعم» أو «لا» يرتفع الصوت في آخر الجملة: ¿Tienes tiempo? أما أسئلة qué و dónde فينخفض الصوت في آخرها.",
    },
    {
      type: "quiz",
      title: "تمرين النطق",
      intro: "أين يقع النبر؟ قل الكلمة بصوت عالٍ ثم تحقق.",
      items: [
        { q: "hablan", a: "HA-blan", hint: "تنتهي بـ n" },
        { q: "ciudad", a: "ciu-DAD", hint: "تنتهي بـ d" },
        { q: "examen", a: "e-XA-men", hint: "تنتهي بـ n" },
        { q: "lápiz", a: "LÁ-piz", hint: "العلامة تخالف القاعدة" },
        { q: "comer", a: "co-MER" },
        { q: "música", a: "MÚ-si-ca" },
        { q: "guitarra — كيف تُنطق gui؟", a: "«غي» والـ u صامتة" },
        { q: "gente — كيف تُنطق ge؟", a: "«خِ» مثل j" },
      ],
    },
    {
      type: "checks",
      items: [
        { id: "nt1", text: "ميّزت بين peso و piso وبين oso و uso" },
        { id: "nt2", text: "قرأت جدول c و g كاملًا بصوت عالٍ" },
        { id: "nt3", text: "طبّقت قواعد النبر على عشر كلمات من قسم «كلمات»" },
      ],
    },
  ],
};

const tamarin: Section = {
  id: "tamarin",
  nav: "تمارين",
  kicker: "Ejercicios",
  title: "تمارين مراجعة مع الأجوبة",
  lede: "حلّ كل تمرين على ورقة أو في ذهنك أولًا، ثم اضغط «أظهر الجواب». إذا أخطأت في سؤال فارجع إلى درس المستوى المذكور.",
  blocks: [
    {
      type: "quiz",
      title: "1. ترجم إلى الإسبانية (A1–B1)",
      items: [
        { q: "اسمي حمزة وأنا من المغرب.", a: "Me llamo Hamza y soy de Marruecos." },
        { q: "أين المحطة من فضلك؟", a: "¿Dónde está la estación, por favor?" },
        { q: "لا يعجبني الاستيقاظ باكرًا.", a: "No me gusta madrugar." },
        { q: "ذهبت أمس إلى السوق.", a: "Ayer fui al mercado." },
        { q: "هل سبق أن زرت إسبانيا؟", a: "¿Has estado en España?" },
        { q: "سأدرس غدًا.", a: "Mañana voy a estudiar. / Mañana estudiaré." },
        { q: "أريدك أن تأتي يوم السبت.", a: "Quiero que vengas el sábado." },
        { q: "لا أظن أن هذا صعب.", a: "No creo que sea difícil." },
      ],
    },
    {
      type: "quiz",
      title: "2. ser أم estar أم hay؟",
      items: [
        { q: "En mi barrio ___ una farmacia.", a: "hay", hint: "وجود شيء" },
        { q: "La farmacia ___ al lado del banco.", a: "está", hint: "مكان شيء محدد" },
        { q: "Mi hermano ___ enfermero.", a: "es", hint: "مهنة" },
        { q: "Hoy ___ muy cansado. (yo)", a: "estoy", hint: "حالة" },
        { q: "¿Qué hora ___?", a: "es", hint: "الوقت" },
        { q: "La sopa ___ fría.", a: "está", hint: "حالة الآن" },
      ],
    },
    {
      type: "quiz",
      title: "3. صحّح الخطأ",
      intro: "في كل جملة خطأ واحد شائع.",
      items: [
        { q: "Yo soy en casa.", a: "Yo estoy en casa.", hint: "المكان ← estar" },
        { q: "Me gusta los libros.", a: "Me gustan los libros.", hint: "المحبوب جمع" },
        { q: "La problema es grande.", a: "El problema es grande.", hint: "problema مذكر" },
        { q: "Ayer he ido al cine.", a: "Ayer fui al cine.", hint: "ayer ← indefinido في إسبانيا" },
        { q: "Quiero que vienes.", a: "Quiero que vengas.", hint: "subjuntivo" },
        { q: "Estudio por aprobar.", a: "Estudio para aprobar.", hint: "الهدف ← para" },
        {
          q: "Cuando llegaré, te llamo.",
          a: "Cuando llegue, te llamo.",
          hint: "cuando + مستقبل ← subjuntivo",
        },
        { q: "Mañana voy estudiar.", a: "Mañana voy a estudiar.", hint: "ir a + مصدر" },
      ],
    },
    {
      type: "quiz",
      title: "4. اكتب، ثم قارن بالنموذج",
      intro: "لا يوجد جواب واحد صحيح. النموذج يريك المستوى المطلوب فقط.",
      items: [
        {
          q: "A1: اكتب خمس جمل عن يومك.",
          a: "Me levanto a las siete. Desayuno té y pan. Voy al trabajo en autobús. Por la tarde estudio español. Ceno a las nueve.",
        },
        {
          q: "A2: ماذا فعلت في عطلة نهاية الأسبوع؟",
          a: "El sábado fui al mercado y compré fruta. Hacía buen tiempo y había mucha gente. El domingo estuve en casa y vi una película.",
        },
        {
          q: "B1: هل العيش في مدينة كبيرة أفضل؟ أعطِ رأيك.",
          a: "Creo que en una ciudad grande hay más trabajo, aunque la vida es más cara. Por eso prefiero una ciudad mediana. Ojalá haya más oportunidades en las ciudades pequeñas.",
        },
      ],
    },
    {
      type: "checks",
      items: [
        { id: "ex1", text: "حللت تمرين الترجمة دون النظر إلى الأجوبة" },
        { id: "ex2", text: "صحّحت الأخطاء الثمانية وفهمت سبب كل خطأ" },
        { id: "ex3", text: "كتبت نصوص التمرين الرابع وقرأتها بصوت عالٍ" },
      ],
    },
  ],
};

export const extraSections = { nutq, tamarin };
