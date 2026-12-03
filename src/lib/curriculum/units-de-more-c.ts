import type { Unit } from "./types";

/** Extra German units for C1 and C2 (after the overview units in units-de.ts). */
export const unitsDeMoreC: Unit[] = [
  {
    id: "de-c1-argumentation",
    lang: "de",
    level: "C1",
    es: "Argumentieren, Modalität und Funktionsverbgefüge",
    title: "الألمانية C1: الحجاج ودرجات اليقين والتراكيب الاسمية",
    lede: "تكتب نصًا حجاجيًا منظّمًا، وتعبّر عن درجة اليقين بالمعنى الذاتي للأفعال modal، وتستعمل تراكيب مثل eine Entscheidung treffen و Kritik üben.",
    objectives: [
      "تبني نصًا حجاجيًا: أطروحة، حجج، حجج مضادة، موازنة، خلاصة.",
      "تستعمل muss و dürfte و könnte و soll و will للتعبير عن التقدير لا عن الوجوب.",
      "تنقل هذا التقدير إلى الماضي: Er muss es vergessen haben.",
      "تستعمل Funktionsverbgefüge شائعة في الكتابة الرسمية.",
    ],
    vocab: [
      {
        title: "عبارات الحجاج",
        rows: [
          ["Dafür spricht, dass …", "يؤيّد ذلك أنّ …", "", "دافور شبريشت داس"],
          ["Dagegen spricht, dass …", "يعارض ذلك أنّ …", "", "داغيغن شبريشت داس"],
          ["Hinzu kommt, dass …", "يُضاف إلى ذلك أنّ …", "", "هينتسو كومت داس"],
          ["Daraus folgt, dass …", "يترتّب على ذلك أنّ …", "", "داراوس فولغت داس"],
          ["Es lässt sich nicht leugnen, dass …", "لا يمكن إنكار أنّ …", "", "إس ليست زيش نيشت لويغنن داس"],
          [
            "Zusammenfassend lässt sich sagen, dass …",
            "خلاصة القول أنّ …",
            "",
            "تسوزامنفاسنت ليست زيش زاغن داس",
          ],
          ["im Gegensatz zu + Dat.", "على عكس", "", "إم غيغنزاتس تسو"],
          ["in Bezug auf + Akk.", "فيما يتعلّق بـ", "", "إن بتسوك آوف"],
          ["die These", "الأطروحة", "eine These vertreten: يدافع عن أطروحة", "دي تيزه"],
          ["das Gegenargument", "الحجّة المضادة", "", "داس غيغنأرغومنت"],
          ["abwägen", "يوازن بين", "منفصل: er wägt ab", "آبفيغن"],
          ["die Schlussfolgerung", "الاستنتاج", "eine Schlussfolgerung ziehen", "دي شلوسفولغرونغ"],
          ["überzeugend", "مُقنع", "", "أوبرتسويغنت"],
        ],
      },
      {
        title: "Funktionsverbgefüge",
        rows: [
          ["eine Entscheidung treffen", "يتّخذ قرارًا", "= entscheiden", "آينه إنتشايدونغ تريفن"],
          ["eine Frage stellen", "يطرح سؤالًا", "", "آينه فراغه شتيلن"],
          ["zur Diskussion stellen", "يطرح للنقاش", "", "تسور ديسكوسيون شتيلن"],
          ["in Kraft treten", "يدخل حيّز التنفيذ", "", "إن كرافت تريتن"],
          ["Kritik üben an + Dat.", "ينتقد", "= kritisieren", "كريتيك أوبن آن"],
          ["Bezug nehmen auf + Akk.", "يشير إلى / يحيل على", "", "بتسوك نيمن آوف"],
          ["zur Verfügung stellen", "يضع تحت التصرّف", "", "تسور فرفوغونغ شتيلن"],
          ["in Anspruch nehmen", "يستفيد من / يستغرق", "", "إن آنشبروخ نيمن"],
          ["Maßnahmen ergreifen", "يتّخذ إجراءات", "", "ماسنامن إرغرايفن"],
        ],
      },
    ],
    grammar: [
      { type: "h", text: "المعنى الذاتي للأفعال modal" },
      {
        type: "p",
        text: "إلى جانب معناها الأصلي، تعبّر بعض الأفعال modal عن تقدير المتكلّم لصحّة الخبر:",
      },
      {
        type: "table",
        headers: ["الصيغة", "درجة اليقين", "مثال"],
        rows: [
          ["muss", "شبه يقين (لا بدّ أنّ)", "Er muss zu Hause sein, das Licht brennt."],
          ["dürfte", "احتمال قوي (على الأرجح)", "Das dürfte der Grund sein."],
          ["kann / könnte", "إمكان (قد / ربّما)", "Das könnte stimmen."],
          ["soll", "خبر منقول (يُقال إنّ)", "Der Film soll sehr gut sein."],
          ["will", "ادّعاء الفاعل عن نفسه (يزعم أنّه)", "Er will den Unfall gesehen haben."],
        ],
      },
      {
        type: "p",
        text: "للماضي: modal + Partizip II + haben أو sein في المصدر: Sie muss den Zug verpasst haben. Er soll gestern angekommen sein.",
      },
      {
        type: "callout",
        tone: "warn",
        title: "soll و will",
        text: "Er soll reich sein = يُقال إنه غني (الآخرون يقولون ذلك). Er will alles gewusst haben = يزعم هو أنه كان يعرف كل شيء.",
      },
      { type: "h", text: "Funktionsverbgefüge" },
      {
        type: "p",
        text: "في الكتابة الرسمية يُستبدل الفعل البسيط أحيانًا بتركيب من اسم وفعل عام: entscheiden → eine Entscheidung treffen، kritisieren → Kritik üben. هذا يجعل الأسلوب أكثر رسمية، لكن الإكثار منه يثقل النص.",
      },
      { type: "h", text: "بنية النص الحجاجي" },
      {
        type: "list",
        items: [
          "المقدّمة: اعرض الموضوع وأهميته والسؤال الذي تجيب عنه.",
          "الحجج المؤيّدة مع أمثلة، ثم الحجج المعارضة.",
          "الموازنة: Wägt man die Argumente ab, so zeigt sich, dass …",
          "الخلاصة: موقفك مع تبرير موجز.",
        ],
      },
    ],
    examples: [
      { es: "Dafür spricht vor allem, dass die Kosten langfristig sinken.", ar: "يؤيّد ذلك قبل كل شيء أن التكاليف تنخفض على المدى البعيد." },
      { es: "Hinzu kommt, dass viele Betroffene nicht informiert wurden.", ar: "يضاف إلى ذلك أن كثيرًا من المعنيين لم يُبلَّغوا." },
      { es: "Das neue Gesetz tritt im Januar in Kraft.", ar: "يدخل القانون الجديد حيّز التنفيذ في يناير." },
      { es: "Die Opposition übt scharfe Kritik an dem Vorhaben.", ar: "توجّه المعارضة انتقادًا حادًّا للمشروع." },
      { es: "Er dürfte inzwischen angekommen sein.", ar: "على الأرجح أنه وصل الآن." },
      {
        es: "Der Autor soll den Roman in nur drei Monaten geschrieben haben.",
        ar: "يُقال إن الكاتب كتب الرواية في ثلاثة أشهر فقط.",
      },
      {
        es: "Zusammenfassend lässt sich sagen, dass beide Positionen berechtigt sind.",
        ar: "خلاصة القول أن الموقفين كليهما مشروع.",
      },
      {
        es: "Im Gegensatz zu früher stehen heute mehr Informationen zur Verfügung.",
        ar: "على عكس الماضي، تتوفّر اليوم معلومات أكثر.",
      },
    ],
    mistakes: [
      {
        wrong: "Er will krank sein. (بمعنى: يُقال إنه مريض)",
        right: "Er soll krank sein.",
        why: "soll للخبر المنقول عن الآخرين؛ will لما يدّعيه الفاعل عن نفسه.",
      },
      {
        wrong: "eine Entscheidung machen",
        right: "eine Entscheidung treffen",
        why: "التركيب الثابت مع Entscheidung هو treffen.",
      },
      {
        wrong: "Sie muss den Zug verpasst.",
        right: "Sie muss den Zug verpasst haben.",
        why: "للتقدير في الماضي: modal + Partizip II + haben/sein.",
      },
      {
        wrong: "eine Frage fragen",
        right: "eine Frage stellen",
        why: "التركيب الثابت: eine Frage stellen.",
      },
    ],
    dialogue: {
      title: "تحضير مناظرة",
      lines: [
        { who: "Prof. Lang", es: "Welche These vertreten Sie?", ar: "ما الأطروحة التي تدافع عنها؟" },
        {
          who: "Hamza",
          es: "Dass Hochschulen mehr Kurse online anbieten sollten.",
          ar: "أن على الجامعات أن تقدّم دروسًا أكثر عبر الإنترنت.",
        },
        {
          who: "Prof. Lang",
          es: "Und welches Argument halten Sie für das stärkste?",
          ar: "وأيّ حجة تعتبرها الأقوى؟",
        },
        {
          who: "Hamza",
          es: "Dafür spricht vor allem, dass Berufstätige so leichter studieren können.",
          ar: "يؤيّد ذلك قبل كل شيء أن العاملين يستطيعون بذلك الدراسة بسهولة أكبر.",
        },
        {
          who: "Prof. Lang",
          es: "Gut. Aber Sie sollten auch die Gegenargumente abwägen.",
          ar: "جيد. لكن عليك أن تزن الحجج المضادة أيضًا.",
        },
        {
          who: "Hamza",
          es: "Natürlich. Dagegen spricht, dass der persönliche Austausch fehlen dürfte.",
          ar: "طبعًا. يعارض ذلك أن التواصل المباشر سيغيب على الأرجح.",
        },
        {
          who: "Prof. Lang",
          es: "Genau. Und am Ende ziehen Sie eine klare Schlussfolgerung.",
          ar: "تمامًا. وفي النهاية تستخلص استنتاجًا واضحًا.",
        },
      ],
    },
    exercises: [
      {
        title: "اختر الفعل modal المناسب",
        items: [
          { q: "يُقال إن المطعم ممتاز → Das Restaurant ___ ausgezeichnet sein.", a: "soll" },
          { q: "لا بدّ أنه نسي → Er ___ es vergessen haben.", a: "muss" },
          { q: "على الأرجح هذا صحيح → Das ___ stimmen.", a: "dürfte" },
          { q: "يزعم أنه لم يكن هناك → Er ___ nicht dort gewesen sein.", a: "will" },
        ],
      },
      {
        title: "أعد الصياغة بتركيب اسمي",
        items: [
          { q: "Wir müssen bald entscheiden.", a: "Wir müssen bald eine Entscheidung treffen." },
          { q: "Viele kritisieren das Projekt.", a: "Viele üben Kritik an dem Projekt." },
          { q: "Die Firma stellt den Mitarbeitern Laptops ___. (يضع تحت التصرّف)", a: "zur Verfügung" },
        ],
      },
    ],
    summary: [
      "muss (يقين)، dürfte (ترجيح)، könnte (إمكان)، soll (منقول)، will (ادّعاء ذاتي).",
      "للماضي: Er muss es vergessen haben. Er soll angekommen sein.",
      "Funktionsverbgefüge: eine Entscheidung treffen، Kritik üben، in Kraft treten.",
      "النص الحجاجي: أطروحة → حجج → حجج مضادة → موازنة → خلاصة.",
    ],
  },
  {
    id: "de-c2-wortbildung",
    lang: "de",
    level: "C2",
    es: "Wortbildung: Präfixe, Suffixe und Komposita",
    title: "الألمانية C2: بناء الكلمات بالسوابق واللواحق والتركيب",
    lede: "تفهم كلمات جديدة من أجزائها وتكوّنها بدقة: لواحق الأسماء والصفات وما تدلّ عليه من جنس ومعنى، والسوابق التي تغيّر معنى الفعل، والأسماء المركّبة مع حرف الوصل.",
    objectives: [
      "تستنتج جنس الاسم من لاحقته: -ung، -heit، -keit، -schaft → die.",
      "تفرّق بين لواحق الصفات المتقاربة: -ig و -lich، -isch و -lich.",
      "تفرّق بين السوابق المنفصلة وغير المنفصلة ومعانيها.",
      "تكوّن الأسماء المركّبة وتعرف حرف الوصل -s-.",
    ],
    vocab: [
      {
        title: "لواحق الأسماء",
        rows: [
          ["die Lösung (-ung)", "الحل", "-ung → مؤنث دائمًا", "دي لوزونغ"],
          ["die Freiheit (-heit)", "الحرية", "-heit → مؤنث", "دي فرايهايت"],
          ["die Möglichkeit (-keit)", "الإمكانية", "-keit → مؤنث", "دي موغليشكايت"],
          ["die Wissenschaft (-schaft)", "العلم", "-schaft → مؤنث", "دي فيسنشافت"],
          ["die Qualität (-tät)", "الجودة", "-tät → مؤنث", "دي كفاليتيت"],
          ["das Häuschen (-chen)", "البيت الصغير", "-chen و -lein → محايد", "داس هويسشن"],
          ["das Zentrum (-um)", "المركز", "-um → محايد غالبًا", "داس تسنتروم"],
          ["der Tourismus (-ismus)", "السياحة", "-ismus → مذكر", "در توريسموس"],
          ["der Lehrling (-ling)", "المتدرّب", "-ling → مذكر", "در ليرلينغ"],
        ],
      },
      {
        title: "لواحق الصفات",
        rows: [
          ["lesbar (-bar)", "مقروء / يمكن قراءته", "-bar = يمكن فعله", "ليسبار"],
          ["machbar", "قابل للتنفيذ", "", "ماخبار"],
          ["arbeitslos (-los)", "عاطل عن العمل", "-los = بلا", "آربايتسلوس"],
          ["hilfreich (-reich)", "مفيد / نافع", "", "هيلفرايش"],
          ["kinderfreundlich", "مناسب للأطفال", "", "كيندرفرويندليش"],
          ["kindisch / kindlich", "صبياني (ذمّ) / طفولي (وصف)", "-isch هنا تحمل ذمًّا", "كينديش / كينتليش"],
          ["zweistündig / zweistündlich", "يدوم ساعتين / كل ساعتين", "-ig للمدة، -lich للتكرار", "تسفايشتونديش / تسفايشتونتليش"],
          ["wöchentlich", "أسبوعي / كل أسبوع", "", "فوشنتليش"],
        ],
      },
      {
        title: "السوابق",
        rows: [
          ["verschlafen (ver-)", "يفوته موعد بسبب النوم", "ver- قد تعني الخطأ: sich verlaufen، sich verschreiben", "فرشلافن"],
          ["zerbrechen (zer-)", "ينكسر / يكسر إلى قطع", "zer- = التفتّت", "تسيربريشن"],
          ["entdecken (ent-)", "يكتشف", "ent- = الإزالة أو الانفصال", "إنتديكن"],
          ["missverstehen (miss-)", "يسيء الفهم", "miss- = الخطأ", "ميسفرشتيهن"],
          ["erreichen (er-)", "يبلغ / يحقّق", "er- = الوصول إلى نتيجة", "إررايشن"],
          ["übersetzen", "يترجم / يعبُر (بمركب)", "غير منفصل: übersetzt؛ منفصل: übergesetzt", "أوبرزيتسن"],
          ["umgehen", "يتجنّب بالتحايل / يتعامل مع", "غير منفصل: hat umgangen؛ منفصل: ist umgegangen", "أومغيهن"],
        ],
      },
    ],
    grammar: [
      { type: "h", text: "اللاحقة تحدّد الجنس" },
      {
        type: "table",
        headers: ["اللاحقة", "الجنس", "أمثلة"],
        rows: [
          ["-ung، -heit، -keit، -schaft، -tion، -tät", "die", "die Zeitung, die Gesundheit, die Freundschaft, die Nation, die Universität"],
          ["-ik (غالبًا)", "die", "die Musik, die Politik, die Technik"],
          ["-chen، -lein", "das", "das Mädchen, das Büchlein"],
          ["-um (غالبًا)", "das", "das Zentrum, das Museum"],
          ["-ismus، -ling", "der", "der Optimismus, der Frühling"],
        ],
      },
      { type: "h", text: "السوابق المنفصلة وغير المنفصلة" },
      {
        type: "p",
        text: "be-، ge-، er-، ver-، zer-، ent-، emp-، miss- لا تنفصل، ولا تأخذ ge- في Partizip II: verstehen → verstanden، entdecken → entdeckt. أما über- و um- و unter- و durch- فقد تنفصل أو لا، ويتغيّر المعنى. النبر يدلّك: المنفصلة منبورة السابقة، وغير المنفصلة منبورة الجذر.",
      },
      {
        type: "table",
        headers: ["الفعل", "غير منفصل", "منفصل"],
        rows: [
          [
            "übersetzen",
            "Ich habe den Text übersetzt. (ترجمت النص)",
            "Wir sind ans andere Ufer übergesetzt. (عبرنا إلى الضفة الأخرى)",
          ],
          [
            "umfahren",
            "Wir haben den Stau umfahren. (تجنّبنا الازدحام بالالتفاف)",
            "Er hat ein Schild umgefahren. (صدم لافتة فأسقطها)",
          ],
          [
            "umgehen",
            "Er hat das Problem umgangen. (تجنّب المشكلة)",
            "Sie ist gut mit Kritik umgegangen. (تعاملت جيدًا مع النقد)",
          ],
        ],
      },
      { type: "h", text: "الأسماء المركّبة" },
      {
        type: "p",
        text: "الكلمة الأخيرة تحدّد الجنس والمعنى الأساسي، وما قبلها يخصّصه: das Haus + die Tür → die Haustür. وأحيانًا يُضاف حرف وصل مثل -s- أو -n- أو -es-: die Arbeit + der Platz → der Arbeitsplatz، die Sonne + der Schein → der Sonnenschein، der Tag + das Licht → das Tageslicht.",
      },
      {
        type: "callout",
        tone: "rule",
        title: "-s- بعد لواحق معيّنة",
        text: "لا توجد قاعدة كاملة لحرف الوصل، لكن -s- ثابتة تقريبًا بعد -ung و -heit و -keit و -schaft و -tion و -tät: die Wohnungstür، die Gesundheitsreform، die Universitätsbibliothek.",
      },
    ],
    examples: [
      { es: "Die Lösung des Problems ist machbar, aber teuer.", ar: "حل المشكلة ممكن التنفيذ لكنه مكلف." },
      { es: "Ich habe heute verschlafen und den Zug verpasst.", ar: "استغرقت في النوم اليوم وفاتني القطار." },
      { es: "Der Bus fährt halbstündlich.", ar: "تمرّ الحافلة كل نصف ساعة." },
      { es: "Sie hat mich missverstanden.", ar: "أساءت فهمي." },
      { es: "Er weiß mit Kritik gut umzugehen.", ar: "يعرف كيف يتعامل جيدًا مع النقد." },
      {
        es: "Das Wort «unbeschreiblich» besteht aus un + be + schreib + lich.",
        ar: "كلمة «unbeschreiblich» (لا يوصف) تتكوّن من un + be + schreib + lich.",
      },
      {
        es: "«Arbeitslosigkeit» besteht aus Arbeit + s + los + igkeit.",
        ar: "«Arbeitslosigkeit» (البطالة) تتكوّن من Arbeit + s + los + igkeit.",
      },
    ],
    mistakes: [
      {
        wrong: "der Freiheit",
        right: "die Freiheit",
        why: "الأسماء بـ -heit مؤنثة دائمًا.",
      },
      {
        wrong: "Ich habe den Text übergesetzt.",
        right: "Ich habe den Text übersetzt.",
        why: "übersetzen بمعنى «يترجم» غير منفصل، فلا ge- في Partizip II.",
      },
      {
        wrong: "Er hat das Problem umgegangen.",
        right: "Er hat das Problem umgangen.",
        why: "umgehen بمعنى «يتجنّب» غير منفصل ويأخذ haben؛ أما umgegangen فلمعنى «يتعامل» مع sein.",
      },
      {
        wrong: "der Arbeitplatz",
        right: "der Arbeitsplatz",
        why: "بعد Arbeit يأتي حرف الوصل -s-.",
      },
      {
        wrong: "zweistündig (بمعنى: كل ساعتين)",
        right: "zweistündlich",
        why: "-ig للمدة (يدوم ساعتين)، و -lich للتكرار (كل ساعتين).",
      },
    ],
    dialogue: {
      title: "في ورشة ترجمة",
      lines: [
        { who: "Ines", es: "Wie würdest du «Nachhaltigkeit» erklären?", ar: "كيف تشرح كلمة «Nachhaltigkeit»؟" },
        {
          who: "Hamza",
          es: "Das kommt von «nachhaltig» mit der Endung -keit. Also ist es feminin: die Nachhaltigkeit.",
          ar: "هي من «nachhaltig» (مستدام) مع اللاحقة -keit، إذن هي مؤنثة: die Nachhaltigkeit (الاستدامة).",
        },
        { who: "Ines", es: "Genau. Und was bedeutet «unverzichtbar»?", ar: "تمامًا. وماذا تعني «unverzichtbar»؟" },
        {
          who: "Hamza",
          es: "Etwas, worauf man nicht verzichten kann: un + verzicht + bar.",
          ar: "شيء لا يمكن الاستغناء عنه: un + verzicht + bar.",
        },
        { who: "Ines", es: "Sehr gut. Und «umgangen» hier im Text?", ar: "ممتاز. و«umgangen» هنا في النص؟" },
        {
          who: "Hamza",
          es: "«Das Gesetz wurde umgangen» – also untrennbar: Man hat das Gesetz geschickt vermieden.",
          ar: "«تم التحايل على القانون» – إذن غير منفصل: تجنّبوا القانون بمهارة.",
        },
      ],
    },
    exercises: [
      {
        title: "ما الأداة؟",
        items: [
          { q: "___ Freundschaft", a: "die" },
          { q: "___ Häuschen", a: "das" },
          { q: "___ Realismus", a: "der" },
          { q: "___ Möglichkeit", a: "die" },
          { q: "___ Zentrum", a: "das" },
        ],
      },
      {
        title: "كوّن الصفة",
        items: [
          { q: "يمكن قراءته → les___", a: "lesbar" },
          { q: "بلا معنى → sinn___", a: "sinnlos" },
          { q: "كل أسبوع → wöchent___", a: "wöchentlich" },
        ],
      },
      {
        title: "Partizip II",
        items: [
          { q: "verstehen → hat ___", a: "verstanden" },
          { q: "übersetzen (يترجم) → hat ___", a: "übersetzt" },
          { q: "umfahren (يصدم فيُسقط) → hat ___", a: "umgefahren" },
        ],
      },
    ],
    summary: [
      "-ung، -heit، -keit، -schaft، -tion، -tät → die؛ -chen، -lein → das؛ -ismus، -ling → der.",
      "-bar (ممكن)، -los (بلا)، -ig للمدة و -lich للتكرار.",
      "be-، er-، ver-، zer-، ent-، miss- لا تنفصل؛ über-، um-، unter-، durch- حسب المعنى.",
      "في المركّب تحدّد الكلمة الأخيرة الجنس، و -s- بعد -ung و -heit و -keit…",
    ],
  },
];
