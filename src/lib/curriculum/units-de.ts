import type { Unit } from "./types";

export const unitsDe: Unit[] = [
  {
    id: "de-a1",
    lang: "de",
    level: "A1",
    es: "Erste Schritte auf Deutsch",
    title: "الألمانية A1: التحية والتعارف والجمل الأولى",
    lede: "في A1 تقدّم نفسك، وتحيي وتودّع، وتسأل عن الاسم والبلد والسكن، وتبني جملة بسيطة بالفعل في المرتبة الثانية، مع حفظ الاسم مع أداته.",
    objectives: [
      "تحيي وتودّع، وتفرّق بين du و Sie.",
      "تصرّف sein و haben في المضارع.",
      "تستعمل أدوات التعريف والتنكير في nominativ و Akkusativ في المواضع الأساسية.",
      "تضع الفعل conjugé في المرتبة الثانية في الجملة الخبرية.",
    ],
    vocab: [
      {
        title: "التحيات والأدب",
        rows: [
          ["Hallo", "مرحبًا", "غير رسمية أو عامة", "هالو"],
          ["Guten Morgen", "صباح الخير", "", "غوتن مورغن"],
          ["Guten Tag", "نهارك سعيد / مرحبًا في النهار", "", "غوتن تاك"],
          ["Guten Abend", "مساء الخير", "", "غوتن آبنت"],
          ["Gute Nacht", "تصبح على خير", "عند النوم", "غوته ناشت"],
          ["Tschüss", "مع السلامة", "غير رسمية", "تشوس"],
          ["Auf Wiedersehen", "إلى اللقاء", "أوضح في المقام الرسمي", "آوف فيدرزين"],
          ["Bitte", "من فضلك / عفوًا (ردًّا على الشكر)", "", "بيته"],
          ["Danke", "شكرًا", "", "دانكه"],
          ["Danke schön", "شكرًا جزيلًا", "", "دانكه شون"],
          ["Entschuldigung", "عذرًا / لو سمحت", "", "إنتشولديغونغ"],
          ["Ja / Nein", "نعم / لا", "", "يا / ناين"],
          ["Wie geht's?", "كيف حالك؟", "مع du؛ الشكل الكامل Wie geht es dir?", "في غيتس"],
          ["Wie geht es Ihnen?", "كيف حال حضرتك؟", "مع Sie", "في غيت إس إينن"],
          ["Gut, danke.", "بخير، شكرًا.", "", "غوت دانكه"],
        ],
      },
      {
        title: "التعارف",
        rows: [
          ["Ich heiße…", "اسمي…", "", "إيش هايسه"],
          ["Mein Name ist…", "اسمي…", "أوضح قليلًا أو أكثر رسمية", "ماين نامه إست"],
          ["Wie heißt du?", "ما اسمك؟", "مع du", "في هايست دو"],
          ["Wie heißen Sie?", "ما اسم حضرتك؟", "مع Sie", "في هايسن زي"],
          ["Woher kommst du?", "من أين أنت؟", "", "فوهير كومست دو"],
          ["Ich komme aus Marokko.", "أنا من المغرب.", "", "إيش كومه آوس ماروكو"],
          [
            "Ich bin Marokkaner / Marokkanerin.",
            "أنا مغربي / مغربية.",
            "",
            "إيش بن ماروكانر / ماروكانرين",
          ],
          ["Ich wohne in…", "أسكن في…", "", "إيش فونه إن"],
          ["Freut mich.", "سررت بمعرفتك.", "", "فرويت ميش"],
          ["der Name", "الاسم", "", "در نامه"],
          ["das Land", "البلد", "", "داس لانت"],
          ["die Stadt", "المدينة", "", "دي شتات"],
          ["die Sprache", "اللغة", "", "دي شبراخه"],
          [
            "der Freund / die Freundin",
            "الصديق / الصديقة",
            "قد تعني كذلك الشريك/الشريكة حسب السياق",
            "در فروينت / دي فرويندين",
          ],
        ],
      },
      {
        title: "العائلة",
        rows: [
          ["die Familie", "العائلة", "", "دي فاميليه"],
          ["der Vater", "الأب", "", "در فاتر"],
          ["die Mutter", "الأم", "", "دي موتر"],
          ["die Eltern", "الوالدان", "جمع، الأداة die", "دي إلترن"],
          ["der Bruder", "الأخ", "", "در برودر"],
          ["die Schwester", "الأخت", "", "دي شفستر"],
          ["der Sohn", "الابن", "", "در زون"],
          ["die Tochter", "الابنة", "", "دي توختر"],
          ["das Kind", "الطفل / الولد (جنس محايد)", "", "داس كينت"],
          ["das Mädchen", "البنت / الفتاة", "محايد بسبب اللاحقة -chen", "داس ميدشن"],
        ],
      },
      {
        title: "أرقام وكلمات يومية",
        rows: [
          [
            "null, eins, zwei, drei, vier",
            "0، 1، 2، 3، 4",
            "eins وحدها؛ ومع الاسم: ein Tisch / eine Lampe",
            "نول، آينس، تسفاي، دراي، فير",
          ],
          ["fünf, sechs, sieben, acht, neun, zehn", "5–10", "", "فونف، زكس، زيبن، آخت، نوين، تسين"],
          [
            "elf, zwölf, dreizehn, zwanzig, hundert",
            "11، 12، 13، 20، 100",
            "من 21: einundzwanzig (الآحاد ثم und ثم العشرات)",
            "إلف، تسفولف، درايتسين، تسفانتسغ، هوندرت",
          ],
          ["das Brot", "الخبز", "", "داس بروت"],
          ["das Wasser", "الماء", "", "داس فاسر"],
          ["der Kaffee", "القهوة", "", "در كافيه"],
          ["der Tee", "الشاي", "", "در تي"],
          ["die Milch", "الحليب", "", "دي ميلش"],
          ["der Apfel", "التفاحة", "", "در أبفل"],
          ["das Haus", "البيت", "", "داس هاوس"],
          ["die Wohnung", "الشقة", "", "دي فونونغ"],
        ],
      },

      {
        title: "أيام الأسبوع والوقت",
        rows: [
          ["Montag", "الإثنين", "", "مونتاك"],
          ["Dienstag", "الثلاثاء", "", "دينستاك"],
          ["Mittwoch", "الأربعاء", "", "ميتفوخ"],
          ["Donnerstag", "الخميس", "", "دونرستاك"],
          ["Freitag", "الجمعة", "", "فرايتاك"],
          ["Samstag", "السبت", "", "زامستاك"],
          ["Sonntag", "الأحد", "", "زونتاك"],
          ["heute", "اليوم", "", "هويته"],
          ["morgen", "غدًا", "der Morgen (بأداة) تعني الصباح", "مورغن"],
          ["gestern", "أمس", "", "غسترن"],
          ["die Woche", "الأسبوع", "", "دي فوخه"],
          ["der Monat", "الشهر", "", "در مونات"],
          ["das Jahr", "السنة", "", "داس ياهر"],
          ["Wie spät ist es?", "كم الساعة؟", "", "في شبيت إست إس"],
          ["Es ist acht Uhr.", "الساعة الثامنة.", "Uhr بعد الرقم الكامل", "إس إست آخت أور"],
          ["um halb drei", "في الثانية والنصف", "halb + الساعة التالية", "أوم هالب دراي"],
        ],
      },
    ],
    grammar: [
      { type: "h", text: "du و Sie" },
      {
        type: "p",
        text: "du للمخاطَب المفرد مع الأصدقاء والعائلة والأقران في المقام غير الرسمي. Sie (بحرف كبير) للمخاطَب المحترم، للمفرد والجمع. فعل Sie يُصرَّف مثل sie في الجمع: Wie heißen Sie؟ لا تخلطها بـ sie «هي» أو «هم» التي تُكتب بحرف صغير إلا في أول الجملة.",
      },
      { type: "h", text: "sein و haben في المضارع" },
      {
        type: "table",
        headers: ["الضمير", "sein", "haben", "مثال"],
        rows: [
          ["ich", "bin", "habe", "Ich bin Student. Ich habe Zeit."],
          ["du", "bist", "hast", "Du bist müde. Du hast ein Buch."],
          ["er / sie / es", "ist", "hat", "Er ist Arzt. Sie hat einen Bruder."],
          ["wir", "sind", "haben", "Wir sind in Berlin. Wir haben Hunger."],
          ["ihr", "seid", "habt", "Ihr seid freundlich. Ihr habt Zeit."],
          ["sie / Sie", "sind", "haben", "Sie sind Lehrerin. Haben Sie Fragen?"],
        ],
      },
      {
        type: "callout",
        tone: "rule",
        title: "الجملة الألمانية تحتاج فعلًا",
        text: "لا تُترجم «أنا طالب» بلا فعل: قل Ich bin Student لا Ich Student. و«أنا جائع» Ich habe Hunger (حرفيًا: عندي جوع).",
      },
      { type: "h", text: "أدوات التعريف والتنكير (nominativ)" },
      {
        type: "table",
        headers: ["", "مذكر", "مؤنث", "محايد", "جمع"],
        rows: [
          ["تعريف", "der", "die", "das", "die"],
          ["تنكير", "ein", "eine", "ein", "— (لا تنكير في الجمع: Bücher)"],
          ["النفي kein", "kein", "keine", "kein", "keine"],
        ],
      },
      {
        type: "p",
        text: "الجنس نحوي لا يُستنتج دائمًا من المعنى: das Mädchen محايد، die Sonne مؤنث. احفظ الأداة مع الاسم. الجمع بلا ein: Ich habe Bücher.",
      },
      { type: "h", text: "Akkusativ في الاستعمال الأول" },
      {
        type: "p",
        text: "المفعول به المباشر يأتي غالبًا في حالة Akkusativ. الذي يتغيّر بوضوح هو المذكر: der → den و ein → einen. المؤنث والمحايد والجمع يبقيان في الشكل نفسه في هذه الحالة.",
      },
      {
        type: "table",
        headers: ["nominativ", "akkusativ", "مثال"],
        rows: [
          [
            "der Mann / ein Mann",
            "den Mann / einen Mann",
            "Ich sehe den Mann. Ich habe einen Bruder.",
          ],
          [
            "die Frau / eine Frau",
            "die Frau / eine Frau",
            "Ich sehe die Frau. Ich habe eine Schwester.",
          ],
          ["das Buch / ein Buch", "das Buch / ein Buch", "Ich lese das Buch. Ich habe ein Buch."],
          ["die Bücher / Bücher", "die Bücher / Bücher", "Ich habe die Bücher. Ich habe Bücher."],
        ],
      },
      { type: "h", text: "الفعل في المرتبة الثانية" },
      {
        type: "p",
        text: "في الجملة الخبرية يأتي الفعل المصروف في المرتبة الثانية، حتى لو بدأت الجملة بظرف أو تكملة. Heute lerne ich Deutsch. لا تقل Heute ich lerne Deutsch. العنصر الأول قد يكون الفاعل أو ظرفًا أو مفعولًا، والفعل يظل ثانيًا.",
      },
      {
        type: "examples",
        items: [
          { es: "Ich lerne heute Deutsch.", ar: "أتعلم الألمانية اليوم." },
          {
            es: "Heute lerne ich Deutsch.",
            ar: "اليوم أتعلم الألمانية. (نفس الترتيب: الفعل ثانيًا)",
          },
        ],
      },
      { type: "h", text: "أسئلة الاستفهام" },
      {
        type: "table",
        headers: ["الأداة", "المعنى", "مثال"],
        rows: [
          ["wer", "من", "Wer ist das?"],
          ["was", "ماذا", "Was machst du?"],
          ["wo", "أين (المكان)", "Wo wohnst du?"],
          ["woher", "من أين", "Woher kommst du?"],
          ["wohin", "إلى أين", "Wohin gehst du?"],
          ["wann", "متى", "Wann beginnt der Kurs?"],
          ["wie", "كيف", "Wie heißt du?"],
          ["warum", "لماذا", "Warum lernst du Deutsch?"],
        ],
      },
    ],
    examples: [
      {
        es: "Guten Tag! Ich heiße Hamza. Wie heißen Sie?",
        ar: "نهارك سعيد! اسمي حمزة. ما اسم حضرتك؟",
      },
      {
        es: "Ich komme aus Marokko und wohne in Casablanca.",
        ar: "أنا من المغرب وأسكن في الدار البيضاء.",
      },
      { es: "Das ist meine Schwester. Sie heißt Sara.", ar: "هذه أختي. اسمها سارة." },
      { es: "Ich habe einen Bruder und eine Schwester.", ar: "لدي أخ وأخت." },
      { es: "Heute habe ich Zeit.", ar: "اليوم عندي وقت." },
      { es: "Ich bin nicht müde, aber ich habe Hunger.", ar: "لست متعبًا، لكنني جائع." },
      { es: "Heute ist Freitag.", ar: "اليوم الجمعة." },
      { es: "Der Kurs beginnt um acht Uhr.", ar: "تبدأ الدورة في الساعة الثامنة." },
    ],
    mistakes: [
      {
        wrong: "Ich Student.",
        right: "Ich bin Student.",
        why: "الجملة الألمانية تحتاج فعلًا. «أنا طالب» = Ich bin Student.",
      },
      {
        wrong: "Ich bin kalt.",
        right: "Mir ist kalt.",
        why: "للإحساس بالبرد (أو الحر) يُستعمل dativ: Mir ist kalt. Ich bin kalt تعني أن جسدك بارد على اللمس.",
      },
      {
        wrong: "Ich bin 20 Jahre.",
        right: "Ich bin 20 Jahre alt.",
        why: "يُقال أيضًا Ich bin 20. لكن Jahre وحدها بعد الرقم لا تكفي؛ زد alt أو احذف Jahre.",
      },
      {
        wrong: "Gute Tag!",
        right: "Guten Tag!",
        why: "Tag مذكر، والصيغة الجاهزة في Akkusativ: Guten Tag، وكذلك Guten Morgen و Guten Abend. أما Gute Nacht فلأن Nacht مؤنث.",
      },
      {
        wrong: "Ich wohne aus Marokko.",
        right: "Ich komme aus Marokko. / Ich wohne in Marokko.",
        why: "kommen aus للأصْل أو البلد الذي جئت منه، و wohnen in للسكن.",
      },
    ],
    dialogue: {
      title: "في أول يوم في الدرس",
      lines: [
        { who: "Laura", es: "Guten Tag! Wie heißt du?", ar: "نهارك سعيد! ما اسمك؟" },
        { who: "Hamza", es: "Ich heiße Hamza. Und du?", ar: "اسمي حمزة. وأنتِ؟" },
        {
          who: "Laura",
          es: "Ich heiße Laura. Freut mich. Woher kommst du?",
          ar: "اسمي لاورا. سررت بمعرفتك. من أين أنت؟",
        },
        {
          who: "Hamza",
          es: "Ich komme aus Marokko, aus Fès. Und du?",
          ar: "أنا من المغرب، من فاس. وأنتِ؟",
        },
        {
          who: "Laura",
          es: "Ich komme aus Berlin. Ich bin die Lehrerin.",
          ar: "أنا من برلين. أنا الأستاذة.",
        },
        { who: "Hamza", es: "Ah! Freut mich, Laura.", ar: "آه! سررت بمعرفتكِ." },
      ],
    },
    exercises: [
      {
        title: "صرّف sein أو haben",
        intro: "أكمل بالفعل المناسب.",
        items: [
          { q: "Ich ___ Student.", a: "bin", hint: "sein" },
          {
            q: "___ du Zeit?",
            a: "Hast",
            hint: "haben في السؤال، الحرف الأول كبير إن بدأت الجملة به.",
          },
          { q: "Wir ___ in Berlin.", a: "sind" },
          { q: "Sie (حضرتك) ___ eine Frage.", a: "haben" },
          { q: "Er ___ mein Bruder.", a: "ist" },
        ],
      },
      {
        title: "ترجم إلى الألمانية",
        items: [
          { q: "اسمي حمزة.", a: "Ich heiße Hamza. / Mein Name ist Hamza." },
          { q: "أنا من المغرب.", a: "Ich komme aus Marokko." },
          { q: "لدي أخت.", a: "Ich habe eine Schwester." },
          { q: "اليوم أتعلم الألمانية.", a: "Heute lerne ich Deutsch. / Ich lerne heute Deutsch." },
        ],
      },
    ],
    summary: [
      "du غير رسمية، Sie رسمية وتُكتب بحرف كبير.",
      "sein: bin, bist, ist, sind, seid, sind. haben: habe, hast, hat, haben, habt, haben.",
      "احفظ der/die/das مع الاسم. في Akkusativ يتغيّر المذكر إلى den / einen.",
      "الفعل المصروف في الجملة الخبرية يأتي ثانيًا.",
    ],
  },
  {
    id: "de-a2",
    lang: "de",
    level: "A2",
    es: "Alltag, Reise und Vergangenheit",
    title: "الألمانية A2: الحياة اليومية والماضي القريب",
    lede: "في A2 تصف روتينك، وتتصرّف في التسوق والسفر، وتروي أحداثًا قريبة بـ Perfekt، وتستعمل الأفعال المساعدة modal والأفعال المنفصلة، وتضع الفعل في آخر الجملة بعد weil و dass.",
    objectives: [
      "تكوّن Perfekt مع haben أو sein للأفعال الشائعة.",
      "تصرّف können و müssen و wollen و sollen و dürfen و mögen، وتستعمل möchte.",
      "تعرف الأفعال المنفصلة في المضارع وفي Perfekt.",
      "تضع الفعل في آخر الجملة التابعة مع weil و dass.",
    ],
    vocab: [
      {
        title: "التسوق والطعام",
        rows: [
          ["einkaufen", "يتسوّق", "فعل منفصل: ich kaufe ein", "آينكاوفن"],
          ["der Laden", "المتجر", "", "در لادن"],
          ["der Markt", "السوق", "", "در ماركت"],
          ["das Geld", "المال", "", "داس غلت"],
          [
            "wie viel / wie viele",
            "كم (كمية / عدد)",
            "wie viel مع غير المعدود، wie viele مع المعدود",
            "في فيل / في فيله",
          ],
          ["kosten", "يكلف", "Was kostet das?", "كوستن"],
          ["die Rechnung", "الفاتورة", "", "دي ريشنونغ"],
          ["der Käse", "الجبن", "", "در كيزه"],
          ["das Obst", "الفاكهة", "اسم جنس، عادة بلا جمع في هذا المعنى", "داس أوبست"],
          ["das Gemüse", "الخضر", "", "داس غموزه"],
          ["vegetarisch", "نباتي", "", "فيغيتاريش"],
          ["lecker", "لذيذ", "", "ليكر"],
        ],
      },
      {
        title: "السفر والاتجاهات",
        rows: [
          ["reisen", "يسافر", "Perfekt غالبًا: ich bin gereist", "رايزن"],
          ["der Bahnhof", "محطة القطار", "", "در بانْهوف"],
          ["der Zug", "القطار", "", "در تسوغ"],
          ["der Bus", "الحافلة", "", "در بوس"],
          ["der Flughafen", "المطار", "", "در فلوغهافن"],
          ["die Fahrkarte", "التذكرة", "", "دي فاركارته"],
          ["links / rechts", "يسار / يمين", "", "لينكس / ريختس"],
          ["geradeaus", "مباشرة إلى الأمام", "", "غرادآوس"],
          ["weit / in der Nähe", "بعيد / على مقربة", "", "فايت / إن در نيهه"],
          ["ankommen", "يصل", "منفصل؛ Perfekt: ist angekommen", "آنكومن"],
          ["abfahren", "ينطلق (قطار أو حافلة)", "ist abgefahren", "آبفارن"],
        ],
      },
      {
        title: "الطقس والصحة والروتين",
        rows: [
          ["das Wetter", "الطقس", "", "داس فيتر"],
          ["Es regnet.", "تمطر.", "", "إس ريغنِت"],
          ["Es schneit.", "تثلج.", "", "إس شنايت"],
          ["Die Sonne scheint.", "تشرق الشمس.", "", "دي زونه شاينت"],
          ["kalt / warm / heiß", "بارد / دافئ / حار", "", "كالت / فارم / هايس"],
          ["aufstehen", "يستيقظ / ينهض", "ich stehe auf; bin aufgestanden", "آوفشتيهن"],
          ["sich fühlen", "يشعر (بحاله)", "Wie fühlst du dich? Ich fühle mich krank.", "زيش فولن"],
          ["der Arzt / die Ärztin", "الطبيب / الطبيبة", "", "در آرتست / دي إيرتستين"],
          ["das Medikament", "الدواء", "", "داس ميديكامنت"],
          ["müde / krank / gesund", "متعب / مريض / معافى", "", "مودِه / كرانك / غوزونت"],
        ],
      },

      {
        title: "الملابس والأسعار",
        rows: [
          ["das Hemd", "القميص", "", "داس هيمت"],
          ["die Hose", "البنطلون", "", "دي هوزه"],
          ["das Kleid", "الفستان", "", "داس كلايد"],
          ["die Jacke", "السترة", "", "دي ياكه"],
          ["der Mantel", "المعطف", "", "در مانتل"],
          ["die Schuhe", "الحذاء (جمع)", "المفرد: der Schuh", "دي شوهه"],
          ["die Größe", "المقاس / الحجم", "", "دي غروسَه"],
          ["teuer / billig", "غالٍ / رخيص", "", "توير / بيليش"],
          ["groß / klein", "كبير / صغير", "", "غروس / كلاين"],
          ["neu / alt", "جديد / قديم", "", "نوي / آلت"],
          ["offen / geschlossen", "مفتوح / مغلق", "", "أوفن / غشلوسن"],
          ["die Tasche", "الحقيبة", "", "دي تاشه"],
        ],
      },
    ],
    grammar: [
      { type: "h", text: "Perfekt: الرواية اليومية للماضي" },
      {
        type: "p",
        text: "في الكلام اليومي يُروى الماضي غالبًا بـ Perfekt: فعل مساعد (haben أو sein) في المرتبة الثانية، واسم الفاعل (Partizip II) في آخر الجملة: Ich habe Pizza gegessen. Ich bin nach Hause gegangen.",
      },
      {
        type: "p",
        text: "الأفعال المنتظمة كثيرًا ما تكوّن Partizip II على وزن ge- + الجذر + -t: gemacht, gekauft, gesagt. أفعال شائعة غير منتظمة تحتفظ بتغيير الجذر و -en: gesehen, gegessen, geschrieben, gesprochen, gelesen, getrunken, getroffen, genommen, gegeben, gedacht, gebracht, gewesen, geworden.",
      },
      {
        type: "callout",
        tone: "rule",
        title: "متى sein؟",
        text: "استعمل sein مع أغلب أفعال الحركة والانتقال (gehen, fahren, kommen, fliegen, reisen, aufstehen, ankommen) ومع sein و bleiben و werden، ومع أفعال تغيّر الحال الشائعة مثل aufwachen. باقي الأفعال، ومنها machen و essen و kaufen و haben، تأخذ haben. Ich bin nach Berlin gefahren. Ich habe einen Kaffee getrunken.",
      },
      { type: "h", text: "الأفعال المنفصلة (trennbare Verben)" },
      {
        type: "p",
        text: "إذا كان النبر على السابقة (auf-, an-, ein-, aus-, mit-, nach-, zu-, fern- …) انفصلت السابقة في المضارع وذهبت إلى آخر الجملة: Ich stehe um sieben auf. Ich kaufe im Supermarkt ein. في Perfekt تُلصق السابقة قبل ge: aufgestanden, eingekauft, angekommen.",
      },
      { type: "h", text: "الأفعال modal في المضارع" },
      {
        type: "table",
        headers: ["المعنى", "ich", "du", "er/sie/es", "wir / sie / Sie"],
        rows: [
          ["können القدرة", "kann", "kannst", "kann", "können"],
          ["müssen الوجوب", "muss", "musst", "muss", "müssen"],
          ["wollen الإرادة", "will", "willst", "will", "wollen"],
          ["sollen ما ينبغي / ما طُلب", "soll", "sollst", "soll", "sollen"],
          ["dürfen الإذن", "darf", "darfst", "darf", "dürfen"],
          ["mögen الإعجاب (وغالبا möchten للتلطيف)", "mag", "magst", "mag", "mögen"],
        ],
      },
      {
        type: "p",
        text: "صيغة möchten (مهذبة: أودّ) شائعة جدًا: ich möchte, du möchtest, er/sie/es möchte, wir möchten, ihr möchtet, sie/Sie möchten. الفعل الثاني يبقى في المصدر في الآخر: Ich möchte einen Tee trinken. Ich kann heute nicht kommen.",
      },
      { type: "h", text: "weil و dass: الفعل في الآخر" },
      {
        type: "p",
        text: "بعد weil (لأن) و dass (أنّ) تكون جملة تابعة، ويذهب الفعل المصروف إلى آخرها: Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte. Ich glaube, dass er heute kommt.",
      },
      { type: "h", text: "حروف جر ثابتة الحالة (الأكثر استعمالًا)" },
      {
        type: "table",
        headers: ["الحالة", "الحروف", "مثال"],
        rows: [
          [
            "Akkusativ",
            "durch, für, ohne, um, gegen, bis",
            "Das Geschenk ist für dich. Wir gehen durch den Park.",
          ],
          [
            "Dativ",
            "mit, nach, bei, von, zu, aus, seit, außer",
            "Ich fahre mit dem Bus. Ich komme aus Fès. Seit einem Jahr lerne ich Deutsch.",
          ],
        ],
      },
      {
        type: "p",
        text: "في Dativ: der → dem، die → der، das → dem، die (جمع) → den (+ n للاسم إن لم يكن جمعه ينتهي بـ n أو s): mit dem Mann, mit der Frau, mit dem Kind, mit den Kindern, mit den Autos.",
      },
    ],
    examples: [
      { es: "Gestern habe ich im Supermarkt eingekauft.", ar: "أمس تسوّقت في المتجر الكبير." },
      { es: "Wir sind um zehn am Bahnhof angekommen.", ar: "وصلنا إلى المحطة في العاشرة." },
      {
        es: "Ich möchte eine Fahrkarte nach Leipzig, bitte.",
        ar: "أودّ تذكرة إلى لايبزيغ من فضلك.",
      },
      {
        es: "Ich kann heute nicht kommen, weil ich arbeiten muss.",
        ar: "لا أستطيع أن آتي اليوم لأن عليّ أن أعمل.",
      },
      { es: "Seit einem Monat lerne ich Deutsch.", ar: "أتعلم الألمانية منذ شهر." },
      { es: "Wie fühlst du dich? — Ich fühle mich besser.", ar: "كيف تشعر؟ — أشعر أنني أفضل." },
    ],
    mistakes: [
      {
        wrong: "Ich habe nach Berlin gefahren.",
        right: "Ich bin nach Berlin gefahren.",
        why: "fahren للانتقال يأخذ sein في Perfekt.",
      },
      {
        wrong: "Ich habe um sieben aufgestanden.",
        right: "Ich bin um sieben aufgestanden.",
        why: "aufstehen فعل حركة/تغيّر حال، وPerfekt مع sein. والسابقة تلتصق: aufgestanden.",
      },
      {
        wrong: "Ich lerne Deutsch, weil ich möchte in Deutschland arbeiten.",
        right: "Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte.",
        why: "بعد weil يذهب الفعل المصروف (möchte) إلى الآخر، والمصدر قبله.",
      },
      {
        wrong: "Ich bin in Deutschland seit einem Jahr gekommen.",
        right:
          "Ich bin vor einem Jahr nach Deutschland gekommen. / Ich lebe seit einem Jahr in Deutschland.",
        why: "seit لمدة ما تزال مستمرة مع المضارع غالبًا. للحدث المكتمل في الماضي البعيد نسبيًا استعمل vor + Dativ.",
      },
    ],
    dialogue: {
      title: "في محطة القطار",
      lines: [
        {
          who: "Hamza",
          es: "Entschuldigung, ich möchte eine Fahrkarte nach München.",
          ar: "عذرًا، أودّ تذكرة إلى ميونخ.",
        },
        { who: "Laura", es: "Einfache Fahrt oder hin und zurück?", ar: "ذهاب فقط أم ذهاب وإياب؟" },
        {
          who: "Hamza",
          es: "Hin und zurück, bitte. Wann fährt der nächste Zug?",
          ar: "ذهاب وإياب من فضلك. متى ينطلق القطار التالي؟",
        },
        {
          who: "Laura",
          es: "Um vierzehn Uhr. Sie müssen in Stuttgart umsteigen.",
          ar: "في الرابعة عشرة. عليك أن تبدّل القطار في شتوتغارت.",
        },
        { who: "Hamza", es: "Danke. Wo ist Gleis 4?", ar: "شكرًا. أين الرصيف 4؟" },
        {
          who: "Laura",
          es: "Links, dann geradeaus. Gute Reise!",
          ar: "إلى اليسار، ثم مباشرة. رحلة سعيدة!",
        },
      ],
    },
    exercises: [
      {
        title: "ضع haben أو sein ثم Partizip II",
        items: [
          { q: "Ich ___ Pizza ___ (essen).", a: "habe, gegessen" },
          { q: "Sie ___ nach Hause ___ (gehen).", a: "ist, gegangen" },
          { q: "Wir ___ um acht ___ (ankommen).", a: "sind, angekommen" },
          { q: "___ du das Buch ___ (kaufen)?", a: "Hast, gekauft" },
        ],
      },
      {
        title: "أكمل بـ weil أو بالفعل في المكان الصحيح",
        items: [
          { q: "Ich bleibe zu Hause, ___ ich krank bin.", a: "weil" },
          { q: "Ich glaube, ___ der Zug um zehn ankommt.", a: "dass" },
          { q: "رتّب: weil / ich / keine Zeit / habe", a: "weil ich keine Zeit habe" },
        ],
      },
    ],
    summary: [
      "Perfekt: haben/sein + Partizip II في الآخر. الحركة وتغيّر الحال غالبًا مع sein.",
      "الأفعال المنفصلة: السابقة في آخر المضارع، وفي Perfekt تلتصق قبل ge.",
      "modal + المصدر في الآخر. möchte للطلب المهذب.",
      "بعد weil و dass الفعل المصروف في آخر الجملة التابعة.",
    ],
  },

  {
    id: "de-b1",
    lang: "de",
    level: "B1",
    es: "Erzählen, Meinungen und Pläne",
    title: "الألمانية B1: الرواية والرأي والخطط",
    lede: "في B1 تروي تجارب، وتشرح سبب رأي أو خطة، وتستعمل Präteritum للأفعال المساعدة والشائعة في السرد، وتميز als و wenn، وتبني جملة شرطية بسيطة بـ würde أو wäre / hätte.",
    objectives: [
      "تستعمل war و hatte و es gab، وPräteritum للأفعال modal، في السرد.",
      "تميّز als (حدث واحد في الماضي) و wenn (تكرار أو غير الماضي) و wann (سؤال).",
      "تبني جملة نسبية أساسية بـ der/die/das.",
      "تصوغ طلبًا أو شرطًا مهذبًا بـ würde و hätte و wäre.",
    ],
    vocab: [
      {
        title: "العمل والدراسة والرأي",
        rows: [
          ["die Arbeit", "العمل", "", "دي آربایت"],
          ["der Beruf", "المهنة", "", "در بيروف"],
          ["die Prüfung", "الاختبار", "", "دي برويفونغ"],
          ["der Termin", "الموعد", "", "در ترمين"],
          ["die Erfahrung", "التجربة / الخبرة", "", "دي إرفارونغ"],
          ["die Meinung", "الرأي", "Meiner Meinung nach…", "دي ماينونغ"],
          ["zustimmen", "يوافق", "ich stimme zu; Ich stimme dir zu.", "تسوشتمِن"],
          ["anderer Meinung sein", "يكون له رأي مخالف", "", "أندرر ماينونغ زاين"],
          [
            "deshalb / darum",
            "لذلك",
            "في جملة رئيسية يبقى الفعل ثانيًا: Deshalb bleibe ich.",
            "دسهالب / داروم",
          ],
          ["trotzdem", "رغم ذلك", "Trotzdem hat er geholfen.", "تروتسديم"],
          ["das Ziel", "الهدف", "", "داس تسيل"],
          ["planen", "يخطّط", "", "بلانن"],
        ],
      },
      {
        title: "الزمن والتجارب",
        rows: [
          ["früher", "في السابق / قديمًا", "", "فروهر"],
          ["damals", "آنذاك", "", "دامالس"],
          ["plötzlich", "فجأة", "", "بلوتسليش"],
          [
            "sich erinnern an + Akk.",
            "يتذكّر",
            "Ich erinnere mich an diesen Tag.",
            "زيش إرينرن آن",
          ],
          ["passieren", "يحدث", "ist passiert", "باسيرن"],
          ["die Kindheit", "الطفولة", "", "دي كينتهايت"],
          ["in der Zukunft", "في المستقبل", "", "إن در تسوكونفت"],
          ["hoffentlich", "على الأمل / إن شاء الله بهذا المعنى", "", "هوفنتليش"],
        ],
      },

      {
        title: "الدراسة والتقديم إلى عمل",
        rows: [
          ["die Universität", "الجامعة", "", "دي أونيفيرزيتيت"],
          ["der Kurs", "الدورة / المقرر", "", "در كورس"],
          ["die Aufgabe", "الواجب / المهمة", "", "دي آوفغابه"],
          ["eine Prüfung bestehen", "ينجح في اختبار", "", "آينه برويفونغ بشتيهن"],
          ["die Bewerbung", "طلب التوظيف / الترشيح", "", "دي بڤيربونغ"],
          [
            "sich bewerben um + Akk.",
            "يتقدّم إلى (وظيفة أو منحة)",
            "Ich bewerbe mich um die Stelle.",
            "زيش بڤيربن أوم",
          ],
          ["das Vorstellungsgespräch", "مقابلة العمل", "", "داس فورشتيلونغسغشبريش"],
          ["der Kollege / die Kollegin", "الزميل / الزميلة", "", "در كوليغه / دي كوليغين"],
          ["die Pause", "الاستراحة", "", "دي باوزه"],
          ["flexibel", "مرن", "", "فليكسيبل"],
        ],
      },
    ],
    grammar: [
      { type: "h", text: "Präteritum: war و hatte والسرد" },
      {
        type: "p",
        text: "في الكلام اليومي يبقى Perfekt شائعًا. أما sein و haben و الأفعال modal فكثيرًا ما تُروى بـ Präteritum حتى في الحديث: Ich war müde. Ich hatte keine Zeit. Ich konnte nicht kommen. في النصوص المكتوبة يظهر Präteritum أكثر مع أفعال مثل sagte, ging, kam, machte.",
      },
      {
        type: "table",
        headers: ["infinitiv", "ich / er", "du", "wir / sie / Sie"],
        rows: [
          ["sein", "war", "warst", "waren"],
          ["haben", "hatte", "hattest", "hatten"],
          ["können", "konnte", "konntest", "konnten"],
          ["müssen", "musste", "musstest", "mussten"],
          ["wollen", "wollte", "wolltest", "wollten"],
          ["sollen", "sollte", "solltest", "sollten"],
          ["dürfen", "durfte", "durftest", "durften"],
          ["mögen", "mochte", "mochtest", "mochten"],
        ],
      },
      {
        type: "p",
        text: "es gab = «كان هناك»: Es gab viele Leute. (الماضي من es gibt).",
      },
      { type: "h", text: "als و wenn و wann" },
      {
        type: "table",
        headers: ["الأداة", "الاستعمال", "مثال"],
        rows: [
          ["wann", "في السؤال فقط", "Wann bist du angekommen?"],
          ["als", "حدث واحد في الماضي", "Als ich klein war, lebte ich in Fès."],
          [
            "wenn",
            "تكرار في الماضي، أو شرط/وقت في الحاضر والمستقبل",
            "Wenn es regnete, blieben wir zu Hause. Wenn ich Zeit habe, rufe ich dich an.",
          ],
        ],
      },
      { type: "h", text: "seit و vor" },
      {
        type: "p",
        text: "seit + Dativ لمدة بدأت في الماضي وما تزال: Ich lerne seit zwei Jahren Deutsch. (المضارع). vor + Dativ للمدة التي تفصل الحدث عن الآن: Ich habe vor zwei Jahren angefangen.",
      },
      { type: "h", text: "الجملة النسبية الأساسية" },
      {
        type: "p",
        text: "أداة الصلة توافق الاسم في الجنس والعدد، وتتبع وظيفتها في الجملة النسبية (لا في الجملة الرئيسية). الفعل المصروف في آخر الصلة.",
      },
      {
        type: "table",
        headers: ["الوظيفة", "مذكر", "مؤنث", "محايد", "جمع"],
        rows: [
          ["nominativ (الفاعل)", "der", "die", "das", "die"],
          ["akkusativ (المفعول)", "den", "die", "das", "die"],
          ["dativ", "dem", "der", "dem", "denen"],
        ],
      },
      {
        type: "examples",
        items: [
          { es: "Das ist der Mann, der dort steht.", ar: "هذا هو الرجل الذي يقف هناك." },
          { es: "Das ist das Buch, das ich lese.", ar: "هذا هو الكتاب الذي أقرؤه." },
          {
            es: "Das ist die Frau, der ich helfen möchte.",
            ar: "هذه هي المرأة التي أودّ أن أساعدها. (helfen + Dativ)",
          },
          {
            es: "Das sind die Freunde, mit denen ich gereist bin.",
            ar: "هؤلاء هم الأصدقاء الذين سافرت معهم.",
          },
        ],
      },
      { type: "h", text: "würde و wäre و hätte" },
      {
        type: "p",
        text: "للشرط والتخييل والطلب المهذب: Ich würde gern in Wien arbeiten. Wenn ich Zeit hätte, würde ich mehr lesen. Wenn das Wetter besser wäre, gingen wir spazieren. (أو würden wir spazieren gehen).",
      },
      {
        type: "table",
        headers: ["", "ich", "du", "er/sie/es", "wir / sie / Sie"],
        rows: [
          ["würde", "würde", "würdest", "würde", "würden"],
          ["wäre (Konjunktiv II من sein)", "wäre", "wärst", "wäre", "wären"],
          ["hätte (من haben)", "hätte", "hättest", "hätte", "hätten"],
        ],
      },
      {
        type: "callout",
        tone: "tip",
        title: "نهايات الصفات بعد أداة التعريف: مدخل محدود",
        text: "بعد der/die/das/die تأخذ الصفة غالبًا -e في nominativ المفرد (der gute Film, die gute Idee, das gute Buch) و -en في معظم الحالات الأخرى (den guten Film, dem guten Film, der guten Idee, die guten Filme). هذا نمط شائع ومفيد؛ لا تحاول في B1 حفظ كل جداول التنكير دفعة واحدة دون أمثلة.",
      },
    ],
    examples: [
      {
        es: "Als ich zwanzig war, habe ich in Rabat gewohnt.",
        ar: "عندما كان عمري عشرين سنة، سكنت في الرباط.",
      },
      { es: "Wenn ich frei bin, gehe ich spazieren.", ar: "عندما أكون متفرغًا، أخرج للتنزه." },
      { es: "Ich lerne seit drei Jahren Deutsch.", ar: "أتعلم الألمانية منذ ثلاث سنوات." },
      { es: "Vor einem Jahr habe ich die Prüfung gemacht.", ar: "قبل سنة اجتزت الاختبار." },
      { es: "Meiner Meinung nach ist diese Lösung besser.", ar: "في رأيي هذا الحل أفضل." },
      {
        es: "Wenn ich mehr Zeit hätte, würde ich jeden Tag lesen.",
        ar: "لو كان لدي وقت أكثر، لقرأت كل يوم.",
      },
    ],
    mistakes: [
      {
        wrong: "Wenn ich klein war, habe ich in Fès gelebt.",
        right: "Als ich klein war, habe ich in Fès gelebt.",
        why: "حدث واحد ممتد لكنه محدد في الماضي (الطفولة) يُستعمل له als لا wenn. wenn للتكرار: Immer wenn ich klein war… أقل طبيعية من als ich klein war.",
      },
      {
        wrong: "Ich lerne Deutsch vor zwei Jahren.",
        right: "Ich lerne seit zwei Jahren Deutsch. / Ich habe vor zwei Jahren angefangen.",
        why: "المدة المستمرة حتى الآن مع seit والمضارع. vor لنقطة في الماضي.",
      },
      {
        wrong: "Das ist der Mann, den dort steht.",
        right: "Das ist der Mann, der dort steht.",
        why: "في الصلة هو فاعل الفعل stehen، فالأداة nominativ: der لا den.",
      },
      {
        wrong: "Wenn ich Zeit habe, ich würde kommen.",
        right: "Wenn ich Zeit hätte, würde ich kommen.",
        why: "الشرط غير الواقعي أو المهذب يحتاج hätte/wäre أو إذا استعملت würde في الجواب، رتب الفعل ثانيًا في الجملة الرئيسية. وللشرط الممكن في المستقبل: Wenn ich Zeit habe, komme ich.",
      },
    ],
    dialogue: {
      title: "عن العمل والخطط",
      lines: [
        { who: "Laura", es: "Was hast du früher gemacht?", ar: "ماذا كنت تعمل سابقًا؟" },
        {
          who: "Hamza",
          es: "Als ich in Fès war, habe ich in einem Büro gearbeitet.",
          ar: "عندما كنت في فاس، عملت في مكتب.",
        },
        { who: "Laura", es: "Und jetzt? Was sind deine Pläne?", ar: "والآن؟ ما خططك؟" },
        {
          who: "Hamza",
          es: "Ich möchte in Deutschland arbeiten, wenn ich die Prüfung bestehe.",
          ar: "أودّ أن أعمل في ألمانيا إذا نجحت في الاختبار.",
        },
        {
          who: "Laura",
          es: "Das klingt gut. Wenn ich du wäre, würde ich auch jeden Tag Deutsch sprechen.",
          ar: "يبدو جيدًا. لو كنت مكانك، لتمرّنت على الكلام كل يوم.",
        },
        {
          who: "Hamza",
          es: "Da hast du recht. Deshalb treffe ich mich oft mit Freunden.",
          ar: "معكِ حق. لذلك ألتقي كثيرًا بالأصدقاء.",
        },
      ],
    },
    exercises: [
      {
        title: "اختر als أو wenn أو wann",
        items: [
          { q: "___ bist du angekommen?", a: "Wann" },
          { q: "___ ich ein Kind war, habe ich viel gespielt.", a: "Als" },
          { q: "___ es regnet, bleibe ich zu Hause.", a: "Wenn" },
        ],
      },
      {
        title: "أكمل الصلة أو الشرط",
        items: [
          { q: "Das ist der Film, ___ ich gesehen habe.", a: "den" },
          { q: "Das ist die Stadt, in ___ ich gewohnt habe.", a: "der" },
          { q: "Wenn ich Zeit ___, würde ich länger bleiben. (haben)", a: "hätte" },
        ],
      },
    ],
    summary: [
      "war / hatte / es gab و modal في Präteritum شائعة حتى في الكلام.",
      "als لحدث واحد في الماضي، wenn للتكرار أو غير الماضي، wann للسؤال.",
      "seit + مضارع للمدة المستمرة، vor لنقطة ماضية.",
      "أداة الصلة تتبع وظيفة الاسم داخل جملة الصلة، والفعل في آخرها.",
    ],
  },

  {
    id: "de-b2",
    lang: "de",
    level: "B2",
    es: "Zusammenhänge, Passiv und Standpunkte",
    title: "الألمانية B2: الربط والمبني للمجهول والموقف",
    lede: "في B2 تربط أفكارًا بجمل تابعة أطول، وتستعمل Plusquamperfekt للترتيب الزمني في الماضي، وتبني المبني للمجهول بـ werden، وتعبّر عن موقف بحجج واضحة.",
    objectives: [
      "تستعمل Plusquamperfekt لحدث سبق حدثًا آخر في الماضي.",
      "تكوّن المبني للمجهول في المضارع والماضي البسيط: werden + Partizip II.",
      "تربط بـ obwohl و damit و sodass و während، مع الفعل في آخر التابعة.",
      "تستعمل مركبات da- و wo- لغير العاقل.",
    ],
    vocab: [
      {
        title: "الربط والحجاج",
        rows: [
          ["obwohl", "رغم أن", "الفعل في آخر التابعة", "أوبفول"],
          ["während", "أثناء / في حين أن", "قد تكون حرف جر + Genitiv، أو أداة وصل", "فيرند"],
          ["damit", "كي / لأجل أن", "جملة تابعة للغاية", "داميت"],
          ["sodass / so dass", "بحيث أن", "", "زوداس"],
          ["infolgedessen", "ونتيجة لذلك", "جملة رئيسية: الفعل ثانيًا", "إنفولغدِسِن"],
          ["einerseits … andererseits", "من جهة … ومن جهة أخرى", "", "آينرزآيتس … أندررزآيتس"],
          ["im Vergleich zu", "مقارنةً بـ", "+ Dativ", "إيم فغلايش تسو"],
          ["der Vorteil / der Nachteil", "الميزة / العيب", "", "در فورتيل / در ناختايل"],
          ["die Entscheidung", "القرار", "eine Entscheidung treffen", "دي إنتشايدونغ"],
          ["überzeugen", "يقنع", "Ich bin überzeugt, dass…", "أوبرتسويغن"],
          ["bezweifeln", "يشكّ في", "Ich bezweifle, dass das stimmt.", "بتسفايفلن"],
        ],
      },
      {
        title: "المجتمع والنصوص",
        rows: [
          ["die Gesellschaft", "المجتمع", "", "دي غزلشافت"],
          ["die Umwelt", "البيئة", "", "دي أومفلت"],
          ["die Nachricht", "الخبر", "غالبًا die Nachrichten للأخبار", "دي ناخريشت"],
          ["berichten über + Akk.", "ينقل خبرًا عن", "", "بريشتن أوبر"],
          ["die Voraussetzung", "الشرط المسبق / المقتضى", "", "دي فورآوستستونغ"],
          ["verursachen", "يتسبب في", "", "فئورزاخن"],
          ["lösen", "يحلّ (مشكلة)", "", "لوزن"],
        ],
      },

      {
        title: "مفردات للحجاج",
        rows: [
          ["die Maßnahme", "الإجراء", "", "دي ماسنامه"],
          ["die Auswirkung", "الأثر / النتيجة", "", "دي آوسفيركونغ"],
          ["berücksichtigen", "يأخذ في الحسبان", "", "بروكزيختيغن"],
          ["im Gegensatz zu + Dativ", "على عكس", "", "إيم غيغنزاتس تسو"],
          ["nachvollziehbar", "مفهوم / يمكن تتبّع منطقه", "", "ناخفولتسيبار"],
          ["die Forderung", "المطلب", "", "دي فورديرونغ"],
          ["vorschlagen", "يقترح", "ich schlage vor; hat vorgeschlagen", "فورشلاغن"],
          ["ablehnen", "يرفض", "", "آبليهن"],
          ["ein Argument anführen", "يسوق حجّة", "", "آين أرغومنت آنفورن"],
        ],
      },
    ],
    grammar: [
      { type: "h", text: "Plusquamperfekt" },
      {
        type: "p",
        text: "لحدث وقع قبل حدث آخر في الماضي: hatte / war في Präteritum + Partizip II. Nachdem ich gegessen hatte, bin ich spazieren gegangen. Als wir ankamen, war der Zug schon abgefahren.",
      },
      { type: "h", text: "المبني للمجهول بـ werden (Vorgangspassiv)" },
      {
        type: "p",
        text: "يُبنى من werden المصروف + Partizip II. الفاعل الأصلي يُحذف أو يُذكر بـ von: Das Buch wird gelesen. Das Haus wurde 2010 gebaut. Das Problem kann gelöst werden.",
      },
      {
        type: "table",
        headers: ["الزمن", "مثال"],
        rows: [
          ["المضارع", "Der Brief wird geschrieben."],
          ["Präteritum", "Der Brief wurde geschrieben."],
          ["Perfekt", "Der Brief ist geschrieben worden. (worden لا geworden)"],
          ["مع modal", "Der Brief muss geschrieben werden."],
        ],
      },
      {
        type: "callout",
        tone: "tip",
        title: "Zustandspassiv ليس الحدث نفسه",
        text: "Das Fenster ist geöffnet يصف حالة ناتجة (النافذة مفتوحة). Das Fenster wird geöffnet يصف العملية (يُفتح الآن). لا تخلط بينهما.",
      },
      { type: "h", text: "أدوات وصل شائعة مع الفعل في الآخر" },
      {
        type: "examples",
        items: [
          {
            es: "Obwohl es geregnet hat, sind wir spazieren gegangen.",
            ar: "رغم أنه أمطر، خرجنا للتنزه.",
          },
          {
            es: "Ich erkläre das noch einmal, damit alle es verstehen.",
            ar: "سأشرح ذلك مرة أخرى كي يفهمه الجميع.",
          },
          {
            es: "Er hat leise gesprochen, sodass niemand ihn gehört hat.",
            ar: "تكلم بصوت منخفض بحيث لم يسمعه أحد.",
          },
        ],
      },
      { type: "h", text: "مركبات da- و wo- (لغير العاقل)" },
      {
        type: "p",
        text: "إذا تعلق حرف الجر بشيء أو فكرة لا بشخص، يُستعمل davon, darauf, damit, darüber… في الخبر، و worauf, womit, worüber… في السؤال. Ich warte darauf, dass er anruft. Womit schreibst du? أما الأشخاص فيبقى حرف الجر مع الضمير: Ich warte auf ihn. Mit wem sprichst du?",
      },
      { type: "h", text: "السوابق غير المنفصلة في Perfekt" },
      {
        type: "p",
        text: "السوابق be-, ge-, er-, ver-, zer-, ent-, emp-, miss- غير منفصلة ولا تأخذ ge- في Partizip II: besucht, verstanden, erzählt, entdeckt, vergessen. Ich habe den Text verstanden. لا تقول geverstanden.",
      },
      {
        type: "callout",
        tone: "rule",
        title: "جمع المذكر الضعيف (n-Deklination) في أمثلة محدودة",
        text: "بعض أسماء الأشخاص المذكرة تضيف -n أو -en في كل الحالات ما عدا nominativ المفرد: der Name – den Namen – dem Namen – des Namens؛ der Student – den Studenten؛ der Herr – den Herrn – des Herrn. احفظ الشائع منها ولا تُعمّم على كل المذكر.",
      },
    ],
    examples: [
      {
        es: "Nachdem er die Nachricht gelesen hatte, rief er sofort an.",
        ar: "بعد أن قرأ الخبر، اتصل فورًا.",
      },
      {
        es: "In dieser Stadt werden jedes Jahr viele Wohnungen gebaut.",
        ar: "في هذه المدينة يُبنى كل سنة كثير من الشقق.",
      },
      {
        es: "Obwohl die Lösung teuer ist, hat sie entscheidende Vorteile.",
        ar: "رغم أن الحل غالٍ، فإن له ميزات حاسمة.",
      },
      {
        es: "Ich habe nicht damit gerechnet, dass so viele Leute kommen.",
        ar: "لم أحسب حساب أن يأتي هذا العدد من الناس.",
      },
      { es: "Worüber habt ihr gesprochen?", ar: "عمَّ تحدثتم؟" },
    ],
    mistakes: [
      {
        wrong: "Das Buch ist von ihm geschrieben worden gewesen.",
        right: "Das Buch ist von ihm geschrieben worden.",
        why: "Perfekt المجهول: ist + Partizip II + worden. لا تُكدّس gewesen هنا.",
      },
      {
        wrong: "Ich warte auf das, dass er anruft.",
        right: "Ich warte darauf, dass er anruft.",
        why: "للشيء أو الجملة بعد حرف الجر استعمل المركّب darauf/davon… لا auf das, dass.",
      },
      {
        wrong: "Ich habe den Text geverstanden.",
        right: "Ich habe den Text verstanden.",
        why: "ver- سابقة غير منفصلة: Partizip II بلا ge.",
      },
      {
        wrong: "Ich spreche mit wem du gestern gesprochen hast.",
        right:
          "Ich spreche mit dem, mit dem du gestern gesprochen hast. / … mit der Person, mit der…",
        why: "للعاقل لا تُستعمل womit في الصلة بدل حرف الجر + الضمير. (womit للسؤال عن غير العاقل).",
      },
    ],
    dialogue: {
      title: "نقاش قصير عن العمل عن بُعد",
      lines: [
        {
          who: "Laura",
          es: "Meiner Meinung nach sollte mehr von zu Hause aus gearbeitet werden.",
          ar: "في رأيي ينبغي أن يُعمل أكثر من البيت.",
        },
        {
          who: "Hamza",
          es: "Einerseits spart man Zeit. Andererseits fehlt der direkte Kontakt.",
          ar: "من جهة يوفّر المرء الوقت. ومن جهة أخرى يغيب التواصل المباشر.",
        },
        {
          who: "Laura",
          es: "Stimmt. Trotzdem bin ich überzeugt, dass klare Regeln helfen.",
          ar: "صحيح. ومع ذلك أنا مقتنعة بأن القواعد الواضحة تساعد.",
        },
        {
          who: "Hamza",
          es: "Ja, nachdem wir das ausprobiert hatten, war das Team zufriedener.",
          ar: "نعم، بعد أن جرّبنا ذلك، أصبح الفريق أكثر رضا.",
        },
      ],
    },
    exercises: [
      {
        title: "حوّل إلى المجهول أو أكمل الزمن",
        items: [
          { q: "Man baut das Haus. → Das Haus ___ gebaut.", a: "wird" },
          { q: "Man hat den Brief geschrieben. → Der Brief ist geschrieben ___.", a: "worden" },
          {
            q: "Nachdem sie ___ (essen, Plusquamperfekt), ging sie spazieren.",
            a: "gegessen hatte",
          },
        ],
      },
      {
        title: "أكمل الرابط أو المركّب",
        items: [
          { q: "___ es kalt war, sind wir geschwommen.", a: "Obwohl" },
          { q: "Ich freue mich ___, dass du kommst. (über)", a: "darüber" },
          { q: "___ hast du gewartet? (auf, غير عاقل)", a: "Worauf" },
        ],
      },
    ],
    summary: [
      "Plusquamperfekt يبيّن السابق في الماضي: hatte/war + Partizip II.",
      "Vorgangspassiv: werden + Partizip II. في Perfekt: ist … worden.",
      "obwohl و damit و sodass تُخرج الفعل المصروف إلى آخر التابعة.",
      "da-/wo- لغير العاقل؛ الأشخاص بحرف الجر + الضمير.",
    ],
  },

  {
    id: "de-c1",
    lang: "de",
    level: "C1",
    es: "Stil, Nominalisierung und Nuancen",
    title: "الألمانية C1: الأسلوب والتسمية الدقيقة",
    lede: "في C1 تضبط المقام (رسمي/غير رسمي)، وتكثّف المعنى بالتسمية الاسمية (Nominalisierung)، وتفهم صفات مبنية من اسم فاعل، وتستعمل Konjunktiv II في الماضي للندم والشرط غير الواقع.",
    objectives: [
      "تحوّل جملة فعلية إلى تركيب اسمي شائع في النصوص الرسمية.",
      "تتعرّف على Partizip I و II حين يعملان صفة.",
      "تصوغ الشرط في الماضي: hätte gemacht / wäre gegangen.",
      "تميّز بعض جسيمات المقام (doch, mal, ja) في معناها السياقي دون أن تُثقِل بها كل جملة.",
    ],
    vocab: [
      {
        title: "أفعال اسمية شائعة (Funktionsverbgefüge)",
        rows: [
          [
            "eine Entscheidung treffen",
            "يتخذ قرارًا",
            "لا تقل eine Entscheidung machen في المقام الجاد",
            "آينه إنتشايدونغ تريفن",
          ],
          ["in Frage kommen", "يكون واردًا / مطروحًا", "", "إن فراهه كومن"],
          ["Rücksicht nehmen auf + Akk.", "يراعي / يأخذ في الاعتبار", "", "روكزيشت نيمن آوف"],
          ["zur Verfügung stehen", "يكون متاحًا", "", "تسور فرفوغونغ شتيهن"],
          ["in Betracht ziehen", "ينظر في / يأخذ بعين الاعتبار", "", "إن بتراخت تسين"],
          ["zum Ausdruck bringen", "يعبّر عن", "", "تسوم آوسدروك برينغن"],
          ["eine Rolle spielen", "يؤدي دورًا", "", "آينه روله شبيلن"],
        ],
      },
      {
        title: "الأسلوب والمقام",
        rows: [
          ["förmlich / umgangssprachlich", "رسمي / عامي", "", "فيرمليش / أومغانغسشبراخليش"],
          ["der Bericht", "التقرير", "", "در بريشت"],
          ["die Stellungnahme", "إبداء الموقف", "", "دي شتلونغنامه"],
          ["im Folgenden", "فيما يلي", "شائع في النصوص المكتوبة", "إيم فولغندن"],
          ["hinsichtlich + Gen.", "فيما يخص", "", "هنزيختليش"],
          ["angesichts + Gen.", "نظرًا لـ", "", "آنغيزيختس"],
          ["es empfiehlt sich, zu…", "يُستحسن أن…", "", "إس إمفيلت زيش تسو"],
        ],
      },

      {
        title: "صيغ للعرض والنقاش",
        rows: [
          ["auf etwas eingehen", "يتناول نقطة / يستجيب لها", "", "آوف إتفاس آينغيهن"],
          ["im Wesentlichen", "في الجوهر / أساسًا", "", "إيم فيزنتليشن"],
          ["nachhaltig", "مستدام / ذو أثر مستمر (حسب السياق)", "", "ناخهالتيغ"],
          ["die Auseinandersetzung", "نقاش معمق / مجادلة", "", "دي آوسآيناندرزيتسونغ"],
          ["feststellen", "يثبت / يلاحظ ملاحظة موثَّقة", "", "فستشتلن"],
          ["hervorheben", "يبرز / يشدّد على", "", "هيرفورهيبن"],
        ],
      },
    ],
    grammar: [
      { type: "h", text: "Nominalisierung" },
      {
        type: "p",
        text: "النصوص الرسمية كثيرًا ما تفضّل الاسم على الفعل: Man diskutiert das Problem. → Die Diskussion des Problems… Nachdem wir angekommen waren, … → Nach unserer Ankunft… هذا الأسلوب يكثّف المعلومات؛ لا تجعله ثقيلًا في الحديث اليومي.",
      },
      {
        type: "examples",
        items: [
          {
            es: "Beim Lesen dieses Textes fallen mehrere Widersprüche auf.",
            ar: "أثناء قراءة هذا النص تظهر عدة تناقضات.",
          },
          {
            es: "Die Bedeutung dieser Maßnahme ist offensichtlich.",
            ar: "أهمية هذا الإجراء واضحة.",
          },
        ],
      },
      { type: "h", text: "اسم الفاعل صفةً (Partizipialattribut)" },
      {
        type: "p",
        text: "Partizip I (lesend) يدل على مجرى الحدث: das weinende Kind = الطفل الذي يبكي. Partizip II يدل غالبًا على اكتمال أو مجهول: das gelesene Buch = الكتاب الذي قُرئ؛ die 2010 gebaute Brücke = الجسر الذي بُني سنة 2010. هذه التراكيب شائعة في القراءة أكثر مما هي ضرورية في الكلام.",
      },
      { type: "h", text: "Konjunktiv II في الماضي" },
      {
        type: "p",
        text: "للندم والشرط غير الواقع في الماضي: hätte + Partizip II أو wäre + Partizip II حسب الفعل. Wenn ich das gewusst hätte, wäre ich nicht gegangen. Ich hätte dir gern geholfen, aber ich hatte keine Zeit.",
      },
      { type: "h", text: "جسيمات المقام: أمثلة محدودة" },
      {
        type: "table",
        headers: ["الجسيم", "وظيفة تقريبية", "مثال"],
        rows: [
          [
            "doch",
            "يستدرك أو يذكّر بما يُفترض أنه معروف، أو يلين الأمر",
            "Das ist doch klar. Komm doch mit!",
          ],
          ["mal", "يلّين الطلب", "Warte mal. Schau mal!"],
          ["ja", "يشير إلى أن المحتوى معروف أو بديهي", "Das ist ja interessant."],
        ],
      },
      {
        type: "callout",
        tone: "warn",
        title: "لا تُكثر منها وأنت تتعلم",
        text: "هذه الجسيمات سياقية، وخطأ المقام فيها أوضح من تركها. افهمها في النصوص، واستعمل منها القليل الذي سمعته في موضعه.",
      },
      { type: "h", text: "افتتاح رسالة رسمية" },
      {
        type: "p",
        text: "شائع: Sehr geehrte Damen und Herren, إذا لم يُعرف الاسم. Sehr geehrte Frau … / Sehr geehrter Herr … مع الاسم. الختام الشائع: Mit freundlichen Grüßen.",
      },
    ],
    examples: [
      {
        es: "Es empfiehlt sich, die Unterlagen rechtzeitig einzureichen.",
        ar: "يُستحسن تقديم الوثائق في الوقت المناسب.",
      },
      {
        es: "Hätte ich früher angefangen, wäre die Prüfung leichter gewesen.",
        ar: "لو كنت قد بدأت أبكر، لكان الاختبار أسهل.",
      },
      {
        es: "Die im letzten Jahr eingeführte Regelung wird häufig kritisiert.",
        ar: "التدبير الذي أُدخل في السنة الماضية كثيرًا ما يُنتقد.",
      },
      {
        es: "In diesem Zusammenhang kommt eine andere Lösung in Frage.",
        ar: "في هذا السياق يُطرح حلّ آخر.",
      },
    ],
    mistakes: [
      {
        wrong:
          "Ich würde das gewusst haben, wenn du mich gefragt hättest? (بـ würde فقط بلا ترتيب واضح)",
        right: "Ich hätte das gewusst, wenn du mich gefragt hättest.",
        why: "شرط الماضي غير الواقع يُصاغ غالبًا بـ hätte/wäre + Partizip II، لا بتكديس würde بلا داعٍ.",
      },
      {
        wrong: "eine Entscheidung machen",
        right: "eine Entscheidung treffen",
        why: "التصاحب اللفظي الثابت هو treffen لا machen.",
      },
      {
        wrong: "Hallo Herr Müller, … (في طلب رسمي مكتوب)",
        right: "Sehr geehrter Herr Müller, …",
        why: "Hallo لا تناسب المقام الرسمي المكتوب.",
      },
    ],
    dialogue: {
      title: "تعليق على تقرير",
      lines: [
        {
          who: "Laura",
          es: "Im Folgenden fasse ich die wichtigsten Punkte zusammen.",
          ar: "فيما يلي ألخّص أهم النقاط.",
        },
        {
          who: "Hamza",
          es: "Die Darstellung ist klar. Allerdings käme auch ein anderer Ansatz in Frage.",
          ar: "العرض واضح. غير أن مقاربة أخرى واردة أيضًا.",
        },
        {
          who: "Laura",
          es: "Stimmt. Hätten wir mehr Zeit gehabt, hätten wir das genauer geprüft.",
          ar: "صحيح. لو كان لدينا وقت أكثر، لدرسنا ذلك بدقة أكبر.",
        },
        {
          who: "Hamza",
          es: "Dann bringen wir das in der Stellungnahme zum Ausdruck.",
          ar: "إذن نُعبّر عن ذلك في إبداء الموقف.",
        },
      ],
    },
    exercises: [
      {
        title: "أعد الصياغة أو أكمل",
        items: [
          {
            q: "Nachdem wir angekommen waren, begann die Sitzung. → Nach unserer ___, begann die Sitzung.",
            a: "Ankunft",
          },
          { q: "Wenn ich das gewusst ___ (haben), ___ ich geblieben (sein).", a: "hätte, wäre" },
          { q: "eine Entscheidung ___ (الفعل المصاحب)", a: "treffen" },
        ],
      },
    ],
    summary: [
      "Nominalisierung شائع في النصوص الجادة، لا في كل حديث.",
      "Partizip I للمجرى، Partizip II للصفة الناتجة أو المجهول.",
      "شرط الماضي: hätte/wäre + Partizip II.",
      "التراكيب الجاهزة (Entscheidung treffen…) جزء من المستوى، لا ترجمة كلمة بكلمة.",
    ],
  },

  {
    id: "de-c2",
    lang: "de",
    level: "C2",
    es: "Präzision, Register und feste Wendungen",
    title: "الألمانية C2: الدقة والمقام والتعابير الثابتة",
    lede: "في C2 المطلوب هو الدقة: اختيار الكلمة المناسبة بين المتقاربات، وضبط المقام، وفهم تعابير ثابتة شائعة، مع معرفة حدود ما تقرؤه في الأدب أو في لهجات مختلفة دون أن تنتجه كله.",
    objectives: [
      "تميّز أزواجًا معجمية متقاربة في الاستعمال المعياري.",
      "تفهم تعابير ثابتة شائعة في معناها الحقيقي لا الحرفي فقط.",
      "تعرف فروقًا إملائية أو معجمية معروفة بين ألمانيا والنمسا وسويسرا، بلا تعميم.",
      "تتعرّف على Futur II وعلى أساليب أدبية دون أن تكون مطلوبة في كلامك اليومي.",
    ],
    vocab: [
      {
        title: "فروق دقيقة",
        rows: [
          [
            "scheinen",
            "يبدو (انطباع، وقد يليه zu + infinitiv)",
            "Er scheint müde zu sein.",
            "شاينن",
          ],
          ["wirken", "يبدو / يؤثّر بهذا الانطباع", "Er wirkt unsicher.", "فيركن"],
          ["bitten um + Akk.", "يطلب (رجاء)", "Ich bitte um eine Antwort.", "بيتن أوم"],
          [
            "fragen nach + Dativ / fragen, ob",
            "يسأل عن / يسأل هل",
            "Er fragt nach dem Weg.",
            "فراغن ناخ",
          ],
          ["kennen", "يعرف شخصًا أو شيئًا بالتجربة أو الألفة", "Ich kenne diese Stadt.", "كنن"],
          ["wissen", "يعلم معلومة", "Ich weiß, dass er kommt. Ich weiß die Adresse.", "فيسن"],
          ["erfahren", "يعلم / يبلغه خبر", "Ich habe gerade erfahren, dass…", "إرفارن"],
        ],
      },
      {
        title: "تعابير ثابتة شائعة",
        rows: [
          ["den Nagel auf den Kopf treffen", "يصيب كبد الحقيقة", "", "دين ناغل آوف دين كوبف تريفن"],
          [
            "um den heißen Brei herumreden",
            "يدور حول الموضوع دون أن يمسّ جوهره",
            "",
            "أوم دين هايسن براي هيرومريدن",
          ],
          [
            "zwei Fliegen mit einer Klappe schlagen",
            "يحقق غرضين بفعل واحد",
            "",
            "تسفاي فليغن ميت آينر كلابه شلاغن",
          ],
          [
            "das ist nicht mein Bier",
            "هذا ليس من شأني",
            "عامية مقبولة، لا تناسب تقريرًا رسميًا",
            "داس إست نيشت ماين بير",
          ],
          ["im Großen und Ganzen", "في المجمل", "", "إيم غروسن أوند غانتن"],
        ],
      },

      {
        title: "أزواج أخرى للدقة",
        rows: [
          [
            "behaupten",
            "يزعم / يدّعي (قد يفتقر إلى دليل)",
            "Er behauptet, dass das stimmt.",
            "بهاوبتن",
          ],
          ["feststellen", "يثبت ملاحظة أو نتيجة", "Die Studie stellt fest, dass…", "فستشتلن"],
          ["erwägen", "يزن خيارًا بروية (أسلوب مكتوب)", "", "إرفيغن"],
          ["überlegen", "يفكّر / يتروى", "Ich überlege mir das.", "أوبرليغن"],
          ["der Unterschied", "الفرق (عام)", "", "در أونترشيد"],
          [
            "die Differenz",
            "الفرق العددي غالبًا، أو اختلاف في الحساب",
            "لا تُستعمل مكان Unterschied في كل سياق",
            "دي ديفيرنتس",
          ],
        ],
      },
    ],
    grammar: [
      { type: "h", text: "الدقة المعجمية أهم من التركيب النادر" },
      {
        type: "p",
        text: "الخلط بين wissen و kennen، أو بين bitten و fragen، أوضح عند هذا المستوى من ترك تركيب أدبي. ابنِ جملًا دقيقة قبل أن تطلب صيغًا نادرة.",
      },
      { type: "h", text: "Futur II: للتعرّف" },
      {
        type: "p",
        text: "صيغة werde + Partizip II + haben/sein قد تدل على اكتمال في المستقبل أو على تخمين عن الماضي: Bis du ankommst, werde ich gegessen haben. Er wird den Zug verpasst haben. تفهمها؛ ولست مضطرًا أن تُكثر منها في كلامك.",
      },
      { type: "h", text: "ملاحظات إقليمية ثابتة، بلا مبالغة" },
      {
        type: "list",
        items: [
          "السويسريون لا يستعملون ß في الإملاء الرسمي، ويكتبون ss: Strasse.",
          "في النمسا وأجزاء من الجنوب تُستعمل كلمات مختلفة لبعض الأكلات أو الإدارة (مثل Jänner بدل Januar في النمسا). لا تعمم لهجة على كل الناطقين.",
          "Hochdeutsch هي المرجع المكتوب المشترك؛ واللهجات المحكية قد تبتعد عنها كثيرًا.",
        ],
      },
      {
        type: "callout",
        tone: "tip",
        title: "لا تخترع إحصاءات أو أحكامًا مطلقة",
        text: "لا تقل إن «كل الألمان يقولون كذا». صف الاستعمال: شائع في النصوص المعيارية، أو عامي، أو خاص بمنطقة ذكرتها باسمها.",
      },
    ],
    examples: [
      {
        es: "Ich kenne ihn, aber ich weiß nicht, wo er wohnt.",
        ar: "أعرفه، لكنني لا أعلم أين يسكن.",
      },
      {
        es: "Darf ich Sie um einen kurzen Kommentar bitten?",
        ar: "أيجوز أن أطلب منك تعليقًا موجزًا؟",
      },
      {
        es: "Im Großen und Ganzen hat er den Nagel auf den Kopf getroffen.",
        ar: "في المجمل أصاب كبد الحقيقة.",
      },
      {
        es: "Bis morgen früh werde ich den Bericht gelesen haben.",
        ar: "إلى صباح الغد سأكون قد قرأت التقرير.",
      },
    ],
    mistakes: [
      {
        wrong: "Ich weiß diesen Mann.",
        right: "Ich kenne diesen Mann.",
        why: "الشخص أو المكان المألوف مع kennen. wissen لمعلومة: Ich weiß seinen Namen.",
      },
      {
        wrong: "Ich frage um Hilfe.",
        right: "Ich bitte um Hilfe. / Ich frage, ob jemand helfen kann.",
        why: "bitten um للرجاء. fragen للسؤال.",
      },
      {
        wrong: "In der Schweiz schreibt man Straße mit ß, genau wie in Deutschland.",
        right: "In der Schweiz schreibt man Strasse ohne ß.",
        why: "الإملاء السويسري الرسمي لا يستعمل ß.",
      },
    ],
    dialogue: {
      title: "مراجعة نص",
      lines: [
        {
          who: "Laura",
          es: "Der Entwurf wirkt knapp, aber im Großen und Ganzen überzeugt er.",
          ar: "المسوّدة تبدو موجزة، لكنها في المجمل مقنعة.",
        },
        {
          who: "Hamza",
          es: "Ja. An einer Stelle redet der Autor um den heißen Brei herum.",
          ar: "نعم. في موضع يدور الكاتب حول الموضوع دون أن يلمسه.",
        },
        {
          who: "Laura",
          es: "Dann bitten wir ihn um eine präzisere Formulierung.",
          ar: "إذن نطلب منه صياغة أدق.",
        },
        {
          who: "Hamza",
          es: "Genau. Ich kenne seine früheren Texte und weiß, dass er das kann.",
          ar: "تمامًا. أعرف نصوصه السابقة وأعلم أنه قادر على ذلك.",
        },
      ],
    },
    exercises: [
      {
        title: "اختر الكلمة الأدق",
        items: [
          { q: "Ich ___ (kennen/wissen) die Antwort.", a: "weiß" },
          { q: "Ich ___ (kennen/wissen) diese Stadt gut.", a: "kenne" },
          { q: "Ich ___ Sie um eine Rückmeldung. (bitten/fragen)", a: "bitte" },
        ],
      },
    ],
    summary: [
      "kennen للألفة، wissen للمعلومة، bitten um للرجاء، fragen للسؤال.",
      "التعابير الثابتة تُفهم جملةً واحدة لا كلمة كلمة.",
      "صف الفروق الإقليمية بهدوء (مثل ß في سويسرا) ولا تعمم.",
      "Futur II للفهم أكثر مما هو للإنتاج اليومي.",
    ],
  },
];
