const SYLLABUS = [
  {
    subject: "الفيزياء",
    topics: [
      "الفصل 1: التيار الكهربي وقانون أوم وقانونا كيرشوف",
      "الفصل 2: التأثير المغناطيسي للتيار الكهربي وأجهزة القياس الكهربي",
      "الفصل 3: الحث الكهرومغناطيسي",
      "الفصل 4: دوائر التيار المتردد",
      "الفصل 5: ازدواجية الموجة والجسيم",
      "الفصل 6: الأطياف الذرية",
      "الفصل 7: الليزر",
      "الفصل 8: الإلكترونيات الحديثة"
    ]
  },
  {
    subject: "الكيمياء",
    topics: [
      "العناصر الانتقالية",
      "التحليل الكيميائي",
      "الاتزان الكيميائي",
      "الكيمياء الكهربية",
      "الكيمياء العضوية"
    ]
  },
  {
    subject: "الأحياء",
    topics: [
      "الدعامة والحركة",
      "الهرمونات",
      "التكاثر",
      "المناعة",
      "DNA وRNA وتخليق البروتين"
    ]
  }
];

const ALLOWED_SUBJECTS = new Set(SYLLABUS.map((item) => item.subject));

function isAllowedSubject(name) {
  return ALLOWED_SUBJECTS.has(String(name || "").trim());
}

function escapeXml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildParallelCircuitSvg({ vb, rInt, r1, r2 }) {
  return `<svg viewBox="0 0 360 165" width="100%" height="155" role="img" aria-label="دائرة مقاومات متوازية" style="display:block;border-radius:10px;background:#0b1220;border:1px solid #1e293b;">
    <polyline points="42,126 42,38 128,38" fill="none" stroke="#38bdf8" stroke-width="2.2"/>
    <line x1="37" y1="74" x2="47" y2="74" stroke="#f8fafc" stroke-width="2.4"/>
    <line x1="33" y1="82" x2="51" y2="82" stroke="#38bdf8" stroke-width="3.2"/>
    <text x="58" y="80" fill="#cbd5e1" font-size="10.5" font-family="Cairo, sans-serif">VB=${escapeXml(vb)}V, r=${escapeXml(rInt)}Ω</text>
    <polyline points="128,38 295,38 295,126 42,126" fill="none" stroke="#38bdf8" stroke-width="2.2"/>
    <line x1="128" y1="28" x2="128" y2="66" stroke="#38bdf8" stroke-width="2"/>
    <line x1="212" y1="28" x2="212" y2="66" stroke="#38bdf8" stroke-width="2"/>
    <line x1="128" y1="28" x2="142" y2="28" stroke="#38bdf8" stroke-width="2"/>
    <rect x="142" y="20" width="56" height="16" rx="3" fill="#132238" stroke="#34d399" stroke-width="1.8"/>
    <text x="170" y="31" text-anchor="middle" fill="#a7f3d0" font-size="10" font-family="Cairo, sans-serif">R1=${escapeXml(r1)}Ω</text>
    <line x1="198" y1="28" x2="212" y2="28" stroke="#38bdf8" stroke-width="2"/>
    <line x1="128" y1="66" x2="142" y2="66" stroke="#38bdf8" stroke-width="2"/>
    <rect x="142" y="58" width="56" height="16" rx="3" fill="#132238" stroke="#34d399" stroke-width="1.8"/>
    <text x="170" y="69" text-anchor="middle" fill="#a7f3d0" font-size="10" font-family="Cairo, sans-serif">R2=${escapeXml(r2)}Ω</text>
    <line x1="198" y1="66" x2="212" y2="66" stroke="#38bdf8" stroke-width="2"/>
  </svg>`;
}

function buildClosedCircuitSvg({ vb, rInt, rExt }) {
  return `<svg viewBox="0 0 360 150" width="100%" height="140" role="img" aria-label="دائرة مغلقة" style="display:block;border-radius:10px;background:#0b1220;border:1px solid #1e293b;">
    <rect x="58" y="32" width="244" height="86" rx="6" fill="none" stroke="#38bdf8" stroke-width="2.2"/>
    <line x1="53" y1="68" x2="63" y2="68" stroke="#f8fafc" stroke-width="2.4"/>
    <line x1="49" y1="76" x2="67" y2="76" stroke="#38bdf8" stroke-width="3.2"/>
    <text x="76" y="76" fill="#cbd5e1" font-size="10.5" font-family="Cairo, sans-serif">VB=${escapeXml(vb)}V, r=${escapeXml(rInt)}Ω</text>
    <rect x="150" y="24" width="66" height="16" rx="3" fill="#132238" stroke="#34d399" stroke-width="1.8"/>
    <text x="183" y="36" text-anchor="middle" fill="#a7f3d0" font-size="10.5" font-family="Cairo, sans-serif">R=${escapeXml(rExt)}Ω</text>
  </svg>`;
}

function buildWireFieldSvg({ iVal, dCm }) {
  return `<svg viewBox="0 0 360 150" width="100%" height="140" role="img" aria-label="سلك مستقيم ومجال" style="display:block;border-radius:10px;background:#0b1220;border:1px solid #1e293b;">
    <line x1="95" y1="22" x2="95" y2="128" stroke="#38bdf8" stroke-width="3"/>
    <polygon points="95,18 89,30 101,30" fill="#38bdf8"/>
    <text x="108" y="34" fill="#7dd3fc" font-size="11" font-family="Cairo, sans-serif">I=${escapeXml(iVal)}A</text>
    <line x1="95" y1="78" x2="245" y2="78" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4 3"/>
    <circle cx="245" cy="78" r="5" fill="#34d399"/>
    <text x="170" y="70" text-anchor="middle" fill="#e2e8f0" font-size="11" font-family="Cairo, sans-serif">d=${escapeXml(dCm)}cm</text>
    <text x="256" y="82" fill="#a7f3d0" font-size="11" font-family="Cairo, sans-serif">P</text>
  </svg>`;
}

function buildTransformerSvg({ np, ns, vp }) {
  return `<svg viewBox="0 0 360 150" width="100%" height="140" role="img" aria-label="محول كهربي" style="display:block;border-radius:10px;background:#0b1220;border:1px solid #1e293b;">
    <rect x="135" y="28" width="90" height="94" rx="4" fill="none" stroke="#64748b" stroke-width="8"/>
    <path d="M122,42 q10,10 0,20 q10,10 0,20 q10,10 0,20" fill="none" stroke="#38bdf8" stroke-width="2.5"/>
    <path d="M238,42 q-10,10 0,20 q-10,10 0,20 q-10,10 0,20" fill="none" stroke="#34d399" stroke-width="2.5"/>
    <text x="66" y="76" text-anchor="middle" fill="#7dd3fc" font-size="10.5" font-family="Cairo, sans-serif">Np=${escapeXml(np)}, Vp=${escapeXml(vp)}V</text>
    <text x="294" y="76" text-anchor="middle" fill="#a7f3d0" font-size="10.5" font-family="Cairo, sans-serif">Ns=${escapeXml(ns)}</text>
  </svg>`;
}

