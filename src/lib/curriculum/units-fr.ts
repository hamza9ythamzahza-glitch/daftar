import type { Unit } from "./types";

export const unitsFr: Unit[] = [
  {
    id: "fr-a1",
    lang: "fr",
    level: "A1",
    es: "Premiers pas en français",
    title: "الفرنسية A1: التحية والتعارف والجمل الأولى",
    lede: "في A1 تحيي وتودّع، وتقدّم نفسك، وتسأل عن الاسم والبلد والسكن والعمر، وتصرّف être و avoir، وتحفظ الاسم مع أداته le أو la.",
    objectives: [
      "تفرّق بين tu و vous.",
      "تصرّف être و avoir في المضارع، وبعض أفعال -er.",
      "تستعمل أدوات التعريف والتنكير والنفي ne … pas.",
      "تضع العمر مع avoir لا مع être.",
    ],
    vocab: [
      {
        title: "التحيات والأدب",
        rows: [
          ["Bonjour", "مرحبًا / صباح الخير", "نهارًا حتى نهاية بعد الظهر تقريبًا", "بونجور"],
          ["Bonsoir", "مساء الخير", "", "بونسوار"],
          ["Salut", "مرحبًا / مع السلامة", "غير رسمية", "سالو"],
          ["Au revoir", "إلى اللقاء", "", "أو رڤوار"],
          ["Bonne nuit", "تصبح على خير", "عند النوم", "بون نوي"],
          ["Merci / Merci beaucoup", "شكرًا / شكرًا جزيلًا", "", "مرسي / مرسي بوكو"],
          [
            "S'il vous plaît / S'il te plaît",
            "من فضلك",
            "vous رسمية أو للجمع؛ te غير رسمية",
            "سيل ڤو بله / سيل تُ بله",
          ],
          ["De rien", "عفوًا (ردًّا على الشكر)", "", "دُ ريَن"],
          ["Excusez-moi / Pardon", "عذرًا", "", "إكسكوزيه موا / باردون"],
          ["Oui / Non", "نعم / لا", "", "وي / نون"],
          ["Comment ça va ?", "كيف حالك؟", "غير رسمية أو عامة", "كومان سا ڤا"],
          ["Comment allez-vous ?", "كيف حالكم / حال حضرتك؟", "مع vous", "كومان تاليه ڤو"],
          ["Ça va bien, merci.", "بخير، شكرًا.", "", "سا ڤا بيَن مرسي"],
        ],
      },
      {
        title: "التعارف",
        rows: [
          ["Je m'appelle…", "اسمي…", "", "جُ مابل…"],
          ["Comment tu t'appelles ?", "ما اسمك؟", "مع tu", "كومان تو تابَل"],
          ["Comment vous appelez-vous ?", "ما اسم حضرتك؟", "", "كومان ڤوز أبليه ڤو"],
          ["Je viens de…", "آتي من… / أصلي من…", "مع التعريف: du Maroc (de + le).", "جُ فيَن دُ"],
          ["Je viens du Maroc.", "أنا قادم من المغرب / أصلي من المغرب.", "", "جُ فيَن دو ماروك"],
          ["J'habite à Casablanca.", "أسكن في الدار البيضاء.", "à قبل المدن", "جابيت أ كازابلانكا"],
          ["Je suis marocain / marocaine.", "أنا مغربي / مغربية.", "", "جُ سوي ماروكَن / ماروكَن"],
          ["Enchanté / Enchantée.", "تشرفت.", "حسب جنس المتكلم", "أنشانتي / أنشانتيه"],
          ["le nom / le prénom", "اسم العائلة / الاسم الشخصي", "", "لُ نون / لُ پرنون"],
          ["le pays / la ville", "البلد / المدينة", "", "لُ پايي / لا ڤيل"],
          ["la langue", "اللغة", "", "لا لانغ"],
        ],
      },
      {
        title: "العائلة والأرقام والحياة اليومية",
        rows: [
          ["la famille", "العائلة", "", "لا فاميي"],
          ["le père / la mère", "الأب / الأم", "", "لُ پير / لا مير"],
          ["les parents", "الوالدان", "جمع؛ قد تعني أيضًا الأقارب حسب السياق", "ليه باران"],
          ["le frère / la sœur", "الأخ / الأخت", "", "لُ فرير / لا سر"],
          ["le fils / la fille", "الابن / الابنة (و fille قد تعني فتاة)", "", "لُ فيس / لا فيي"],
          [
            "un / une / deux / trois / quatre / cinq",
            "1–5",
            "",
            "أَن / أون / دُ / تروا / كاتر / سَنك",
          ],
          [
            "six / sept / huit / neuf / dix",
            "6–10",
            "six ≈ سيس؛ sept ≈ سِت",
            "سيس / سِت / أويت / نُف / ديس",
          ],
          [
            "le pain / l'eau (f.) / le café / le thé",
            "الخبز / الماء / القهوة / الشاي",
            "eau مؤنث: de l'eau",
            "لُ پَن / لو / لُ كافيه / لُ تي",
          ],
          [
            "le lait / le fromage / la pomme",
            "الحليب / الجبن / التفاحة",
            "",
            "لُ ليه / لُ فروماج / لا بوم",
          ],
          ["la maison / l'appartement", "البيت / الشقة", "", "لا ميزون / لابارتمون"],
        ],
      },

      {
        title: "أيام الأسبوع والوقت",
        rows: [
          ["lundi", "الإثنين", "", "لندي"],
          ["mardi", "الثلاثاء", "", "ماردي"],
          ["mercredi", "الأربعاء", "", "مركرودي"],
          ["jeudi", "الخميس", "", "جودي"],
          ["vendredi", "الجمعة", "", "فاندردي"],
          ["samedi", "السبت", "", "سامدي"],
          ["dimanche", "الأحد", "", "ديمانش"],
          ["aujourd'hui", "اليوم", "", "أوجوردوي"],
          ["demain", "غدًا", "", "دمان"],
          ["hier", "أمس", "", "إير"],
          ["la semaine", "الأسبوع", "", "لا سمن"],
          ["le mois", "الشهر", "", "لُ موا"],
          ["l'année (f.) / l'an", "السنة", "j'ai 20 ans؛ cette année", "لانيه / لان"],
          ["Quelle heure est-il ?", "كم الساعة؟", "", "كيل أور إتيل"],
          ["Il est huit heures.", "الساعة الثامنة.", "heures في الجمع بعد 2", "إيل إه أويت أور"],
          ["Il est deux heures et demie.", "الساعة الثانية والنصف.", "", "إيل إه دوزور إي دمي"],
        ],
      },
    ],
    grammar: [
      { type: "h", text: "tu و vous" },
      {
        type: "p",
        text: "tu للمخاطَب المفرد في المقام غير الرسمي. vous للمخاطَب المحترم، وللجمع دائمًا. في التحية: Comment tu t'appelles ؟ مقابل Comment vous appelez-vous ؟",
      },
      { type: "h", text: "être و avoir في المضارع" },
      {
        type: "table",
        headers: ["الضمير", "être", "avoir", "مثال"],
        rows: [
          ["je / j'", "suis", "ai", "Je suis étudiant. J'ai un frère."],
          ["tu", "es", "as", "Tu es fatigué. Tu as le temps ?"],
          ["il / elle / on", "est", "a", "Elle est professeur. On a faim."],
          ["nous", "sommes", "avons", "Nous sommes à Paris. Nous avons une question."],
          ["vous", "êtes", "avez", "Vous êtes professeur. Avez-vous un stylo ?"],
          ["ils / elles", "sont", "ont", "Ils sont ici. Elles ont deux enfants."],
        ],
      },
      {
        type: "callout",
        tone: "rule",
        title: "العمر والجوع مع avoir",
        text: "J'ai 25 ans. J'ai faim. J'ai soif. J'ai froid. J'ai chaud. لا تقل Je suis 25 ans ولا Je suis faim. أما Je suis fatigué / fatiguée فمع être لأنّها صفة.",
      },
      { type: "h", text: "أدوات التعريف والتنكير" },
      {
        type: "table",
        headers: ["", "مذكر", "مؤنث", "قبل حركة أو h muet", "جمع"],
        rows: [
          ["تعريف", "le", "la", "l'", "les"],
          ["تنكير", "un", "une", "un / une", "des"],
        ],
      },
      {
        type: "p",
        text: "احفظ الأداة مع الاسم. بعض الأسماء لا يوافق معناها التوقع: le problème و le lycée مذكران رغم انتهاءهما بـ e. لا تجعل «كل اسم ينتهي بـ e مؤنث» قاعدة مطلقة.",
      },
      { type: "h", text: "أفعال المجموعة الأولى (-er) في المضارع" },
      {
        type: "table",
        caption: "parler",
        headers: ["الضمير", "التصريف"],
        rows: [
          ["je", "parle"],
          ["tu", "parles"],
          ["il / elle / on", "parle"],
          ["nous", "parlons"],
          ["vous", "parlez"],
          ["ils / elles", "parlent"],
        ],
      },
      {
        type: "p",
        text: "aller و faire غير منتظمين ويُحفظان مبكرًا: je vais, tu vas, il va, nous allons, vous allez, ils vont. je fais, tu fais, il fait, nous faisons, vous faites, ils font.",
      },
      { type: "h", text: "النفي: ne … pas" },
      {
        type: "p",
        text: "يحيط النفي بالفعل المصروف: Je ne parle pas anglais. Je n'ai pas le temps. قبل حرف حركة تُكتب n'. في الكلام السريع قد تسقط ne، أما في الكتابة المدرسية فتُكتب.",
      },
      { type: "h", text: "c'est و il/elle est" },
      {
        type: "p",
        text: "قاعدة عملية ثابتة: c'est + أداة + اسم: C'est un professeur. C'est mon frère. أما il est / elle est + مهنة أو جنسية بلا أداة: Il est professeur. Elle est marocaine. لا تقل Il est un professeur في هذا المعنى.",
      },
    ],
    examples: [
      { es: "Bonjour ! Je m'appelle Hamza. Et toi ?", ar: "مرحبًا! اسمي حمزة. وأنت؟" },
      { es: "Je viens du Maroc et j'habite à Fès.", ar: "أنا من المغرب وأسكن في فاس." },
      { es: "J'ai vingt-cinq ans. Je suis étudiant.", ar: "عمري خمسة وعشرون سنة. أنا طالب." },
      { es: "C'est mon frère. Il est médecin.", ar: "هذا أخي. هو طبيب." },
      {
        es: "Je ne parle pas bien français, mais je comprends un peu.",
        ar: "لا أتكلم الفرنسية جيدًا، لكنني أفهم قليلًا.",
      },
      {
        es: "Comment vous appelez-vous ? — Je m'appelle Laura.",
        ar: "ما اسم حضرتك؟ — اسمي لاورا.",
      },
      { es: "Aujourd'hui, c'est vendredi.", ar: "اليوم الجمعة." },
      { es: "Le cours commence à huit heures.", ar: "تبدأ الحصة في الساعة الثامنة." },
    ],
    mistakes: [
      {
        wrong: "Je suis 20 ans.",
        right: "J'ai 20 ans.",
        why: "العمر مع avoir.",
      },
      {
        wrong: "Je suis faim.",
        right: "J'ai faim.",
        why: "كذلك الجوع والعطش والبرد والحر مع avoir.",
      },
      {
        wrong: "Je viens de Maroc.",
        right: "Je viens du Maroc.",
        why: "de + le = du. المغرب مذكر: le Maroc.",
      },
      {
        wrong: "Il est un professeur.",
        right: "Il est professeur. / C'est un professeur.",
        why: "المهنة بعد il est بلا أداة. أو c'est + أداة + اسم.",
      },
      {
        wrong: "Je parle pas français. (في كتابة مدرسية)",
        right: "Je ne parle pas français.",
        why: "في الكتابة يُحفظ ne … pas كاملين.",
      },
    ],
    dialogue: {
      title: "أول لقاء في الصف",
      lines: [
        { who: "Laura", es: "Bonjour ! Comment tu t'appelles ?", ar: "مرحبًا! ما اسمك؟" },
        { who: "Hamza", es: "Je m'appelle Hamza. Et toi ?", ar: "اسمي حمزة. وأنتِ؟" },
        { who: "Laura", es: "Laura. Enchantée. Tu viens d'où ?", ar: "لاورا. تشرفت. من أين أنت؟" },
        {
          who: "Hamza",
          es: "Je viens du Maroc, de Fès. Et toi ?",
          ar: "أنا من المغرب، من فاس. وأنتِ؟",
        },
        {
          who: "Laura",
          es: "Je suis de Lyon. Je suis la professeure.",
          ar: "أنا من ليون. أنا الأستاذة.",
        },
        { who: "Hamza", es: "Ah ! Enchanté.", ar: "آه! تشرفت." },
      ],
    },
    exercises: [
      {
        title: "أكمل être أو avoir",
        items: [
          { q: "Je ___ étudiant.", a: "suis" },
          { q: "___ 22 ans.", a: "J'ai" },
          { q: "Nous ___ à Paris.", a: "sommes" },
          { q: "Vous ___ le temps ?", a: "avez" },
          { q: "Elle ___ professeure.", a: "est" },
        ],
      },
      {
        title: "ترجم إلى الفرنسية",
        items: [
          { q: "اسمي حمزة.", a: "Je m'appelle Hamza." },
          { q: "أنا من المغرب.", a: "Je viens du Maroc." },
          { q: "أسكن في الدار البيضاء.", a: "J'habite à Casablanca." },
          { q: "لا أتكلم الإنجليزية.", a: "Je ne parle pas anglais." },
        ],
      },
    ],
    summary: [
      "tu غير رسمية للمفرد، vous للاحترام أو للجمع.",
      "être: suis, es, est, sommes, êtes, sont. avoir: ai, as, a, avons, avez, ont.",
      "العمر والجوع والعطش مع avoir. المهنة بعد il est بلا أداة.",
      "النفي في الكتابة: ne … pas حول الفعل.",
    ],
  },
  {
    id: "fr-a2",
    lang: "fr",
    level: "A2",
    es: "Quotidien, déplacements et passé composé",
    title: "الفرنسية A2: الحياة اليومية والماضي القريب",
    lede: "في A2 تصف روتينك، وتتصرّف في التسوق والسفر، وتروي أحداثًا مكتملة بـ passé composé، وتستعمل futur proche و depuis / pendant / il y a في مواضعها الصحيحة.",
    objectives: [
      "تكوّن passé composé مع avoir و être، وتعرف اتفاق التصريف مع être.",
      "تستعمل le futur proche: aller + infinitif.",
      "تميّز depuis و pendant و il y a.",
      "تستعمل الأدوات المدمجة au, aux, du, des.",
    ],
    vocab: [
      {
        title: "التسوق والطعام",
        rows: [
          ["faire les courses", "يتسوّق لحاجات البيت", "", "فير ليه كورس"],
          ["le magasin / le marché", "المتجر / السوق", "", "لُ ماغازَن / لُ مارشيه"],
          ["combien ça coûte ?", "بكم هذا؟", "", "كومبيَن سا كوت"],
          ["l'addition (f.)", "الفاتورة (في المطعم)", "", "لاديسيون"],
          [
            "le fromage / le pain / le fruit",
            "الجبن / الخبز / الفاكهة",
            "",
            "لُ فروماج / لُ پَن / لُ فروي",
          ],
          ["végétarien / végétarienne", "نباتي / نباتية", "", "فيجيتاريَن / فيجيتاريَن"],
          ["délicieux / délicieuse", "لذيذ / لذيذة", "", "ديليسيو / ديليسيوز"],
        ],
      },
      {
        title: "السفر والاتجاهات",
        rows: [
          ["la gare", "محطة القطار", "", "لا غار"],
          [
            "le train / le bus / l'avion",
            "القطار / الحافلة / الطائرة",
            "",
            "لُ ترَن / لُ بوس / لاڤيون",
          ],
          ["l'aéroport (m.)", "المطار", "", "لايروپور"],
          ["le billet", "التذكرة", "", "لُ بييه"],
          [
            "à gauche / à droite / tout droit",
            "يسار / يمين / مباشرة",
            "",
            "أ غوش / أ دروات / تو دروا",
          ],
          ["loin / près de", "بعيد / قريب من", "", "لوان / پره دُ"],
          ["arriver / partir", "يصل / يغادر", "مع être في passé composé", "أريڤيه / پارتير"],
        ],
      },
      {
        title: "الطقس والصحة والروتين",
        rows: [
          [
            "Il fait beau / froid / chaud.",
            "الجو صحو / بارد / حار.",
            "الطقس مع il fait + صفة",
            "إيل فه بو / فروا / شو",
          ],
          ["Il pleut. / Il neige.", "تمطر. / تثلج.", "", "إيل پلُ / إيل نِج"],
          ["se lever", "يستيقظ / ينهض", "je me lève؛ في الماضي: je me suis levé(e)", "سُ لُڤيه"],
          ["se coucher", "ينام / يأوي إلى الفراش", "", "سُ كوشيه"],
          ["se sentir", "يشعر بحاله", "Comment tu te sens ? Je me sens fatigué.", "سُ سانتير"],
          ["le médecin / la pharmacie", "الطبيب / الصيدلية", "", "لُ مدسَن / لا فارماسي"],
          ["malade / fatigué / en forme", "مريض / متعب / في نشاط", "", "مالاد / فاتيغيه / أن فرم"],
        ],
      },

      {
        title: "الملابس والأسعار",
        rows: [
          ["la chemise", "القميص", "", "لا شميز"],
          ["le pantalon", "البنطلون", "", "لُ بانتالون"],
          ["la jupe", "التنورة", "", "لا جوپ"],
          ["la robe", "الفستان", "", "لا روب"],
          ["le manteau", "المعطف", "", "لُ مانطو"],
          ["les chaussures", "الحذاء (جمع)", "المفرد: une chaussure", "ليه شوسور"],
          ["la taille", "المقاس", "", "لا تاي"],
          [
            "cher / chère / bon marché",
            "غالٍ / غالية / رخيص",
            "bon marché لا يتغيّر",
            "شير / شير / بون مارشيه",
          ],
          ["grand / petit", "كبير / صغير", "", "غران / پتي"],
          [
            "neuf / nouveau / ancien",
            "جديد (غير مستعمل) / جديد (حديث) / قديم",
            "un livre neuf؛ un nouveau livre",
            "نُف / نوڤو / أنسيَن",
          ],
          ["ouvert / fermé", "مفتوح / مغلق", "", "أوڤير / فيرميه"],
        ],
      },
    ],
    grammar: [
      { type: "h", text: "passé composé مع avoir" },
      {
        type: "p",
        text: "الأداة المساعدة المصروفة + اسم الفاعل: j'ai parlé, j'ai fini, j'ai vendu. معظم الأفعال تأخذ avoir: manger → j'ai mangé, voir → j'ai vu, faire → j'ai fait, prendre → j'ai pris, écrire → j'ai écrit.",
      },
      { type: "h", text: "passé composé مع être" },
      {
        type: "p",
        text: "مجموعة محدودة من أفعال الحركة والتحول تأخذ être، ومنها: aller, venir, arriver, partir, entrer, sortir, monter, descendre, naître, mourir, rester, tomber, retourner, devenir. وكذلك كل الأفعال الضميرية: je me suis levé(e). اسم الفاعل يتطابق مع الفاعل: Elle est allée. Ils sont arrivés. Elles sont arrivées.",
      },
      {
        type: "callout",
        tone: "rule",
        title: "بعض الأفعال تتغيّر أداتها حسب المعنى",
        text: "Elle est sortie à huit heures (خرجت، حركة). Elle a sorti son carnet (أخرجت شيئًا، لها مفعول). لا تحفظ هذا لكل فعل دفعة واحدة؛ راقب المفعول.",
      },
      { type: "h", text: "le futur proche" },
      {
        type: "p",
        text: "aller في المضارع + المصدر: Je vais partir demain. Nous allons prendre le train. للنفي: Je ne vais pas rester.",
      },
      { type: "h", text: "depuis و pendant و il y a" },
      {
        type: "table",
        headers: ["التعبير", "الاستعمال", "مثال"],
        rows: [
          ["depuis", "مدة بدأت وما تزال (غالبًا مع المضارع)", "J'habite ici depuis trois ans."],
          ["pendant", "مدة حدث مكتمل أو محدد", "J'ai habité à Lyon pendant deux ans."],
          ["il y a", "منذ (نقطة تفصلنا عنها مدة)", "Il y a deux ans, j'habitais à Fès."],
        ],
      },
      { type: "h", text: "au, aux, du, des" },
      {
        type: "p",
        text: "à + le = au، à + les = aux، de + le = du، de + les = des. Je vais au marché. Je viens du Maroc. Je parle aux étudiants. لا تُدمج à/de مع la أو l': à la gare, de l'aéroport.",
      },
      { type: "h", text: "المقارنة الأولى" },
      {
        type: "p",
        text: "plus … que، moins … que، aussi … que. Cette sacoche est plus chère que l'autre. plus bon لا تُقال: الصفة bon لها meilleur، والظرف bien لها mieux: Ce gâteau est meilleur. Je vais mieux.",
      },
      { type: "h", text: "il faut" },
      {
        type: "p",
        text: "Il faut + infinitif للضرورة العامة: Il faut partir maintenant. (في B1 ستظهر Il faut que + subjonctif).",
      },
    ],
    examples: [
      {
        es: "Hier, je suis allé à la gare et j'ai acheté un billet.",
        ar: "أمس ذهبت إلى المحطة واشتريت تذكرة.",
      },
      { es: "Elle est arrivée à dix heures.", ar: "وصلت في العاشرة." },
      { es: "Je vais prendre le train de sept heures.", ar: "سآخذ قطار السابعة." },
      { es: "J'apprends le français depuis un an.", ar: "أتعلم الفرنسية منذ سنة." },
      { es: "Il y a deux semaines, j'ai visité Lyon.", ar: "قبل أسبوعين زرت ليون." },
      {
        es: "Je me suis levé tôt, mais je me suis couché tard.",
        ar: "استيقظت مبكرًا، لكنني نمت متأخرًا.",
      },
    ],
    mistakes: [
      {
        wrong: "Je suis allé à la gare et je suis acheté un billet.",
        right: "Je suis allé à la gare et j'ai acheté un billet.",
        why: "acheter يأخذ avoir. être لـ aller لا تمتد إلى الفعل التالي تلقائيًا.",
      },
      {
        wrong: "Elle est allé à Paris.",
        right: "Elle est allée à Paris.",
        why: "مع être يتطابق اسم الفاعل مع الفاعل.",
      },
      {
        wrong: "J'habite ici pendant trois ans. (وما أزال أسكن)",
        right: "J'habite ici depuis trois ans.",
        why: "المدة المستمرة حتى الآن مع depuis والمضارع.",
      },
      {
        wrong: "Je vais à le marché.",
        right: "Je vais au marché.",
        why: "à + le = au.",
      },
    ],
    dialogue: {
      title: "في المحطة",
      lines: [
        {
          who: "Hamza",
          es: "Bonjour, je voudrais un billet pour Lyon, s'il vous plaît.",
          ar: "مرحبًا، أودّ تذكرة إلى ليون من فضلك.",
        },
        { who: "Laura", es: "Aller simple ou aller-retour ?", ar: "ذهاب فقط أم ذهاب وإياب؟" },
        {
          who: "Hamza",
          es: "Aller-retour. À quelle heure part le prochain train ?",
          ar: "ذهاب وإياب. في أي ساعة ينطلق القطار التالي؟",
        },
        {
          who: "Laura",
          es: "À quatorze heures. Vous devez changer à Dijon.",
          ar: "في الرابعة عشرة. عليك أن تبدّل في ديجون.",
        },
        {
          who: "Hamza",
          es: "Merci. C'est loin, le quai numéro 3 ?",
          ar: "شكرًا. هل الرصيف رقم 3 بعيد؟",
        },
        {
          who: "Laura",
          es: "Non, tout droit, puis à gauche. Bon voyage !",
          ar: "لا، مباشرة ثم إلى اليسار. رحلة سعيدة!",
        },
      ],
    },
    exercises: [
      {
        title: "أكمل المساعد واسم الفاعل",
        items: [
          { q: "Hier, je ___ une pizza ___ (manger).", a: "ai, mangé" },
          { q: "Elle ___ à dix heures ___ (arriver).", a: "est, arrivée" },
          { q: "Nous ___ le train ___ (prendre).", a: "avons, pris" },
          { q: "Je ___ tôt ___ (se lever, متكلم مذكر).", a: "me suis, levé" },
        ],
      },
      {
        title: "depuis أو pendant أو il y a",
        items: [
          { q: "J'étudie le français ___ six mois. (ما أزال)", a: "depuis" },
          { q: "J'ai habité à Paris ___ un an. (انتهى)", a: "pendant" },
          { q: "___ trois jours, je l'ai vue.", a: "Il y a" },
        ],
      },
    ],
    summary: [
      "passé composé: avoir مع أغلب الأفعال، être مع مجموعة الحركة والتحول ومع الضميرية، مع التطابق.",
      "futur proche: aller + infinitif.",
      "depuis للمدة المستمرة، pendant للمدة المحددة، il y a للحظة الماضية.",
      "au, aux, du, des دموج إلزامية.",
    ],
  },

  {
    id: "fr-b1",
    lang: "fr",
    level: "B1",
    es: "Raconter, expliquer et envisager",
    title: "الفرنسية B1: الرواية والشرح والخطط",
    lede: "في B1 تميّز بين passé composé و imparfait، وتستعمل futur simple و conditionnel للمهارة والشرط، وتبني جملًا موصولة بـ qui و que و où و dont، وتتعرّف على subjonctif في مواضعه الأكثر ثباتًا.",
    objectives: [
      "تختار imparfait للوصف والعادة والخلفية، و passé composé للحدث المكتمل.",
      "تصرّف futur simple للأفعال الشائعة، و conditionnel présent في الطلب والشرط.",
      "تستعمل qui و que و où و dont في جمل موصولة واضحة.",
      "تكوّن subjonctif présent بعد il faut que و vouloir que و pour que.",
    ],
    vocab: [
      {
        title: "العمل والرأي والخطط",
        rows: [
          ["le travail / le métier", "العمل / المهنة", "", "لُ ترافاي / لُ ميتييه"],
          ["l'examen (m.) / le rendez-vous", "الاختبار / الموعد", "", "ليغزامَن / لُ رانديه ڤو"],
          ["l'expérience (f.)", "التجربة / الخبرة", "", "ليكسبيريانس"],
          [
            "à mon avis / je pense que",
            "في رأيي / أظن أن",
            "بعد penser que في الإثبات يغلب indicatif",
            "أ مون أڤي / جُ پانس كُ",
          ],
          ["être d'accord / pas d'accord", "يوافق / لا يوافق", "", "إتر داكور"],
          ["donc / alors", "إذن / لذلك (في الكلام)", "", "دونك / ألور"],
          ["pourtant / cependant", "ومع ذلك", "", "پورتا / سوپوندان"],
          ["le but / le projet", "الهدف / المشروع", "", "لُ بو / لُ پروجيه"],
        ],
      },
      {
        title: "السرد والزمن",
        rows: [
          ["autrefois / à l'époque", "في السابق / في ذلك العهد", "", "أوترفوا / أ ليبوك"],
          ["soudain / tout à coup", "فجأة", "", "سودَن / تو أ كو"],
          ["se souvenir de", "يتذكّر", "Je me souviens de ce jour.", "سُ سوڤنير دُ"],
          ["se passer", "يحدث", "Qu'est-ce qui s'est passé ?", "سُ باسيه"],
          ["l'enfance (f.)", "الطفولة", "", "لانفانس"],
          ["à l'avenir", "في المستقبل", "", "أ لاڤنير"],
        ],
      },

      {
        title: "الدراسة والتقديم إلى عمل",
        rows: [
          ["l'université (f.)", "الجامعة", "", "لونيفيرسيته"],
          ["le cours", "الحصة / المقرر", "", "لُ كور"],
          ["l'exercice (m.)", "التمرين", "", "ليكسرسيس"],
          ["réussir un examen", "ينجح في اختبار", "", "ريوسير أَن إغزامَن"],
          ["le dossier de candidature", "ملف الترشيح", "", "لُ دوسيه دُ كانديداتور"],
          ["postuler à / pour", "يتقدّم إلى وظيفة", "Je postule à ce poste.", "بوستوله أ"],
          ["l'entretien (m.) d'embauche", "مقابلة العمل", "", "لانتغتيَن دامبوش"],
          ["le collègue / la collègue", "الزميل / الزميلة", "", "لُ كوليغ / لا كوليغ"],
          ["la pause", "الاستراحة", "", "لا پوز"],
          ["flexible", "مرن", "", "فليكسيبل"],
        ],
      },
    ],
    grammar: [
      { type: "h", text: "imparfait مقابل passé composé" },
      {
        type: "p",
        text: "imparfait للوصف، وللعادة في الماضي، وللخلفية: Quand j'étais petit, je jouais au football. Il faisait beau. passé composé للحدث المكتمل الذي يقدّم الحكاية إلى الأمام: Hier, j'ai joué au football. Quand je suis entré, elle lisait. (دخل = حدث؛ كانت تقرأ = خلفية).",
      },
      {
        type: "table",
        caption: "imparfait: أساس nous في المضارع + النهايات",
        headers: ["الضمير", "parler", "être", "avoir", "faire"],
        rows: [
          ["je / j'", "parlais", "étais", "avais", "faisais"],
          ["tu", "parlais", "étais", "avais", "faisais"],
          ["il / elle / on", "parlait", "était", "avait", "faisait"],
          ["nous", "parlions", "étions", "avions", "faisions"],
          ["vous", "parliez", "étiez", "aviez", "faisiez"],
          ["ils / elles", "parlaient", "étaient", "avaient", "faisaient"],
        ],
      },
      { type: "h", text: "futur simple" },
      {
        type: "p",
        text: "المصدر (ومع -re تُحذف e) + ai, as, a, ons, ez, ont: je parlerai, tu finiras, il vendra. شواذ تُحفظ: être → je serai؛ avoir → j'aurai؛ aller → j'irai؛ faire → je ferai؛ venir → je viendrai؛ voir → je verrai.",
      },
      { type: "h", text: "conditionnel présent و جملة si" },
      {
        type: "p",
        text: "نهايات imparfait على جذر futur: je parlerais, j'aimerais, je voudrais, je pourrais. للشرط الممكن تخيله: Si j'avais le temps, je voyagerais. (si + imparfait، والجواب conditionnel). لا تضع conditionnel بعد si في هذا النمط: لا تقل Si j'aurais.",
      },
      { type: "h", text: "qui و que و où و dont" },
      {
        type: "table",
        headers: ["الأداة", "الوظيفة", "مثال"],
        rows: [
          ["qui", "فاعل الصلة", "La femme qui parle est professeure."],
          ["que / qu'", "مفعول الصلة", "Le livre que je lis est clair."],
          ["où", "مكان أو زمان", "La ville où j'habite. Le jour où je suis arrivé."],
          ["dont", "يعوّض de + الاسم", "Le livre dont je parle. Les gens dont tu te souviens."],
        ],
      },
      { type: "h", text: "y و en في استعمالات ثابتة" },
      {
        type: "p",
        text: "y تعوّض à + شيء أو مكان: Tu penses à l'examen ? Oui, j'y pense. Tu vas à Lyon ? J'y vais. en تعوّض de + شيء أو كمية: Tu veux du pain ? Oui, j'en veux. Tu parles de ton travail ? Oui, j'en parle. للعاقل بعد à أو de يغلب الضمير pers.: Je pense à lui.",
      },
      { type: "h", text: "subjonctif présent: مواضع أولى ثابتة" },
      {
        type: "p",
        text: "بعد il faut que، vouloir que، pour que (وكي)، وأمثالها من الإرادة أو الضرورة أو الغاية. التصريف الشائع: جذر ils في المضارع + e, es, e, ions, iez, ent. être: que je sois, tu sois, il soit, nous soyons, vous soyez, ils soient. avoir: que j'aie, tu aies, il ait, nous ayons, vous ayez, ils aient. aller: que j'aille, nous allions, ils aillent. Il faut que tu viennes. Je veux que vous soyez à l'heure. Je t'explique pour que tu comprennes.",
      },
    ],
    examples: [
      {
        es: "Quand j'étais enfant, j'habitais à Fès. Un jour, nous sommes partis à Rabat.",
        ar: "عندما كنت طفلًا، كنت أسكن في فاس. في يوم من الأيام غادرنا إلى الرباط.",
      },
      { es: "Demain, je prendrai le train de huit heures.", ar: "غدًا سآخذ قطار الثامنة." },
      {
        es: "Si j'avais plus de temps, je lirais tous les soirs.",
        ar: "لو كان لدي وقت أكثر، لقرأت كل مساء.",
      },
      { es: "C'est un sujet dont on parle beaucoup.", ar: "هذا موضوع يُكثر الناس الحديث عنه." },
      { es: "Il faut que nous soyons prêts à neuf heures.", ar: "يجب أن نكون جاهزين في التاسعة." },
    ],
    mistakes: [
      {
        wrong: "Hier, j'étais allé au marché et j'achetais une pizza. (بقصد حدث مكتمل واحد)",
        right: "Hier, je suis allé au marché et j'ai acheté une pizza.",
        why: "الحدث المكتمل المحدد بـ hier يُروى بـ passé composé. imparfait للعادة أو الوصف.",
      },
      {
        wrong: "Si j'aurais le temps, je viendrais.",
        right: "Si j'avais le temps, je viendrais.",
        why: "بعد si في هذا النمط يأتي imparfait لا conditionnel.",
      },
      {
        wrong: "La femme que parle est professeure.",
        right: "La femme qui parle est professeure.",
        why: "الفاعل في الصلة qui لا que.",
      },
      {
        wrong: "Il faut que tu viens.",
        right: "Il faut que tu viennes.",
        why: "بعد il faut que يأتي subjonctif.",
      },
    ],
    dialogue: {
      title: "عن الماضي والخطط",
      lines: [
        {
          who: "Laura",
          es: "Qu'est-ce que tu faisais avant d'arriver ici ?",
          ar: "ماذا كنت تعمل قبل أن تصل إلى هنا؟",
        },
        {
          who: "Hamza",
          es: "Quand je vivais à Fès, je travaillais dans un bureau.",
          ar: "عندما كنت أعيش في فاس، كنت أعمل في مكتب.",
        },
        { who: "Laura", es: "Et maintenant, quels sont tes projets ?", ar: "والآن ما مشاريعك؟" },
        {
          who: "Hamza",
          es: "Si je réussis l'examen, j'irai travailler en France.",
          ar: "إذا نجحت في الاختبار، سأذهب للعمل في فرنسا.",
        },
        {
          who: "Laura",
          es: "Il faut que tu pratiques un peu tous les jours, alors.",
          ar: "إذن يجب أن تتدرّب قليلًا كل يوم.",
        },
        { who: "Hamza", es: "Oui, j'y pense souvent.", ar: "نعم، كثيرًا ما أفكر في ذلك." },
      ],
    },
    exercises: [
      {
        title: "اختر الزمن أو الأداة",
        items: [
          { q: "Quand j'___ petit, je ___ au foot. (être / jouer — عادة)", a: "étais, jouais" },
          { q: "Hier, je ___ au foot. (jouer — مرة واحدة)", a: "ai joué" },
          { q: "C'est la ville ___ j'habite.", a: "où" },
          { q: "Le film ___ j'ai vu est long.", a: "que" },
          { q: "Il faut que tu ___ (être) à l'heure.", a: "sois" },
        ],
      },
    ],
    summary: [
      "imparfait: وصف وعادة وخلفية. passé composé: حدث مكتمل يدفع الحكاية.",
      "Si + imparfait، والجواب conditionnel. ليس Si j'aurais.",
      "qui فاعل، que مفعول، où مكان أو زمان، dont بدل de.",
      "subjonctif بعد il faut que و vouloir que و pour que.",
    ],
  },

  {
    id: "fr-b2",
    lang: "fr",
    level: "B2",
    es: "Argumenter, relier et nuancer",
    title: "الفرنسية B2: الحجاج والربط والفروق",
    lede: "في B2 تربط الحجج بروابط أدق، وتستعمل plus-que-parfait لترتيب الأحداث في الماضي، وتوسّع مواضع subjonctif الثابتة، وتتعرّف على passé simple في القراءة دون أن يكون مطلوبًا في كلامك.",
    objectives: [
      "تصوغ plus-que-parfait و conditionnel passé في الشرط غير الواقع في الماضي.",
      "تستعمل bien que و afin que و jusqu'à ce que مع subjonctif حيث يلزم.",
      "تقرأ passé simple للأفعال الشائعة في السرد المكتوب.",
      "تستعمل gérondif (en + participe présent) و on في مواضعها الطبيعية.",
    ],
    vocab: [
      {
        title: "الربط والحجاج",
        rows: [
          [
            "cependant / toutefois / néanmoins",
            "ومع ذلك / غير أن",
            "أسلوب مكتوب أو جاد",
            "سوپوندان / توتفوا / نيأنموَن",
          ],
          [
            "en revanche / par contre",
            "في المقابل",
            "par contre أكثر كلامًا",
            "أن رُڤانش / پار كونتر",
          ],
          ["en effet", "ذلك أنّ / بالفعل (تفسير أو تأكيد)", "ليست دائمًا بمعنى however", "أن إفه"],
          ["ainsi / par ailleurs", "وهكذا / من جهة أخرى", "", "أنسي / پار آيور"],
          ["d'une part … d'autre part", "من جهة … ومن جهة أخرى", "", "دون پار … دوتر پار"],
          ["l'avantage / l'inconvénient", "الميزة / المحذور", "", "لاڤانتاج / لانكُنْڤِنيان"],
          ["convaincre", "يقنع", "Je suis convaincu(e) que…", "كونفَنكر"],
          ["remettre en question", "يعيد النظر في / يشكك في", "", "رُمتر أن كيستيون"],
        ],
      },
      {
        title: "المجتمع والنصوص",
        rows: [
          ["la société / l'environnement (m.)", "المجتمع / البيئة", "", "لا سوسييته / لانڤيرونمَن"],
          [
            "la mesure / la conséquence",
            "الإجراء أو المقياس / النتيجة",
            "",
            "لا مَزور / لا كونسيكانس",
          ],
          ["soulever un problème", "يطرح مشكلة", "", "سولڤيه أَن پروبْلم"],
          ["apporter une solution", "يقدّم حلًّا", "", "أبورتيه أون سولوسيون"],
        ],
      },

      {
        title: "مفردات للحجاج",
        rows: [
          [
            "un argument / un contre-argument",
            "حجّة / حجّة مضادة",
            "",
            "أَن أرغومان / أَن كونتر أرغومان",
          ],
          ["prendre en compte", "يأخذ في الحسبان", "", "براند أن كونت"],
          ["contrairement à", "على عكس", "", "كونتريرمان أ"],
          ["proposer", "يقترح", "", "پروپوزيه"],
          ["exiger", "يطالب / يفرض", "أقوى من demander", "إغزيجيه"],
          ["refuser", "يرفض", "", "رُفوزيه"],
          ["soulever un problème", "يطرح مشكلة", "", "سولڤيه أَن بروبلم"],
          ["aboutir à", "يفضي إلى", "", "أبوتير أ"],
        ],
      },
    ],
    grammar: [
      { type: "h", text: "plus-que-parfait و الشرط في الماضي" },
      {
        type: "p",
        text: "plus-que-parfait = imparfait المساعد + اسم الفاعل: j'avais parlé, j'étais parti(e). يدل على حدث سبق حدثًا آخر في الماضي: Quand je suis arrivé, elle était déjà partie. في الشرط غير الواقع في الماضي: Si j'avais su, je serais venu(e). (si + plus-que-parfait، والجواب conditionnel passé: j'aurais parlé / je serais venu).",
      },
      { type: "h", text: "مواضع أخرى ثابتة لـ subjonctif" },
      {
        type: "p",
        text: "bien que و quoique (رغم أن)، afin que (كي)، sans que، jusqu'à ce que (إلى أن)، avant que (قبل أن). Bien qu'il fasse froid, nous sortons. Avant que tu partes, appelle-moi. (كثيرًا ما تُصاحب avant que بـ ne الزائدة في الأسلوب الحريص: Avant que tu ne partes، وهي كتابية وليست نفيًا حقيقيًا).",
      },
      { type: "h", text: "passé simple: للتعرّف في القراءة" },
      {
        type: "p",
        text: "زمن سرد مكتوب، نادر في الحديث اليومي. تتعرف على: il fut (être)، il eut (avoir)، il parla، il finit، il vendit، il vit (voir)، il fit (faire)، il vint (venir)، il dit. لا حاجة إلى إنتاجه في الحوار العادي.",
      },
      { type: "h", text: "gérondif و on" },
      {
        type: "p",
        text: "en + participe présent للظرفية: En arrivant, j'ai vu Marie. Elle s'est endormie en lisant. (الموضوع واحد للجملتين). on شائع بمعنى nous أو للعام: On est arrivés tard. En France, on parle français.",
      },
      { type: "h", text: "نقل الكلام: تذكير زمني" },
      {
        type: "p",
        text: "إذا كان فعل القول في الماضي، يتحرك زمن المقول غالبًا: Il a dit : « Je viendrai. » → Il a dit qu'il viendrait. Il a dit : « Je suis fatigué. » → Il a dit qu'il était fatigué.",
      },
    ],
    examples: [
      {
        es: "Si j'avais pris le train plus tôt, je ne serais pas arrivé en retard.",
        ar: "لو كنت قد أخذت القطار أبكر، لما وصلت متأخرًا.",
      },
      {
        es: "Bien qu'il ait peu de temps, il a accepté de nous aider.",
        ar: "رغم أن وقته قليل، فقد وافق على مساعدتنا.",
      },
      {
        es: "En relisant le texte, j'ai trouvé une erreur.",
        ar: "وأنا أعيد قراءة النص، وجدت خطأ.",
      },
      { es: "Elle a dit qu'elle viendrait le lendemain.", ar: "قالت إنها ستأتي في اليوم التالي." },
    ],
    mistakes: [
      {
        wrong: "Si j'aurais su, je serais venu.",
        right: "Si j'avais su, je serais venu.",
        why: "بعد si في الشرط الماضي: plus-que-parfait لا conditionnel.",
      },
      {
        wrong: "Bien qu'il est fatigué, il continue.",
        right: "Bien qu'il soit fatigué, il continue.",
        why: "bien que تُتبع بـ subjonctif.",
      },
      {
        wrong: "En arrivant, Marie m'a vu. (إذا كان الذي وصل هو أنا لا ماري، بصياغة ملتبسة)",
        right: "En arrivant, j'ai vu Marie.",
        why: "فاعل gérondif هو فاعل الجملة الرئيسية. رتّب الجملة حتى لا يُنسب الفعل إلى غير صاحبه.",
      },
    ],
    dialogue: {
      title: "نقاش عن العمل عن بُعد",
      lines: [
        {
          who: "Laura",
          es: "À mon avis, on devrait travailler davantage à distance.",
          ar: "في رأيي ينبغي أن نعمل عن بُعد أكثر.",
        },
        {
          who: "Hamza",
          es: "D'une part on gagne du temps. D'autre part, le contact direct manque.",
          ar: "من جهة نوفّر الوقت. ومن جهة أخرى يغيب التواصل المباشر.",
        },
        {
          who: "Laura",
          es: "C'est vrai. Toutefois, je reste convaincue que des règles claires aident.",
          ar: "صحيح. غير أنني ما أزال مقتنعة بأن القواعد الواضحة تساعد.",
        },
        {
          who: "Hamza",
          es: "Oui. Après que nous avions essayé, l'équipe était plus satisfaite.",
          ar: "نعم. بعد أن جرّبنا ذلك، أصبح الفريق أكثر رضا.",
        },
      ],
    },
    exercises: [
      {
        title: "أكمل الصيغة",
        items: [
          {
            q: "Si je ___ (savoir, pqp), je ___ (venir, cond. passé, مذكر).",
            a: "avais su, serais venu",
          },
          { q: "Bien qu'il ___ (faire) froid, nous sortons.", a: "fasse" },
          { q: "Il a dit qu'il ___ (venir, cond.).", a: "viendrait" },
        ],
      },
    ],
    summary: [
      "Si + plus-que-parfait، والجواب conditionnel passé.",
      "bien que و afin que و avant que مع subjonctif.",
      "passé simple للفهم في القراءة لا للحديث اليومي.",
      "gérondif يشترط اتحاد الفاعل. après que لا تُعامل كـ avant que.",
    ],
  },

  {
    id: "fr-c1",
    lang: "fr",
    level: "C1",
    es: "Registre, style et formulation soignée",
    title: "الفرنسية C1: المقام والأسلوب والصياغة الدقيقة",
    lede: "في C1 تضبط المقام (رسالة رسمية، عرض، نقاش)، وتكثّف الصياغة، وتفهم فروقًا بين تراكيب متقاربة، وتستعمل روابط مكتوبة دون أن تُثقل الحديث اليومي بها.",
    objectives: [
      "تفتتح رسالة رسمية وتختمها بصيغ متعارف عليها.",
      "تميّز participe présent و gérondif و الصفة اللفظية في أمثلة واضحة.",
      "تستعمل روابط مكتوبة مثل encore que و quitte à و à force de في مواضعها.",
      "تصوغ فكرة بكثافة اسمية حين يناسب النص الجاد.",
    ],
    vocab: [
      {
        title: "المقام والكتابة الرسمية",
        rows: [
          ["Madame, Monsieur,", "افتتاح رسالة إذا لم يُذكر الاسم", "في سطر مستقل", "مادام، مُسيو"],
          [
            "Veuillez agréer, Madame, Monsieur, l'expression de mes salutations distinguées.",
            "ختام رسمي شائع",
            "صيغة جاهزة تُحفظ كما هي",
            "ڤُييه أغرييه…",
          ],
          ["par la présente", "بموجب هذا / بهذه الرسالة", "", "پار لا پرِزانت"],
          ["je me permets de…", "اسمحوا لي أن…", "تلطيف رسمي", "جُ مُ پيرمه دُ"],
          ["ci-joint / ci-inclus", "رفق هذا / طيّه", "", "سي جوان / سي أنكلو"],
          ["dans le cadre de", "في إطار", "", "دان لُ كادر دُ"],
          ["il convient de", "يجدر / ينبغي", "", "إيل كونفَن دُ"],
        ],
      },
      {
        title: "كثافة وروابط",
        rows: [
          ["la mise en œuvre", "التنفيذ / إعمال شيء", "", "لا ميز أن أوڤر"],
          ["la prise en compte", "الأخذ في الحسبان", "", "لا پريز أن كونت"],
          ["à force de", "من شدة / بكثرة ما", "À force de répéter, il a compris.", "أ فورس دُ"],
          ["quitte à", "ولو كلّف ذلك أن", "Je le dirai, quitte à déplaire.", "كيت أ"],
          ["encore que + subj.", "وإن كان / رغم أن (كتابي)", "", "أنكور كُ"],
          ["loin de", "بعيدًا عن أن", "Loin de résoudre le problème, cela l'aggrave.", "لوان دُ"],
        ],
      },

      {
        title: "صيغ للعرض والنقاش",
        rows: [
          ["en ce qui concerne", "فيما يخص", "", "أن سُ كي كونسرن"],
          ["dans la mesure où", "بقدر ما / من حيث إن", "", "دان لا مزور أو"],
          ["il s'agit de", "الموضوع هو / يتعلّق بـ", "", "إيل ساجي دُ"],
          ["mettre en évidence", "يُبرز", "", "متر أن إفيدانس"],
          ["sur ce point", "في هذه النقطة", "", "سور سُ بوان"],
          ["en d'autres termes", "بعبارة أخرى", "", "أن دوتر ترم"],
        ],
      },
    ],
    grammar: [
      { type: "h", text: "participe présent و gérondif و الصفة" },
      {
        type: "p",
        text: "participe présent (une décision concernant…) يصف أو يربط بلا en. gérondif (en + participe) للظرفية ويتحد فاعلُه مع فاعل الجملة: En lisant, j'ai compris. الصفة اللفظية قد تخالف الإملاء: une histoire passionnante (ليست passionnant إذا تبعَت مؤنثًا). ومن الأمثلة: participe fatiguant (En fatiguant les élèves, on n'obtient rien.) مقابل الصفة fatigant (des journées fatigantes)، و participe convainquant مقابل الصفة convaincant (un argument convaincant).",
      },
      { type: "h", text: "Depuis و il y a و voilà: تذكير أدق" },
      {
        type: "p",
        text: "depuis للمدة المستمرة. il y a لنقطة تفصلنا عنها مدة. voilà ثلاث ساعات qu'il est parti أسلوب كلامي شائع لنفس فكرة المدة المنقضية مع الإحساس بالحاضر. لا تضع المضارع مع il y a بقصد «ما أزال»: لا تقل J'habite ici il y a trois ans.",
      },
      { type: "h", text: "الكثافة الاسمية في النص الجاد" },
      {
        type: "examples",
        items: [
          {
            es: "La publication du rapport a entraîné un débat nourri.",
            ar: "نشر التقرير أثار نقاشًا حافلاً.",
          },
          {
            es: "Il convient de procéder à une révision attentive des données.",
            ar: "يجدر مراجعة المعطيات بعناية.",
          },
        ],
      },
      {
        type: "callout",
        tone: "tip",
        title: "المقام أولًا",
        text: "Veuillez agréer… تناسب رسالة رسمية. في بريد إلى زميل تعرفه يكفي Cordialement أو Bien à vous. لا تنقل ختامًا ثقيلًا إلى رسالة قصيرة غير رسمية.",
      },
    ],
    examples: [
      {
        es: "Je me permets de vous écrire dans le cadre de votre appel à candidatures.",
        ar: "اسمحوا لي أن أكتب إليكم في إطار إعلانكم عن الترشح.",
      },
      {
        es: "À force de relire le texte, elle en a repéré les faiblesses.",
        ar: "من كثرة إعادة قراءة النص اكتشفت مواضع ضعفه.",
      },
      {
        es: "Loin de clore le débat, cette mesure l'a relancé.",
        ar: "بعيدًا عن أن تختم النقاش، أعادت هذه الخطوة إشعاله.",
      },
      {
        es: "Encore qu'il soit tard, nous pouvons terminer ce point.",
        ar: "وإن كان الوقت متأخرًا، يمكننا إنهاء هذه النقطة.",
      },
    ],
    mistakes: [
      {
        wrong: "J'habite ici il y a trois ans.",
        right: "J'habite ici depuis trois ans.",
        why: "المدة المستمرة حتى الآن مع depuis.",
      },
      {
        wrong: "En lisant le rapport, plusieurs erreurs sont apparues. (الفاعل غير موحَّد)",
        right: "En lisant le rapport, j'ai repéré plusieurs erreurs.",
        why: "فاعل gérondif يجب أن يكون فاعل الجملة الرئيسية.",
      },
      {
        wrong: "Salut Monsieur, veuillez agréer…",
        right: "Monsieur, … / Madame, Monsieur, … ثم الختام الرسمي إن لزم",
        why: "لا تخلط تحية عامية بختام رسمي ثقيل.",
      },
    ],
    dialogue: {
      title: "مراجعة رسالة",
      lines: [
        {
          who: "Laura",
          es: "Le ton est juste, mais la conclusion est un peu lourde pour un courriel interne.",
          ar: "النبرة مناسبة، لكن الخاتمة ثقيلة بعض الشيء على رسالة داخلية.",
        },
        {
          who: "Hamza",
          es: "Tu as raison. Je vais remplacer la formule trop solennelle par « Cordialement ».",
          ar: "معكِ حق. سأضع Cordialement بدل الصيغة المفرطة في الرسميات.",
        },
        {
          who: "Laura",
          es: "Oui. En revanche, dans la lettre officielle, il convient de la conserver.",
          ar: "نعم. أما في الرسالة الرسمية فيجدر إبقاؤها.",
        },
      ],
    },
    exercises: [
      {
        title: "أكمل أو صحّح المقام",
        items: [
          { q: "J'apprends le français ___ cinq ans. (ما أزال)", a: "depuis" },
          { q: "___ de travailler, il a fini par comprendre le système. (من شدة)", a: "À force" },
          { q: "افتتاح رسالة رسمية بلا اسم محدد:", a: "Madame, Monsieur," },
        ],
      },
    ],
    summary: [
      "الصيغ الرسمية تُحفظ لمقامها، لا لكل رسالة.",
      "gérondif يتحد فاعله مع فاعل الجملة الرئيسية.",
      "depuis للمدة المستمرة؛ il y a لنقطة ماضية.",
      "روابط مثل à force de و loin de و encore que تكثّف الأسلوب المكتوب.",
    ],
  },

  {
    id: "fr-c2",
    lang: "fr",
    level: "C2",
    es: "Précision lexicale et variétés du français",
    title: "الفرنسية C2: الدقة المعجمية وتنوّع الاستعمال",
    lede: "في C2 تختار الكلمة الأدق بين المتقاربات، وتفهم فروق المقام، وتعرف بعض الاختلافات الثابتة بين فرنسا وبلجيكا وسويسرا وكيبيك، من غير تعميم ومن غير اختراع لهجات.",
    objectives: [
      "تميّز savoir و connaître، و écouter و entendre، و regarder و voir، و parler و dire و raconter.",
      "تصف اختلافات معجمية معروفة (مثل septante) بدقة.",
      "تتعرّف على imparfait du subjonctif في النصوص الأدبية دون أن تنتجه في الحديث.",
    ],
    vocab: [
      {
        title: "أزواج دقيقة",
        rows: [
          ["savoir", "يعلم معلومة أو كيف يفعل", "Je sais qu'il vient. Je sais nager.", "ساڤوار"],
          [
            "connaître",
            "يعرف شخصًا أو مكانًا أو عملًا بالألفة",
            "Je connais cette ville. Je connais ce roman.",
            "كونيتر",
          ],
          ["entendre", "يسمع (يدرك الصوت)", "J'entends un bruit.", "أنتاندر"],
          ["écouter", "ينصت (يوجّه السمع)", "J'écoute la radio.", "إكوتيه"],
          [
            "voir",
            "يرى (يدرك بالبصر أو يفهم)",
            "Je vois l'affiche. Je vois ce que tu veux dire.",
            "ڤوار",
          ],
          ["regarder", "ينظر إلى", "Je regarde un film.", "رُغاردِيه"],
          ["dire", "يقول", "Il a dit la vérité.", "دير"],
          [
            "parler",
            "يتكلم (يمارس الكلام أو لغة)",
            "Je parle français. Nous avons parlé de tout.",
            "پارليه",
          ],
          ["raconter", "يروي", "Elle a raconté son voyage.", "راكونتيه"],
        ],
      },
      {
        title: "تعابير ثابتة شائعة",
        rows: [
          [
            "avoir le cafard",
            "يكون في كآبة خفيفة",
            "عامية مألوفة، لا تناسب تقريرًا رسميًا",
            "أڤوار لُ كافار",
          ],
          ["coûter les yeux de la tête", "يكلف ثمنًا باهظًا جدًا", "", "كوتِه ليه زيو دُ لا تِت"],
          [
            "ce n'est pas évident",
            "الأمر ليس هيّنًا / ليس واضحًا بالممارسة",
            "",
            "سُ نه پا إيفيدان",
          ],
          ["en l'occurrence", "في هذه الحالة / هنا تحديدًا", "مكتوب أو جاد", "أن لوکورانس"],
        ],
      },

      {
        title: "أزواج أخرى للدقة",
        rows: [
          ["demander", "يطلب (عام)", "", "دماندِيه"],
          ["exiger", "يطالب بقوة / يفرض شرطًا", "", "إغزيجيه"],
          ["expliquer", "يشرح ليفهَّم", "", "إكسپليكييه"],
          ["exposer", "يعرض (فكرة أو وقائع) في سياق أوضح أو رسمي", "", "إكسپوزيه"],
          ["affirmer", "يؤكد", "", "أفيرميه"],
          ["prétendre", "يزعم (قد يحمل شكًّا في صحة الادعاء)", "Il prétend que…", "پريتاند"],
        ],
      },
    ],
    grammar: [
      { type: "h", text: "الدقة قبل التركيب النادر" },
      {
        type: "p",
        text: "الخلط بين connaître و savoir أو بين écouter و entendre أوضح في هذا المستوى من ترك صيغة أدبية. أتقن الاختيار المعجمي أولًا.",
      },
      { type: "h", text: "اختلافات إقليمية ثابتة (أمثلة محدودة)" },
      {
        type: "list",
        items: [
          "في بلجيكا وسويسرا يُستعمل septante لـ 70 و nonante لـ 90. في سويسرا (وفي بعض المواضع) huitante أو octante لـ 80، بينما فرنسا تستعمل soixante-dix و quatre-vingts و quatre-vingt-dix.",
          "في الفرنسية الكيبيكية شائع magasiner بمعنى «التسوّق»، وهي مفهومة هناك؛ في فرنسا يغلب faire les courses أو faire du shopping.",
          "هذه ملاحظات معجمية معروفة، وليست حكمًا على «كل» الناطقين في بلد ما.",
        ],
      },
      { type: "h", text: "imparfait du subjonctif: للتعرّف" },
      {
        type: "p",
        text: "في النصوص الأدبية أو الإدارية العتيقة قد ترى qu'il fût، qu'il eût، qu'il parlât. يكفي أن تتعرف عليها. في الفرنسية المعاصرة المكتوبة والشفوية يُستعمل subjonctif présent: qu'il soit، qu'il ait، qu'il parle.",
      },
    ],
    examples: [
      {
        es: "Je le connais, mais je ne sais pas où il habite.",
        ar: "أعرفه، لكنني لا أعلم أين يسكن.",
      },
      {
        es: "J'entendais du bruit, alors j'ai écouté plus attentivement.",
        ar: "كنت أسمع ضجيجًا، فأنصتُّ بانتباه أكبر.",
      },
      {
        es: "Elle m'a raconté son voyage ; elle n'a pas seulement dit qu'il s'était bien passé.",
        ar: "روت لي سفرها؛ ولم تكتفِ بأن تقول إن الأمر مرّ على ما يرام.",
      },
      {
        es: "En Belgique, on dit souvent septante au lieu de soixante-dix.",
        ar: "في بلجيكا كثيرًا ما يُقال septante بدل soixante-dix.",
      },
    ],
    mistakes: [
      {
        wrong: "Je sais ce professeur.",
        right: "Je connais ce professeur.",
        why: "الشخص مع connaître. savoir لمعلومة: Je sais son nom.",
      },
      {
        wrong: "J'ai écouté un bruit dans la rue. (بقصد إدراك صوت فجائي)",
        right: "J'ai entendu un bruit dans la rue.",
        why: "entendre لإدراك الصوت. écouter للإنصات المقصود.",
      },
      {
        wrong: "En France on dit toujours septante.",
        right: "En France on dit soixante-dix. Septante est courant en Belgique et en Suisse.",
        why: "لا تعمم استعمالًا إقليميًا على كل البلدان الناطقة بالفرنسية.",
      },
    ],
    dialogue: {
      title: "تدقيق صياغة",
      lines: [
        {
          who: "Laura",
          es: "Tu écris « je sais ce dossier », mais on attend « je connais ce dossier ».",
          ar: "تكتب je sais ce dossier، والمقصود je connais ce dossier.",
        },
        {
          who: "Hamza",
          es: "Oui : je le connais, et je sais aussi ce qu'il contient.",
          ar: "نعم: أعرفه، وأعلم أيضًا ما فيه.",
        },
        {
          who: "Laura",
          es: "Voilà. En l'occurrence, la précision lexicale change tout.",
          ar: "هذا هو. في هذه الحالة الدقة المعجمية تغيّر المعنى كله.",
        },
      ],
    },
    exercises: [
      {
        title: "اختر الفعل الأدق",
        items: [
          { q: "Je ___ la réponse. (savoir / connaître)", a: "sais" },
          { q: "Je ___ bien cette ville. (savoir / connaître)", a: "connais" },
          { q: "___ ce film avec moi. (voir / regarder — فعل الأمر للنظر في فيلم)", a: "Regarde" },
        ],
      },
    ],
    summary: [
      "connaître للألفة، savoir للمعلومة أو للمهارة. entendre إدراك، écouter إنصات. voir إدراك، regarder نظر مقصود.",
      "dire يقول، parler يتكلم، raconter يروي.",
      "صف الفروق الإقليمية بأمثلة محدودة (septante، magasiner) ولا تعمم.",
      "imparfait du subjonctif للفهم في النصوص، لا للإنتاج اليومي.",
    ],
  },
];
