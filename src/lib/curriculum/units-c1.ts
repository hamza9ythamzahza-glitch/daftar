import type { Unit } from "./types";

export const unitsC1: Unit[] = [
  {
    id: "registro",
    level: "C1",
    es: "Registro: formal, neutro y coloquial",
    title: "مستويات اللغة: الرسمي والمحايد والعامي",
    lede: "تختار الكلمة المناسبة للمقام: في رسالة إلى إدارة، وفي اجتماع عمل، وفي حديث مع أصدقاء، وتتعرّف على علامات الكلام العامي الإسباني.",
    objectives: [
      "تميّز ثلاثة مستويات: culto / estándar / coloquial.",
      "تستبدل الأفعال العامة بمرادفات رسمية.",
      "تستعمل usted وصيغ التلطيف (cortesía) بدقة.",
      "تفهم أشيع الكلمات العامية في إسبانيا دون أن تبالغ في استعمالها.",
    ],
    vocab: [
      {
        title: "عادي ← رسمي",
        rows: [
          ["empezar → iniciar / dar comienzo a", "بدأ ← استهلّ"],
          ["terminar → finalizar / concluir", "أنهى ← اختتم"],
          ["decir → manifestar / señalar / afirmar", "قال ← صرّح / أشار / أكّد"],
          ["dar → otorgar / conceder", "أعطى ← منح"],
          ["pedir → solicitar", "طلب ← التمس"],
          ["poner → colocar / establecer", "وضع ← أرسى"],
          ["tener → disponer de / contar con", "يملك ← يتوفّر على"],
          ["hacer → realizar / llevar a cabo / efectuar", "فعل ← أنجز / نفّذ"],
          ["ver → observar / constatar", "رأى ← لاحظ / تحقّق من"],
          ["arreglar → subsanar / solucionar", "أصلح ← تدارك"],
          ["mandar → remitir / enviar", "بعث ← أرسل"],
          ["por eso → por ello / en consecuencia", "لذلك ← وبناءً عليه"],
          ["también → asimismo", "أيضًا ← كذلك"],
          ["ahora → en la actualidad", "الآن ← في الوقت الراهن"],
        ],
      },
      {
        title: "عامي إسباني شائع",
        rows: [
          ["guay", "رائع", "عامي"],
          ["tío / tía", "يا صاحبي (نداء بين الأصدقاء)", "عامي"],
          ["currar / el curro", "يشتغل / الشغل", "عامي"],
          ["la pasta", "الفلوس", "عامي"],
          ["molar", "يعجب: Me mola.", "عامي"],
          ["flipar", "اندهش جدًّا", "عامي"],
          ["estar de buen rollo", "مزاج طيّب وجوّ مريح", "عامي"],
          ["ir de culo", "مضغوط جدًّا", "عامي فظّ قليلًا"],
          ["una pasada", "شيء مذهل", "عامي"],
          ["el chaval / la chavala", "الشاب / الشابة", "عامي"],
          ["vale", "حسنًا", "محايد"],
          ["¡Venga!", "هيّا / حسنًا إذن", "محايد"],
        ],
      },
    ],
    grammar: [
      { type: "h", text: "ثلاثة مستويات للجملة نفسها" },
      {
        type: "table",
        headers: ["المستوى", "الجملة"],
        rows: [
          ["رسمي (culto)", "Le ruego que me remita la documentación a la mayor brevedad."],
          ["محايد (estándar)", "¿Me puede enviar los documentos lo antes posible?"],
          ["عامي (coloquial)", "Oye, mándame los papeles cuanto antes, ¿vale?"],
        ],
      },
      { type: "h", text: "أدوات التلطيف (cortesía)" },
      {
        type: "list",
        items: [
          "الشرطي بدل الحاضر: ¿Podría…? بدل ¿Puede…?",
          "imperfecto المهذب: Quería pedirle un favor. (حاضر في المعنى)",
          "quisiera: Quisiera solicitar información.",
          "السؤال بدل الأمر: ¿Le importaría cerrar la ventana?",
          "التخفيف: un momentito، un poquito، si no es molestia.",
          "الصيغة غير الشخصية بدل اللوم المباشر: Se ha producido un error. بدل Usted se ha equivocado.",
        ],
      },
      {
        type: "callout",
        tone: "tip",
        title: "tú أم usted في إسبانيا",
        text: "إسبانيا تستعمل tú أكثر من المغرب وأمريكا اللاتينية، حتى مع زملاء العمل والأساتذة أحيانًا. ابدأ بـ usted مع كبار السن والإدارة والعملاء، وانتقل إلى tú إذا قال لك المخاطب: Puedes tutearme.",
      },
      { type: "h", text: "علامات اللغة الرسمية المكتوبة" },
      {
        type: "table",
        headers: ["الظاهرة", "مثال"],
        rows: [
          [
            "التسمية بالمصدر (nominalización)",
            "Tras la aprobación del presupuesto… بدل Cuando aprobaron el presupuesto…",
          ],
          ["المبني للمجهول وغير الشخصي", "Se informa a los usuarios de que…"],
          ["الأفعال الدقيقة", "llevar a cabo, efectuar, constatar"],
          ["أدوات الربط الرسمية", "no obstante, por consiguiente, en lo que respecta a"],
          ["جمل أطول بأدوات الصلة", "el cual, la cual, cuyo, cuya"],
        ],
      },
      {
        type: "callout",
        tone: "warn",
        title: "لا تخلط المستويات",
        text: "جملة رسمية تنتهي بـ «tío» أو رسالة إلى البلدية فيها «guay» تبدو مضحكة. والإفراط في الرسمي مع الأصدقاء يبدو باردًا. المستوى المحايد آمن في معظم المواقف.",
      },
    ],
    examples: [
      {
        es: "Le escribo con el fin de solicitar una prórroga del plazo.",
        ar: "أكتب إليكم بغرض التماس تمديد الأجل.",
      },
      {
        es: "La reunión dará comienzo a las diez en punto.",
        ar: "سيبدأ الاجتماع في العاشرة تمامًا.",
      },
      {
        es: "La empresa cuenta con más de doscientos empleados.",
        ar: "تتوفّر الشركة على أكثر من مئتي موظف.",
      },
      { es: "¿Le importaría repetir su número de expediente?", ar: "هل تمانع في إعادة رقم ملفك؟" },
      {
        es: "Quería preguntarte si te viene bien quedar el jueves.",
        ar: "كنت أريد أن أسألك هل يناسبك أن نلتقي يوم الخميس.",
      },
      {
        es: "¡Qué pasada de concierto, tío! Me ha molado un montón.",
        ar: "يا له من حفل مذهل يا صاحبي! أعجبني كثيرًا. (عامي)",
      },
      {
        es: "Esta semana voy de culo con el curro.",
        ar: "هذا الأسبوع أنا مضغوط جدًّا بالشغل. (عامي)",
      },
    ],
    mistakes: [
      {
        wrong: "Estimado señor director: ¿Qué tal? Le mando los papeles, vale?",
        right: "Estimado señor director: Le remito adjunta la documentación solicitada.",
        why: "خلط بين الرسمي والعامي في رسالة إدارية.",
      },
      {
        wrong: "¿Me puedes dar tu pasaporte? (لموظف استقبال مع عميل)",
        right: "¿Me permite su pasaporte, por favor?",
        why: "مع العملاء: usted وصيغة مهذبة.",
      },
      {
        wrong: "Realizar una pregunta.",
        right: "Hacer / plantear / formular una pregunta.",
        why: "realizar ليست مرادفًا لكل hacer؛ التلازم الصحيح: formular una pregunta.",
      },
      {
        wrong: "Le informo que…",
        right: "Le informo de que…",
        why: "informar a alguien de algo: لا تحذف de في الرسمي (حذفها شائع لكنه يُعدّ خطأ معياريًّا في إسبانيا).",
      },
    ],
    dialogue: {
      title: "الموقف نفسه بمستويين",
      lines: [
        {
          who: "Recepcionista",
          es: "Buenos días. ¿En qué puedo ayudarle?",
          ar: "صباح الخير. كيف أستطيع مساعدتك؟",
        },
        {
          who: "Cliente",
          es: "Buenos días. Quería solicitar información sobre el curso de traducción.",
          ar: "صباح الخير. كنت أودّ الاستفسار عن دورة الترجمة.",
        },
        {
          who: "Recepcionista",
          es: "Por supuesto. ¿Sería tan amable de rellenar este formulario?",
          ar: "بالطبع. هل تتفضل بملء هذه الاستمارة؟",
        },
        { who: "Amiga", es: "¡Hola, tía! ¿Qué tal el curro?", ar: "أهلًا يا صديقتي! كيف الشغل؟" },
        {
          who: "Cliente",
          es: "Bien, pero voy fatal de tiempo. Oye, ¿quedamos el finde?",
          ar: "بخير، لكن وقتي ضيق جدًّا. اسمعي، هل نلتقي في عطلة الأسبوع؟",
        },
      ],
    },
    exercises: [
      {
        title: "حوّل إلى المستوى الرسمي",
        items: [
          { q: "Te mando el informe.", a: "Le remito el informe." },
          { q: "Queremos pedir una beca.", a: "Desearíamos solicitar una beca." },
          {
            q: "Vamos a empezar la reunión.",
            a: "Vamos a dar comienzo a la reunión. / Se inicia la reunión.",
          },
          { q: "El hotel tiene piscina.", a: "El hotel dispone de piscina / cuenta con piscina." },
          {
            q: "Por eso, no podemos aceptar.",
            a: "Por ello / En consecuencia, no podemos aceptar.",
          },
        ],
      },
      {
        title: "ما المستوى؟ (رسمي / محايد / عامي)",
        items: [
          { q: "Me mola mogollón tu chaqueta.", a: "عامي" },
          { q: "Se ruega a los señores pasajeros que permanezcan sentados.", a: "رسمي" },
          { q: "¿Puedes cerrar la ventana, por favor?", a: "محايد" },
          { q: "Ha sido una pasada.", a: "عامي" },
          { q: "Le agradecería que me confirmara la cita.", a: "رسمي" },
        ],
      },
    ],
    summary: [
      "رسمي: solicitar, remitir, disponer de, llevar a cabo.",
      "التلطيف: ¿Podría…?، Quería…، ¿Le importaría…?",
      "التسمية بالمصدر والمبني للمجهول من علامات الكتابة الرسمية.",
      "العامي (guay, curro, molar) للأصدقاء فقط.",
      "المستوى المحايد آمن عند الشك.",
    ],
  },
  {
    id: "perifrasis",
    level: "C1",
    es: "Matices: perífrasis y verbos de cambio",
    title: "الفروق الدقيقة: الأفعال المساعدة وأفعال التحوّل",
    lede: "تعبّر عن المراحل والتكرار والاستمرار بالأفعال المساعدة (perífrasis)، وتختار الفعل المناسب لمعنى «صار» من بين ستة أفعال.",
    objectives: [
      "تستعمل llevar + gerundio و seguir + gerundio و volver a + infinitivo.",
      "تفرّق بين dejar de و acabar de و ponerse a و echarse a.",
      "تختار بين ponerse و volverse و hacerse و quedarse و convertirse en و llegar a ser.",
      "تعبّر عن الاحتمال: deber de + infinitivo، tener que + infinitivo.",
    ],
    vocab: [
      {
        title: "الأفعال المساعدة",
        rows: [
          ["empezar a / ponerse a + inf.", "بدأ / شرع في"],
          ["echarse a + inf.", "انفجر (ضحكًا / بكاءً)", "echarse a reír / llorar"],
          ["acabar de + inf.", "فعل للتوّ"],
          ["dejar de + inf.", "توقّف عن"],
          ["volver a + inf.", "عاد إلى (فعل مرة أخرى)"],
          ["estar a punto de + inf.", "كان على وشك"],
          ["llegar a + inf.", "وصل إلى حد أن"],
          ["llevar + gerundio", "قضى مدة وهو يفعل"],
          ["seguir / continuar + gerundio", "ما زال يفعل"],
          ["ir + gerundio", "يفعل شيئًا فشيئًا"],
          ["andar + gerundio", "يقضي وقته في (غالبًا بنبرة سلبية)"],
          ["acabar + gerundio", "انتهى به الأمر إلى"],
          ["tener + participio", "أتمّ (مع التركيز على النتيجة)", "Tengo hechos los deberes."],
          ["deber de + inf.", "لا بدّ أنه (احتمال)"],
        ],
      },
      {
        title: "أفعال التحوّل",
        rows: [
          ["ponerse + صفة", "صار (تغيّر مؤقت في الحالة أو المزاج)"],
          ["volverse + صفة", "صار (تغيّر في الطبع، غالبًا سلبي ومفاجئ)"],
          ["hacerse + اسم / صفة", "صار (بجهد أو اختيار)"],
          ["quedarse + صفة", "بقي / صار (نتيجة حدث)"],
          ["convertirse en + اسم", "تحوّل إلى"],
          ["llegar a ser + اسم", "أصبح (بعد مسار طويل)"],
          ["ponerse rojo", "احمرّ وجهه"],
          ["quedarse embarazada", "حملت"],
          ["quedarse viudo", "ترمّل"],
          ["hacerse rico", "اغتنى"],
          ["volverse loco", "جُنّ"],
        ],
      },
    ],
    grammar: [
      { type: "h", text: "المراحل والمدة" },
      {
        type: "table",
        headers: ["المعنى", "الصيغة", "مثال"],
        rows: [
          ["المدة حتى الآن", "llevar + مدة + gerundio", "Llevo tres años estudiando español."],
          ["المدة في النفي", "llevar + مدة + sin + inf.", "Llevo dos días sin dormir."],
          ["الاستمرار", "seguir + gerundio", "¿Sigues viviendo en Rabat?"],
          ["التدرّج", "ir + gerundio", "Poco a poco voy entendiendo más."],
          ["التكرار", "volver a + inf.", "No vuelvas a hacerlo."],
          ["الانقطاع", "dejar de + inf.", "He dejado de fumar."],
          ["القرب الزمني", "acabar de + inf.", "Acabo de llegar."],
          ["البداية المفاجئة", "echarse a / romper a + inf.", "Se echó a llorar."],
        ],
      },
      {
        type: "callout",
        tone: "rule",
        title: "deber و deber de",
        text: "deber + مصدر = الواجب: Debes estudiar. و deber de + مصدر = الاحتمال: Debe de tener unos cuarenta años (لا بد أن عمره نحو أربعين). في الكلام يخلط الناس بينهما، لكن في الكتابة حافظ على الفرق.",
      },
      { type: "h", text: "أيّ فعل لمعنى «صار»؟" },
      {
        type: "table",
        headers: ["الفعل", "نوع التحوّل", "مثال"],
        rows: [
          ["ponerse", "مؤقت، في الحالة أو الشعور أو المظهر", "Se puso nervioso. Se puso rojo."],
          [
            "volverse",
            "عميق في الطبع، غالبًا غير إرادي",
            "Desde que es famoso, se ha vuelto muy arrogante.",
          ],
          [
            "hacerse",
            "بإرادة أو جهد، أو مهنة أو دين أو فكر",
            "Se hizo abogado. Se hizo vegetariano.",
          ],
          ["quedarse", "نتيجة حدث، غالبًا خسارة", "Se quedó sordo. Me quedé sin palabras."],
          ["convertirse en", "تحوّل جذري، يتبعه اسم", "El pueblo se convirtió en una ciudad."],
          ["llegar a ser", "إنجاز بعد مسار طويل", "Llegó a ser ministra."],
        ],
      },
      {
        type: "callout",
        tone: "tip",
        title: "مقابل عربي",
        text: "كلها تُترجم بـ «صار / أصبح»، لذا احفظ كل فعل مع صفاته الشائعة: ponerse triste/contento/enfermo، volverse loco/desconfiado، hacerse mayor/famoso، quedarse solo/ciego/tranquilo.",
      },
    ],
    examples: [
      { es: "Llevo media hora esperándote.", ar: "أنتظرك منذ نصف ساعة." },
      { es: "Cuando le dieron la noticia, se echó a reír.", ar: "حين أخبروه بالخبر انفجر ضاحكًا." },
      {
        es: "Estábamos a punto de salir cuando empezó a granizar.",
        ar: "كنا على وشك الخروج حين بدأ البَرَد يتساقط.",
      },
      { es: "Anda diciendo que va a dejar el trabajo.", ar: "يتجوّل قائلًا إنه سيترك العمل." },
      {
        es: "Después de muchos fracasos, acabó montando su propia empresa.",
        ar: "بعد إخفاقات كثيرة، انتهى به الأمر إلى تأسيس شركته الخاصة.",
      },
      { es: "Se quedó sin trabajo y se volvió muy desconfiado.", ar: "فقد عمله وصار شديد الريبة." },
      {
        es: "Con el tiempo, el barrio se ha convertido en una zona de moda.",
        ar: "مع الوقت، تحوّل الحي إلى منطقة رائجة.",
      },
      { es: "No ha venido; debe de estar enfermo.", ar: "لم يأتِ؛ لا بد أنه مريض." },
    ],
    mistakes: [
      {
        wrong: "Estudio español desde tres años.",
        right: "Llevo tres años estudiando español. / Estudio español desde hace tres años.",
        why: "مع المدة: llevar + gerundio أو desde hace.",
      },
      {
        wrong: "Se hizo nervioso.",
        right: "Se puso nervioso.",
        why: "تغيّر مؤقت في الحالة ← ponerse.",
      },
      {
        wrong: "Se convirtió rico.",
        right: "Se hizo rico.",
        why: "convertirse يحتاج en + اسم؛ والغنى بجهد ← hacerse.",
      },
      {
        wrong: "Volví a llamarle otra vez.",
        right: "Volví a llamarle.",
        why: "volver a تعني «مرة أخرى» أصلًا؛ otra vez حشو.",
      },
    ],
    exercises: [
      {
        title: "اختر فعل التحوّل",
        items: [
          { q: "Cuando vio el precio, se ___ pálido.", a: "puso" },
          { q: "Estudió mucho y se ___ médico.", a: "hizo" },
          { q: "Después del accidente, se ___ ciego.", a: "quedó" },
          { q: "El antiguo mercado se ha ___ en un centro cultural.", a: "convertido" },
          { q: "Con la fama se ha ___ insoportable.", a: "vuelto" },
          { q: "Empezó como camarero y ___ a ser director del hotel.", a: "llegó" },
        ],
      },
      {
        title: "أعد الصياغة بفعل مساعد",
        items: [
          { q: "Estudio piano desde hace dos años.", a: "Llevo dos años estudiando piano." },
          { q: "Ya no fuma.", a: "Ha dejado de fumar." },
          { q: "Ha llegado hace un minuto.", a: "Acaba de llegar." },
          { q: "Todavía vive con sus padres.", a: "Sigue viviendo con sus padres." },
          { q: "Probablemente son las once.", a: "Deben de ser las once." },
        ],
      },
    ],
    summary: [
      "llevar + مدة + gerundio = منذ…؛ llevar + sin + inf. في النفي.",
      "volver a, dejar de, acabar de, estar a punto de.",
      "ponerse مؤقت، volverse عميق، hacerse بإرادة، quedarse نتيجة.",
      "convertirse en + اسم؛ llegar a ser بعد مسار.",
      "deber = واجب؛ deber de = احتمال.",
    ],
  },
  {
    id: "modismos",
    level: "C1",
    es: "Expresiones idiomáticas y colocaciones",
    title: "التعابير الاصطلاحية والمتلازمات اللفظية",
    lede: "تفهم التعابير التي لا تُترجم حرفيًّا وتستعملها في مكانها، وتتعلم المتلازمات التي تجعل كلامك طبيعيًّا: tomar una decisión لا hacer una decisión.",
    objectives: [
      "تفهم 25 تعبيرًا اصطلاحيًّا شائعًا في إسبانيا.",
      "تعرف المعنى والمستوى (عامي أو محايد) لكل تعبير.",
      "تستعمل المتلازمات الصحيحة مع tomar و dar و hacer و echar.",
      "تتجنب الترجمة الحرفية من العربية أو الفرنسية.",
    ],
    vocab: [
      {
        title: "تعابير بأجزاء الجسم",
        rows: [
          ["costar un ojo de la cara", "كلّف ثمنًا باهظًا"],
          ["no tener pelos en la lengua", "صريح لا يجامل"],
          ["tomar el pelo a alguien", "سخر من شخص / خدعه مازحًا"],
          ["meter la pata", "ارتكب زلّة / أحرج نفسه"],
          ["echar una mano", "ساعد"],
          ["estar hasta las narices", "سئم تمامًا", "عامي"],
          ["no pegar ojo", "لم يغمض له جفن"],
          ["con el corazón en un puño", "قلبه بين يديه من الخوف"],
          ["hablar por los codos", "ثرثر كثيرًا"],
          ["ser uña y carne", "كانا لا يفترقان"],
          ["tener la mosca detrás de la oreja", "ارتاب في أمر"],
          ["dar la cara", "تحمّل المسؤولية وواجه"],
        ],
      },
      {
        title: "تعابير أخرى",
        rows: [
          ["ser pan comido", "سهل جدًّا"],
          ["estar en las nubes", "شارد الذهن"],
          ["ponerse las pilas", "شدّ حيله ونشط"],
          ["dar la lata", "أزعج وألحّ"],
          ["estar como una cabra", "مجنون قليلًا (بمزاح)"],
          ["no ver tres en un burro", "لا يرى شيئًا تقريبًا"],
          ["llover a cántaros", "أمطرت بغزارة"],
          ["quedarse de piedra", "تجمّد من الدهشة"],
          ["ir al grano", "دخل في صلب الموضوع"],
          ["tirar la toalla", "استسلم"],
          ["estar en el ajo", "كان في قلب الأمر / على علم"],
          ["consultar con la almohada", "أجّل القرار حتى يفكر (نام عليه)"],
          ["a duras penas", "بشقّ الأنفس"],
        ],
      },
    ],
    grammar: [
      { type: "h", text: "كيف تتعامل مع التعبير الاصطلاحي" },
      {
        type: "list",
        items: [
          "احفظه جملة كاملة مع فعله: meter la pata، لا pata وحدها.",
          "انتبه إلى التصريف: Metí la pata. Le están tomando el pelo.",
          "اعرف مستواه: estar hasta las narices عامي، ir al grano محايد.",
          "لا تكثر منها: تعبير أو اثنان في الحديث يكفيان ليبدو طبيعيًّا.",
        ],
      },
      { type: "h", text: "المتلازمات (colocaciones)" },
      {
        type: "table",
        headers: ["الفعل", "يتلازم مع", "لا تقل"],
        rows: [
          [
            "tomar",
            "una decisión, medidas, una copa, el sol, nota, en serio",
            "hacer una decisión",
          ],
          ["dar", "un paseo, una vuelta, las gracias, pena, miedo, igual", "hacer un paseo"],
          ["hacer", "caso, cola, falta, daño, ilusión, la compra", "tomar caso"],
          [
            "echar",
            "de menos, la culpa, un vistazo, una siesta, una mano",
            "hacer la siesta (مقبول في بعض المناطق)",
          ],
          ["poner", "una multa, una excusa, atención, en marcha", "dar una multa (عامي)"],
          ["sacar", "buena nota, una foto, el carné, entradas", "tomar una nota في الامتحان"],
        ],
      },
      {
        type: "callout",
        tone: "warn",
        title: "فخاخ الترجمة الحرفية",
        text: "«أخذ صورة» = sacar / hacer una foto. «أخذ موعدًا» = pedir cita. «أعطى رأيه» = dar su opinión (صحيح هنا). «لعب دورًا» = desempeñar un papel. «أخذ قرارًا» = tomar una decisión. «اجتاز امتحانًا» = hacer / presentarse a un examen، و aprobar = نجح.",
      },
      {
        type: "table",
        caption: "مقابلات عربية قريبة",
        headers: ["الإسبانية", "مقابل عربي"],
        rows: [
          ["ser pan comido", "شيء سهل كشربة ماء"],
          ["costar un ojo de la cara", "كلّف دم القلب / بثمن باهظ"],
          ["estar en las nubes", "سارح / في عالم آخر"],
          ["ser uña y carne", "كالظفر واللحم / روحان في جسد"],
          ["tirar la toalla", "رمى المنديل / استسلم"],
        ],
      },
    ],
    examples: [
      {
        es: "El piso nuevo nos ha costado un ojo de la cara.",
        ar: "كلّفتنا الشقة الجديدة ثمنًا باهظًا.",
      },
      {
        es: "Metí la pata: le pregunté por su novia y habían roto.",
        ar: "ارتكبت زلّة: سألته عن خطيبته وكانا قد انفصلا.",
      },
      { es: "No te creo, me estás tomando el pelo.", ar: "لا أصدقك، أنت تسخر مني." },
      { es: "¿Me echas una mano con la mudanza?", ar: "هل تساعدني في الانتقال؟" },
      { es: "Anoche no pegué ojo por el ruido.", ar: "البارحة لم يغمض لي جفن بسبب الضجيج." },
      {
        es: "Si quieres aprobar, tienes que ponerte las pilas.",
        ar: "إذا أردت النجاح فعليك أن تشدّ حيلك.",
      },
      { es: "Vamos al grano: ¿cuánto cuesta?", ar: "لندخل في الموضوع: كم الثمن؟" },
      {
        es: "No tires la toalla ahora que estás tan cerca.",
        ar: "لا تستسلم الآن وأنت قريب جدًّا.",
      },
    ],
    mistakes: [
      {
        wrong: "Hacer una decisión.",
        right: "Tomar una decisión.",
        why: "المتلازمة الصحيحة tomar، والأولى من تأثير الإنجليزية.",
      },
      {
        wrong: "Tomar una foto. (في إسبانيا)",
        right: "Hacer / sacar una foto.",
        why: "tomar una foto مفهومة وشائعة في أمريكا، لكن في إسبانيا يُقال hacer أو sacar.",
      },
      {
        wrong: "Él metió su pata.",
        right: "Él metió la pata.",
        why: "التعبير ثابت: la pata، لا يتغيّر بالضمير.",
      },
      {
        wrong: "Pasé el examen. (بمعنى نجحت)",
        right: "Aprobé el examen.",
        why: "passer un examen بالفرنسية = اجتاز؛ بالإسبانية النجاح aprobar.",
      },
    ],
    exercises: [
      {
        title: "أكمل التعبير",
        items: [
          { q: "Este examen es ___ comido.", a: "pan" },
          { q: "Mi abuela habla por los ___.", a: "codos" },
          { q: "Está siempre en las ___; no escucha nada.", a: "nubes" },
          { q: "Cuando me lo contó, me quedé de ___.", a: "piedra" },
          { q: "Ana y Laura son ___ y carne.", a: "uña" },
          { q: "Ayer llovía a ___.", a: "cántaros" },
        ],
      },
      {
        title: "اختر الفعل المتلازم",
        items: [
          { q: "___ una decisión (tomar / hacer)", a: "tomar" },
          { q: "___ un paseo (dar / hacer)", a: "dar" },
          { q: "___ de menos a mi familia (echar / tener)", a: "echar" },
          { q: "___ caso a alguien (hacer / tomar)", a: "hacer" },
          {
            q: "___ un papel importante (jugar / desempeñar)",
            a: "desempeñar (jugar un papel también se usa)",
          },
        ],
      },
    ],
    summary: [
      "احفظ التعبير بفعله وصرّفه: metí la pata.",
      "اعرف مستواه قبل استعماله.",
      "tomar una decisión، dar un paseo، hacer caso، echar de menos.",
      "sacar una foto / pedir cita / aprobar un examen.",
      "تعبير أو اثنان يكفيان في الحديث الواحد.",
    ],
  },
  {
    id: "subordinadas",
    level: "C1",
    es: "Subordinadas avanzadas: concesión, causa, finalidad y consecuencia",
    title: "الجمل التابعة المتقدمة: التنازل والسبب والغاية والنتيجة",
    lede: "تبني جملًا مركّبة بأدوات C1: por mucho que، si bien، de ahí que، a fin de que، de modo que، وتعرف أثر كل أداة على صيغة الفعل.",
    objectives: [
      "تستعمل por más que / por mucho que / aun cuando / si bien.",
      "تعبّر عن السبب بـ como، en vista de que، gracias a que، por culpa de que.",
      "تعرف أن de ahí que يتبعها subjuntivo.",
      "تميّز de modo que + indicativo (نتيجة) و + subjuntivo (غاية).",
    ],
    vocab: [
      {
        title: "أدوات التنازل والسبب",
        rows: [
          ["por más que / por mucho que", "مهما", "+ subjuntivo عادة"],
          ["aun cuando", "حتى لو / وإن", "رسمي"],
          ["si bien", "وإن كان", "+ indicativo، رسمي"],
          ["pese a (que)", "رغم (أنّ)"],
          ["aun así", "ومع ذلك"],
          ["en vista de que", "نظرًا لأنّ"],
          ["gracias a que", "بفضل أنّ"],
          ["por culpa de que", "بسبب أنّ (سلبي)"],
          ["no porque… sino porque…", "ليس لأن… بل لأن…", "الأول subjuntivo"],
          ["habida cuenta de que", "مع مراعاة أنّ", "رسمي جدًّا"],
        ],
      },
      {
        title: "أدوات الغاية والنتيجة",
        rows: [
          ["a fin de (que)", "بهدف (أن)"],
          ["con el objeto de (que)", "بغرض (أن)"],
          ["con vistas a", "تمهيدًا لـ"],
          ["no sea que / no vaya a ser que", "كي لا / خشية أن", "+ subjuntivo"],
          ["de ahí que", "ومن هنا / لذلك", "+ subjuntivo"],
          ["de modo que / de manera que", "بحيث / لذلك"],
          ["tan / tanto… que", "إلى حد أنّ"],
          ["así pues", "وهكذا إذن"],
          ["con lo que", "مما أدّى إلى"],
        ],
      },
    ],
    grammar: [
      { type: "h", text: "التنازل المتقدم" },
      {
        type: "table",
        headers: ["الأداة", "الصيغة", "مثال"],
        rows: [
          [
            "por más / mucho que",
            "subjuntivo (أو indicativo لواقع معروف)",
            "Por mucho que insistas, no voy a cambiar de opinión.",
          ],
          ["por + صفة/ظرف + que", "subjuntivo", "Por difícil que parezca, es posible."],
          [
            "aun cuando",
            "subjuntivo (افتراض) / indicativo (واقع)",
            "Aun cuando tuviera tiempo, no iría.",
          ],
          ["si bien", "indicativo", "Si bien el plan es ambicioso, es realista."],
          ["pese a que", "مثل aunque", "Pese a que llovía, el estadio estaba lleno."],
        ],
      },
      { type: "h", text: "السبب المنفي: no porque" },
      {
        type: "p",
        text: "عندما ننفي سببًا لنصحّحه، يأتي السبب المنفي في subjuntivo والصحيح في indicativo: No lo hago porque me obliguen, sino porque quiero.",
      },
      { type: "h", text: "النتيجة والغاية" },
      {
        type: "table",
        headers: ["الأداة", "الصيغة", "مثال"],
        rows: [
          [
            "de ahí que",
            "subjuntivo دائمًا",
            "Ha llovido poco; de ahí que los precios hayan subido.",
          ],
          ["de modo que (نتيجة)", "indicativo", "No contestaba, de modo que me fui."],
          ["de modo que (غاية)", "subjuntivo", "Habla despacio, de modo que todos te entiendan."],
          ["tan + صفة + que", "indicativo", "Estaba tan cansado que se durmió en el sofá."],
          [
            "a fin de que",
            "subjuntivo",
            "Le envío el plano a fin de que pueda llegar sin problemas.",
          ],
          ["no sea que", "subjuntivo", "Llévate el abrigo, no sea que haga frío."],
        ],
      },
      {
        type: "callout",
        tone: "rule",
        title: "جمل الصلة الرسمية",
        text: "el cual / la cual / los cuales بعد حروف الجر الطويلة: la razón por la cual، el edificio en el cual. و cuyo / cuya تتفق مع الشيء المملوك لا مع المالك: el escritor cuya novela leí (رواية مؤنث).",
      },
      {
        type: "callout",
        tone: "tip",
        title: "مقابل عربي",
        text: "por mucho que ≈ «مهما»، si bien ≈ «وإن كان»، de ahí que ≈ «ومن ثَمّ»، no sea que ≈ «لئلّا / خشية أن».",
      },
    ],
    examples: [
      {
        es: "Por más que lo intento, no consigo dormir.",
        ar: "مهما حاولت لا أنجح في النوم. (واقع متكرر ← indicativo)",
      },
      { es: "Por mucho que corras, no llegarás a tiempo.", ar: "مهما ركضت لن تصل في الوقت." },
      {
        es: "Si bien es cierto que la economía ha mejorado, el paro sigue alto.",
        ar: "وإن كان صحيحًا أن الاقتصاد تحسّن، فإن البطالة ما زالت مرتفعة.",
      },
      {
        es: "No te lo digo porque esté enfadado, sino porque me preocupas.",
        ar: "لا أقول لك هذا لأنني غاضب، بل لأنني قلق عليك.",
      },
      {
        es: "El tren se retrasó; de ahí que llegáramos tarde.",
        ar: "تأخر القطار، ومن ثَمّ وصلنا متأخرين.",
      },
      {
        es: "Apunta la dirección, no vaya a ser que se te olvide.",
        ar: "اكتب العنوان لئلّا تنساه.",
      },
      {
        es: "Es la empresa cuyos productos exportamos a Europa.",
        ar: "إنها الشركة التي نصدّر منتجاتها إلى أوروبا.",
      },
      { es: "Esa es la razón por la cual dimitió.", ar: "ذلك هو السبب الذي استقال من أجله." },
    ],
    mistakes: [
      {
        wrong: "De ahí que los precios han subido.",
        right: "De ahí que los precios hayan subido.",
        why: "de ahí que + subjuntivo دائمًا.",
      },
      {
        wrong: "No lo hago porque me obligan, sino porque quiero.",
        right: "No lo hago porque me obliguen, sino porque quiero.",
        why: "السبب المنفي في subjuntivo.",
      },
      {
        wrong: "El autor cuyo novela leí.",
        right: "El autor cuya novela leí.",
        why: "cuyo يتفق مع المملوك (novela مؤنث).",
      },
      {
        wrong: "Si bien sea caro, merece la pena.",
        right: "Si bien es caro, merece la pena.",
        why: "si bien + indicativo.",
      },
    ],
    exercises: [
      {
        title: "صرّف الفعل",
        items: [
          { q: "Por mucho que (gritar, tú), no te van a oír.", a: "grites" },
          {
            q: "Ha bajado la demanda; de ahí que (cerrar, ellos) la fábrica.",
            a: "hayan cerrado / cierren",
          },
          { q: "Si bien (tener, él) experiencia, le falta formación.", a: "tiene" },
          { q: "Coge las llaves, no sea que (volver, tú) y no puedas entrar.", a: "vuelvas" },
          { q: "Hablaba tan bajo que nadie lo (entender).", a: "entendía" },
          { q: "Por difícil que (ser), lo conseguiremos.", a: "sea" },
        ],
      },
      {
        title: "اربط الجملتين بالأداة",
        items: [
          {
            q: "Nadie respondía. Me fui. (de modo que)",
            a: "Nadie respondía, de modo que me fui.",
          },
          {
            q: "No estudia Derecho para ganar dinero. Le interesa la justicia. (no porque… sino porque)",
            a: "No estudia Derecho porque quiera ganar dinero, sino porque le interesa la justicia.",
          },
          {
            q: "Te mando el plano. Así llegas sin problemas. (a fin de que)",
            a: "Te mando el plano a fin de que llegues sin problemas.",
          },
          {
            q: "Conocí a una pintora. Sus cuadros están en el Prado. (cuyos)",
            a: "Conocí a una pintora cuyos cuadros están en el Prado.",
          },
        ],
      },
    ],
    summary: [
      "por mucho que / por + صفة + que + subjuntivo.",
      "si bien + indicativo؛ aun cuando حسب المعنى.",
      "no porque + subjuntivo، sino porque + indicativo.",
      "de ahí que + subjuntivo؛ de modo que: نتيجة (ind.) أو غاية (subj.).",
      "cuyo يتفق مع المملوك.",
    ],
  },
  {
    id: "escritura-formal",
    level: "C1",
    es: "Escritura formal: cartas, informes y ensayos",
    title: "الكتابة الرسمية: الرسائل والتقارير والمقالات",
    lede: "تكتب رسالة رسمية وتقريرًا ومقالًا حِجاجيًّا ببنية واضحة وروابط خطابية دقيقة، كما يطلب امتحان DELE C1.",
    objectives: [
      "تعرف بنية الرسالة الرسمية: التحية، الغرض، العرض، الطلب، الختام.",
      "تستعمل روابط الخطاب لتنظيم النص.",
      "تكتب مقدمة وخاتمة لمقال حِجاجي.",
      "تتقن علامات الترقيم الإسبانية: ¿? ¡! والفاصلة قبل الروابط.",
    ],
    vocab: [
      {
        title: "صيغ الرسالة الرسمية",
        rows: [
          ["Estimado/a señor/a:", "حضرة السيد/السيدة المحترم(ة)،", "بعدها نقطتان لا فاصلة"],
          ["Muy señores míos:", "السادة الأفاضل،", "تقليدي"],
          ["Me dirijo a ustedes con el fin de…", "أتوجه إليكم بغرض…"],
          ["Por medio de la presente…", "بموجب هذه الرسالة…"],
          ["Me pongo en contacto con usted para…", "أتواصل معك من أجل…"],
          ["En relación con su anuncio…", "بخصوص إعلانكم…"],
          ["Adjunto le remito…", "أرسل إليكم مرفقًا…"],
          ["Quedo a la espera de su respuesta.", "في انتظار ردّكم."],
          ["Sin otro particular, le saluda atentamente,", "وتفضلوا بقبول فائق الاحترام،"],
          ["Atentamente / Cordialmente", "مع خالص التحية"],
          ["Agradeciendo de antemano su atención,", "شاكرًا لكم مسبقًا اهتمامكم،"],
        ],
      },
      {
        title: "روابط الخطاب",
        rows: [
          ["en primer lugar / en segundo lugar", "أولًا / ثانيًا"],
          ["por último / finalmente", "أخيرًا"],
          ["cabe señalar / cabe destacar que", "تجدر الإشارة إلى أنّ"],
          ["en lo que respecta a / en cuanto a", "فيما يخص"],
          ["dicho de otro modo", "بعبارة أخرى"],
          ["a modo de ejemplo", "على سبيل المثال"],
          ["por el contrario", "على العكس"],
          ["de hecho", "في الواقع"],
          ["en definitiva", "خلاصة القول"],
          ["a la luz de lo expuesto", "في ضوء ما سبق"],
          ["no cabe duda de que", "لا شك أنّ"],
          ["conviene subrayar", "من المهم التأكيد"],
        ],
      },
    ],
    grammar: [
      { type: "h", text: "بنية الرسالة الرسمية" },
      {
        type: "table",
        headers: ["الجزء", "الوظيفة", "مثال"],
        rows: [
          ["التحية", "رسمية، تليها نقطتان", "Estimada señora García:"],
          [
            "الغرض",
            "لماذا تكتب، في جملة",
            "Me dirijo a usted con el fin de presentar una reclamación.",
          ],
          ["العرض", "الوقائع بترتيب زمني ودقة", "El pasado 3 de marzo adquirí…"],
          [
            "الطلب",
            "ما تريده بأدب وحزم",
            "Por todo lo expuesto, solicito el reembolso del importe.",
          ],
          ["الختام", "صيغة ثابتة + التوقيع", "Quedo a la espera de su respuesta. Atentamente,"],
        ],
      },
      { type: "h", text: "بنية المقال الحِجاجي" },
      {
        type: "list",
        items: [
          "مقدمة: اطرح القضية وأهميتها وموقفك (أطروحتك) في 3–4 جمل.",
          "فقرة الحجة الأولى: فكرة رئيسية + مثال أو معطى.",
          "فقرة الحجة الثانية: فكرة ثانية + مثال.",
          "فقرة الحجة المضادة: Es cierto que… No obstante… (اعترف ثم ردّ).",
          "خاتمة: En definitiva… لخّص وأعد صياغة الموقف، وأضف اقتراحًا أو نظرة مستقبلية.",
        ],
      },
      {
        type: "callout",
        tone: "rule",
        title: "علامات الترقيم",
        text: "علامة الاستفهام والتعجب تُفتح وتُغلق: ¿Cómo? ¡Qué bien! والروابط مثل sin embargo، no obstante، es decir، por lo tanto تُحاط بالفواصل في وسط الجملة: El plan, sin embargo, fracasó. ولا توضع فاصلة بين الفاعل وفعله.",
      },
      {
        type: "callout",
        tone: "tip",
        title: "التسمية بالمصدر",
        text: "حوّل الأفعال إلى أسماء لتكثيف النص: Cuando se construyó el puente, el tráfico disminuyó ← La construcción del puente supuso una disminución del tráfico.",
      },
      {
        type: "callout",
        tone: "warn",
        title: "الحروف الكبيرة",
        text: "أسماء الشهور والأيام واللغات والجنسيات بحروف صغيرة في الإسبانية: el lunes 5 de mayo، los marroquíes، el árabe. خلافًا للإنجليزية.",
      },
    ],
    examples: [
      {
        es: "Me dirijo a ustedes en relación con el anuncio publicado el pasado 12 de enero.",
        ar: "أتوجه إليكم بخصوص الإعلان المنشور يوم 12 يناير الماضي.",
      },
      {
        es: "Cabe señalar que el plazo de inscripción finaliza el día 30.",
        ar: "تجدر الإشارة إلى أن أجل التسجيل ينتهي يوم 30.",
      },
      {
        es: "En lo que respecta al presupuesto, se han reducido los gastos un 15 %.",
        ar: "فيما يخص الميزانية، خُفّضت المصاريف بنسبة 15 بالمئة.",
      },
      {
        es: "Es cierto que el teletrabajo tiene ventajas; no obstante, también plantea retos.",
        ar: "صحيح أن العمل عن بعد له مزايا؛ ومع ذلك فهو يطرح تحديات أيضًا.",
      },
      {
        es: "A la luz de lo expuesto, consideramos necesaria una revisión del proyecto.",
        ar: "في ضوء ما سبق، نرى أن مراجعة المشروع ضرورية.",
      },
      {
        es: "En definitiva, no cabe duda de que la educación es la clave del cambio.",
        ar: "خلاصة القول، لا شك أن التعليم هو مفتاح التغيير.",
      },
      { es: "Sin otro particular, le saluda atentamente.", ar: "وتفضلوا بقبول فائق الاحترام." },
    ],
    mistakes: [
      {
        wrong: "Estimado señor López,",
        right: "Estimado señor López:",
        why: "بعد التحية في الرسالة الإسبانية نقطتان، لا فاصلة.",
      },
      {
        wrong: "El 5 de Mayo, el Lunes…",
        right: "El lunes 5 de mayo…",
        why: "الشهور والأيام بحروف صغيرة.",
      },
      {
        wrong: "Los ciudadanos, deben participar.",
        right: "Los ciudadanos deben participar.",
        why: "لا فاصلة بين الفاعل والفعل.",
      },
      {
        wrong: "Como conclusión final, para terminar…",
        right: "En definitiva…",
        why: "تكرار وحشو؛ رابط واحد يكفي.",
      },
    ],
    exercises: [
      {
        title: "رتّب أجزاء الرسالة",
        intro:
          "أعط الترتيب الصحيح: A Quedo a la espera de su respuesta. B Estimados señores: C Por todo ello, solicito la devolución del importe. D Me dirijo a ustedes para presentar una reclamación. E El pasado lunes recibí el pedido dañado.",
        items: [{ q: "الترتيب الصحيح؟", a: "B – D – E – C – A" }],
      },
      {
        title: "حوّل إلى التسمية بالمصدر",
        items: [
          {
            q: "Cuando abrieron el museo, llegaron más turistas.",
            a: "La apertura del museo atrajo a más turistas.",
          },
          { q: "Han aumentado los precios.", a: "Se ha producido un aumento de los precios." },
          {
            q: "Si reducimos el consumo, ahorraremos agua.",
            a: "La reducción del consumo permitirá ahorrar agua.",
          },
          {
            q: "Decidieron cerrar la fábrica.",
            a: "Tomaron la decisión de cerrar la fábrica. / Se decidió el cierre de la fábrica.",
          },
        ],
      },
      {
        title: "صحّح الترقيم",
        items: [
          { q: "Como estas?", a: "¿Cómo estás?" },
          {
            q: "El proyecto sin embargo no se aprobó.",
            a: "El proyecto, sin embargo, no se aprobó.",
          },
          { q: "Querido Juan,", a: "Querido Juan:" },
        ],
      },
    ],
    summary: [
      "تحية + نقطتان، ثم الغرض في جملة.",
      "عرض دقيق، طلب واضح، صيغة ختام ثابتة.",
      "المقال: أطروحة، حجتان، حجة مضادة، خاتمة.",
      "cabe señalar، en lo que respecta a، en definitiva.",
      "¿? ¡! والفواصل حول الروابط، والشهور بحروف صغيرة.",
    ],
  },
];