function buildPhasorSvg({ rVal, xlMinusXc }) {
  return `<svg viewBox="0 0 360 150" width="100%" height="140" role="img" aria-label="مخطط معاوقة" style="display:block;border-radius:10px;background:#0b1220;border:1px solid #1e293b;">
    <line x1="90" y1="115" x2="230" y2="115" stroke="#38bdf8" stroke-width="2.5"/>
    <line x1="90" y1="115" x2="90" y2="35" stroke="#34d399" stroke-width="2.5"/>
    <line x1="90" y1="115" x2="230" y2="35" stroke="#fbbf24" stroke-width="2.2" stroke-dasharray="5 3"/>
    <text x="160" y="132" text-anchor="middle" fill="#7dd3fc" font-size="11" font-family="Cairo, sans-serif">R=${escapeXml(rVal)}Ω</text>
    <text x="135" y="48" fill="#a7f3d0" font-size="11" font-family="Cairo, sans-serif">XL-XC=${escapeXml(xlMinusXc)}Ω</text>
    <text x="172" y="72" fill="#fde68a" font-size="11" font-family="Cairo, sans-serif">Z</text>
  </svg>`;
}

function buildSchemeSvg(title, subtitle) {
  return `<svg viewBox="0 0 360 130" width="100%" height="120" role="img" aria-label="${escapeXml(title)}" style="display:block;border-radius:10px;background:#0b1220;border:1px solid #1e293b;">
    <rect x="20" y="18" width="320" height="94" rx="8" fill="#132238" stroke="#38bdf8" stroke-width="1.6"/>
    <text x="180" y="54" text-anchor="middle" fill="#f8fafc" font-size="12.5" font-weight="700" font-family="Cairo, sans-serif">${escapeXml(title)}</text>
    <text x="180" y="82" text-anchor="middle" fill="#cbd5e1" font-size="10.5" font-family="Cairo, sans-serif">${escapeXml(subtitle)}</text>
  </svg>`;
}

function renderDiagramSvg(diagram) {
  if (!diagram) return "";
  if (diagram.svg) return diagram.svg;
  return buildSchemeSvg(diagram.title || "رسم علمي", diagram.description || "");
}

const CORE_QUESTIONS = {
  "الفيزياء :: الفصل 1: التيار الكهربي وقانون أوم وقانونا كيرشوف": [
    {
      id: "ph_ch1_1",
      subject: "الفيزياء",
      topic: "الفصل 1: التيار الكهربي وقانون أوم وقانونا كيرشوف",
      source: "امتحانات آخر العام - الثانوية الأزهرية",
      level: "medium",
      type: "mcq",
      q: "في الدائرة الكهربية الموضحة بالرسم: بطارية قوتها الدافعة الكهربية VB = 12 V ومقاومتها الداخلية r = 1 Ω، متصلة بمقاومتين على التوازي R1 = 6 Ω وR2 = 3 Ω. احسب شدة التيار الكلي المار في الدائرة.",
      diagram: {
        kind: "series_parallel_circuit",
        title: "دائرة مقاومات متوازية مع مقاومة داخلية",
        description: "بطارية (VB = 12 V, r = 1 Ω) متصلة مع فرعين متوازيين يحتويان على R1 = 6 Ω وR2 = 3 Ω.",
        svg: buildParallelCircuitSvg({ vb: 12, rInt: 1, r1: 6, r2: 3 })
      },
      options: ["4 A", "3 A", "2 A", "6 A"],
      answer: "4 A",
      why: "المقاومة المكافئة للتوازي: R_p = (6 × 3) / (6 + 3) = 2 Ω. المقاومة الكلية: R_total = 2 + 1 = 3 Ω. إذن I = 12 / 3 = 4 A."
    },
    {
      id: "ph_ch1_2",
      subject: "الفيزياء",
      topic: "الفصل 1: التيار الكهربي وقانون أوم وقانونا كيرشوف",
      source: "امتحانات آخر العام - الثانوية الأزهرية",
      level: "medium",
      type: "mcq",
      q: "موصل منتظم المقطع طوله L ومساحة مقطعه A ومقاومته R. إذا أُعيد تشكيله ليصبح طوله 2L مع ثبات حجمه، فإن مقاومته تصبح:",
      options: ["4 R", "2 R", "R / 2", "R / 4"],
      answer: "4 R",
      why: "بثبات الحجم وزيادة الطول إلى الضعف تقل المساحة إلى النصف؛ وبما أن R = ρL/A، تزداد المقاومة إلى 4 أمثال."
    },
    {
      id: "ph_ch1_3",
      subject: "الفيزياء",
      topic: "الفصل 1: التيار الكهربي وقانون أوم وقانونا كيرشوف",
      source: "امتحانات آخر العام - الثانوية الأزهرية",
      level: "hard",
      type: "mcq",
      q: "في دائرة مغلقة تحتوي على بطارية (VB = 18 V, r = 2 Ω) ومقاومة خارجية R = 4 Ω، ما فرق الجهد بين طرفي البطارية؟",
      diagram: {
        kind: "single_loop_circuit",
        title: "دائرة مغلقة ببطارية ومقاومة خارجية",
        description: "بطارية (VB = 18 V, r = 2 Ω) متصلة بمقاومة خارجية R = 4 Ω.",
        svg: buildClosedCircuitSvg({ vb: 18, rInt: 2, rExt: 4 })
      },
      options: ["12 V", "18 V", "6 V", "9 V"],
      answer: "12 V",
      why: "I = 18 / (4 + 2) = 3 A، إذن V = VB - I·r = 18 - (3 × 2) = 12 V."
    }
  ],
  "الفيزياء :: الفصل 2: التأثير المغناطيسي للتيار الكهربي وأجهزة القياس الكهربي": [
    {
      id: "ph_ch2_1",
      subject: "الفيزياء",
      topic: "الفصل 2: التأثير المغناطيسي للتيار الكهربي وأجهزة القياس الكهربي",
      source: "امتحانات آخر العام - الثانوية الأزهرية",
      level: "hard",
      type: "mcq",
      q: "سلك مستقيم طويل يمر به تيار كهربي في مستوى الصفحة لأعلى، يقع على يساره ملف دائري في نفس المستوى. إذا زادت شدة تيار السلك تدريجيًا، فما اتجاه التيار المستحث المتولد في الملف الدائري ليقاوم الزيادة في الفيض؟",
      diagram: {
        kind: "wire_and_loop",
        title: "سلك مستقيم بجواره ملف دائري في مستوى واحد",
        description: "سلك رأسي تياره لأعلى وعلى يساره ملف دائري في نفس المستوى.",
        svg: buildSchemeSvg("سلك مستقيم وملف دائري", "تيار السلك لأعلى وملف دائري على يساره في مستوى الصفحة")
      },
      options: [
        "مع عقارب الساعة لتوليد فيض مستحث للداخل يقاوم زيادة الفيض الخارج عن الصفحة",
        "عكس عقارب الساعة لتوليد فيض مستحث للداخل يقاوم زيادة الفيض الخارج عن الصفحة",
        "مع عقارب الساعة لتوليد فيض مستحث للخارج يقاوم زيادة الفيض الداخل",
        "لا يتولد تيار مستحث لأن السلك والملف في مستوى واحد"
      ],
      answer: "مع عقارب الساعة لتوليد فيض مستحث للداخل يقاوم زيادة الفيض الخارج عن الصفحة",
      why: "الفيض على يسار السلك خارج من الصفحة؛ بزيادته يولّد الملف فيضًا مستحثًا للداخل وبتطبيق قاعدة اليد اليمنى يكون التيار المستحث مع عقارب الساعة."
    }
  ],
  "الكيمياء :: الكيمياء الكهربية": [
    {
      id: "ch_el_1",
      subject: "الكيمياء",
      topic: "الكيمياء الكهربية",
      source: "امتحانات آخر العام - الثانوية الأزهرية",
      level: "medium",
      type: "mcq",
      q: "في خلية دانيال الموضحة بالرسم، ما دور القنطرة الملحية؟",
      diagram: {
        kind: "galvanic_cell",
        title: "خلية دانيال (خارصين / نحاس)",
        description: "نصف خلية خارصين في محلول ZnSO4 ونصف خلية نحاس في محلول CuSO4 متصلان بقنطرة ملحية.",
        svg: buildSchemeSvg("خلية دانيال (Zn | Zn²⁺ || Cu²⁺ | Cu)", "قطب خارصين وقطب نحاس متصلان بقنطرة ملحية")
      },
      options: [
        "توصيل المحلولين ببعضهما ومعادلة الأيونات الزائدة فتستمر حركة الأيونات والتيار",
        "توفير الإلكترونات التي تتحرك في السلك الخارجي",
        "زيادة كتلة قطب الخارصين باستمرار",
        "منع مرور أي أيونات بين نصفي الخلية"
      ],
      answer: "توصيل المحلولين ببعضهما ومعادلة الأيونات الزائدة فتستمر حركة الأيونات والتيار",
      why: "القنطرة الملحية تصل بين نصفي الخلية دون اختلاط مباشر وتعادل الشحنات الزائدة في كل نصف خلية."
    }
  ],
  "الأحياء :: الدعامة والحركة": [
    {
      id: "bi_sp_1",
      subject: "الأحياء",
      topic: "الدعامة والحركة",
      source: "امتحانات آخر العام - الثانوية الأزهرية",
      level: "hard",
      type: "mcq",
      q: "في القطعة العضلية الموضحة بالرسم، إذا انقبضت الليفة العضلية انقباضًا كاملًا، فأيّ المناطق يقل طولها بينما تظل المنطقة (A) ثابتة الطول؟",
      diagram: {
        kind: "sarcomere",
        title: "تركيب القطعة العضلية (الساركومير)",
        description: "رسم يوضح خطي Z الطرفيين، والمنطقة المضيئة I، والمنطقة الداكنة A، والمنطقة شبه المضيئة H.",
        svg: buildSchemeSvg("القطعة العضلية (الساركومير)", "خطا Z — المنطقة الداكنة A — المنطقة المضيئة I — المنطقة H")
      },
      options: [
        "تقل المنطقة المضيئة (I) والمنطقة شبه المضيئة (H) ويظل طول المنطقة الداكنة (A) ثابتًا",
        "تقل المنطقة الداكنة (A) وتزداد المنطقة المضيئة (I)",
        "يقل طول خيوط الميوسين نفسها وتزداد المسافة بين خطي Z",
        "تختفي المنطقة الداكنة (A) تمامًا"
      ],
      answer: "تقل المنطقة المضيئة (I) والمنطقة شبه المضيئة (H) ويظل طول المنطقة الداكنة (A) ثابتًا",
      why: "وفق نظرية الخيوط المنزلقة، تنزلق خيوط الأكتين نحو بعضها فتتقارب خطوط Z وتقل المنطقتان I وH، بينما يظل طول المنطقة الداكنة A ثابتًا."
    }
  ]
};

