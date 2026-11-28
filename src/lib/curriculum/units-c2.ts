import type { Unit } from "./types";

export const unitsC2: Unit[] = [
  {
    id: "estilo-literario",
    level: "C2",
    es: "Recursos literarios y estilísticos",
    title: "الأساليب الأدبية والبلاغية",
    lede: "تتعرّف على الصور البلاغية في الأدب الإسباني وتسمّيها: الاستعارة والتشبيه والمبالغة والتشخيص والتكرار والتقديم والتأخير، وتقرأ أبياتًا مشهورة من ثربانتس ولوركا وماتشادو.",
    objectives: [
      "تسمّي عشرة أساليب بلاغية وتعرف مقابلها العربي.",
      "تحلّل بيتًا أو جملة أدبية وتشرح أثرها.",
      "تفهم hipérbaton في الشعر الكلاسيكي.",
      "تستعمل بعض هذه الأساليب في كتابتك بقصد.",
    ],
    vocab: [
      {
        title: "المصطلحات البلاغية",
        rows: [
          ["la metáfora", "الاستعارة"],
          ["el símil / la comparación", "التشبيه"],
          ["la hipérbole", "المبالغة"],
          ["la personificación", "التشخيص / الأنسنة"],
          ["la anáfora", "التكرار في أول الجمل"],
          ["la antítesis", "الطباق / المقابلة"],
          ["el oxímoron", "الجمع بين متناقضين في عبارة"],
          ["la ironía", "السخرية / التهكّم"],
          ["el hipérbaton", "التقديم والتأخير"],
          ["la aliteración", "تكرار الأصوات (الجناس الصوتي)"],
          ["la sinestesia", "تراسل الحواس"],
          ["la metonimia", "المجاز المرسل / الكناية"],
          ["el eufemismo", "التلطيف"],
          ["la elipsis", "الحذف"],
        ],
      },
      {
        title: "لغة النقد الأدبي",
        rows: [
          ["el verso / la estrofa", "البيت / المقطع الشعري"],
          ["la rima", "القافية"],
          ["el narrador", "الراوي"],
          ["el protagonista", "البطل"],
          ["la trama", "الحبكة"],
          ["el desenlace", "الخاتمة / الحلّ"],
          ["el tono", "النبرة"],
          ["evocar", "استحضر"],
          ["sugerir", "أوحى"],
          ["el trasfondo", "الخلفية"],
        ],
      },
    ],
    grammar: [
      { type: "h", text: "الأساليب مع أمثلة" },
      {
        type: "table",
        headers: ["الأسلوب", "التعريف", "مثال"],
        rows: [
          ["metáfora", "تسمية شيء باسم آخر يشبهه دون أداة تشبيه", "Tus ojos son dos luceros."],
          ["símil", "تشبيه بأداة: como, cual, parece", "Blanca como la nieve."],
          ["hipérbole", "مبالغة مقصودة", "Érase un hombre a una nariz pegado. (Quevedo)"],
          [
            "personificación",
            "إسناد صفات بشرية لغير البشر",
            "El viento susurraba entre los olivos.",
          ],
          [
            "anáfora",
            "تكرار كلمة في أول أبيات أو جمل",
            "Verde que te quiero verde. / Verde viento. Verdes ramas. (Lorca)",
          ],
          [
            "antítesis",
            "مقابلة بين فكرتين متضادتين",
            "Es tan corto el amor, y es tan largo el olvido. (Neruda)",
          ],
          ["oxímoron", "صفة تناقض الموصوف", "un silencio atronador, la música callada"],
          [
            "hipérbaton",
            "تغيير الترتيب المعتاد للكلمات",
            "Del salón en el ángulo oscuro… (Bécquer)",
          ],
          ["sinestesia", "خلط بين الحواس", "un color chillón, una voz dulce"],
          [
            "metonimia",
            "تسمية الشيء بما يجاوره",
            "Leer a Cervantes (= أعماله). Tomar una copa (= ما فيها).",
          ],
        ],
      },
      {
        type: "callout",
        tone: "tip",
        title: "مقابلات من البلاغة العربية",
        text: "metáfora = الاستعارة، símil = التشبيه، antítesis = الطباق والمقابلة، metonimia ≈ المجاز المرسل والكناية، aliteración ≈ الجناس الصوتي، hipérbaton = التقديم والتأخير. ستساعدك معرفتك بالبلاغة العربية في فهم النص الإسباني.",
      },
      { type: "h", text: "ثلاثة نصوص مشهورة" },
      {
        type: "examples",
        items: [
          {
            es: "En un lugar de la Mancha, de cuyo nombre no quiero acordarme… (Cervantes, Don Quijote)",
            ar: "في قرية من قرى لامانشا لا أريد أن أتذكر اسمها… افتتاح أشهر رواية إسبانية؛ لاحظ cuyo والنبرة الساخرة.",
          },
          {
            es: "Caminante, no hay camino, se hace camino al andar. (Antonio Machado)",
            ar: "أيها السائر، ليس ثمة طريق؛ الطريق يُصنع بالمشي. استعارة: الحياة طريق.",
          },
          {
            es: "Verde que te quiero verde. (Federico García Lorca)",
            ar: "أخضر، كم أحبك يا أخضر. تكرار ونغم، واللون رمز.",
          },
        ],
      },
      {
        type: "callout",
        tone: "rule",
        title: "كيف تحلّل",
        text: "1) سمِّ الأسلوب. 2) اقتبس الكلمات الدالة. 3) اشرح الأثر: ماذا يضيف إلى المعنى أو الإحساس؟ مثال: «La hipérbole de Quevedo ridiculiza al personaje y provoca la risa del lector.»",
      },
    ],
    examples: [
      {
        es: "La ciudad dormía bajo una manta de niebla.",
        ar: "كانت المدينة نائمة تحت غطاء من الضباب. (تشخيص واستعارة)",
      },
      { es: "Te lo he dicho mil veces.", ar: "قلت لك ذلك ألف مرة. (مبالغة يومية)" },
      { es: "Sus palabras eran puñales.", ar: "كانت كلماته خناجر. (استعارة)" },
      {
        es: "Nos dejó ayer, a los noventa años.",
        ar: "رحل عنّا أمس في التسعين. (تلطيف بدل «مات»)",
      },
      { es: "Vivo sin vivir en mí. (Santa Teresa)", ar: "أحيا دون أن أحيا في ذاتي. (مفارقة)" },
      {
        es: "Qué buen tiempo, ¿eh?, dijo bajo el diluvio.",
        ar: "قال تحت المطر الغزير: يا له من طقس جميل! (سخرية)",
      },
      { es: "Toda la plaza aplaudió.", ar: "صفّقت الساحة كلها. (مجاز: الناس في الساحة)" },
    ],
    mistakes: [
      {
        wrong: "Usar «metáfora» para cualquier comparación con como.",
        right: "Con «como» es un símil; sin nexo, una metáfora.",
        why: "أداة التشبيه تفرّق بين التشبيه والاستعارة.",
      },
      {
        wrong: "Identificar la figura sin explicar su efecto.",
        right: "Nombrar la figura, citarla y comentar su función.",
        why: "في التحليل (comentario de texto) يُطلب الأثر لا الاسم فقط.",
      },
      {
        wrong: "«Del salón en el ángulo oscuro» es un error gramatical.",
        right: "Es un hipérbaton: «En el ángulo oscuro del salón».",
        why: "التقديم والتأخير مقصود في الشعر.",
      },
      {
        wrong: "Llenar un informe de metáforas.",
        right: "Reservar las figuras para textos literarios o persuasivos.",
        why: "الكتابة الرسمية تفضّل الدقة على الزخرفة.",
      },
    ],
    exercises: [
      {
        title: "ما الأسلوب؟",
        items: [
          { q: "Tus dientes son perlas.", a: "metáfora" },
          { q: "Lloró un río de lágrimas.", a: "hipérbole" },
          { q: "El reloj se reía de mi prisa.", a: "personificación" },
          { q: "Ágil como una gacela.", a: "símil" },
          { q: "Un dulce dolor.", a: "oxímoron" },
          { q: "Bebió dos vasos. (= el agua)", a: "metonimia" },
          { q: "Mi casa es tu casa: tu casa, tu calle, tu ciudad.", a: "anáfora / repetición" },
        ],
      },
      {
        title: "أعد الترتيب المعتاد (hipérbaton)",
        items: [
          {
            q: "Volverán las oscuras golondrinas / en tu balcón sus nidos a colgar. (Bécquer)",
            a: "Las oscuras golondrinas volverán a colgar sus nidos en tu balcón.",
          },
          { q: "Del salón en el ángulo oscuro… (Bécquer)", a: "En el ángulo oscuro del salón…" },
        ],
      },
    ],
    summary: [
      "metáfora بلا أداة، símil بأداة.",
      "hipérbole، personificación، antítesis، oxímoron.",
      "hipérbaton = التقديم والتأخير المقصود.",
      "التحليل: الاسم + الاقتباس + الأثر.",
      "الأسلوب الأدبي للنص الأدبي والإقناعي، لا للتقرير.",
    ],
  },
  {
    id: "variedades",
    level: "C2",
    es: "Las variedades del español",
    title: "تنوّعات الإسبانية بين إسبانيا وأمريكا",
    lede: "تفهم المتحدثين من الأندلس والكناري والمكسيك والأرجنتين والكاريبي: النطق (seseo، yeísmo، الشين الأرجنتينية)، و vos و ustedes، وفروق المفردات.",
    objectives: [
      "تعرف seseo و ceceo و yeísmo والهاء الأندلسية.",
      "تفهم voseo: vos tenés، vos sos، vení.",
      "تعرف أن ustedes يحلّ محل vosotros في أمريكا والكناري وجزء من الأندلس.",
      "تتجنب الكلمات التي تتغيّر دلالتها من بلد لآخر.",
    ],
    vocab: [
      {
        title: "إسبانيا ↔ أمريكا اللاتينية",
        rows: [
          ["el coche ↔ el carro / el auto", "السيارة"],
          ["el ordenador ↔ la computadora", "الحاسوب"],
          ["el móvil ↔ el celular", "الهاتف المحمول"],
          ["conducir ↔ manejar", "ساق (سيارة)"],
          ["el zumo ↔ el jugo", "العصير"],
          ["las gafas ↔ los lentes / los anteojos", "النظارات"],
          ["el piso ↔ el departamento / el apartamento", "الشقة"],
          ["coger el autobús ↔ tomar el bus / el camión (México)", "ركب الحافلة"],
          ["la patata ↔ la papa", "البطاطس"],
          ["el melocotón ↔ el durazno", "الخوخ"],
          ["la nevera ↔ el refrigerador / la heladera (Arg.)", "الثلاجة"],
          ["vale ↔ okey / dale (Arg.) / órale (México)", "حسنًا"],
          ["el billete ↔ el boleto", "التذكرة"],
          ["aparcar ↔ estacionar / parquear", "ركن السيارة"],
          ["la chaqueta ↔ la chamarra (México) / la campera (Arg.)", "السترة"],
        ],
      },
      {
        title: "مصطلحات لسانية",
        rows: [
          ["el seseo", "نطق z و ce/ci سينًا"],
          ["el ceceo", "نطق s ثاءً (بعض الأندلس)"],
          ["el yeísmo", "نطق ll و y بالصوت نفسه"],
          ["el voseo", "استعمال vos بدل tú"],
          ["la aspiración de la s", "نطق s الأخيرة هاءً: «loh niñoh»"],
          ["el rioplatense", "لهجة نهر لا بلاتا (الأرجنتين والأوروغواي)"],
          ["el andaluz", "اللهجة الأندلسية"],
          ["el castellano", "القشتالية (اسم آخر للإسبانية)"],
          ["la lengua cooficial", "لغة رسمية مشتركة (catalán, gallego, euskera)"],
        ],
      },
    ],
    grammar: [
      { type: "h", text: "النطق" },
      {
        type: "table",
        headers: ["الظاهرة", "أين", "مثال"],
        rows: [
          ["distinción (z ≠ s)", "وسط إسبانيا وشمالها", "casa ≠ caza: كاسا / كاثا"],
          ["seseo", "أمريكا اللاتينية، الكناري، جزء من الأندلس", "caza = casa: كاسا"],
          ["ceceo", "جزء من الأندلس الجنوبية", "casa = caza: كاثا"],
          ["yeísmo", "تقريبًا في كل مكان", "pollo = poyo"],
          ["الشين الرّيوبلاتنسية", "الأرجنتين والأوروغواي", "yo me llamo ← شو مي شامو"],
          ["هاء s الأخيرة", "الأندلس، الكاريبي، الكناري", "¿cómo estás? ← كومو إستاه"],
          ["j رخوة كالهاء", "الكاريبي، أمريكا الوسطى، الأندلس", "Juan ← هوان"],
        ],
      },
      { type: "h", text: "الضمائر: vosotros و ustedes و vos" },
      {
        type: "table",
        headers: ["", "إسبانيا (الوسط والشمال)", "أمريكا اللاتينية والكناري"],
        rows: [
          ["أنتم (غير رسمي)", "vosotros tenéis", "ustedes tienen"],
          ["أنتم (رسمي)", "ustedes tienen", "ustedes tienen"],
          [
            "أنت (غير رسمي)",
            "tú tienes",
            "tú tienes / vos tenés (الأرجنتين، الأوروغواي، أمريكا الوسطى…)",
          ],
        ],
      },
      {
        type: "table",
        caption: "voseo الأرجنتيني في المضارع والأمر",
        headers: ["المصدر", "tú", "vos", "الأمر (vos)"],
        rows: [
          ["hablar", "hablas", "hablás", "hablá"],
          ["tener", "tienes", "tenés", "tené"],
          ["vivir", "vives", "vivís", "viví"],
          ["ser", "eres", "sos", "sé"],
          ["venir", "vienes", "venís", "vení"],
          ["poder", "puedes", "podés", "—"],
        ],
      },
      {
        type: "callout",
        tone: "warn",
        title: "كلمات تتغيّر دلالتها",
        text: "الفعل coger عادي في إسبانيا (أخذ / ركب) لكنه بذيء في المكسيك والأرجنتين وبلدان أخرى؛ استعمل tomar أو agarrar هناك. و «guagua» حافلة في الكناري وكوبا، لكنها رضيع في تشيلي. و «tortilla» عجّة بالبطاطس في إسبانيا ورقاقة ذرة في المكسيك.",
      },
      {
        type: "callout",
        tone: "tip",
        title: "أيّ لهجة تتعلم؟",
        text: "لا توجد إسبانية «أصح» من غيرها. اختر نموذجًا واحدًا للكلام (هنا إسبانية إسبانيا) وافهم البقية. الخطأ هو الخلط داخل الجملة: vosotros + سيسيو + vos معًا.",
      },
    ],
    examples: [
      {
        es: "¿Vos sabés dónde queda la estación? (Argentina)",
        ar: "هل تعرف أين تقع المحطة؟ (أرجنتيني: vos sabés)",
      },
      {
        es: "¿Ustedes van a venir a la fiesta? (México)",
        ar: "هل ستأتون إلى الحفل؟ (ustedes لجماعة الأصدقاء)",
      },
      { es: "¿Vosotros vais a venir a la fiesta? (España)", ar: "هل ستأتون إلى الحفل؟ (إسبانيا)" },
      { es: "Voy a coger el metro. (España)", ar: "سأركب المترو. (عادي في إسبانيا)" },
      { es: "Voy a tomar el subte. (Argentina)", ar: "سأركب المترو. (subte في بوينس آيرس)" },
      { es: "Me compré un carro nuevo. (Colombia, México)", ar: "اشتريت سيارة جديدة." },
      {
        es: "¡Qué padre! (México) / ¡Qué guay! (España) / ¡Qué bárbaro! (Argentina)",
        ar: "يا للروعة! بثلاث لهجات.",
      },
    ],
    mistakes: [
      {
        wrong: "Usar «coger» en México o Argentina.",
        right: "Usar «tomar» o «agarrar»: Tomo el bus.",
        why: "coger كلمة بذيئة في معظم أمريكا اللاتينية.",
      },
      {
        wrong: "Vosotros tienen.",
        right: "Vosotros tenéis. / Ustedes tienen.",
        why: "لا تخلط الضمير بتصريف ضمير آخر.",
      },
      {
        wrong: "Vos tienes.",
        right: "Vos tenés.",
        why: "vos له تصريفه الخاص في المضارع.",
      },
      {
        wrong: "Pensar que el seseo es un error.",
        right: "El seseo es la norma culta en América y Canarias.",
        why: "كل النطقين معياري في منطقته.",
      },
    ],
    exercises: [
      {
        title: "حوّل إلى إسبانية إسبانيا",
        items: [
          { q: "Manejé el carro hasta el departamento.", a: "Conduje el coche hasta el piso." },
          {
            q: "¿Ustedes quieren jugo de durazno? (entre amigos)",
            a: "¿Vosotros queréis zumo de melocotón?",
          },
          { q: "Se me rompió el celular.", a: "Se me rompió el móvil." },
          { q: "Vos sos de Rosario, ¿no?", a: "Tú eres de Rosario, ¿no?" },
        ],
      },
      {
        title: "صرّف مع vos",
        items: [
          { q: "vos (querer)", a: "querés" },
          { q: "vos (decir)", a: "decís" },
          { q: "vos (comer)", a: "comés" },
          { q: "vos (ser)", a: "sos" },
          { q: "الأمر: vos (venir)", a: "vení" },
        ],
      },
    ],
    summary: [
      "distinción في إسبانيا، seseo في أمريكا والكناري.",
      "yeísmo في كل مكان تقريبًا؛ الشين في لا بلاتا.",
      "ustedes = vosotros في أمريكا.",
      "vos: tenés، sos، vení.",
      "coger ممنوعة في معظم أمريكا؛ تعلّم نموذجًا وافهم البقية.",
    ],
  },
  {
    id: "refranes",
    level: "C2",
    es: "Refranes y frases hechas",
    title: "الأمثال الشعبية والعبارات الجاهزة",
    lede: "تفهم أشهر الأمثال الإسبانية وتعرف مقابلها العربي، وتعرف كيف يقتطع الإسبان المثل ويكتفون بنصفه.",
    objectives: [
      "تفهم 24 مثلًا شائعًا ومتى يُقال كلٌّ منها.",
      "تجد المقابل العربي أو المغربي الأقرب.",
      "تفهم المثل المبتور: «A quien madruga…».",
      "تستعمل مثلًا واحدًا في مكانه دون تكلّف.",
    ],
    vocab: [
      {
        title: "أمثال الحكمة والصبر",
        rows: [
          ["Más vale tarde que nunca.", "أن تأتي متأخرًا خير من ألّا تأتي"],
          ["A quien madruga, Dios le ayuda.", "البركة في البكور"],
          ["No hay mal que por bien no venga.", "ربّ ضارة نافعة"],
          ["Poco a poco se va lejos.", "خطوة بعد خطوة تبلغ البعيد"],
          ["Del dicho al hecho hay mucho trecho.", "بين القول والفعل مسافة طويلة"],
          ["Quien mucho abarca, poco aprieta.", "من طلب الكل فاته الكل"],
          ["Más vale prevenir que curar.", "الوقاية خير من العلاج"],
          ["No por mucho madrugar amanece más temprano.", "لكل شيء أوانه، والعجلة لا تقدّم الوقت"],
          ["Al mal tiempo, buena cara.", "واجه الشدّة بالابتسامة"],
          ["Cada maestrillo tiene su librillo.", "لكل شيخ طريقته"],
          ["Querer es poder.", "من جدّ وجد / حيث توجد الإرادة يوجد الطريق"],
          ["El tiempo lo cura todo.", "الوقت كفيل بكل شيء"],
        ],
      },
      {
        title: "أمثال الناس والكلام",
        rows: [
          ["Dime con quién andas y te diré quién eres.", "قل لي من تصاحب أقل لك من أنت"],
          ["En boca cerrada no entran moscas.", "إذا كان الكلام من فضة فالسكوت من ذهب"],
          ["Más vale pájaro en mano que ciento volando.", "عصفور في اليد خير من عشرة على الشجرة"],
          ["Ojos que no ven, corazón que no siente.", "البعيد عن العين بعيد عن القلب"],
          ["A caballo regalado no le mires el diente.", "لا تنظر في عيب الهدية"],
          ["Perro ladrador, poco mordedor.", "الكلب الذي ينبح لا يعضّ"],
          ["Camarón que se duerme se lo lleva la corriente.", "من نام فاته القطار / من غفل خسر"],
          ["Cría cuervos y te sacarán los ojos.", "اتّقِ شرّ من أحسنت إليه"],
          [
            "Donde fueres, haz lo que vieres.",
            "إذا دخلت بلدًا فافعل كما يفعل أهله",
            "fueres و vieres: futuro de subjuntivo قديم",
          ],
          ["No es oro todo lo que reluce.", "ما كل ما يلمع ذهبًا"],
          ["Agua pasada no mueve molino.", "ما فات مات"],
          ["Cuando el río suena, agua lleva.", "لا دخان بلا نار"],
        ],
      },
    ],
    grammar: [
      { type: "h", text: "بنية المثل الإسباني" },
      {
        type: "list",
        items: [
          "الإيجاز والإيقاع: Perro ladrador, poco mordedor. (لا فعل)",
          "القافية: Quien mucho abarca, poco aprieta.",
          "quien + فعل = «من…»: Quien calla, otorga. (السكوت علامة الرضا)",
          "más vale… que… = «خير من»: Más vale solo que mal acompañado.",
          "صيغ قديمة: fueres، vieres (futuro de subjuntivo لم يعد يُستعمل إلا في الأمثال والقانون).",
        ],
      },
      {
        type: "callout",
        tone: "tip",
        title: "المثل المبتور",
        text: "يكتفي الإسبان بالنصف الأول، والسامع يكمل: «Ya sabes, a quien madruga…» أو «Bueno, no hay mal que por bien no venga». إذا سمعت جملة ناقصة غريبة، فقد تكون مثلًا.",
      },
      {
        type: "table",
        caption: "متى تقول ماذا",
        headers: ["الموقف", "المثل"],
        rows: [
          ["صديق وصل متأخرًا جدًّا", "Más vale tarde que nunca."],
          ["خسارة تحولت إلى فرصة", "No hay mal que por bien no venga."],
          ["وعود كثيرة بلا تنفيذ", "Del dicho al hecho hay mucho trecho."],
          ["شخص يهدّد كثيرًا ولا يفعل", "Perro ladrador, poco mordedor."],
          ["إشاعة تتكرر", "Cuando el río suena, agua lleva."],
          ["الندم على ما فات", "Agua pasada no mueve molino."],
        ],
      },
      {
        type: "callout",
        tone: "warn",
        title: "لا تبالغ",
        text: "المثل في المكان المناسب يدل على إتقان C2، لكن ثلاثة أمثال في دقيقة تجعل كلامك مصطنعًا. وفي الكتابة الرسمية تجنّبها إلا في مقال رأي.",
      },
    ],
    examples: [
      {
        es: "Perdí el tren, pero conocí a mi mujer en el siguiente: no hay mal que por bien no venga.",
        ar: "فاتني القطار، لكنني تعرّفت على زوجتي في القطار التالي: ربّ ضارة نافعة.",
      },
      {
        es: "—Llegas una hora tarde. —Bueno, más vale tarde que nunca.",
        ar: "—تأخرت ساعة. —حسنًا، أن تأتي متأخرًا خير من ألّا تأتي.",
      },
      {
        es: "No digas nada en la reunión; en boca cerrada no entran moscas.",
        ar: "لا تقل شيئًا في الاجتماع؛ السكوت من ذهب.",
      },
      {
        es: "Acepta la oferta: más vale pájaro en mano que ciento volando.",
        ar: "اقبل العرض: عصفور في اليد خير من عشرة على الشجرة.",
      },
      {
        es: "Prometió mucho en campaña, pero del dicho al hecho hay mucho trecho.",
        ar: "وعد كثيرًا في الحملة، لكن بين القول والفعل مسافة طويلة.",
      },
      {
        es: "Ya no te preocupes por eso: agua pasada no mueve molino.",
        ar: "لا تقلق بشأن ذلك بعد الآن: ما فات مات.",
      },
    ],
    mistakes: [
      {
        wrong: "A quien se levanta temprano, Dios le ayuda.",
        right: "A quien madruga, Dios le ayuda.",
        why: "المثل ثابت اللفظ؛ لا تغيّر كلماته.",
      },
      {
        wrong: "Más vale un pájaro en la mano que cien volando.",
        right: "Más vale pájaro en mano que ciento volando.",
        why: "الصيغة التقليدية بلا أدوات تعريف و ciento.",
      },
      {
        wrong: "Donde fueras, haz lo que vieras.",
        right: "Donde fueres, haz lo que vieres.",
        why: "الصيغة القديمة futuro de subjuntivo محفوظة في المثل.",
      },
      {
        wrong: "Usar un refrán en una carta de reclamación.",
        right: "Reservarlo para la conversación o un artículo de opinión.",
        why: "مستوى المثل غير مناسب للرسائل الرسمية.",
      },
    ],
    exercises: [
      {
        title: "أكمل المثل",
        items: [
          { q: "Dime con quién andas…", a: "…y te diré quién eres." },
          { q: "No es oro…", a: "…todo lo que reluce." },
          { q: "Ojos que no ven…", a: "…corazón que no siente." },
          { q: "Camarón que se duerme…", a: "…se lo lleva la corriente." },
          { q: "Cuando el río suena…", a: "…agua lleva." },
          { q: "Quien mucho abarca…", a: "…poco aprieta." },
        ],
      },
      {
        title: "ما المثل المناسب؟",
        items: [
          {
            q: "Tu amigo hace diez cosas a la vez y no termina ninguna.",
            a: "Quien mucho abarca, poco aprieta.",
          },
          {
            q: "Te regalan un móvil usado y te quejas del color.",
            a: "A caballo regalado no le mires el diente.",
          },
          {
            q: "Alguien parece rico y feliz, pero tiene muchas deudas.",
            a: "No es oro todo lo que reluce.",
          },
          {
            q: "Vives en Japón y te quitas los zapatos en casa ajena.",
            a: "Donde fueres, haz lo que vieres.",
          },
        ],
      },
    ],
    summary: [
      "الأمثال ثابتة اللفظ: احفظها كما هي.",
      "quien + فعل، más vale… que…",
      "النصف الأول يكفي: «A quien madruga…».",
      "fueres / vieres صيغ قديمة محفوظة.",
      "مثل واحد في مكانه أفضل من عشرة.",
    ],
  },
  {
    id: "precision",
    level: "C2",
    es: "Precisión léxica y gramatical",
    title: "الدقة في المفردات والقواعد",
    lede: "تتجنب الأخطاء التي يقع فيها حتى الناطقون: الكلمات المتشابهة، و porque / porqué / por qué، و sino / si no، و dequeísmo، و leísmo، وتستبدل الأفعال العامة بأفعال دقيقة.",
    objectives: [
      "تميّز الكلمات المتشابهة: actitud / aptitud، infligir / infringir…",
      "تكتب porque و porqué و por qué و por que في مكانها.",
      "تتجنب dequeísmo و queísmo.",
      "تستبدل hacer و poner و decir و tener بأفعال دقيقة.",
    ],
    vocab: [
      {
        title: "كلمات متشابهة (parónimos)",
        rows: [
          ["actitud / aptitud", "موقف وسلوك / قدرة وكفاءة"],
          ["infligir / infringir", "أنزل (عقابًا) / خالف (قانونًا)"],
          ["prever / proveer", "توقّع / زوّد"],
          ["absorber / absolver", "امتصّ / برّأ"],
          ["especia / especie", "التوابل / النوع"],
          ["perjuicio / prejuicio", "ضرر / حكم مسبق"],
          ["eminente / inminente", "بارز / وشيك"],
          ["sesión / sección / cesión", "جلسة / قسم / تنازل"],
          ["adoptar / adaptar", "تبنّى / كيّف"],
          ["efecto / afecto", "أثر / مودّة"],
          ["hecho / echo", "حدث، مصنوع (hacer) / أرمي (echar)"],
          ["haber / a ver", "فعل مساعد / «لنرَ»"],
          ["hay / ahí / ay", "يوجد / هناك / آه"],
          ["sino / si no", "بل / إن لم"],
        ],
      },
      {
        title: "الفعل الدقيق بدل العام",
        rows: [
          ["hacer una casa → construir", "بنى"],
          ["hacer un informe → redactar / elaborar", "حرّر / أعدّ"],
          ["hacer un crimen → cometer", "ارتكب"],
          ["poner un negocio → montar / abrir", "أسّس"],
          ["poner una ley → promulgar / aprobar", "سنّ قانونًا"],
          ["decir un secreto → revelar", "أفشى"],
          ["decir un poema → recitar", "ألقى"],
          ["tener un cargo → ocupar / desempeñar", "شغل منصبًا"],
          ["tener una enfermedad → padecer", "عانى من مرض"],
          ["dar un premio → otorgar / conceder", "منح"],
          ["ver un problema → detectar / advertir", "رصد / لاحظ"],
          ["echar a alguien del trabajo → despedir", "فصل من العمل"],
        ],
      },
    ],
    grammar: [
      { type: "h", text: "porque، porqué، por qué، por que" },
      {
        type: "table",
        headers: ["الشكل", "الوظيفة", "مثال"],
        rows: [
          ["por qué", "سؤال مباشر أو غير مباشر", "¿Por qué lloras? No sé por qué lloras."],
          ["porque", "جواب، سبب", "Lloro porque estoy triste."],
          ["porqué", "اسم = السبب (مع أداة تعريف)", "No entiendo el porqué de su decisión."],
          [
            "por que",
            "حرف جر + que الموصولة أو المصدرية",
            "Esa es la razón por (la) que vine. Se decidió por que viajáramos.",
          ],
        ],
      },
      { type: "h", text: "sino / si no" },
      {
        type: "examples",
        items: [
          { es: "No quiero té, sino café.", ar: "sino = بل (تصحيح بعد نفي)." },
          { es: "Si no vienes, me enfado.", ar: "si no = إن لم (شرط منفي)." },
        ],
      },
      { type: "h", text: "dequeísmo و queísmo" },
      {
        type: "table",
        headers: ["الخطأ", "الصواب", "القاعدة"],
        rows: [
          [
            "Pienso de que tienes razón. (dequeísmo)",
            "Pienso que tienes razón.",
            "pensar algo: لا de",
          ],
          ["Me dijo de que vendría.", "Me dijo que vendría.", "decir algo: لا de"],
          [
            "Me alegro que vengas. (queísmo)",
            "Me alegro de que vengas.",
            "alegrarse de algo: لا تحذف de",
          ],
          ["Estoy seguro que…", "Estoy seguro de que…", "estar seguro de algo"],
          ["Me acuerdo que…", "Me acuerdo de que…", "acordarse de algo"],
        ],
      },
      {
        type: "callout",
        tone: "rule",
        title: "الاختبار السريع",
        text: "استبدل الجملة بـ «eso». إذا قلت Pienso eso (لا de eso) فلا de. وإذا قلت Me alegro de eso، فاحتفظ بـ de: Me alegro de que…",
      },
      { type: "h", text: "leísmo و laísmo" },
      {
        type: "p",
        text: "المعيار: lo / la للمفعول المباشر و le للمفعول غير المباشر. يُقبل le بدل lo للمذكر العاقل المفرد (Le vi ayer = vi a Juan) وهو شائع في إسبانيا. أما laísmo (La dije que viniera بدل Le dije) فخطأ معياري رغم انتشاره في مدريد.",
      },
      {
        type: "callout",
        tone: "tip",
        title: "deber و deber de مرة أخرى",
        text: "في الكتابة الدقيقة: Debes llegar a las ocho (واجب)، و Debe de ser tarde (احتمال). خلطهما شائع، لكن مصحّحي DELE C2 ينتبهون له.",
      },
    ],
    examples: [
      {
        es: "Tiene aptitudes para la música, pero su actitud deja mucho que desear.",
        ar: "لديه قدرات موسيقية، لكن سلوكه يترك الكثير مما يُرغب فيه.",
      },
      {
        es: "Infringió las normas y le infligieron una dura sanción.",
        ar: "خالف القواعد فأنزلوا به عقوبة شديدة.",
      },
      { es: "El juez lo absolvió por falta de pruebas.", ar: "برّأه القاضي لعدم كفاية الأدلة." },
      { es: "Nadie entendió el porqué de su dimisión.", ar: "لم يفهم أحد سبب استقالته." },
      {
        es: "A ver si hay alguien ahí. ¡Ay, qué susto!",
        ar: "لنرَ هل يوجد أحد هناك. آه، يا للفزع!",
      },
      { es: "Padece una enfermedad crónica desde hace años.", ar: "يعاني من مرض مزمن منذ سنوات." },
      { es: "Estoy seguro de que lo conseguirás.", ar: "أنا متأكد من أنك ستنجح." },
      {
        es: "El comité redactó un informe y lo remitió al ministerio.",
        ar: "حرّرت اللجنة تقريرًا وأرسلته إلى الوزارة.",
      },
    ],
    mistakes: [
      {
        wrong: "Creo de que es tarde.",
        right: "Creo que es tarde.",
        why: "dequeísmo: creer algo، لا creer de algo.",
      },
      {
        wrong: "No se porque lo hizo.",
        right: "No sé por qué lo hizo.",
        why: "سؤال غير مباشر ← por qué، و sé (أعرف) بنبرة تمييزًا لها عن se.",
      },
      {
        wrong: "Haber si vienes mañana.",
        right: "A ver si vienes mañana.",
        why: "a ver = لنرَ؛ haber فعل مساعد.",
      },
      {
        wrong: "Hecho de menos a mi familia.",
        right: "Echo de menos a mi familia.",
        why: "echar de menos بلا h؛ hecho من hacer.",
      },
      {
        wrong: "La dije que viniera.",
        right: "Le dije que viniera.",
        why: "laísmo: المفعول غير المباشر le للمذكر والمؤنث.",
      },
    ],
    exercises: [
      {
        title: "اختر الكلمة الصحيحة",
        items: [
          { q: "Tiene una ___ muy positiva ante los problemas. (actitud / aptitud)", a: "actitud" },
          {
            q: "El conductor ___ el código de circulación. (infligió / infringió)",
            a: "infringió",
          },
          { q: "No es por el dinero, ___ por el principio. (sino / si no)", a: "sino" },
          { q: "___ estudias, no aprobarás. (Sino / Si no)", a: "Si no" },
          { q: "Explícame el ___ de tu decisión. (porqué / por qué)", a: "porqué" },
          { q: "¿___ no viniste? (Porque / Por qué)", a: "Por qué" },
          { q: "___ muchas personas ___. (Hay / Ahí)", a: "Hay … ahí" },
        ],
      },
      {
        title: "صحّح الخطأ",
        items: [
          { q: "Me di cuenta que era tarde.", a: "Me di cuenta de que era tarde." },
          { q: "Opino de que deberíamos irnos.", a: "Opino que deberíamos irnos." },
          { q: "Hicieron un crimen terrible.", a: "Cometieron un crimen terrible." },
          { q: "Tiene el cargo de ministra.", a: "Ocupa / desempeña el cargo de ministra." },
          { q: "La regalé un libro a mi hermana.", a: "Le regalé un libro a mi hermana." },
        ],
      },
    ],
    summary: [
      "actitud ≠ aptitud، infligir ≠ infringir، prever ≠ proveer.",
      "por qué سؤال، porque جواب، el porqué اسم.",
      "اختبار «eso» ضد dequeísmo و queísmo.",
      "le للمفعول غير المباشر؛ laísmo خطأ.",
      "construir، redactar، cometer، padecer، desempeñar بدل الأفعال العامة.",
    ],
  },
];
