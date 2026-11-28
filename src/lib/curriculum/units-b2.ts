import type { Unit } from "./types";

export const unitsB2: Unit[] = [
  {
    id: "subjuntivo-valor",
    level: "B2",
    es: "El subjuntivo: deseos, emociones y valoraciones",
    title: "الرغبة والمشاعر والتقييم بصيغة subjuntivo",
    lede: "تنتقل من subjuntivo «اليومي» إلى استعماله الكامل بعد أفعال التأثير والمشاعر وعبارات التقييم، وتتعلم pretérito perfecto de subjuntivo.",
    objectives: [
      "تميّز الأفعال التي يتبعها subjuntivo من التي يتبعها indicativo.",
      "تستعمل subjuntivo بعد المشاعر: me molesta que، me sorprende que.",
      "تقيّم الوقائع: es lógico que، es una pena que، está claro que.",
      "تصرّف perfecto de subjuntivo: haya hecho، hayas visto.",
    ],
    vocab: [
      {
        title: "أفعال المشاعر والتأثير",
        rows: [
          ["alegrarse de que", "يفرح بأنّ"],
          ["molestar que", "يزعج أنّ", "يُصرَّف مثل gustar: Me molesta que…"],
          ["sorprender que", "يفاجئ أنّ"],
          ["preocupar que", "يقلق أنّ"],
          ["dar miedo que", "يخيف أنّ"],
          ["dar igual que", "لا يهمّ أنّ"],
          ["lamentar que", "يأسف لأنّ"],
          ["temer que", "يخشى أنّ"],
          ["exigir que", "يطالب بأنّ"],
          ["prohibir que", "يمنع أنّ"],
          ["permitir que", "يسمح بأنّ"],
          ["aconsejar que", "ينصح بأنّ"],
          ["rogar que (o→ue)", "يرجو أنّ"],
          ["insistir en que", "يُلحّ على أنّ"],
          ["impedir que (e→i)", "يحول دون أنّ"],
        ],
      },
      {
        title: "عبارات التقييم",
        rows: [
          ["es lógico que", "من المنطقي أنّ"],
          ["es normal que", "من الطبيعي أنّ"],
          ["es una pena que", "من المؤسف أنّ"],
          ["es increíble que", "لا يُصدَّق أنّ"],
          ["es fundamental que", "من الضروري جدًّا أنّ"],
          ["es preferible que", "من الأفضل أنّ"],
          ["más vale que", "الأحسن أنّ"],
          ["no es que", "ليس الأمر أنّ"],
          ["está claro que", "من الواضح أنّ", "+ indicativo"],
          ["es evidente que", "من البديهي أنّ", "+ indicativo"],
          ["es cierto que", "صحيح أنّ", "+ indicativo"],
          ["no es cierto que", "ليس صحيحًا أنّ", "+ subjuntivo"],
        ],
      },
    ],
    grammar: [
      { type: "h", text: "القاعدة العامة: هل تقرّر واقعًا أم تتفاعل معه؟" },
      {
        type: "p",
        text: "إذا كانت الجملة الرئيسية تقرّر حقيقة أو تؤكدها (sé que، es verdad que، está claro que) فالفعل التابع في indicativo. وإذا كانت تعبّر عن رغبة أو تأثير أو شعور أو تقييم أو شك، فالتابع في subjuntivo، بشرط أن يختلف الفاعلان.",
      },
      {
        type: "table",
        caption: "مجموعات subjuntivo",
        headers: ["المجموعة", "أمثلة على الجملة الرئيسية", "مثال"],
        rows: [
          [
            "الرغبة والتأثير",
            "querer, pedir, exigir, prohibir, aconsejar",
            "Te pido que me escuches.",
          ],
          ["المشاعر", "me alegra, me molesta, siento, temo", "Siento que no puedas venir."],
          ["التقييم", "es lógico, es una pena, es importante", "Es una pena que llueva."],
          ["الشك والنفي", "dudo, no creo, no es cierto", "Dudo que lo sepa."],
          [
            "التقرير والتأكيد ← indicativo",
            "sé, creo, es verdad, está claro",
            "Está claro que lo sabe.",
          ],
        ],
      },
      { type: "h", text: "Pretérito perfecto de subjuntivo" },
      {
        type: "p",
        text: "subjuntivo من haber + اسم المفعول: haya، hayas، haya، hayamos، hayáis، hayan + -ado / -ido. نستعمله عندما يكون الحدث التابع قد وقع قبل لحظة الكلام، والجملة الرئيسية في الحاضر.",
      },
      {
        type: "table",
        headers: ["", "terminar"],
        rows: [
          ["yo", "haya terminado"],
          ["tú", "hayas terminado"],
          ["él / ella / usted", "haya terminado"],
          ["nosotros", "hayamos terminado"],
          ["vosotros", "hayáis terminado"],
          ["ellos / ustedes", "hayan terminado"],
        ],
      },
      {
        type: "examples",
        items: [
          { es: "Me alegro de que hayas aprobado.", ar: "يسعدني أنك نجحت. (النجاح وقع قبل الآن)" },
          { es: "No creo que hayan llegado todavía.", ar: "لا أظن أنهم وصلوا بعد." },
          { es: "Es raro que no haya llamado.", ar: "من الغريب أنه لم يتصل." },
        ],
      },
      {
        type: "callout",
        tone: "rule",
        title: "فاعل واحد ← مصدر",
        text: "Me alegro de verte (أنا أفرح وأنا أراك) لكن Me alegro de que me veas (أنا أفرح وأنت ترى). Es importante dormir bien (حكم عام) لكن Es importante que duermas bien (موجَّه إلى شخص).",
      },
      {
        type: "callout",
        tone: "warn",
        title: "creer و pensar في النفي والسؤال",
        text: "Creo que tiene razón (indicativo) لكن No creo que tenga razón (subjuntivo). وفي السؤال يجوز الوجهان: ¿Crees que tiene / tenga razón? الثاني يعبّر عن شك أكبر.",
      },
    ],
    examples: [
      { es: "Mis padres insisten en que estudie Medicina.", ar: "يُلحّ والداي على أن أدرس الطب." },
      {
        es: "Me molesta que la gente hable por el móvil en el cine.",
        ar: "يزعجني أن يتحدث الناس بالهاتف في السينما.",
      },
      {
        es: "Es lógico que estés nervioso antes del examen.",
        ar: "من المنطقي أن تكون متوترًا قبل الامتحان.",
      },
      { es: "El médico me ha prohibido que coma sal.", ar: "منعني الطبيب من أكل الملح." },
      {
        es: "Está claro que el turismo ha cambiado la ciudad.",
        ar: "من الواضح أن السياحة غيّرت المدينة.",
      },
      {
        es: "Más vale que salgas ya, o perderás el tren.",
        ar: "الأحسن أن تخرج الآن وإلا فاتك القطار.",
      },
      {
        es: "No es que no quiera ayudarte, es que no tengo tiempo.",
        ar: "ليس الأمر أنني لا أريد مساعدتك، بل ليس لديّ وقت.",
      },
      {
        es: "Nos sorprende que todavía no hayan contestado.",
        ar: "يفاجئنا أنهم لم يجيبوا حتى الآن.",
      },
    ],
    mistakes: [
      {
        wrong: "Es verdad que sea muy caro.",
        right: "Es verdad que es muy caro.",
        why: "es verdad que تقرّر حقيقة، فيتبعها indicativo.",
      },
      {
        wrong: "Me alegro de que estoy aquí.",
        right: "Me alegro de estar aquí.",
        why: "الفاعل واحد (أنا أفرح وأنا هنا)، فنستعمل المصدر.",
      },
      {
        wrong: "Me molesta que llegas tarde.",
        right: "Me molesta que llegues tarde.",
        why: "بعد أفعال المشاعر مع فاعل مختلف: subjuntivo.",
      },
      {
        wrong: "Espero que has descansado.",
        right: "Espero que hayas descansado.",
        why: "الحدث التابع ماضٍ والرئيسي حاضر: perfecto de subjuntivo.",
      },
    ],
    dialogue: {
      title: "قبل المقابلة",
      lines: [
        {
          who: "Lucía",
          es: "Mañana tengo la entrevista y me da miedo que me pregunten por mi inglés.",
          ar: "غدًا مقابلتي، وأخاف أن يسألوني عن مستواي في الإنجليزية.",
        },
        {
          who: "Karim",
          es: "Es normal que estés nerviosa, pero te aconsejo que no lo pienses tanto.",
          ar: "من الطبيعي أن تكوني متوترة، لكنني أنصحك ألّا تفكري في الأمر كثيرًا.",
        },
        {
          who: "Lucía",
          es: "Ya, pero me preocupa que haya otros candidatos con más experiencia.",
          ar: "أعرف، لكن يقلقني أن يكون هناك مرشحون آخرون أكثر خبرة.",
        },
        {
          who: "Karim",
          es: "Está claro que tienes un buen perfil. Si te han llamado, es por algo.",
          ar: "من الواضح أن ملفك جيد. إذا اتصلوا بك فذلك لسبب ما.",
        },
        {
          who: "Lucía",
          es: "Gracias. Me alegra que confíes tanto en mí.",
          ar: "شكرًا. يسعدني أنك تثق بي إلى هذا الحد.",
        },
      ],
    },
    exercises: [
      {
        title: "indicativo أم subjuntivo؟",
        items: [
          { q: "Es evidente que tú (tener) razón.", a: "tienes", hint: "تأكيد" },
          { q: "Es una pena que no (poder, vosotros) venir.", a: "podáis" },
          { q: "Me sorprende que Ana no (saber) nada.", a: "sepa" },
          { q: "Sé que (ser) difícil.", a: "es" },
          { q: "Te ruego que me (decir) la verdad.", a: "digas" },
          { q: "No es cierto que el examen (ser) el lunes.", a: "sea" },
        ],
      },
      {
        title: "perfecto de subjuntivo",
        items: [
          { q: "Me alegro de que (llegar, vosotros) bien.", a: "hayáis llegado" },
          { q: "No creo que Marta (terminar) el informe.", a: "haya terminado" },
          { q: "Es extraño que no (llamar, ellos).", a: "hayan llamado" },
          { q: "Espero que (tú, ver) la película.", a: "hayas visto", hint: "ver ← visto" },
          { q: "Dudo que (ellos, hacer) los deberes.", a: "hayan hecho" },
        ],
      },
    ],
    summary: [
      "رغبة، تأثير، شعور، تقييم، شك ← subjuntivo (فاعلان مختلفان).",
      "تقرير الحقيقة (sé, es verdad, está claro) ← indicativo.",
      "فاعل واحد أو حكم عام ← مصدر.",
      "haya + participio لحدث سابق مع رئيسي في الحاضر.",
      "no creo / no es cierto + subjuntivo.",
    ],
  },
  {
    id: "imperfecto-subjuntivo",
    level: "B2",
    es: "El imperfecto de subjuntivo y la concordancia",
    title: "subjuntivo الماضي وتوافق الأزمنة",
    lede: "تصرّف imperfecto de subjuntivo من صيغة ellos في indefinido، وتطبّق توافق الأزمنة، وتستعمل como si و ojalá مع الماضي.",
    objectives: [
      "تكوّن hablara / comiera / fuera دون جدول.",
      "تعرف أن صيغة -se مرادفة لصيغة -ra.",
      "تطبّق توافق الأزمنة: Quería que vinieras.",
      "تستعمل como si + imperfecto de subjuntivo.",
    ],
    vocab: [
      {
        title: "أفعال كثيرة الورود في الماضي",
        rows: [
          ["pedir que", "طلب أن"],
          ["querer que", "أراد أن"],
          ["recomendar que", "أوصى بأن"],
          ["sugerir que (e→ie)", "اقترح أن"],
          ["ordenar que", "أمر بأن"],
          ["proponer que", "اقترح أن"],
          ["esperar que", "تمنّى / انتظر أن"],
          ["convencer a alguien de que", "أقنع شخصًا بأن"],
          ["hacer falta que", "لزم أن"],
          ["como si", "كما لو أنّ"],
          ["ojalá", "ليت / عسى", "من «لو شاء الله»"],
          ["quisiera", "أودّ", "صيغة مهذبة جدًّا"],
        ],
      },
      {
        title: "العلاقات والخلافات",
        rows: [
          ["la pareja", "الشريك / الزوجان"],
          ["la boda", "حفل الزفاف"],
          ["el compromiso", "الالتزام / الخطوبة"],
          ["discutir", "تجادل، تشاجر"],
          ["reconciliarse", "تصالح"],
          ["echar la culpa a", "ألقى اللوم على"],
          ["pedir perdón", "اعتذر، طلب الصفح"],
          ["hacer las paces", "تصالحا"],
          ["confiar en", "وثق بـ"],
          ["decepcionar", "خيّب الأمل"],
          ["el malentendido", "سوء الفهم"],
          ["estar harto de", "سئم من"],
        ],
      },
    ],
    grammar: [
      { type: "h", text: "التكوين: من ellos في indefinido" },
      {
        type: "p",
        text: "خذ صيغة ellos في pretérito indefinido، واحذف -ron، ثم أضف: -ra، -ras، -ra، -ramos، -rais، -ran. صيغة nosotros تأخذ نبرة مكتوبة على الحرف الذي قبل -ramos. لهذا كل فعل شاذ في indefinido شاذ هنا أيضًا وبالطريقة نفسها.",
      },
      {
        type: "table",
        headers: ["ellos (indefinido)", "yo", "nosotros"],
        rows: [
          ["hablaron", "hablara", "habláramos"],
          ["comieron", "comiera", "comiéramos"],
          ["vivieron", "viviera", "viviéramos"],
          ["fueron (ser / ir)", "fuera", "fuéramos"],
          ["tuvieron", "tuviera", "tuviéramos"],
          ["hicieron", "hiciera", "hiciéramos"],
          ["dijeron", "dijera", "dijéramos"],
          ["pudieron", "pudiera", "pudiéramos"],
          ["durmieron", "durmiera", "durmiéramos"],
          ["leyeron", "leyera", "leyéramos"],
        ],
      },
      {
        type: "callout",
        tone: "tip",
        title: "-ra و -se",
        text: "توجد صيغة ثانية: hablase، comiese، fuese. المعنى واحد، و -ra أكثر شيوعًا في الكلام. ستقرأ -se في الأدب والصحافة، فتعرّف عليها ولا تقلق منها.",
      },
      { type: "h", text: "توافق الأزمنة (concordancia)" },
      {
        type: "table",
        headers: ["الفعل الرئيسي", "التابع", "مثال"],
        rows: [
          [
            "حاضر / مستقبل / أمر",
            "presente de subjuntivo",
            "Quiero que vengas. Le diré que venga.",
          ],
          ["حاضر، والحدث التابع سابق", "perfecto de subjuntivo", "Me alegra que hayas venido."],
          [
            "ماضٍ (indefinido / imperfecto / pluscuamperfecto)",
            "imperfecto de subjuntivo",
            "Quería que vinieras. Me pidió que lo ayudara.",
          ],
          ["شرطي", "imperfecto de subjuntivo", "Me gustaría que vinieras."],
        ],
      },
      {
        type: "callout",
        tone: "rule",
        title: "como si دائمًا مع الماضي",
        text: "como si + imperfecto de subjuntivo مهما كان زمن الجملة: Habla como si fuera el jefe. (يتكلم كأنه المدير)، Me miró como si no me conociera.",
      },
      { type: "h", text: "ojalá مع الماضي" },
      {
        type: "list",
        items: [
          "Ojalá venga. ← ممكن وأتمناه (حاضر/مستقبل).",
          "Ojalá viniera. ← بعيد الاحتمال أو مستحيل الآن.",
          "Ojalá haya aprobado. ← لا أعرف هل نجح، وأتمنى ذلك.",
          "Ojalá hubiera estudiado más. ← ندم على ماضٍ لا يتغيّر.",
        ],
      },
    ],
    examples: [
      { es: "Mi madre quería que fuera médico.", ar: "كانت أمي تريد أن أصبح طبيبًا." },
      {
        es: "El profesor nos pidió que leyéramos el capítulo tres.",
        ar: "طلب منا الأستاذ أن نقرأ الفصل الثالث.",
      },
      { es: "Me encantaría que vinieras a la boda.", ar: "سيسعدني كثيرًا أن تحضر الزفاف." },
      { es: "Gasta dinero como si fuera millonario.", ar: "ينفق المال كما لو كان مليونيرًا." },
      { es: "No pensaba que hiciera tanto frío en Madrid.", ar: "لم أكن أظن أن مدريد بهذا البرد." },
      { es: "Quisiera hablar con el director, por favor.", ar: "أودّ أن أتحدث مع المدير من فضلك." },
      { es: "Ojalá tuviera más tiempo libre.", ar: "ليت عندي وقت فراغ أكثر." },
    ],
    mistakes: [
      {
        wrong: "Me pidió que lo ayude.",
        right: "Me pidió que lo ayudara.",
        why: "الفعل الرئيسي ماضٍ (pidió) فيتبعه imperfecto de subjuntivo.",
      },
      {
        wrong: "Habla como si sea el jefe.",
        right: "Habla como si fuera el jefe.",
        why: "como si لا تقبل إلا imperfecto أو pluscuamperfecto de subjuntivo.",
      },
      {
        wrong: "Tenieran / hacieran",
        right: "Tuvieran / hicieran",
        why: "الجذر الشاذ يأتي من indefinido: tuvieron، hicieron.",
      },
      {
        wrong: "Hablaramos",
        right: "Habláramos",
        why: "صيغة nosotros تحمل نبرة مكتوبة دائمًا.",
      },
    ],
    exercises: [
      {
        title: "كوّن imperfecto de subjuntivo",
        intro: "صيغة yo ثم nosotros.",
        items: [
          { q: "estar", a: "estuviera / estuviéramos" },
          { q: "poner", a: "pusiera / pusiéramos" },
          { q: "venir", a: "viniera / viniéramos" },
          { q: "saber", a: "supiera / supiéramos" },
          { q: "pedir", a: "pidiera / pidiéramos" },
          { q: "traer", a: "trajera / trajéramos" },
        ],
      },
      {
        title: "طبّق توافق الأزمنة",
        items: [
          { q: "Te dije que (llamar, tú) antes de venir.", a: "llamaras" },
          { q: "Quiero que (venir, tú) a mi fiesta.", a: "vengas" },
          { q: "Nos recomendó que (reservar, nosotros) mesa.", a: "reserváramos" },
          { q: "Me gustaría que (ser, tú) más paciente.", a: "fueras" },
          { q: "Se comporta como si no (pasar) nada.", a: "pasara" },
          { q: "Era necesario que todos (estar) presentes.", a: "estuvieran" },
        ],
      },
    ],
    summary: [
      "ellos (indefinido) − ron + ra: hablaron → hablara.",
      "nosotros بنبرة: habláramos، fuéramos.",
      "رئيسي ماضٍ أو شرطي ← imperfecto de subjuntivo.",
      "como si + imperfecto de subjuntivo دائمًا.",
      "Ojalá viniera = أمنية بعيدة.",
    ],
  },
  {
    id: "condicionales",
    level: "B2",
    es: "Las oraciones condicionales",
    title: "الجمل الشرطية بأنواعها",
    lede: "تتقن الأنواع الثلاثة للشرط بـ si، والشرط المختلط، وأدوات الشرط الأخرى مثل en caso de que و a no ser que.",
    objectives: [
      "تميّز الشرط الممكن والمستبعد والمستحيل.",
      "تصرّف pluscuamperfecto de subjuntivo و condicional compuesto.",
      "تبني شرطًا مختلطًا بين الماضي والحاضر.",
      "تستعمل en caso de que، siempre que، con tal de que، a no ser que.",
    ],
    vocab: [
      {
        title: "أدوات الشرط",
        rows: [
          ["si", "إذا / لو"],
          ["en caso de que", "في حال أنّ", "+ subjuntivo"],
          ["siempre que", "شرط أن", "+ subjuntivo بمعنى الشرط"],
          ["con tal de que", "بشرط أن", "+ subjuntivo"],
          ["a condición de que", "على شرط أن", "+ subjuntivo"],
          ["a no ser que", "إلا إذا", "+ subjuntivo"],
          ["a menos que", "ما لم / إلا إذا", "+ subjuntivo"],
          ["salvo que", "إلا أن", "+ subjuntivo"],
          ["de + infinitivo", "لو…", "De haberlo sabido = لو علمت"],
          ["por si (acaso)", "تحسّبًا لـ", "+ indicativo"],
        ],
      },
      {
        title: "المال والقرارات",
        rows: [
          ["ahorrar", "ادّخر"],
          ["invertir (e→ie)", "استثمر"],
          ["la hipoteca", "قرض السكن"],
          ["el préstamo", "القرض"],
          ["pedir un préstamo", "طلب قرضًا"],
          ["el sueldo", "الراتب"],
          ["arriesgarse", "خاطر"],
          ["arrepentirse de", "ندم على"],
          ["la oportunidad", "الفرصة"],
          ["tomar una decisión", "اتخذ قرارًا"],
          ["la lotería", "اليانصيب"],
          ["tocar la lotería", "ربح اليانصيب", "Me tocó la lotería."],
        ],
      },
    ],
    grammar: [
      { type: "h", text: "ثلاثة أنواع" },
      {
        type: "table",
        headers: ["النوع", "si +", "النتيجة", "مثال"],
        rows: [
          [
            "ممكن (واقعي)",
            "presente de indicativo",
            "presente / futuro / imperativo",
            "Si tengo tiempo, te llamo / te llamaré / llámame.",
          ],
          [
            "مستبعد أو مخالف للحاضر",
            "imperfecto de subjuntivo",
            "condicional simple",
            "Si tuviera dinero, viajaría por el mundo.",
          ],
          [
            "مستحيل (ماضٍ لم يحدث)",
            "pluscuamperfecto de subjuntivo",
            "condicional compuesto",
            "Si hubiera estudiado, habría aprobado.",
          ],
        ],
      },
      { type: "h", text: "الأزمنة المركّبة الجديدة" },
      {
        type: "table",
        headers: ["", "pluscuamperfecto de subjuntivo", "condicional compuesto"],
        rows: [
          ["yo", "hubiera ido", "habría ido"],
          ["tú", "hubieras ido", "habrías ido"],
          ["él / ella", "hubiera ido", "habría ido"],
          ["nosotros", "hubiéramos ido", "habríamos ido"],
          ["vosotros", "hubierais ido", "habríais ido"],
          ["ellos", "hubieran ido", "habrían ido"],
        ],
      },
      {
        type: "callout",
        tone: "warn",
        title: "لا مستقبل ولا شرطي بعد si",
        text: "Si tendré tiempo… و Si tendría dinero… خطأ. بعد si الشرطية: مضارع أو imperfecto de subjuntivo أو pluscuamperfecto de subjuntivo. (لكن si بمعنى «هل» تقبل كل الأزمنة: No sé si vendrá.)",
      },
      { type: "h", text: "الشرط المختلط" },
      {
        type: "examples",
        items: [
          {
            es: "Si hubiera aceptado aquel trabajo, ahora viviría en Barcelona.",
            ar: "شرط في الماضي ونتيجة في الحاضر: لو قبلت ذلك العمل لكنت أعيش الآن في برشلونة.",
          },
          {
            es: "Si fuera más responsable, no habría olvidado la reunión.",
            ar: "صفة دائمة ونتيجة في الماضي: لو كان أكثر مسؤولية لما نسي الاجتماع.",
          },
        ],
      },
      {
        type: "callout",
        tone: "tip",
        title: "في الكلام اليومي",
        text: "ستسمع أحيانًا Si lo hubiera sabido, te lo hubiera dicho (hubiera بدل habría في النتيجة). هذا مقبول، لكن habría أوضح للمتعلم.",
      },
    ],
    examples: [
      { es: "Si me toca la lotería, dejo el trabajo.", ar: "إذا ربحت اليانصيب أترك العمل." },
      {
        es: "Si viviera en el campo, tendría un huerto.",
        ar: "لو كنت أعيش في البادية لكان عندي بستان.",
      },
      {
        es: "Si hubieras ahorrado, no tendrías que pedir un préstamo.",
        ar: "لو كنت ادّخرت لما احتجت إلى طلب قرض.",
      },
      {
        es: "Te presto el coche con tal de que me lo devuelvas mañana.",
        ar: "أعيرك السيارة بشرط أن تعيدها إليّ غدًا.",
      },
      { es: "Iremos a la playa a no ser que llueva.", ar: "سنذهب إلى الشاطئ إلا إذا أمطرت." },
      {
        es: "En caso de que no funcione, llame a este número.",
        ar: "في حال لم يعمل، اتصل بهذا الرقم.",
      },
      { es: "Llévate el paraguas por si llueve.", ar: "خذ المظلة تحسّبًا للمطر." },
      { es: "De haberlo sabido, habría venido antes.", ar: "لو كنت أعلم لجئت قبل ذلك." },
    ],
    mistakes: [
      {
        wrong: "Si tendría dinero, compraría una casa.",
        right: "Si tuviera dinero, compraría una casa.",
        why: "لا شرطي بعد si؛ نستعمل imperfecto de subjuntivo.",
      },
      {
        wrong: "Si lo habría sabido, te habría llamado.",
        right: "Si lo hubiera sabido, te habría llamado.",
        why: "بعد si: pluscuamperfecto de subjuntivo (hubiera).",
      },
      {
        wrong: "A no ser que llueve, saldremos.",
        right: "A no ser que llueva, saldremos.",
        why: "a no ser que / a menos que + subjuntivo دائمًا.",
      },
      {
        wrong: "Por si acaso llueva, lleva paraguas.",
        right: "Por si acaso llueve, lleva paraguas.",
        why: "por si يتبعها indicativo (أو imperfecto de subjuntivo)، لا presente de subjuntivo.",
      },
    ],
    dialogue: {
      title: "لو ربحت اليانصيب",
      lines: [
        {
          who: "Ana",
          es: "¿Qué harías si te tocara la lotería?",
          ar: "ماذا كنت ستفعل لو ربحت اليانصيب؟",
        },
        {
          who: "Omar",
          es: "Compraría una casa en Chauen y ayudaría a mi familia. ¿Y tú?",
          ar: "كنت سأشتري بيتًا في شفشاون وأساعد عائلتي. وأنت؟",
        },
        {
          who: "Ana",
          es: "Yo viajaría, aunque a decir verdad, si hubiera ahorrado más de joven, ya podría hacerlo.",
          ar: "أنا كنت سأسافر، مع أنني بصراحة لو ادّخرت أكثر في شبابي لاستطعت ذلك الآن.",
        },
        {
          who: "Omar",
          es: "Nunca es tarde. Si empiezas ahora, en dos años puedes hacer un gran viaje.",
          ar: "لم يفت الأوان. إذا بدأت الآن، تستطيعين بعد سنتين القيام برحلة كبيرة.",
        },
        { who: "Ana", es: "Vale, siempre que tú vengas conmigo.", ar: "حسنًا، بشرط أن تأتي معي." },
      ],
    },
    exercises: [
      {
        title: "أكمل الجملة الشرطية",
        items: [
          { q: "Si (tener, yo) tiempo mañana, te ayudaré.", a: "tengo" },
          { q: "Si (ser, yo) tú, no lo haría.", a: "fuera" },
          { q: "Si (salir, nosotros) antes, habríamos llegado a tiempo.", a: "hubiéramos salido" },
          { q: "Si hablaras con ella, lo (entender, ella).", a: "entendería" },
          { q: "Si me hubieras avisado, (ir, yo) a buscarte.", a: "habría ido" },
          {
            q: "Si hubiera estudiado Medicina, ahora (ser) médico.",
            a: "sería",
            hint: "شرط مختلط",
          },
        ],
      },
      {
        title: "أدوات الشرط الأخرى",
        items: [
          { q: "Te lo cuento con tal de que no se lo (decir, tú) a nadie.", a: "digas" },
          { q: "Llévate dinero por si (necesitar, tú) algo.", a: "necesitas" },
          { q: "En caso de que (haber) problemas, avísame.", a: "haya" },
          { q: "No iré a menos que tú (venir) también.", a: "vengas" },
          { q: "(De / Si) haberlo sabido, no habría venido.", a: "De" },
        ],
      },
    ],
    summary: [
      "si + مضارع ← مضارع / مستقبل / أمر.",
      "si + imperfecto de subjuntivo ← condicional.",
      "si + hubiera + participio ← habría + participio.",
      "لا futuro ولا condicional بعد si الشرطية.",
      "en caso de que, a no ser que, con tal de que + subjuntivo؛ por si + indicativo.",
    ],
  },
  {
    id: "relativas-temporales",
    level: "B2",
    es: "Relativas, temporales y concesivas con subjuntivo",
    title: "جمل الصلة والزمن والتنازل مع subjuntivo",
    lede: "تعرف متى يأتي subjuntivo بعد que الموصولة، وبعد أدوات الزمن، ومع aunque، حسب ما إذا كان الشيء معروفًا أو مجهولًا.",
    objectives: [
      "تميّز الموصوف المعروف (indicativo) من المجهول أو غير الموجود (subjuntivo).",
      "تستعمل cuando، en cuanto، hasta que، después de que مع المستقبل.",
      "تعرف أن antes de que دائمًا مع subjuntivo.",
      "تميّز aunque + indicativo من aunque + subjuntivo.",
    ],
    vocab: [
      {
        title: "أدوات الزمن",
        rows: [
          ["en cuanto", "بمجرد أن"],
          ["tan pronto como", "حالما"],
          ["nada más + infinitivo", "فور أن", "Nada más llegar, llámame."],
          ["hasta que", "حتى (زمنيًّا)"],
          ["mientras", "بينما / ما دام"],
          ["antes de que", "قبل أن", "+ subjuntivo دائمًا"],
          ["después de que", "بعد أن"],
          ["cada vez que", "كلما"],
          ["desde que", "منذ أن"],
          ["una vez que", "بعد أن / متى ما"],
        ],
      },
      {
        title: "البحث عن سكن",
        rows: [
          ["alquilar", "استأجر / أجّر"],
          ["el alquiler", "الإيجار"],
          ["el casero / la casera", "صاحب البيت المؤجَّر"],
          ["la fianza", "مبلغ الضمان"],
          ["amueblado / amueblada", "مفروش"],
          ["luminoso / luminosa", "مضيء"],
          ["exterior / interior", "مطلّ على الشارع / داخلي"],
          ["el ascensor", "المصعد"],
          ["los gastos incluidos", "المصاريف مشمولة"],
          ["compartir piso", "تقاسم شقة"],
          ["el compañero de piso", "شريك السكن"],
          ["la zona / el barrio", "المنطقة / الحي"],
        ],
      },
    ],
    grammar: [
      { type: "h", text: "جملة الصلة: هل الشيء موجود ومعروف؟" },
      {
        type: "table",
        headers: ["indicativo: معروف وموجود", "subjuntivo: مجهول أو غير موجود"],
        rows: [
          ["Tengo un piso que tiene terraza.", "Busco un piso que tenga terraza."],
          ["Conozco a alguien que habla ruso.", "¿Conoces a alguien que hable ruso?"],
          ["Hay un bar que abre los lunes.", "No hay ningún bar que abra los lunes."],
          ["Haz lo que te dice el médico. (أعرف ما قاله)", "Haz lo que quieras. (أيّ شيء تريده)"],
        ],
      },
      {
        type: "callout",
        tone: "rule",
        title: "نفي الوجود",
        text: "nadie que، nada que، ningún… que تتبعها دائمًا subjuntivo: No hay nadie que lo sepa. No encuentro nada que me guste.",
      },
      { type: "h", text: "أدوات الزمن" },
      {
        type: "table",
        headers: ["الزمن المقصود", "الصيغة", "مثال"],
        rows: [
          ["عادة أو حاضر", "indicativo", "Cuando llego a casa, me ducho."],
          ["ماضٍ", "indicativo", "Cuando llegué, ya se habían ido."],
          ["مستقبل", "subjuntivo", "Cuando llegues, llámame."],
          ["مستقبل", "subjuntivo", "En cuanto termine, te escribo."],
          ["مستقبل", "subjuntivo", "Espera aquí hasta que vuelva."],
        ],
      },
      {
        type: "callout",
        tone: "warn",
        title: "antes de que",
        text: "antes de que يتبعها subjuntivo في كل الأزمنة: Salí antes de que empezara a llover. أما مع فاعل واحد فنستعمل المصدر: Desayuno antes de salir.",
      },
      { type: "h", text: "aunque: معلومة أم احتمال؟" },
      {
        type: "table",
        headers: ["aunque + indicativo", "aunque + subjuntivo"],
        rows: [
          [
            "Aunque llueve, voy a salir. (إنها تمطر فعلًا)",
            "Aunque llueva, voy a salir. (حتى لو أمطرت)",
          ],
          [
            "Aunque es caro, lo compro. (أعرف أنه غالٍ)",
            "Aunque sea caro, lo compro. (لا يهمني السعر)",
          ],
          ["", "Aunque fuera rico, no lo compraría. (افتراض مستبعد)"],
        ],
      },
    ],
    examples: [
      {
        es: "Busco un piso que esté cerca del trabajo y que no sea muy caro.",
        ar: "أبحث عن شقة قريبة من العمل وليست غالية جدًّا.",
      },
      { es: "Vivo en un piso que tiene mucha luz.", ar: "أسكن في شقة فيها ضوء كثير." },
      {
        es: "No conozco a nadie que pague menos de 500 euros de alquiler.",
        ar: "لا أعرف أحدًا يدفع أقل من 500 يورو إيجارًا.",
      },
      {
        es: "En cuanto firmemos el contrato, te doy las llaves.",
        ar: "بمجرد أن نوقّع العقد أعطيك المفاتيح.",
      },
      { es: "Quédate en mi casa hasta que encuentres algo.", ar: "ابقَ في بيتي حتى تجد شيئًا." },
      {
        es: "Cada vez que llueve, entra agua por la ventana.",
        ar: "كلما أمطرت دخل الماء من النافذة.",
      },
      { es: "Aunque el piso sea pequeño, me lo quedo.", ar: "حتى لو كانت الشقة صغيرة سآخذها." },
      {
        es: "Llamé al casero antes de que se fuera de vacaciones.",
        ar: "اتصلت بصاحب البيت قبل أن يذهب في عطلة.",
      },
    ],
    mistakes: [
      {
        wrong: "Cuando tendré dinero, compraré un coche.",
        right: "Cuando tenga dinero, compraré un coche.",
        why: "بعد cuando بمعنى المستقبل: subjuntivo، لا futuro.",
      },
      {
        wrong: "Busco una persona que habla árabe y español.",
        right: "Busco a una persona que hable árabe y español.",
        why: "الشخص غير معروف بعد ← subjuntivo.",
      },
      {
        wrong: "Me fui antes de que él llegó.",
        right: "Me fui antes de que él llegara.",
        why: "antes de que + subjuntivo دائمًا.",
      },
      {
        wrong: "No hay nadie que puede ayudarme.",
        right: "No hay nadie que pueda ayudarme.",
        why: "نفي الوجود ← subjuntivo.",
      },
    ],
    exercises: [
      {
        title: "صرّف الفعل",
        items: [
          { q: "Necesito un compañero de piso que no (fumar).", a: "fume" },
          { q: "Tengo un compañero que (cocinar) muy bien.", a: "cocina" },
          { q: "Cuando (terminar, yo) la carrera, buscaré trabajo.", a: "termine" },
          { q: "Cuando (ser, yo) niño, vivía en Tetuán.", a: "era" },
          { q: "No hay ningún restaurante que (abrir) a esta hora.", a: "abra" },
          { q: "Te lo explico antes de que te (ir, tú).", a: "vayas" },
          { q: "En cuanto (saber, yo) algo, te aviso.", a: "sepa" },
        ],
      },
      {
        title: "aunque: اختر حسب المعنى",
        items: [
          { q: "Aunque (estar, yo) cansado, iré. (أنا متعب فعلًا)", a: "estoy" },
          { q: "Aunque me lo (pedir, tú) de rodillas, no lo haré. (افتراض)", a: "pidas" },
          { q: "Aunque (tener, él) mucho dinero, no sería feliz. (مستبعد)", a: "tuviera" },
          { q: "Aunque (hacer) frío, salimos a pasear. (حدث في الماضي)", a: "hacía" },
        ],
      },
    ],
    summary: [
      "موصوف معروف ← indicativo؛ مجهول أو منفي ← subjuntivo.",
      "cuando / en cuanto / hasta que + subjuntivo للمستقبل.",
      "antes de que + subjuntivo دائمًا.",
      "aunque + indicativo = واقع؛ + subjuntivo = حتى لو.",
      "فاعل واحد: antes de / después de / nada más + مصدر.",
    ],
  },
  {
    id: "pasiva",
    level: "B2",
    es: "La pasiva, el «se» impersonal y la prensa",
    title: "المبني للمجهول و se غير الشخصية ولغة الصحافة",
    lede: "تقرأ الأخبار وتفهمها: المبني للمجهول بـ ser، والمبني للمجهول بـ se، و se غير الشخصية، والفرق بين ser و estar مع اسم المفعول.",
    objectives: [
      "تكوّن الجملة المبنية للمجهول: ser + participio + por.",
      "تستعمل pasiva refleja: Se venden pisos.",
      "تفرّق بين se impersonal و pasiva refleja.",
      "تميّز El museo fue abierto من El museo está abierto.",
    ],
    vocab: [
      {
        title: "لغة الصحافة",
        rows: [
          ["la prensa", "الصحافة"],
          ["los medios de comunicación", "وسائل الإعلام"],
          ["el diario", "الصحيفة اليومية"],
          ["la portada", "الصفحة الأولى"],
          ["el artículo de opinión", "مقال الرأي"],
          ["la entrevista", "المقابلة"],
          ["el reportaje", "الروبورتاج / التحقيق الصحفي"],
          ["la fuente", "المصدر"],
          ["el bulo / la noticia falsa", "الخبر الكاذب"],
          ["informar de", "أخبر بـ"],
          ["declarar", "صرّح"],
          ["detener", "اعتقل / أوقف"],
          ["inaugurar", "دشّن، افتتح"],
          ["aprobar una ley", "صادق على قانون"],
          ["el Gobierno", "الحكومة"],
          ["el Ayuntamiento", "البلدية"],
        ],
      },
      {
        title: "صيغ صحفية",
        rows: [
          ["según fuentes oficiales", "حسب مصادر رسمية"],
          ["al parecer", "على ما يبدو"],
          ["se calcula que", "يُقدَّر أن"],
          ["se espera que", "يُتوقَّع أن", "+ subjuntivo"],
          ["se ha confirmado que", "تأكّد أن"],
          ["fuentes cercanas a", "مصادر مقرّبة من"],
          ["a lo largo de", "على امتداد"],
          ["en lo que va de año", "منذ بداية السنة"],
        ],
      },
    ],
    grammar: [
      { type: "h", text: "المبني للمجهول بـ ser" },
      {
        type: "p",
        text: "ser (في أي زمن) + اسم المفعول متفقًا مع الفاعل في الجنس والعدد + por + الفاعل الحقيقي. هذه الصيغة رسمية، وتكثر في الصحافة والتاريخ، وأقل في الكلام اليومي.",
      },
      {
        type: "examples",
        items: [
          {
            es: "La Alhambra fue construida por los nazaríes.",
            ar: "بُنيت الحمراء على يد بني نصر.",
          },
          {
            es: "Los ladrones han sido detenidos por la policía.",
            ar: "اعتُقل اللصوص على يد الشرطة.",
          },
          { es: "El puente será inaugurado en mayo.", ar: "سيُدشَّن الجسر في ماي." },
        ],
      },
      { type: "h", text: "pasiva refleja: se + فعل بصيغة الغائب" },
      {
        type: "p",
        text: "الصيغة الأكثر استعمالًا في الكلام. الفعل يتفق مع الشيء: مفرد أو جمع. لا نذكر الفاعل.",
      },
      {
        type: "table",
        headers: ["مفرد", "جمع"],
        rows: [
          ["Se vende piso.", "Se venden pisos."],
          ["Se habla español.", "Se hablan varios idiomas."],
          ["Se busca camarero.", "Se buscan camareros."],
          ["Se construyó un hospital.", "Se construyeron dos hospitales."],
        ],
      },
      { type: "h", text: "se impersonal: فاعل عام (الناس)" },
      {
        type: "p",
        text: "مع أفعال بلا مفعول، أو مع مفعول شخص بعد a، يبقى الفعل مفردًا دائمًا: Se vive bien aquí. Se trabaja mucho. Se busca a los responsables. (الأشخاص بعد a ← فعل مفرد)",
      },
      {
        type: "table",
        caption: "ser أم estar مع اسم المفعول",
        headers: ["ser + participio = الحدث", "estar + participio = النتيجة"],
        rows: [
          ["La tienda fue abierta en 1990. (فُتح في…)", "La tienda está abierta. (مفتوح الآن)"],
          ["La carta fue escrita por Lorca.", "La carta está escrita a mano."],
          ["La puerta fue cerrada por el portero.", "La puerta está cerrada."],
        ],
      },
      {
        type: "callout",
        tone: "tip",
        title: "اسم المفعول الشاذ",
        text: "hecho، dicho، escrito، visto، puesto، vuelto، abierto، roto، muerto، cubierto، descubierto، resuelto. كلها تتغيّر مع المؤنث والجمع: las cartas escritas.",
      },
    ],
    examples: [
      { es: "El Quijote fue publicado en 1605.", ar: "نُشرت رواية دون كيخوطي سنة 1605." },
      {
        es: "En Marruecos se hablan árabe, amazigh y francés.",
        ar: "في المغرب تُتكلَّم العربية والأمازيغية والفرنسية.",
      },
      {
        es: "Se calcula que más de mil personas asistieron al concierto.",
        ar: "يُقدَّر أن أكثر من ألف شخص حضروا الحفل.",
      },
      {
        es: "Se espera que el Gobierno apruebe la ley este mes.",
        ar: "يُتوقَّع أن تصادق الحكومة على القانون هذا الشهر.",
      },
      { es: "En España se cena muy tarde.", ar: "في إسبانيا يتعشّى الناس متأخرين جدًّا." },
      { es: "El museo está cerrado los lunes.", ar: "المتحف مغلق أيام الاثنين." },
      {
        es: "Según fuentes oficiales, la carretera ya ha sido reparada.",
        ar: "حسب مصادر رسمية، أُصلحت الطريق.",
      },
    ],
    mistakes: [
      {
        wrong: "Se vende pisos.",
        right: "Se venden pisos.",
        why: "في pasiva refleja يتفق الفعل مع الشيء الجمع.",
      },
      {
        wrong: "La ciudad fue fundado en 1500.",
        right: "La ciudad fue fundada en 1500.",
        why: "اسم المفعول بعد ser يتفق مع الفاعل: ciudad مؤنث.",
      },
      {
        wrong: "La tienda es abierta hasta las diez.",
        right: "La tienda está abierta hasta las diez.",
        why: "حالة الآن ← estar.",
      },
      {
        wrong: "El libro fue escribido por…",
        right: "El libro fue escrito por…",
        why: "escribir اسم مفعوله شاذ: escrito.",
      },
    ],
    exercises: [
      {
        title: "حوّل إلى المبني للمجهول بـ ser",
        items: [
          {
            q: "La policía detuvo a dos hombres.",
            a: "Dos hombres fueron detenidos por la policía.",
          },
          {
            q: "Gaudí diseñó la Sagrada Familia.",
            a: "La Sagrada Familia fue diseñada por Gaudí.",
          },
          {
            q: "El alcalde inaugurará la biblioteca.",
            a: "La biblioteca será inaugurada por el alcalde.",
          },
          {
            q: "Miles de personas han visto el vídeo.",
            a: "El vídeo ha sido visto por miles de personas.",
          },
        ],
      },
      {
        title: "استعمل se",
        items: [
          { q: "(alquilar) habitaciones.", a: "Se alquilan" },
          { q: "En este restaurante (comer) muy bien.", a: "se come" },
          { q: "Ayer (firmar) el acuerdo.", a: "se firmó" },
          { q: "(necesitar) profesores de español.", a: "Se necesitan" },
          { q: "La puerta (estar / ser) abierta desde esta mañana.", a: "está" },
        ],
      },
    ],
    summary: [
      "ser + participio (متفق) + por = مبني للمجهول رسمي.",
      "se + فعل يتفق مع الشيء: se venden pisos.",
      "se impersonal: فعل مفرد دائمًا (se vive bien).",
      "ser + participio = حدث؛ estar + participio = حالة.",
      "se espera que + subjuntivo.",
    ],
  },
  {
    id: "argumentar",
    level: "B2",
    es: "Argumentar: conectores y estilo indirecto",
    title: "الحِجاج: أدوات الربط ونقل الكلام",
    lede: "تبني رأيًا متماسكًا في نقاش أو مقال بأدوات الربط المناسبة، وتنقل أقوال الآخرين وأسئلتهم وأوامرهم بدقة.",
    objectives: [
      "تستعمل أدوات السبب والنتيجة والتعارض والإضافة.",
      "تعرف أن a pesar de que و aunque قد تتبعهما subjuntivo.",
      "تنقل الأسئلة والأوامر: Me preguntó si… / Me dijo que fuera…",
      "تكتب فقرة حِجاجية من مقدمة وحجتين وخاتمة.",
    ],
    vocab: [
      {
        title: "أدوات الربط",
        rows: [
          ["ya que / puesto que", "بما أنّ"],
          ["dado que", "نظرًا لأنّ"],
          ["debido a", "بسبب"],
          ["por lo tanto", "لذلك"],
          ["por consiguiente", "وبالتالي"],
          ["así que", "إذن، لذا"],
          ["sin embargo / no obstante", "ومع ذلك"],
          ["en cambio", "في المقابل"],
          ["a pesar de (que)", "رغم (أنّ)"],
          ["además / asimismo", "علاوة على ذلك / كذلك"],
          ["es decir / o sea", "أي"],
          ["por ejemplo / en concreto", "مثلًا / بالتحديد"],
          ["en resumen / en conclusión", "باختصار / في الختام"],
          ["por una parte… por otra…", "من ناحية… ومن ناحية أخرى…"],
        ],
      },
      {
        title: "البيئة والمجتمع",
        rows: [
          ["el medio ambiente", "البيئة"],
          ["el cambio climático", "التغيّر المناخي"],
          ["la contaminación", "التلوث"],
          ["la sequía", "الجفاف"],
          ["el reciclaje", "إعادة التدوير"],
          ["las energías renovables", "الطاقات المتجددة"],
          ["la huella de carbono", "البصمة الكربونية"],
          ["malgastar", "بدّد"],
          ["concienciar", "توعية، نشر الوعي"],
          ["la medida", "الإجراء"],
          ["a largo plazo", "على المدى البعيد"],
          ["el desarrollo sostenible", "التنمية المستدامة"],
        ],
      },
    ],
    grammar: [
      { type: "h", text: "خريطة أدوات الربط" },
      {
        type: "table",
        headers: ["الوظيفة", "الأدوات", "مثال"],
        rows: [
          [
            "السبب",
            "porque, ya que, puesto que, dado que, como (في أول الجملة)",
            "Como no tenía dinero, no fui.",
          ],
          [
            "النتيجة",
            "así que, por lo tanto, por eso, por consiguiente",
            "Llovía; por lo tanto, cancelaron el partido.",
          ],
          [
            "التعارض",
            "pero, sin embargo, no obstante, en cambio, sino",
            "No es barato, sino caro.",
          ],
          ["التنازل", "aunque, a pesar de que, pese a que", "A pesar de que llovía, salimos."],
          ["الإضافة", "además, también, asimismo, incluso", "Además, es más barato."],
          [
            "الهدف",
            "para que, con el fin de que, a fin de que + subjuntivo",
            "Lo repito para que quede claro.",
          ],
        ],
      },
      {
        type: "callout",
        tone: "rule",
        title: "como في أول الجملة",
        text: "como السببية تأتي في أول الجملة فقط: Como estaba cansado, me acosté. أما في الوسط فاستعمل porque: Me acosté porque estaba cansado.",
      },
      {
        type: "callout",
        tone: "warn",
        title: "pero أم sino",
        text: "sino بعد النفي لتصحيح المعلومة: No es marroquí, sino argelino. وإذا تلاها فعل مصرَّف: sino que. No lo compró, sino que lo alquiló.",
      },
      { type: "h", text: "نقل الأسئلة والأوامر" },
      {
        type: "table",
        headers: ["الكلام المباشر", "المنقول (في الماضي)"],
        rows: [
          ["«¿Tienes hambre?»", "Me preguntó si tenía hambre."],
          ["«¿Dónde vives?»", "Me preguntó dónde vivía."],
          ["«Cierra la puerta.»", "Me dijo que cerrara la puerta."],
          ["«No llegues tarde.»", "Me pidió que no llegara tarde."],
          ["«Lo haré mañana.»", "Dijo que lo haría al día siguiente."],
          ["«Estuve aquí ayer.»", "Dijo que había estado allí el día anterior."],
        ],
      },
      {
        type: "table",
        caption: "كلمات الزمان والمكان تتغيّر أيضًا",
        headers: ["مباشر", "منقول"],
        rows: [
          ["hoy", "aquel día"],
          ["ayer", "el día anterior"],
          ["mañana", "al día siguiente"],
          ["aquí", "allí"],
          ["este", "aquel / ese"],
          ["la semana que viene", "la semana siguiente"],
        ],
      },
    ],
    examples: [
      {
        es: "Dado que el agua es un bien escaso, deberíamos consumir menos.",
        ar: "نظرًا لأن الماء مورد نادر، ينبغي أن نستهلك أقل.",
      },
      {
        es: "El transporte público es barato; sin embargo, mucha gente prefiere el coche.",
        ar: "النقل العمومي رخيص؛ ومع ذلك يفضّل كثير من الناس السيارة.",
      },
      {
        es: "A pesar de que se recicla más, la contaminación sigue aumentando.",
        ar: "رغم أن إعادة التدوير زادت، فإن التلوث ما زال يرتفع.",
      },
      {
        es: "No se trata de prohibir, sino de concienciar.",
        ar: "ليست المسألة مسألة منع، بل مسألة توعية.",
      },
      {
        es: "La periodista me preguntó qué medidas proponía.",
        ar: "سألتني الصحفية عن الإجراءات التي أقترحها.",
      },
      {
        es: "El ministro dijo que el plan entraría en vigor al año siguiente.",
        ar: "قال الوزير إن الخطة ستدخل حيّز التنفيذ في السنة التالية.",
      },
      {
        es: "En conclusión, el cambio es posible si cada uno pone de su parte.",
        ar: "في الختام، التغيير ممكن إذا قام كل واحد بدوره.",
      },
    ],
    mistakes: [
      {
        wrong: "Me acosté como estaba cansado.",
        right: "Me acosté porque estaba cansado. / Como estaba cansado, me acosté.",
        why: "como السببية في أول الجملة فقط.",
      },
      {
        wrong: "No es caro, pero barato.",
        right: "No es caro, sino barato.",
        why: "التصحيح بعد النفي بـ sino.",
      },
      {
        wrong: "Me preguntó si tengo hambre.",
        right: "Me preguntó si tenía hambre.",
        why: "بعد preguntó (ماضٍ) يتراجع الزمن: tengo ← tenía.",
      },
      {
        wrong: "Me dijo que cierro la puerta.",
        right: "Me dijo que cerrara la puerta.",
        why: "الأمر المنقول يصير que + subjuntivo (ماضيًا بعد dijo).",
      },
    ],
    exercises: [
      {
        title: "اختر أداة الربط",
        items: [
          { q: "No vino a la reunión ___ estaba enfermo. (السبب)", a: "porque / ya que" },
          { q: "___ no había autobuses, fuimos andando. (سبب في البداية)", a: "Como" },
          { q: "No lo dije yo, ___ mi hermano.", a: "sino" },
          {
            q: "Es una ciudad cara; ___, es muy agradable para vivir.",
            a: "sin embargo / no obstante",
          },
          {
            q: "Se ha reducido el tráfico; ___, el aire está más limpio.",
            a: "por lo tanto / por consiguiente",
          },
        ],
      },
      {
        title: "انقل الكلام بعد «Me dijo / Me preguntó»",
        items: [
          { q: "«¿Has terminado el informe?»", a: "Me preguntó si había terminado el informe." },
          { q: "«Llámame mañana.»", a: "Me dijo que lo/la llamara al día siguiente." },
          { q: "«No tengo tiempo.»", a: "Me dijo que no tenía tiempo." },
          { q: "«¿A qué hora sale el tren?»", a: "Me preguntó a qué hora salía el tren." },
          { q: "«Iremos a Fez este verano.»", a: "Me dijo que irían a Fez aquel verano." },
        ],
      },
    ],
    summary: [
      "سبب: ya que, puesto que, dado que, como (في البداية).",
      "نتيجة: por lo tanto, por consiguiente, así que.",
      "تعارض: sin embargo, no obstante, en cambio؛ تصحيح: sino.",
      "سؤال منقول: si / dónde / qué + تراجع الزمن.",
      "أمر منقول: que + subjuntivo.",
    ],
  },
];