function makeNumericOptions(correctVal, unit, step = 1) {
  const n = Number(correctVal);
  const cands = [n, n + step, Math.max(step, n - step), n * 2];
  const unique = [];
  for (const v of cands) {
    const label = `${v} ${unit}`.trim();
    if (!unique.includes(label)) unique.push(label);
  }
  let extra = step * 3;
  while (unique.length < 4) {
    const label = `${n + extra} ${unit}`.trim();
    if (!unique.includes(label)) unique.push(label);
    extra += step;
  }
  return unique.slice(0, 4);
}

function generatePhysicsTopicQuestion(topic, idx) {
  if (topic.startsWith("الفصل 1:")) {
    const sub = idx % 5;
    if (sub === 0) {
      const pairs = [
        [6, 3, 1, 3],
        [12, 6, 1, 3],
        [18, 9, 2, 4],
        [8, 8, 1, 5],
        [10, 15, 2, 2],
        [12, 4, 1, 4]
      ];
      const [r1, r2, rInt, iVal] = pairs[idx % pairs.length];
      const rp = (r1 * r2) / (r1 + r2);
      const rTotal = rp + rInt;
      const vb = Number((iVal * rTotal).toFixed(1));
      const opts = makeNumericOptions(iVal, "A", 1);
      return {
        level: "medium",
        type: "mcq",
        q: `في الدائرة الموضحة بالرسم، بطارية قوتها الدافعة الكهربية VB = ${vb} V ومقاومتها الداخلية r = ${rInt} Ω متصلة بمقاومتين على التوازي R1 = ${r1} Ω وR2 = ${r2} Ω. احسب شدة التيار الكلي.`,
        diagram: {
          kind: "series_parallel_circuit",
          title: "دائرة بطارية بمقاومة داخلية ومقاومتين متوازيتين",
          description: `VB = ${vb} V، r = ${rInt} Ω، R1 = ${r1} Ω، R2 = ${r2} Ω على التوازي.`,
          svg: buildParallelCircuitSvg({ vb, rInt, r1, r2 })
        },
        options: opts,
        answer: `${iVal} A`,
        why: `Rp = (${r1} × ${r2}) / (${r1} + ${r2}) = ${rp} Ω، Rtotal = ${rp} + ${rInt} = ${rTotal} Ω، إذن I = ${vb} / ${rTotal} = ${iVal} A.`
      };
    }
    if (sub === 1) {
      const k = 2 + (idx % 4);
      const ans = `${k * k} R`;
      return {
        level: "medium",
        type: "mcq",
        q: `سلك معدني منتظم المقطع مقاومته R. إذا أُعيد سحبه بانتظام ليصبح طوله ${k} أمثال طوله الأصلي، فإن مقاومته تصبح:`,
        options: [ans, `${k} R`, `R / ${k}`, `R / ${k * k}`],
        answer: ans,
        why: `بثبات الحجم وزيادة الطول إلى ${k} أمثال تقل المساحة إلى 1/${k}، وبما أن R = ρL/A تزداد المقاومة إلى ${k * k} أمثال.`
      };
    }
    if (sub === 2) {
      const cases = [
        [18, 2, 4],
        [24, 2, 6],
        [15, 1, 4],
        [20, 2, 8]
      ];
      const [vb, rInt, rExt] = cases[idx % cases.length];
      const iVal = vb / (rExt + rInt);
      const termV = Number((vb - iVal * rInt).toFixed(2));
      const opts = makeNumericOptions(termV, "V", 2);
      return {
        level: "hard",
        type: "mcq",
        q: `في الدائرة المغلقة الموضحة بالرسم، بطارية (VB = ${vb} V, r = ${rInt} Ω) متصلة بمقاومة خارجية R = ${rExt} Ω. ما فرق الجهد بين طرفي البطارية؟`,
        diagram: {
          kind: "single_loop_circuit",
          title: "دائرة مغلقة ببطارية ومقاومة خارجية",
          description: `VB = ${vb} V، r = ${rInt} Ω، R = ${rExt} Ω.`,
          svg: buildClosedCircuitSvg({ vb, rInt, rExt })
        },
        options: opts,
        answer: `${termV} V`,
        why: `I = ${vb} / (${rExt} + ${rInt}) = ${iVal} A، إذن V = VB - I·r = ${vb} - (${iVal} × ${rInt}) = ${termV} V.`
      };
    }
    if (sub === 3) {
      const iVal = 2 + (idx % 4);
      const rVal = 5 + (idx % 4) * 5;
      const pVal = iVal * iVal * rVal;
      const opts = makeNumericOptions(pVal, "W", 20);
      return {
        level: "easy",
        type: "mcq",
        q: `يمر تيار كهربي شدته ${iVal} A في مقاومة أومية مقدارها ${rVal} Ω. احسب القدرة الكهربية المستنفدة في المقاومة.`,
        options: opts,
        answer: `${pVal} W`,
        why: `P = I² · R = (${iVal})² × ${rVal} = ${pVal} W.`
      };
    }
    const qCharge = 12 + (idx % 5) * 6;
    const tSec = 2 + (idx % 4);
    const iVal = Number((qCharge / tSec).toFixed(2));
    const opts = makeNumericOptions(iVal, "A", 1);
    return {
      level: "easy",
      type: "mcq",
      q: `تمر شحنة كهربية مقدارها ${qCharge} C عبر مقطع موصل خلال ${tSec} s. احسب شدة التيار الكهربي المار في الموصل.`,
      options: opts,
      answer: `${iVal} A`,
      why: `I = Q / t = ${qCharge} / ${tSec} = ${iVal} A.`
    };
  }

  if (topic.startsWith("الفصل 2:")) {
    const sub = idx % 3;
    if (sub === 0) {
      const iVal = 4 + (idx % 6) * 2;
      const dCm = 2 + (idx % 4);
      const bVal = Number(((2e-7 * iVal) / (dCm * 1e-2)).toExponential(2));
      const opts = [
        `${bVal} T`,
        `${Number((bVal * 2).toExponential(2))} T`,
        `${Number((bVal / 2).toExponential(2))} T`,
        `${Number((bVal * 4).toExponential(2))} T`
      ];
      return {
        level: "medium",
        type: "mcq",
        q: `في الشكل الموضح، يمر تيار شدته ${iVal} A في سلك مستقيم طويل. احسب كثافة الفيض المغناطيسي عند النقطة P على بُعد عمودي d = ${dCm} cm (μ0 = 4π × 10⁻⁷ T·m/A).`,
        diagram: {
          kind: "straight_wire_field",
          title: "نقطة قياس كثافة الفيض بجوار سلك مستقيم",
          description: `سلك مستقيم تياره I = ${iVal} A والنقطة P على بُعد عمودي d = ${dCm} cm.`,
          svg: buildWireFieldSvg({ iVal, dCm })
        },
        options: opts,
        answer: `${bVal} T`,
        why: `B = (μ0 · I) / (2π · d) = (2 × 10⁻⁷ × ${iVal}) / (${dCm} × 10⁻²) = ${bVal} T.`
      };
    }
    if (sub === 1) {
      const fVal = 6 + (idx % 5) * 2;
      const iVal = 2 + (idx % 3);
      const lLen = 0.5;
      const bVal = Number((fVal / (iVal * lLen)).toFixed(2));
      const opts = makeNumericOptions(bVal, "T", 2);
      return {
        level: "medium",
        type: "mcq",
        q: `سلك مستقيم طوله ${lLen} m يمر به تيار شدته ${iVal} A موضوع عموديًا على مجال مغناطيسي منتظم فتأثر بقوة مغناطيسية مقدارها ${fVal} N. احسب كثافة الفيض المغناطيسي.`,
        options: opts,
        answer: `${bVal} T`,
        why: `B = F / (I · L) = ${fVal} / (${iVal} × ${lLen}) = ${bVal} T.`
      };
    }
    const ans = "توصيل مقاومة صغيرة جدًا على التوازي مع ملف الجلفانومتر (مجزئ التيار)";
    return {
      level: "hard",
      type: "mcq",
      q: "كيف يتم تحويل الجلفانومتر ذي الملف المتحرك إلى أميتر لقياس تيارات كبيرة دون إتلاف ملفه؟",
      options: [
        ans,
        "توصيل مقاومة كبيرة جدًا على التوالي مع ملف الجلفانومتر",
        "توصيل مقاومة كبيرة جدًا على التوازي مع ملف الجلفانومتر",
        "إلغاء الملفات الزنبركية واستبدالها بمكثف كهربي"
      ],
      answer: ans,
      why: "مجزئ التيار مقاومة صغيرة تُوصل على التوازي لتمرير معظم التيار وتقليل المقاومة الكلية للأميتر."
    };
  }

  if (topic.startsWith("الفصل 3:")) {
    const sub = idx % 3;
    if (sub === 0) {
      const nTurns = 200 + (idx % 5) * 100;
      const dPhi = 0.02;
      const dt = 0.1;
      const emf = Number(((nTurns * dPhi) / dt).toFixed(1));
      const opts = makeNumericOptions(emf, "V", 10);
      return {
        level: "medium",
        type: "mcq",
        q: `ملف عدد لفاته ${nTurns} لفة، تغير الفيض المغناطيسي الذي يقطعه بمقدار ${dPhi} Wb خلال ${dt} s. احسب متوسط القوة الدافعة الكهربية المستحثة في الملف.`,
        options: opts,
        answer: `${emf} V`,
        why: `e = -N (ΔΦ / Δt)؛ مقدارها = ${nTurns} × (${dPhi} / ${dt}) = ${emf} V.`
      };
    }
    if (sub === 1) {
      const ns = 400 + (idx % 4) * 200;
      const np = 200;
      const vp = 220;
      const vs = Math.round((vp * ns) / np);
      const opts = makeNumericOptions(vs, "V", 110);
      return {
        level: "medium",
        type: "mcq",
        q: `في المحول المثالي الموضح بالرسم، عدد لفات ملفه الابتدائي Np = ${np} وعدد لفات ملفه الثانوي Ns = ${ns}، وجهد الملف الابتدائي Vp = ${vp} V. ما جهد الملف الثانوي؟`,
        diagram: {
          kind: "transformer_diagram",
          title: "مخطط محول كهربي مثالي",
          description: `Np = ${np}، Ns = ${ns}، Vp = ${vp} V.`,
          svg: buildTransformerSvg({ np, ns, vp })
        },
        options: opts,
        answer: `${vs} V`,
        why: `Vs / Vp = Ns / Np ⇒ Vs = ${vp} × (${ns} / ${np}) = ${vs} V.`
      };
    }
    const ans = "مقاومة التغير الحادث في الفيض المغناطيسي المسبب لها طبقًا لقانون بقاء الطاقة";
    return {
      level: "hard",
      type: "mcq",
      q: "وفقًا لقاعدة لنز، يكون اتجاه التيار المستحث المتولد في ملف بحيث:",
      options: [
        ans,
        "يزيد من الفيض المغناطيسي المسبب له دائمًا",
        "يكون عموديًا على اتجاه حركة المغناطيس دون أي مقاومة",
        "ينعدم في الملفات ذات القلب الحديدي"
      ],
      answer: ans,
      why: "قاعدة لنز تنص على أن التيار المستحث يقاوم التغير في الفيض المسبب له تحقيقًا لقانون حفظ الطاقة."
    };
  }

  if (topic.startsWith("الفصل 4:")) {
    const sub = idx % 3;
    if (sub === 0) {
      const freq = 50;
      const lVal = 0.2 + (idx % 4) * 0.1;
      const xl = Number((2 * Math.PI * freq * lVal).toFixed(2));
      const opts = makeNumericOptions(xl, "Ω", 15);
      return {
        level: "medium",
        type: "mcq",
        q: `ملف حث معامل حثه الذاتي L = ${lVal.toFixed(1)} H متصل بمصدر تيار متردد تردده ${freq} Hz (π ≈ 3.14). احسب المفاعلة الحثية للملف.`,
        options: opts,
        answer: `${xl} Ω`,
        why: `XL = 2πfL = 2 × 3.14 × ${freq} × ${lVal.toFixed(1)} = ${xl} Ω.`
      };
    }
    if (sub === 1) {
      const rVal = 8;
      const xlMinusXc = 6;
      const zVal = Math.sqrt(rVal * rVal + xlMinusXc * xlMinusXc);
      const opts = makeNumericOptions(zVal, "Ω", 2);
      return {
        level: "hard",
        type: "mcq",
        q: `من مخطط المعاوقة الموضح، إذا كانت المقاومة الأومية R = ${rVal} Ω ومحصلة المفاعلة (XL - XC) = ${xlMinusXc} Ω، فما معاوقة الدائرة الكلية؟`,
        diagram: {
          kind: "phasor_impedance",
          title: "مخطط المعاوقة الاتجاهي",
          description: `R = ${rVal} Ω، XL - XC = ${xlMinusXc} Ω.`,
          svg: buildPhasorSvg({ rVal, xlMinusXc })
        },
        options: opts,
        answer: `${zVal} Ω`,
        why: `Z = √(R² + (XL - XC)²) = √(${rVal}² + ${xlMinusXc}²) = ${zVal} Ω.`
      };
    }
    const ans = "تساوي المفاعلة الحثية مع المفاعلة السعوية (XL = XC) فتكون المعاوقة أقل ما يمكن وتساوي R";
    return {
      level: "medium",
      type: "mcq",
      q: "تصل دائرة RLC متوالية إلى حالة الرنين عند:",
      options: [
        ans,
        "انعدام المقاومة الأومية تمامًا في الدائرة",
        "زيادة التردد إلى ما لا نهاية",
        "تساوي جهد المصدر مع جهد المكثف فقط"
      ],
      answer: ans,
      why: "في حالة الرنين يتساوى XL وXC فيلغي كل منهما الآخر وتصبح Z = R وتكون شدة التيار نهاية عظمى."
    };
  }

  if (topic.startsWith("الفصل 5:")) {
    const sub = idx % 2;
    if (sub === 0) {
      const h = 6.625e-34;
      const freq = (5 + (idx % 5)) * 1e14;
      const eVal = Number((h * freq).toExponential(3));
      const opts = [
        `${eVal} J`,
        `${Number((eVal * 2).toExponential(3))} J`,
        `${Number((eVal / 2).toExponential(3))} J`,
        `${Number((eVal * 1.5).toExponential(3))} J`
      ];
      return {
        level: "easy",
        type: "mcq",
        q: `احسب طاقة فوتون تردده (${freq.toExponential(0)} Hz) علمًا بأن ثابت بلانك h = 6.625 × 10⁻³⁴ J·s.`,
        options: opts,
        answer: `${eVal} J`,
        why: `E = h·ν = 6.625 × 10⁻³⁴ × ${freq.toExponential(0)} = ${eVal} J.`
      };
    }
    const ans = "يزداد عدد الإلكترونات المنبعثة في الثانية (شدة التيار الكهروضوئي) وتظل طاقة الحركة العظمى ثابتة";
    return {
      level: "hard",
      type: "mcq",
      q: "في الظاهرة الكهروضوئية عند ثبوت تردد الضوء الساقط الأكبر من التردد الحرج، ماذا يحدث عند زيادة شدة الضوء الساقط؟",
      options: [
        ans,
        "تزداد طاقة الحركة العظمى للإلكترونات بزيادة الشدة فقط",
        "تزداد طاقة الحركة العظمى للإلكترونات ولا يتغير عددها",
        "تتوقف الإلكترونات عن الانبعاث"
      ],
      answer: ans,
      why: "زيادة شدة الضوء تعني زيادة عدد الفوتونات الساقطة في الثانية فيزداد عدد الإلكترونات المحررة، بينما تتحدد طاقة الحركة العظمى بتردد الفوتون ودالة الشغل."
    };
  }

  if (topic.startsWith("الفصل 6:")) {
    const ans = "طيف خطي مميز ناتج عن انتقال إلكترونات ذرات مادة الهدف من مستويات طاقة عليا إلى مستويات أدنى";
    return {
      level: "medium",
      type: "mcq",
      q: "ما طبيعة الطيف الخطي المميز للأشعة السينية؟",
      options: [
        ans,
        "طيف مستمر ناتج عن فرملة الإلكترونات المعجلة فقط",
        "طيف حراري متصل يعتمد على درجة حرارة الفتيلة فقط",
        "موجات ميكانيكية طولية تحتاج إلى وسط مادي"
      ],
      answer: ans,
      why: "الطيف الخطي للأشعة السينية يعتمد على العدد الذري لمادة الهدف وينتج عن انتقالات الإلكترونات الداخلية في الذرة."
    };
  }

  if (topic.startsWith("الفصل 7:")) {
    const ans = "وجود ذرات أكثر في مستوى الطاقة فوق المستقر (الأعلى) مقارنة بمستوى الطاقة الأدنى";
    return {
      level: "medium",
      type: "mcq",
      q: "يُقصد بحالة «الإسكان المعكوس» في وسط الليزر الفعّال:",
      options: [
        ans,
        "تساوي عدد الذرات في جميع مستويات الطاقة",
        "عودة جميع الذرات إلى المستوى الأرضي فوراً دون إشعاع",
        "تأين جميع ذرات الوسط الفعّال بالكامل"
      ],
      answer: ans,
      why: "الإسكان المعكوس شرط أساسي لترجيح حدوث الانبعاث المستحث وتضخيم الفوتونات داخل التجويف الرنيني."
    };
  }

  const ans = "تضيق منطقة القحط ويقل مقاومتها فتمر حوامل الشحنة بسهولة عبر الوصلة";
  return {
    level: "medium",
    type: "mcq",
    q: "عند توصيل وصلة ثنائية (p-n) توصيلًا أماميًا، ماذا يحدث لمنطقة القحط؟",
    options: [
      ans,
      "يتسع سمك منطقة القحط وتزداد مقاومتها جدًا",
      "تختفي البلورة السالبة وتتحول إلى موصل أومي فقط",
      "تتوقف حركة الفجوات والإلكترونات تمامًا"
    ],
    answer: ans,
    why: "في التوصيل الأمامي يُدفع كل من الإلكترونات والفجوات نحو الملتقى فتقل منطقة القحط ويمر التيار."
  };
}

