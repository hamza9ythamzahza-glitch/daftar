import type { Unit } from "./types";

export const unitsFrMoreC: Unit[] = [
  {
    id: "fr-c1-argumentation",
    lang: "fr",
    level: "C1",
    es: "Argumenter et nuancer",
    title: "الفرنسية C1: الحِجاج والتدقيق",
    lede: "تبني حجة مكتوبة أو شفوية: تقدّم أطروحة، وتدعمها، وتعترف بالرأي المخالف ثم تفنّده، وتختار الصيغة المناسبة بعد عبارات اليقين والشك، وتفهم conditionnel الصحفي.",
    objectives: [
      "تختار indicatif أو subjonctif بعد عبارات اليقين والاحتمال والشك.",
      "تبني فقرة حِجاجية: أطروحة، حجة، مثال، تنازل، تفنيد.",
      "تستعمل روابط الكتابة الجادة: or، par ailleurs، de surcroît، en somme.",
      "تفهم conditionnel الذي يدل على خبر غير مؤكَّد في الصحافة.",
    ],
    vocab: [
      {
        title: "روابط الحِجاج",
        rows: [
          ["d'une part … d'autre part", "من جهة … ومن جهة أخرى", "", "دُون پار … دوتر پار"],
          ["par ailleurs", "من جهة أخرى / علاوة على ذلك", "", "پار أيور"],
          ["de surcroît", "فضلًا عن ذلك", "رسمي", "دُ سوركروا"],
          ["or", "والحال أنّ / غير أنّ", "يقدّم معطًى حاسمًا", "أور"],
          ["ainsi", "وهكذا / مثلًا", "", "أنسي"],
          ["en somme", "خلاصة القول", "", "ان سوم"],
          ["force est de constater que", "لا بدّ من الإقرار بأنّ", "", "فورس إي دُ كونستاتيه كُ"],
          ["il importe de souligner que", "من المهم التأكيد على أنّ", "", "إيل أنپورت دُ سوليڤنيه كُ"],
          ["il n'en demeure pas moins que", "ومع ذلك يبقى أنّ", "", "إيل نان دُمور پا موان كُ"],
          ["certes … toutefois", "صحيح أنّ … إلا أنّ", "", "سيرت … توتفوا"],
        ],
      },
      {
        title: "مصطلحات الحِجاج",
        rows: [
          ["la thèse", "الأطروحة", "", "لا تيز"],
          ["l'antithèse (f.)", "نقيض الأطروحة", "", "لانتيتيز"],
          ["la synthèse", "التركيب / الخلاصة", "", "لا سانتيز"],
          ["la problématique", "الإشكالية", "", "لا پروبليماتيك"],
          ["l'argument (m.)", "الحجّة", "", "لارغومان"],
          ["étayer", "يدعم (بحجج أو أمثلة)", "étayer une thèse", "إيتيييه"],
          ["réfuter", "يفنّد", "", "ريفوتيه"],
          ["nuancer", "يدقّق / يخفّف من إطلاق الحكم", "", "نوانسيه"],
          ["soutenir que", "يرى / يدافع عن فكرة أنّ", "", "سوتُنير كُ"],
          ["remettre en question", "يعيد النظر في / يشكّك في", "", "رُميتر ان كيستيون"],
        ],
      },
    ],
    grammar: [
      { type: "h", text: "اليقين أم الشك؟" },
      {
        type: "table",
        headers: ["العبارة", "الصيغة", "مثال"],
        rows: [
          ["il est certain / évident que", "indicatif", "Il est évident que la question est complexe."],
          ["il est probable que", "indicatif", "Il est probable que la loi sera votée."],
          ["il me semble que", "indicatif", "Il me semble que tu as raison."],
          ["je pense / je crois que", "indicatif", "Je pense que c'est utile."],
          ["il semble que", "subjonctif (غالبًا)", "Il semble que la situation soit stable."],
          ["il se peut que / il est possible que", "subjonctif", "Il se peut qu'il ait tort."],
          ["il est peu probable que", "subjonctif", "Il est peu probable qu'elle vienne."],
          ["je doute que", "subjonctif", "Je doute que ce soit suffisant."],
          ["je ne pense pas que", "subjonctif", "Je ne pense pas que ce soit juste."],
        ],
      },
      {
        type: "callout",
        tone: "rule",
        title: "القاعدة العامة",
        text: "اليقين والاحتمال القوي → indicatif. الإمكان والشك والنفي → subjonctif. لاحظ: je pense que + indicatif، لكن je ne pense pas que + subjonctif.",
      },
      { type: "h", text: "conditionnel الصحفي" },
      {
        type: "p",
        text: "تستعمل الصحافة conditionnel لخبر لم يُتحقَّق منه بعد: Le ministre démissionnerait. (يُقال إن الوزير سيستقيل.) L'incendie aurait fait plusieurs blessés. (أفادت أنباء غير مؤكَّدة بأن الحريق خلّف عدة جرحى.)",
      },
      { type: "h", text: "بنية الفقرة الحِجاجية" },
      {
        type: "list",
        items: [
          "الفكرة الرئيسية: Il me semble que…",
          "الحجة: En effet, …",
          "المثال: Ainsi, … / Prenons l'exemple de…",
          "التنازل: Certes, …",
          "التفنيد: Toutefois / Il n'en demeure pas moins que…",
          "الخلاصة: En somme, …",
        ],
      },
      {
        type: "callout",
        tone: "warn",
        title: "or ليست ou",
        text: "or رابط يقدّم معطًى يغيّر مسار الاستدلال: Il voulait partir tôt ; or, le train était annulé. و ou تعني «أو».",
      },
    ],
    examples: [
      {
        es: "Force est de constater que le télétravail a transformé nos habitudes.",
        ar: "لا بدّ من الإقرار بأن العمل عن بعد غيّر عاداتنا.",
      },
      {
        es: "Certes, cette mesure coûte cher ; il n'en demeure pas moins qu'elle est nécessaire.",
        ar: "صحيح أن هذا الإجراء مكلف؛ ومع ذلك يبقى ضروريًا.",
      },
      {
        es: "Je doute que cette solution suffise à long terme.",
        ar: "أشكّ في أن يكفي هذا الحل على المدى البعيد.",
      },
      {
        es: "Il est probable que le débat reprendra à la rentrée.",
        ar: "من المرجّح أن يُستأنف النقاش مع الدخول.",
      },
      {
        es: "Le texte est clair ; de surcroît, il est bien documenté.",
        ar: "النص واضح؛ فضلًا عن ذلك هو موثّق جيدًا.",
      },
      {
        es: "Tous les hommes sont mortels ; or Socrate est un homme.",
        ar: "كل البشر فانون؛ والحال أن سقراط إنسان.",
      },
      {
        es: "Selon la presse, l'entreprise aurait reporté son projet.",
        ar: "حسب الصحافة، يُقال إن الشركة أجّلت مشروعها.",
      },
      {
        es: "Il importe de nuancer cette affirmation.",
        ar: "من المهم التدقيق في هذا الحكم.",
      },
    ],
    mistakes: [
      {
        wrong: "Je ne pense pas que c'est une bonne idée.",
        right: "Je ne pense pas que ce soit une bonne idée.",
        why: "النفي بعد penser يستدعي subjonctif في الكتابة المعتنى بها.",
      },
      {
        wrong: "Je doute qu'il a raison.",
        right: "Je doute qu'il ait raison.",
        why: "douter que + subjonctif.",
      },
      {
        wrong: "Il est possible qu'il viendra.",
        right: "Il est possible qu'il vienne.",
        why: "il est possible que + subjonctif.",
      },
    ],
    dialogue: {
      title: "تحضير مناظرة",
      lines: [
        {
          who: "Professeure",
          es: "Quelle est votre problématique ?",
          ar: "ما إشكاليتكم؟",
        },
        {
          who: "Hamza",
          es: "Les réseaux sociaux renforcent-ils vraiment le débat démocratique ?",
          ar: "هل تعزّز الشبكات الاجتماعية فعلًا النقاش الديمقراطي؟",
        },
        {
          who: "Professeure",
          es: "Bien. Et votre thèse ?",
          ar: "جيد. وما أطروحتكم؟",
        },
        {
          who: "Hamza",
          es: "Il me semble qu'ils donnent la parole à tous ; or, ils favorisent aussi les opinions extrêmes.",
          ar: "يبدو لي أنها تعطي الكلمة للجميع؛ غير أنها تشجّع أيضًا الآراء المتطرفة.",
        },
        {
          who: "Professeure",
          es: "Il faudra étayer chaque argument par un exemple précis.",
          ar: "يجب دعم كل حجّة بمثال دقيق.",
        },
        {
          who: "Hamza",
          es: "D'accord. Je doute cependant que nous ayons le temps de tout développer.",
          ar: "حسنًا. لكنني أشكّ في أن يكون لدينا الوقت لتفصيل كل شيء.",
        },
        {
          who: "Professeure",
          es: "Alors choisissez deux arguments forts et nuancez votre conclusion.",
          ar: "إذن اختاروا حجّتين قويتين ودقّقوا في خلاصتكم.",
        },
      ],
    },
    exercises: [
      {
        title: "indicatif أم subjonctif؟",
        items: [
          { q: "Il est évident que ce projet ___ (être) ambitieux.", a: "est" },
          { q: "Il se peut que nous ___ (devoir) recommencer.", a: "devions" },
          { q: "Je ne crois pas qu'il ___ (avoir) tort.", a: "ait" },
          { q: "Il me semble que vous ___ (avoir) raison.", a: "avez" },
          { q: "Il est peu probable qu'elle ___ (pouvoir) venir.", a: "puisse" },
        ],
      },
      {
        title: "اختر الرابط",
        items: [
          { q: "Il voulait réussir ; ___, il n'a pas travaillé. (or / ou)", a: "or" },
          { q: "Le projet est utile ; ___, il est peu coûteux. (de surcroît / pourtant)", a: "de surcroît" },
          { q: "___, cette idée a des limites ; toutefois, elle mérite d'être testée.", a: "Certes" },
        ],
      },
    ],
    summary: [
      "يقين واحتمال قوي → indicatif؛ إمكان وشك ونفي → subjonctif.",
      "je pense que + indicatif، je ne pense pas que + subjonctif.",
      "conditionnel الصحفي لخبر غير مؤكَّد.",
      "Certes … toutefois / il n'en demeure pas moins que للتنازل ثم التفنيد.",
    ],
  },
  {
    id: "fr-c2-style",
    lang: "fr",
    level: "C2",
    es: "Expressions idiomatiques, figures de style et ne explétif",
    title: "الفرنسية C2: التعابير الاصطلاحية والصور البلاغية و ne الزائدة",
    lede: "تفهم تعابير اصطلاحية شائعة وتستعملها في مقامها، وتتعرّف على الصور البلاغية الأساسية في النصوص، وتميّز ne الزائدة (ne explétif) من النفي الحقيقي.",
    objectives: [
      "تفهم معنى تعابير اصطلاحية شائعة ومقام كل منها.",
      "تتعرّف على التشبيه والاستعارة و litote و euphémisme و hyperbole و oxymore.",
      "تميّز ne explétif من النفي بعد avant que و à moins que و de peur que و craindre que.",
      "تنقل الجملة نفسها بين المقام العامي والمألوف والرسمي.",
    ],
    vocab: [
      {
        title: "تعابير اصطلاحية",
        rows: [
          ["poser un lapin à qqn", "يُخلف موعدًا مع أحد", "مألوف", "پوزيه أن لاپان"],
          ["tomber dans les pommes", "يُغمى عليه", "مألوف", "تومبيه دان ليه پوم"],
          ["ne pas être dans son assiette", "ليس على ما يرام", "", "نُ پا زيتر دان سون أسييت"],
          ["mettre son grain de sel", "يتدخّل في ما لا يعنيه", "مألوف", "ميتر سون غران دُ سيل"],
          ["avoir un poil dans la main", "يكون كسولًا جدًا", "مألوف", "أڤوار أن پوال دان لا مان"],
          ["casser les pieds à qqn", "يزعج أحدًا", "مألوف", "كاسيه ليه پييه"],
          ["tirer son épingle du jeu", "يخرج من مأزق بأقل الخسائر", "", "تيريه سون إيپانغل دو جُو"],
          ["faire la grasse matinée", "يتأخّر في النوم صباحًا", "", "فير لا غراس ماتينيه"],
          ["mettre la main à la pâte", "يشارك في العمل بنفسه", "", "ميتر لا مان آ لا پات"],
          ["avoir du pain sur la planche", "لديه عمل كثير", "", "أڤوار دو پان سور لا پلانش"],
          ["revenir à ses moutons", "يعود إلى صلب الموضوع", "", "رُڤُنير آ سيه موتون"],
          ["se serrer la ceinture", "يقتصد / يشدّ الحزام", "", "سُ سيريه لا سانتور"],
          ["il pleut des cordes", "تمطر بغزارة", "", "إيل پلُو ديه كورد"],
        ],
      },
      {
        title: "الصور البلاغية",
        rows: [
          ["la comparaison", "التشبيه (بأداة)", "Il est fort comme un lion.", "لا كونپاريزون"],
          ["la métaphore", "الاستعارة", "Cet homme est un lion.", "لا ميتافور"],
          ["la litote", "قول القليل لإفادة الكثير", "Ce n'est pas mauvais. (= c'est bon)", "لا ليتوت"],
          ["l'euphémisme (m.)", "التلطيف", "Il nous a quittés. (= il est mort)", "لوفيميسم"],
          ["l'hyperbole (f.)", "المبالغة", "Je meurs de faim.", "ليپيربول"],
          ["l'antithèse (f.)", "الطباق / المقابلة", "", "لانتيتيز"],
          ["l'oxymore (m.)", "الجمع بين متناقضين في عبارة واحدة", "", "لوكسيمور"],
          ["l'anaphore (f.)", "تكرار الكلمة في أول جمل متتالية", "", "لانافور"],
        ],
      },
    ],
    grammar: [
      { type: "h", text: "المقام: جملة واحدة بثلاث نبرات" },
      {
        type: "table",
        headers: ["عامي", "مألوف", "رسمي"],
        rows: [
          ["J'ai pas de fric.", "Je n'ai pas d'argent.", "Je ne dispose pas des fonds nécessaires."],
          ["Il bosse beaucoup.", "Il travaille beaucoup.", "Il est très investi dans son travail."],
          ["T'inquiète !", "Ne t'inquiète pas !", "Soyez sans inquiétude."],
        ],
        caption: "fric و bosser كلمات عامية: افهمها، ولا تستعملها في الكتابة الرسمية.",
      },
      { type: "h", text: "أمثلة أدبية مشهورة" },
      {
        type: "list",
        items: [
          "litote: «Va, je ne te hais point.» (Corneille, Le Cid) — أي: أحبّك.",
          "oxymore: «Cette obscure clarté qui tombe des étoiles» (Corneille, Le Cid).",
        ],
      },
      { type: "h", text: "ne explétif" },
      {
        type: "p",
        text: "في الكتابة المعتنى بها قد تظهر ne وحدها بلا pas بعد بعض الأدوات، ولا تعني النفي: avant que، à moins que، de peur que / de crainte que، craindre que / avoir peur que، وبعد المقارنة (plus … que). وهي اختيارية: Je crains qu'il ne pleuve = Je crains qu'il pleuve.",
      },
      {
        type: "table",
        headers: ["الجملة", "المعنى"],
        rows: [
          ["Je crains qu'il ne pleuve.", "أخشى أن تمطر."],
          ["Je crains qu'il ne pleuve pas.", "أخشى ألّا تمطر."],
          ["Partons avant qu'il ne soit trop tard.", "لنذهب قبل أن يفوت الأوان."],
          ["Il est plus intelligent qu'on ne le pense.", "هو أذكى مما يُظن."],
        ],
      },
      {
        type: "callout",
        tone: "warn",
        title: "ne explétif ليست نفيًا",
        text: "النفي الحقيقي يحتاج pas أو jamais أو rien… أما ne وحدها بعد avant que أو craindre que فلا تغيّر المعنى. ولا تستعملها بعد sans que في الكتابة المعتنى بها.",
      },
    ],
    examples: [
      {
        es: "Il m'a posé un lapin : je l'ai attendu une heure.",
        ar: "أخلف موعده معي: انتظرته ساعة.",
      },
      {
        es: "Avec ce dossier, nous avons du pain sur la planche.",
        ar: "مع هذا الملف، أمامنا عمل كثير.",
      },
      {
        es: "Elle n'est pas dans son assiette depuis ce matin.",
        ar: "ليست على ما يرام منذ الصباح.",
      },
      {
        es: "Mais revenons à nos moutons : quel est le budget ?",
        ar: "لكن لنعد إلى صلب الموضوع: ما الميزانية؟",
      },
      {
        es: "Fermez la fenêtre, de peur que le bébé ne prenne froid.",
        ar: "أغلقوا النافذة خشية أن يُصاب الرضيع بالبرد.",
      },
      {
        es: "Le voyage était moins long que je ne le craignais.",
        ar: "كانت الرحلة أقل طولًا مما كنت أخشى.",
      },
      {
        es: "Cette année, beaucoup de familles doivent se serrer la ceinture.",
        ar: "هذه السنة على كثير من الأسر أن تشدّ الحزام.",
      },
      {
        es: "Ce n'est pas le plus mauvais film de l'année.",
        ar: "ليس أسوأ فيلم في السنة (أي: إنه جيد إلى حدّ ما).",
      },
    ],
    mistakes: [
      {
        wrong: "Je crains qu'il ne vienne. (بمعنى: أخشى ألّا يأتي)",
        right: "Je crains qu'il ne vienne pas.",
        why: "ne وحدها هنا زائدة ولا تنفي؛ للنفي أضف pas.",
      },
      {
        wrong: "Il m'a mis un lapin.",
        right: "Il m'a posé un lapin.",
        why: "التعبير الثابت: poser un lapin.",
      },
      {
        wrong: "J'ai du pain sur la table. (بمعنى: عندي عمل كثير)",
        right: "J'ai du pain sur la planche.",
        why: "التعابير الاصطلاحية ثابتة الألفاظ.",
      },
      {
        wrong: "Monsieur le Directeur, j'ai pas de fric pour ce projet.",
        right: "Monsieur le Directeur, nous ne disposons pas des fonds nécessaires pour ce projet.",
        why: "لا تخلط العامية بالمقام الرسمي.",
      },
    ],
    dialogue: {
      title: "قهوة بعد يوم طويل",
      lines: [
        { who: "Léa", es: "Tu n'as pas l'air dans ton assiette.", ar: "لا تبدو على ما يرام." },
        {
          who: "Hamza",
          es: "Mon collègue m'a posé un lapin, et j'ai dû finir le rapport seul.",
          ar: "أخلف زميلي موعده معي، فاضطررت لإنهاء التقرير وحدي.",
        },
        { who: "Léa", es: "Il a un poil dans la main, celui-là !", ar: "هذا كسول جدًا!" },
        {
          who: "Hamza",
          es: "Disons qu'il n'est pas très motivé… Et demain, j'ai encore du pain sur la planche.",
          ar: "لنقل إنه ليس متحمسًا كثيرًا… وغدًا أيضًا أمامي عمل كثير.",
        },
        {
          who: "Léa",
          es: "Alors rentre tôt, avant qu'il ne se mette à pleuvoir. Il paraît qu'il va pleuvoir des cordes.",
          ar: "إذن عُد باكرًا قبل أن يبدأ المطر. يقال إنها ستمطر بغزارة.",
        },
        {
          who: "Hamza",
          es: "Bonne idée. Et ce week-end, je fais la grasse matinée !",
          ar: "فكرة جيدة. وفي نهاية الأسبوع سأتأخّر في النوم!",
        },
      ],
    },
    exercises: [
      {
        title: "ما معنى التعبير؟",
        items: [
          { q: "tomber dans les pommes", a: "يُغمى عليه" },
          { q: "mettre la main à la pâte", a: "يشارك في العمل بنفسه" },
          { q: "tirer son épingle du jeu", a: "يخرج من مأزق بأقل الخسائر" },
          { q: "casser les pieds à quelqu'un", a: "يزعجه" },
        ],
      },
      {
        title: "سمِّ الصورة البلاغية",
        items: [
          { q: "Je te l'ai dit mille fois !", a: "hyperbole" },
          { q: "Ce n'est pas bête. (= c'est intelligent)", a: "litote" },
          { q: "Elle est rapide comme l'éclair.", a: "comparaison" },
          { q: "une obscure clarté", a: "oxymore" },
        ],
      },
      {
        title: "هل ne هنا نفي؟",
        items: [
          { q: "Partons avant qu'il ne soit trop tard.", a: "لا، ne زائدة." },
          { q: "Il ne viendra pas.", a: "نعم، نفي (ne … pas)." },
          { q: "J'ai peur qu'elle ne se perde.", a: "لا، ne زائدة: أخاف أن تضيع." },
        ],
      },
    ],
    summary: [
      "التعابير الاصطلاحية ثابتة الألفاظ، ولكل منها مقام.",
      "comparaison بأداة، métaphore بلا أداة؛ litote تقول القليل لتفيد الكثير.",
      "ne explétif بعد avant que، à moins que، de peur que، craindre que: اختيارية ولا تنفي.",
      "اختر المقام: عامي، مألوف، رسمي.",
    ],
  },
];