function generateChemistryTopicQuestion(topic, idx) {
  if (topic === "العناصر الانتقالية") {
    const sub = idx % 3;
    if (sub === 0) {
      const ans = "[Ar] 3d⁵";
      return {
        level: "easy",
        type: "mcq",
        q: "ما التوزيع الإلكتروني لأيون المنجنيز (₂₅Mn³⁺)؟ (علمًا بأن Ar = 18)",
        options: [ans, "[Ar] 4s² 3d²", "[Ar] 3d⁴", "[Ar] 4s¹ 3d⁴"],
        answer: ans,
        why: "ذرة ₂₅Mn توزيعها [Ar] 4s² 3d⁵؛ عند تكوين Mn³⁺ يُفقد إلكترونان من 4s وإلكترون واحد من 3d ليتبقى [Ar] 3d⁵."
      };
    }
    if (sub === 1) {
      const ans = "لأن أيون الخارصين Zn²⁺ يكون فيه المستوى الفرعي 3d ممتلئًا تمامًا بالإلكترونات (3d¹⁰) فلا توجد إلكترونات مفردة";
      return {
        level: "medium",
        type: "mcq",
        q: "لماذا تكون مركبات الخارصين (Zn²⁺) غير ملونة ودايامغناطيسية؟",
        options: [
          ans,
          "لأن عدد الإلكترونات المفردة في المستوى 3d يساوي خمسة إلكترونات",
          "لأن الخارصين يقع في نهاية السلسلة الانتقالية الثانية",
          "لأن أيون الخارصين يمتص جميع ألوان الطيف المرئي"
        ],
        answer: ans,
        why: "عدم وجود إلكترونات مفردة في 3d يجعل المادة دايامغناطيسية ويمنع انتقال الإلكترونات داخل مستويات d الممتصة للضوء المرئي."
      };
    }
    const ans = "سبيكة استبدالية";
    return {
      level: "easy",
      type: "mcq",
      q: "تُعد سبيكة الحديد والكروم في الصلب الذي لا يصدأ مثالًا على:",
      options: [ans, "سبيكة بينية فقط", "مركب أيوني نقي", "مخلوط غازي"],
      answer: ans,
      why: "في السبيكة الاستبدالية تُستبدل بعض ذرات الفلز الأصلي بذرات فلز آخر له نفس نصف القطر والشكل البلوري والخواص الكيميائية تقريبًا."
    };
  }

  if (topic === "التحليل الكيميائي") {
    const sub = idx % 2;
    if (sub === 0) {
      const ma = 0.1;
      const va = 20;
      const mb = 0.1;
      const vb = Number(((ma * va) / mb).toFixed(1));
      const opts = makeNumericOptions(vb, "mL", 5);
      return {
        level: "medium",
        type: "mcq",
        q: `في تجربة المعايرة الموضحة بالرسم، ما حجم محلول هيدروكسيد الصوديوم (NaOH) تركيزه ${mb} M اللازم لمعايرة ${va} mL من محلول حمض الهيدروكلوريك (HCl) تركيزه ${ma} M تمامًا؟`,
        diagram: {
          kind: "titration_setup",
          title: "معايرة HCl مع NaOH",
          description: `HCl (${ma} M, ${va} mL) مع NaOH (${mb} M).`,
          svg: buildSchemeSvg("معايرة حجمية (HCl + NaOH)", `تركيز الحمض ${ma} M وحجمه ${va} mL — تركيز القلوى ${mb} M`)
        },
        options: opts,
        answer: `${vb} mL`,
        why: `HCl + NaOH → NaCl + H2O؛ بما أن Ma·Va = Mb·Vb إذن Vb = (0.1 × 20) / 0.1 = ${vb} mL.`
      };
    }
    const ans = "يتصاعد غاز ثاني أكسيد الكبريت (SO₂) الذي يخضّر ورقة مبللة بمحلول ثاني كرومات البوتاسيوم المحمضة";
    return {
      level: "medium",
      type: "mcq",
      q: "عند إضافة حمض الهيدروكلوريك المخفف إلى ملح كبريتيت الصوديوم (Na₂SO₃) الصلب، ماذا يُلاحظ؟",
      options: [
        ans,
        "يتصاعد غاز عديم اللون يشتعل بفرقعة فقط",
        "يتكون راسب أبيض لا يذوب في الأحماض",
        "لا يحدث تفاعل في الظروف العادية"
      ],
      answer: ans,
      why: "يتفاعل الحمض المخفف مع ملح الكبريتيت فيتصاعد غاز SO₂ ذو الرائحة النفاذة الذي يختزل أيون الكرومات البرتقالي إلى كروم ثلاثي أخضر."
    };
  }

  if (topic === "الاتزان الكيميائي") {
    const sub = idx % 2;
    if (sub === 0) {
      const ans = "ينزاح موضع الاتزان في الاتجاه الطردي لتعويض النقص في التركيز";
      return {
        level: "medium",
        type: "mcq",
        q: "في تفاعل غازي متزن، إذا تم سحب جزء من أحد النواتج باستمرار مع ثبات درجة الحرارة، فماذا يحدث طبقًا لقاعدة لوشاتيلية؟",
        diagram: {
          kind: "equilibrium_rate_curve",
          title: "اتزان تفاعل انعكاسي",
          description: "تساوي معدل التفاعل الطردي ومعدل التفاعل العكسي عند الاتزان.",
          svg: buildSchemeSvg("نظام متزن (r1 = r2)", "سحب أحد النواتج يزيح الاتزان نحو الاتجاه الطردي")
        },
        options: [
          ans,
          "ينزاح موضع الاتزان في الاتجاه العكسي دائمًا",
          "تتغير قيمة ثابت الاتزان Kc بزيادة النواتج",
          "يتوقف التفاعل الطردي تمامًا"
        ],
        answer: ans,
        why: "حسب قاعدة لوشاتيلية، إذا حدث تغير في تركيز مادة في نظام متزن فإن النظام ينشط في الاتجاه الذي يقلل من أثر هذا التغير."
      };
    }
    const ans = "لا تتغير قيمة Kc لأن ثابت الاتزان يتوقف على درجة الحرارة فقط";
    return {
      level: "hard",
      type: "mcq",
      q: "ما أثر إضافة عامل حفاز مناسب إلى تفاعل متزن عند درجة حرارة ثابتة على قيمة ثابت الاتزان (Kc)؟",
      options: [
        ans,
        "تزداد قيمة Kc بزيادة سرعة التفاعل",
        "تقل قيمة Kc لأن العامل الحفاز يخفض طاقة التنشيط",
        "يصبح التفاعل تامًا غير انعكاسي"
      ],
      answer: ans,
      why: "العامل الحفاز يزيد من سرعة التفاعل الطردي والعكسي بنفس النسبة فلا يغير موضع الاتزان ولا قيمة Kc."
    };
  }

  if (topic === "الكيمياء الكهربية") {
    const sub = idx % 2;
    if (sub === 0) {
      const eOx = 0.76;
      const eRed = 0.34;
      const emf = Number((eOx + eRed).toFixed(2));
      const opts = [
        `${emf} V`,
        `${Number((eOx - eRed).toFixed(2))} V`,
        `${Number((emf * 2).toFixed(2))} V`,
        "0.42 V"
      ];
      return {
        level: "medium",
        type: "mcq",
        q: `في الخلية الموضحة بالرسم، إذا كان جهد أكسدة الخارصين القياسي يساوي +${eOx} V وجهد اختزال النحاس القياسي يساوي +${eRed} V، فاحسب القوة الدافعة الكهربية (EMF) للخلية القياسية.`,
        diagram: {
          kind: "electrochemical_cell",
          title: "خلية جلفانية قياسية",
          description: `جهد الأكسدة = +${eOx} V، جهد الاختزال = +${eRed} V.`,
          svg: buildSchemeSvg("خلية جلفانية قياسية", `أكسدة (+${eOx} V) — اختزال (+${eRed} V)`)
        },
        options: opts,
        answer: `${emf} V`,
        why: `EMF = جهد أكسدة الأنود + جهد اختزال الكاثود = ${eOx} + ${eRed} = ${emf} V.`
      };
    }
    const ans = "تتحول الطاقة الكهربية إلى طاقة كيميائية ويحدث تفاعل أكسدة واختزال غير تلقائي";
    return {
      level: "easy",
      type: "mcq",
      q: "في الخلايا الإلكتروليتية (التحليلية):",
      options: [
        ans,
        "تتحول الطاقة الكيميائية إلى طاقة كهربية تلقائيًا",
        "يكون الأنود هو القطب السالب دائمًا",
        "لا يحدث اختزال عند الكاثود"
      ],
      answer: ans,
      why: "الخلية الإلكتروليتية تستهلك تيارًا كهربيًا خارجيًا لإحداث تفاعل كيميائي غير تلقائي."
    };
  }

  const sub = idx % 2;
  if (sub === 0) {
    const cCount = 2 + (idx % 4);
    const hCount = 2 * cCount + 2;
    const formula = `C${cCount}H${hCount}`;
    return {
      level: "easy",
      type: "mcq",
      q: `ما الصيغة الجزيئية لألكان مفتوح السلسلة يحتوي جزيئه على (${cCount}) ذرات كربون؟`,
      options: [formula, `C${cCount}H${2 * cCount}`, `C${cCount}H${2 * cCount - 2}`, `C${cCount}H${cCount + 2}`],
      answer: formula,
      why: `الصيغة العامة للألكانات مفتوحة السلسلة هي CnH2n+2، وبالتعويض عن n = ${cCount} تصبح الصيغة ${formula}.`
    };
  }
  const ans = "الإيثيلين (الإيثين) والماء نتيجة نزع جزيء ماء عند 180 °C بوجود حمض الكبريتيك المركز";
  return {
    level: "medium",
    type: "mcq",
    q: "ما ناتج تسخين الإيثانول مع حمض الكبريتيك المركز عند درجة حرارة 180 °C؟",
    options: [
      ans,
      "إيثوكسي إيثان (الأثير المعتاد) فقط عند 140 °C",
      "حمض الأسيتيك والهيدروجين",
      "الميثان وثاني أكسيد الكربون"
    ],
    answer: ans,
    why: "عند 180 °C يعمل حمض الكبريتيك المركز كمادة نازعة للماء من الإيثانول ليتكون غاز الإيثين (C₂H₄) والماء."
  };
}

function generateBiologyTopicQuestion(topic, idx) {
  if (topic === "الدعامة والحركة") {
    const sub = idx % 2;
    if (sub === 0) {
      const ans = "دخول الماء بالخاصية الأسموزية إلى الفجوة العصارية وزيادة ضغط الامتلاء وتوتر الجدار الخلوي";
      return {
        level: "easy",
        type: "mcq",
        q: "تعتمد الدعامة الفسيولوجية في الخلايا النباتية بشكل أساسي على:",
        options: [
          ans,
          "ترسيب اللجنين والسليلوز على الجدر الخلوية فقط",
          "انقسام النواة الميتوزي المتكرر",
          "فقد الماء من الفجوة العصارية"
        ],
        answer: ans,
        why: "الدعامة الفسيولوجية تتناول الخلية ككل وتعتمد على امتصاص الماء بالخاصية الأسموزية وامتلاء الفجوة العصارية."
      };
    }
    const ans = "تتكون روابط مستعرضة من الميوسين تمتد لتسحب خيوط الأكتين نحو بعضها باستهلاك طاقة ATP";
    return {
      level: "hard",
      type: "mcq",
      q: "في الرسم الموضح للقطعة العضلية، وفقًا لنظرية الخيوط المنزلقة، كيف يتم انقباض الليفة العضلية؟",
      diagram: {
        kind: "sarcomere_diagram",
        title: "القطعة العضلية (الساركومير)",
        description: "خطا Z والمنطقة الداكنة A والمنطقة المضيئة I والمنطقة H.",
        svg: buildSchemeSvg("القطعة العضلية (الساركومير)", "تتقارب خطوط Z وتقل المنطقتان I وH مع ثبات A")
      },
      options: [
        ans,
        "تنكمش خيوط الميوسين وتقصر ذاتيًا بينما تظل خيوط الأكتين ثابتة",
        "تتباعد خطوط Z عن بعضها ويزداد طول المنطقة H",
        "يتم الانقباض دون الحاجة إلى أيونات الكالسيوم أو ATP"
      ],
      answer: ans,
      why: "تعمل أيونات الكالسيوم على إزالة إعاقة مواقع الارتباط على الأكتين فتتكون الروابط المستعرضة وتجذب الأكتين بمساعدة ATP."
    };
  }

  if (topic === "الهرمونات") {
    const ans = "إفراز هرمون الأنسولين الذي يحفز دخول الجلوكوز إلى الخلايا وتحويله إلى جليكوجين ومواد دهنية";
    return {
      level: "medium",
      type: "mcq",
      q: "من مخطط تنظيم الجلوكوز الموضح، ما الاستجابة الهرمونية المباشرة عند ارتفاع مستوى سكر الجلوكوز في الدم عن المعدل الطبيعي؟",
      diagram: {
        kind: "blood_glucose_regulation",
        title: "تنظيم مستوى الجلوكوز في الدم",
        description: "دور البنكرياس في خفض ارتفاع الجلوكوز في الدم.",
        svg: buildSchemeSvg("تنظيم جلوكوز الدم", "ارتفاع الجلوكوز ← تحفيز إفراز الأنسولين")
      },
      options: [
        ans,
        "إفراز هرمون الكالسيتونين لزيادة السكر في الدم",
        "توقف إفراز هرمون الثيروكسين تمامًا",
        "إفراز هرمون الأدرينالين لخفض الجلوكوز في الكبد"
      ],
      answer: ans,
      why: "تفرز خلايا بيتا في جزر لانجرهانز بالبنكرياس هرمون الأنسولين لخفض مستوى الجلوكوز المرتفع وإعادته إلى المعدل الطبيعي."
    };
  }

  if (topic === "التكاثر") {
    const ans = "اندماج إحدى النواتين الذكريتين مع نواة البيضة لتكوين الزيجوت، واندماج النواة الذكرية الأخرى مع النواة الجنينية لتكوين نواة الإندوسبيرم";
    return {
      level: "hard",
      type: "mcq",
      q: "في الرسم الموضح، ما المقصود بظاهرة «الإخصاب المزدوج» في النباتات الزهرية؟",
      diagram: {
        kind: "flower_fertilization_diagram",
        title: "الإخصاب المزدوج في النبات الزهري",
        description: "اندماج نواتين ذكريتين داخل الكيس الجنيني.",
        svg: buildSchemeSvg("الإخصاب المزدوج", "نواة ذكرية + بيضة ← زيجوت (2n) | نواة ذكرية + نواة جنينية ← إندوسبيرم (3n)")
      },
      options: [
        ans,
        "إخصاب بويضتين بحبة لقاح واحدة لتكوين توأمين متماثلين",
        "اندماج حبة اللقاح مع الكأس والتويج قبل الإخصاب",
        "تكاثر النبات بالبذور دون حدوث تلقيح"
      ],
      answer: ans,
      why: "يتميز النبات الزهري بحدوث إخصاب مزدوج ينتج عنه الجنين (2n) ونواة الإندوسبيرم (3n) المغذية."
    };
  }

  if (topic === "المناعة") {
    const ans = "الخلايا التائية المساعدة (TH) عبر إفراز السيتوكينات التي تنشط الخلايا البائية والتائية الأخرى والبلعميات";
    return {
      level: "medium",
      type: "mcq",
      q: "أيّ الخلايا المناعية تلعب دورًا محوريًا في تنسيق وتنشيط كل من المناعة الخلطية والخلوية؟",
      options: [
        ans,
        "خلايا الدم الحمراء البالغة",
        "الخلايا التائية المثبطة (TS) أثناء نشاط الميكروب",
        "الصفائح الدموية فقط"
      ],
      answer: ans,
      why: "تفرز الخلايا التائية المساعدة المنشطة السيتوكينات التي تحفز الخلايا البائية لإنتاج الأجسام المضادة وتنشط الخلايا التائية السامة والبلعمية."
    };
  }

  const ans = "إنزيم بلمرة DNA يضيف النيوكليوتيدات في الاتجاه من 5' إلى 3' على الشريط الجديد المتمم للقالب";
  return {
    level: "hard",
    type: "mcq",
    q: "بالاستعانة بالرسم الموضح لشريطي DNA، ما الدور الأساسي لإنزيم بلمرة DNA أثناء التضاعف؟",
    diagram: {
      kind: "dna_transcription_diagram",
      title: "تضاعف شريطي DNA",
      description: "بناء الشريط الجديد في الاتجاه 5' إلى 3'.",
      svg: buildSchemeSvg("تضاعف DNA", "إضافة النيوكليوتيدات بواسطة بلمرة DNA في الاتجاه 5' ← 3'")
    },
    options: [
      ans,
      "قطع الروابط التساهمية بين الأحماض الأمينية في البروتين",
      "تحويل mRNA إلى DNA في السيتوبلازم",
      "تفكيك الجلوكوز لإنتاج ATP داخل النواة"
    ],
    answer: ans,
    why: "يعمل إنزيم بلمرة DNA على بناء شريط جديد مكمل للقالب في الاتجاه 5' ← 3' بعد فك التفاف اللولب المزدوج."
  };
}

function generateTopicQuestion(subject, topic, idx) {
  if (subject === "الفيزياء") return generatePhysicsTopicQuestion(topic, idx);
  if (subject === "الكيمياء") return generateChemistryTopicQuestion(topic, idx);
  return generateBiologyTopicQuestion(topic, idx);
}

const TARGET_PER_SUBJECT = 1040;

function getTopicTargetsForSubject(topics) {
  const count = topics.length;
  const base = Math.floor(TARGET_PER_SUBJECT / count);
  const remainder = TARGET_PER_SUBJECT % count;
  return topics.map((_, idx) => base + (idx < remainder ? 1 : 0));
}

function buildCompleteBank() {
  const bank = {};

  for (const [key, list] of Object.entries(CORE_QUESTIONS)) {
    const subj = key.split("::")[0]?.trim() || "";
    if (isAllowedSubject(subj)) {
      bank[key] = list.map((item) => ({
        ...item,
        ...(item.diagram ? { diagram: { ...item.diagram, svg: renderDiagramSvg(item.diagram) } } : {})
      }));
    }
  }

  for (const item of SYLLABUS) {
    if (!isAllowedSubject(item.subject)) continue;
    const { subject, topics } = item;
    const targets = getTopicTargetsForSubject(topics);

    topics.forEach((topic, tIdx) => {
      const key = `${subject} :: ${topic}`;
      if (!bank[key]) bank[key] = [];
      const targetForTopic = targets[tIdx];

      let seq = bank[key].length + 1;
      while (bank[key].length < targetForTopic) {
        const idx = bank[key].length;
        const generated = generateTopicQuestion(subject, topic, idx);
        const diagram = generated.diagram
          ? { ...generated.diagram, svg: renderDiagramSvg(generated.diagram) }
          : null;

        bank[key].push({
          id: `az_q_${tIdx + 1}_${seq}`,
          subject,
          topic,
          source: "امتحانات آخر العام - الثانوية الأزهرية",
          level: generated.level,
          type: generated.type,
          q: generated.q,
          ...(diagram ? { diagram } : {}),
          ...(generated.options ? { options: generated.options } : {}),
          answer: generated.answer,
          why: generated.why
        });
        seq += 1;
      }
    });
  }

  return bank;
}

const LESSONS_BANK = buildCompleteBank();
var QUESTION_BANK = Object.values(LESSONS_BANK)
  .flat()
  .filter((q) => isAllowedSubject(q.subject));

function getLessonQuestions(subject, topic) {
  if (!isAllowedSubject(subject)) return [];
  return LESSONS_BANK[`${subject} :: ${topic}`] || [];
}

function getQuestionsByFilter({
  subject = "الكل",
  topic = "الكل",
  level = "الكل",
  type = "الكل",
  hasDiagram = false
} = {}) {
  return QUESTION_BANK.filter((q) => {
    if (!isAllowedSubject(q.subject)) return false;
    const matchSubject = subject === "الكل" || q.subject === subject;
    const matchTopic = topic === "الكل" || q.topic === topic;
    const matchLevel = level === "الكل" || (q.level || "medium") === level;
    const matchType = type === "الكل" || q.type === type;
    const matchDiagram = !hasDiagram || Boolean(q.diagram);
    return matchSubject && matchTopic && matchLevel && matchType && matchDiagram;
  });
}

function getPagedQuestions(list, page = 1, pageSize = 20) {
  const safeSize = Math.max(1, Number(pageSize) || 20);
  const totalPages = Math.max(1, Math.ceil(list.length / safeSize));
  const safePage = Math.min(Math.max(1, Number(page) || 1), totalPages);
  const start = (safePage - 1) * safeSize;
  return {
    items: list.slice(start, start + safeSize),
    page: safePage,
    pageSize: safeSize,
    totalItems: list.length,
    totalPages
  };
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    SYLLABUS,
    LESSONS_BANK,
    QUESTION_BANK,
    getLessonQuestions,
    getQuestionsByFilter,
    getPagedQuestions,
    renderDiagramSvg
  };
}
