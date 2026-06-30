export const LANG_FLAG = { en: "🇺🇸", es: "🇪🇸" };
export const LANG_NAME = { en: "Inglês", es: "Espanhol" };

// ─── ETAPAS (agrupam os níveis por temática) ────────────────────────────────
// Para adicionar uma nova etapa (ex: Pentateuco), basta:
//   1. acrescentar um objeto aqui com um novo `id`
//   2. criar lições em LESSONS com `stage: <esse id>`
// Ex: { id: 3, title: "Pentateuco", subtitle: "Gênesis a Deuteronômio", icon: "📜", color: "#A78BFA" }
export const STAGES = [
  { id: 1, title: "Fundamentos da Fé", subtitle: "Primeiros versículos", icon: "📖", color: "#4FC3F7" },
  { id: 2, title: "Promessas de Deus",  subtitle: "Fé, paz e força",      icon: "🕊️", color: "#FFB703" },
];

export const WEEKLY_THEMES = [
  { week: 0, icon: "🌾", title: "Parábolas",        refs: ["Matthew 13:3","Luke 15:4","Luke 10:30"] },
  { week: 1, icon: "🎵", title: "Salmos",            refs: ["Psalm 23:1","Psalm 46:1","Psalm 121:1"] },
  { week: 2, icon: "🔥", title: "Profetas",          refs: ["Isaiah 40:31","Jeremiah 29:11","Isaiah 41:10"] },
  { week: 3, icon: "✉️", title: "Cartas de Paulo",   refs: ["Romans 8:28","Philippians 4:13","1 Corinthians 13:4"] },
  { week: 4, icon: "✝️", title: "Vida de Jesus",     refs: ["John 14:6","John 11:25","Matthew 5:3"] },
  { week: 5, icon: "🌊", title: "Criação & Natureza",refs: ["Genesis 1:1","Psalm 19:1","Job 38:4"] },
];

// ─── NIV (English) · NVI (Portuguese refs) · RV1909 (Spanish) ───────────────

export const LESSONS = [
  // ═══════════════════════════════════════════════════════
  // LESSON 1 — Genesis 1:1
  // NIV: "In the beginning God created the heavens and the earth."
  // NVI: "No princípio Deus criou os céus e a terra."
  // RV1909: "En el principio creó Dios los cielos y la tierra."
  // ═══════════════════════════════════════════════════════
  {
    id: 1, stage: 1, title: "Criação", icon: "🌍", xpReward: 20,
    exercises: [
      // ── ENGLISH (NIV) ──────────────────────────────────
      {
        type: "translate_to_target", lang: "en", source: "NIV",
        verse: { ref: "Gênesis 1:1", ptBR: "No princípio Deus criou os céus e a terra." },
        target: "In the beginning God created the heavens and the earth.",
        wordBank: ["In","the","the","the","beginning","God","created","heavens","and","earth","sky","world","made"],
      },
      {
        type: "fill_blank", lang: "en", source: "NIV",
        verse: { ref: "Genesis 1:1" },
        sentence: "In the ___ God created the heavens and the earth.",
        answer: "beginning", options: ["beginning","start","first","time"],
      },
      {
        type: "fill_blank", lang: "en", source: "NIV",
        verse: { ref: "Genesis 1:1" },
        sentence: "In the beginning God created the ___ and the earth.",
        answer: "heavens", options: ["heavens","skies","sun","stars"],
      },
      {
        type: "multiple_choice", lang: "en", source: "NIV",
        verse: { ref: "Genesis 1:1" },
        question: "O que Deus criou 'no princípio' segundo Gênesis 1:1?",
        answer: "The heavens and the earth",
        options: ["The heavens and the earth","The sun and moon","Light and darkness","The animals"],
      },
      {
        type: "match_pairs", lang: "en", source: "NIV",
        verse: { ref: "Genesis 1:1" },
        pairs: [
          { pt:"princípio", target:"beginning" },
          { pt:"Deus",      target:"God"       },
          { pt:"criou",     target:"created"   },
          { pt:"terra",     target:"earth"     },
        ],
      },
      // ── SPANISH (RV1909) ───────────────────────────────
      {
        type: "translate_to_target", lang: "es", source: "RV1909",
        verse: { ref: "Génesis 1:1", ptBR: "No princípio Deus criou os céus e a terra." },
        target: "En el principio creó Dios los cielos y la tierra.",
        wordBank: ["En","el","principio","creó","Dios","los","cielos","y","la","tierra","mundo","mar","aguas"],
      },
      {
        type: "fill_blank", lang: "es", source: "RV1909",
        verse: { ref: "Génesis 1:1" },
        sentence: "En el ___ creó Dios los cielos y la tierra.",
        answer: "principio", options: ["principio","fin","día","mundo"],
      },
      {
        type: "fill_blank", lang: "es", source: "RV1909",
        verse: { ref: "Génesis 1:1" },
        sentence: "En el principio creó Dios los cielos y la ___.",
        answer: "tierra", options: ["tierra","agua","mar","luz"],
      },
      {
        type: "multiple_choice", lang: "es", source: "RV1909",
        verse: { ref: "Génesis 1:1" },
        question: "Como se diz 'criou' em espanhol?",
        answer: "creó", options: ["creó","hizo","formó","llamó"],
      },
      {
        type: "match_pairs", lang: "es", source: "RV1909",
        verse: { ref: "Génesis 1:1" },
        pairs: [
          { pt:"princípio", target:"principio" },
          { pt:"Deus",      target:"Dios"      },
          { pt:"céus",      target:"cielos"    },
          { pt:"terra",     target:"tierra"    },
        ],
      },
    ],
  },

  // ═══════════════════════════════════════════════════════
  // LESSON 2 — John 3:16
  // NIV: "For God so loved the world that he gave his one and only Son."
  // NVI: "Porque Deus amou o mundo de tal maneira que deu o seu Filho unigênito."
  // RV1909: "Porque de tal manera amó Dios al mundo, que ha dado a su Hijo unigénito."
  // ═══════════════════════════════════════════════════════
  {
    id: 2, stage: 1, title: "Amor", icon: "❤️", xpReward: 25,
    exercises: [
      // ── ENGLISH (NIV) ──────────────────────────────────
      {
        type: "translate_to_target", lang: "en", source: "NIV",
        verse: { ref: "João 3:16", ptBR: "Porque Deus amou o mundo de tal maneira que deu o seu Filho unigênito." },
        target: "For God so loved the world that he gave his one and only Son.",
        wordBank: ["For","God","so","loved","the","world","that","he","gave","his","one","and","only","Son","eternal","life","us"],
      },
      {
        type: "fill_blank", lang: "en", source: "NIV",
        verse: { ref: "John 3:16" },
        sentence: "For God so ___ the world that he gave his one and only Son.",
        answer: "loved", options: ["loved","created","saved","blessed"],
      },
      {
        type: "fill_blank", lang: "en", source: "NIV",
        verse: { ref: "John 3:16" },
        sentence: "For God so loved the world that he ___ his one and only Son.",
        answer: "gave", options: ["gave","sent","offered","promised"],
      },
      {
        type: "multiple_choice", lang: "en", source: "NIV",
        verse: { ref: "John 3:16" },
        question: "Por que Deus deu seu Filho unigênito?",
        answer: "Because He loved the world",
        options: ["Because He loved the world","To fulfill the law","To judge mankind","To save only Israel"],
      },
      {
        type: "match_pairs", lang: "en", source: "NIV",
        verse: { ref: "John 3:16" },
        pairs: [
          { pt:"amou",   target:"loved" },
          { pt:"mundo",  target:"world" },
          { pt:"deu",    target:"gave"  },
          { pt:"Filho",  target:"Son"   },
        ],
      },
      // ── SPANISH (RV1909) ───────────────────────────────
      {
        type: "translate_to_target", lang: "es", source: "RV1909",
        verse: { ref: "Juan 3:16", ptBR: "Porque Deus amou o mundo de tal maneira que deu o seu Filho unigênito." },
        target: "Porque de tal manera amó Dios al mundo, que ha dado a su Hijo unigénito.",
        wordBank: ["Porque","de","tal","manera","amó","Dios","al","mundo","que","ha","dado","a","su","Hijo","unigénito","amor","gracia"],
      },
      {
        type: "fill_blank", lang: "es", source: "RV1909",
        verse: { ref: "Juan 3:16" },
        sentence: "Porque de tal manera ___ Dios al mundo, que ha dado a su Hijo unigénito.",
        answer: "amó", options: ["amó","creó","salvó","llamó"],
      },
      {
        type: "fill_blank", lang: "es", source: "RV1909",
        verse: { ref: "Juan 3:16" },
        sentence: "Porque de tal manera amó Dios al mundo, que ha dado a su Hijo ___.",
        answer: "unigénito", options: ["unigénito","eterno","santo","amado"],
      },
      {
        type: "multiple_choice", lang: "es", source: "RV1909",
        verse: { ref: "Juan 3:16" },
        question: "Como se diz 'Filho' em espanhol?",
        answer: "Hijo", options: ["Hijo","Padre","hermano","Señor"],
      },
      {
        type: "match_pairs", lang: "es", source: "RV1909",
        verse: { ref: "Juan 3:16" },
        pairs: [
          { pt:"amou",   target:"amó"   },
          { pt:"maneira",target:"manera"},
          { pt:"deu",    target:"dado"  },
          { pt:"Filho",  target:"Hijo"  },
        ],
      },
    ],
  },

  // ═══════════════════════════════════════════════════════
  // LESSON 3 — Psalm 119:105
  // NIV: "Your word is a lamp for my feet, a light on my path."
  // NVI: "A tua palavra é lâmpada que ilumina os meus passos e luz que clareia o meu caminho."
  // RV1909: "Lámpara es a mis pies tu palabra, y lumbrera a mi camino."
  // ═══════════════════════════════════════════════════════
  {
    id: 3, stage: 1, title: "Luz", icon: "✨", xpReward: 30,
    exercises: [
      // ── ENGLISH (NIV) ──────────────────────────────────
      {
        type: "translate_to_target", lang: "en", source: "NIV",
        verse: { ref: "Salmos 119:105", ptBR: "A tua palavra é lâmpada que ilumina os meus passos e luz que clareia o meu caminho." },
        target: "Your word is a lamp for my feet, a light on my path.",
        wordBank: ["Your","word","is","a","a","lamp","for","my","my","feet","light","on","path","guide","way","torch"],
      },
      {
        type: "fill_blank", lang: "en", source: "NIV",
        verse: { ref: "Psalm 119:105" },
        sentence: "Your word is a ___ for my feet, a light on my path.",
        answer: "lamp", options: ["lamp","torch","candle","lantern"],
      },
      {
        type: "fill_blank", lang: "en", source: "NIV",
        verse: { ref: "Psalm 119:105" },
        sentence: "Your word is a lamp for my feet, a light on my ___.",
        answer: "path", options: ["path","road","way","steps"],
      },
      {
        type: "multiple_choice", lang: "en", source: "NIV",
        verse: { ref: "Psalm 119:105" },
        question: "A palavra de Deus é comparada a quê no Salmo 119:105?",
        answer: "A lamp and a light",
        options: ["A lamp and a light","A sword","A fire","A shield"],
      },
      {
        type: "match_pairs", lang: "en", source: "NIV",
        verse: { ref: "Psalm 119:105" },
        pairs: [
          { pt:"palavra",  target:"word"  },
          { pt:"lâmpada",  target:"lamp"  },
          { pt:"pés",      target:"feet"  },
          { pt:"caminho",  target:"path"  },
        ],
      },
      // ── SPANISH (RV1909) ───────────────────────────────
      {
        type: "translate_to_target", lang: "es", source: "RV1909",
        verse: { ref: "Salmo 119:105", ptBR: "A tua palavra é lâmpada que ilumina os meus passos e luz que clareia o meu caminho." },
        target: "Lámpara es a mis pies tu palabra, y lumbrera a mi camino.",
        wordBank: ["Lámpara","es","a","a","mis","pies","tu","palabra","y","lumbrera","mi","camino","luz","senda","vida"],
      },
      {
        type: "fill_blank", lang: "es", source: "RV1909",
        verse: { ref: "Salmo 119:105" },
        sentence: "___ es a mis pies tu palabra, y lumbrera a mi camino.",
        answer: "Lámpara", options: ["Lámpara","Luz","Fuego","Estrella"],
      },
      {
        type: "fill_blank", lang: "es", source: "RV1909",
        verse: { ref: "Salmo 119:105" },
        sentence: "Lámpara es a mis pies tu palabra, y lumbrera a mi ___.",
        answer: "camino", options: ["camino","alma","corazón","vida"],
      },
      {
        type: "multiple_choice", lang: "es", source: "RV1909",
        verse: { ref: "Salmo 119:105" },
        question: "Como se diz 'pés' em espanhol?",
        answer: "pies", options: ["pies","manos","ojos","brazos"],
      },
      {
        type: "match_pairs", lang: "es", source: "RV1909",
        verse: { ref: "Salmo 119:105" },
        pairs: [
          { pt:"palavra",  target:"palabra"  },
          { pt:"pés",      target:"pies"     },
          { pt:"caminho",  target:"camino"   },
          { pt:"lâmpada",  target:"Lámpara"  },
        ],
      },
    ],
  },

  // ═══════════════════════════════════════════════════════
  // LESSON 4 — Hebrews 11:1
  // NIV: "Now faith is confidence in what we hope for and assurance about what we do not see."
  // NVI: "Ora, a fé é a certeza daquilo que esperamos e a prova das coisas que não vemos."
  // RV1909: "Es pues la fe la sustancia de las cosas que se esperan."
  // ═══════════════════════════════════════════════════════
  {
    id: 4, stage: 2, title: "Fé", icon: "🙏", xpReward: 35,
    exercises: [
      // ── ENGLISH (NIV) ──────────────────────────────────
      {
        type: "translate_to_target", lang: "en", source: "NIV",
        verse: { ref: "Hebreus 11:1", ptBR: "Ora, a fé é a certeza daquilo que esperamos e a prova das coisas que não vemos." },
        target: "Now faith is confidence in what we hope for and assurance about what we do not see.",
        wordBank: ["Now","faith","is","confidence","in","what","what","we","we","hope","for","and","assurance","about","do","not","see","believe","trust"],
      },
      {
        type: "fill_blank", lang: "en", source: "NIV",
        verse: { ref: "Hebrews 11:1" },
        sentence: "Now faith is ___ in what we hope for and assurance about what we do not see.",
        answer: "confidence", options: ["confidence","certainty","trust","belief"],
      },
      {
        type: "fill_blank", lang: "en", source: "NIV",
        verse: { ref: "Hebrews 11:1" },
        sentence: "Now faith is confidence in what we hope for and ___ about what we do not see.",
        answer: "assurance", options: ["assurance","proof","knowledge","hope"],
      },
      {
        type: "multiple_choice", lang: "en", source: "NIV",
        verse: { ref: "Hebrews 11:1" },
        question: "Segundo Hebreus 11:1, a fé é certeza do quê?",
        answer: "What we hope for",
        options: ["What we hope for","What we can see","What we already have","What others tell us"],
      },
      {
        type: "match_pairs", lang: "en", source: "NIV",
        verse: { ref: "Hebrews 11:1" },
        pairs: [
          { pt:"fé",        target:"faith"      },
          { pt:"certeza",   target:"confidence" },
          { pt:"esperança", target:"hope"       },
          { pt:"prova",     target:"assurance"  },
        ],
      },
      // ── SPANISH (RV1909) ───────────────────────────────
      {
        type: "translate_to_target", lang: "es", source: "RV1909",
        verse: { ref: "Hebreos 11:1", ptBR: "Ora, a fé é a certeza daquilo que esperamos e a prova das coisas que não vemos." },
        target: "Es pues la fe la sustancia de las cosas que se esperan.",
        wordBank: ["Es","pues","la","la","fe","sustancia","de","las","cosas","que","se","esperan","bien","ven","demostración"],
      },
      {
        type: "fill_blank", lang: "es", source: "RV1909",
        verse: { ref: "Hebreos 11:1" },
        sentence: "Es pues la ___ la sustancia de las cosas que se esperan.",
        answer: "fe", options: ["fe","paz","amor","gracia"],
      },
      {
        type: "fill_blank", lang: "es", source: "RV1909",
        verse: { ref: "Hebreos 11:1" },
        sentence: "Es pues la fe la ___ de las cosas que se esperan.",
        answer: "sustancia", options: ["sustancia","demostración","prueba","base"],
      },
      {
        type: "multiple_choice", lang: "es", source: "RV1909",
        verse: { ref: "Hebreos 11:1" },
        question: "Como se diz 'fé' em espanhol?",
        answer: "fe", options: ["fe","amor","gracia","paz"],
      },
      {
        type: "match_pairs", lang: "es", source: "RV1909",
        verse: { ref: "Hebreos 11:1" },
        pairs: [
          { pt:"fé",        target:"fe"        },
          { pt:"esperança", target:"esperanza" },
          { pt:"coisas",    target:"cosas"     },
          { pt:"não vemos", target:"no se ven" },
        ],
      },
    ],
  },

  // ═══════════════════════════════════════════════════════
  // LESSON 5 — Philippians 4:7
  // NIV: "The peace of God, which transcends all understanding, will guard your hearts and your minds."
  // NVI: "E a paz de Deus, que excede todo o entendimento, guardará os seus corações e as suas mentes em Cristo Jesus."
  // RV1909: "La paz de Dios, que sobrepasa todo entendimiento, guardará vuestros corazones."
  // ═══════════════════════════════════════════════════════
  {
    id: 5, stage: 2, title: "Paz", icon: "🕊️", xpReward: 35,
    exercises: [
      // ── ENGLISH (NIV) ──────────────────────────────────
      {
        type: "translate_to_target", lang: "en", source: "NIV",
        verse: { ref: "Filipenses 4:7", ptBR: "E a paz de Deus, que excede todo o entendimento, guardará os seus corações e as suas mentes em Cristo Jesus." },
        target: "The peace of God, which transcends all understanding, will guard your hearts and your minds.",
        wordBank: ["The","peace","of","God","which","transcends","all","understanding","will","guard","your","your","hearts","and","minds","surpasses","souls","Christ"],
      },
      {
        type: "fill_blank", lang: "en", source: "NIV",
        verse: { ref: "Philippians 4:7" },
        sentence: "The peace of God, which ___ all understanding, will guard your hearts and your minds.",
        answer: "transcends", options: ["transcends","surpasses","exceeds","fills"],
      },
      {
        type: "fill_blank", lang: "en", source: "NIV",
        verse: { ref: "Philippians 4:7" },
        sentence: "The peace of God, which transcends all understanding, will ___ your hearts and your minds.",
        answer: "guard", options: ["guard","protect","fill","bless"],
      },
      {
        type: "multiple_choice", lang: "en", source: "NIV",
        verse: { ref: "Philippians 4:7" },
        question: "O que a paz de Deus guardará segundo Filipenses 4:7?",
        answer: "Your hearts and your minds",
        options: ["Your hearts and your minds","Your soul and spirit","Your home and family","Your hands and feet"],
      },
      {
        type: "match_pairs", lang: "en", source: "NIV",
        verse: { ref: "Philippians 4:7" },
        pairs: [
          { pt:"paz",          target:"peace"         },
          { pt:"entendimento", target:"understanding" },
          { pt:"guardará",     target:"guard"         },
          { pt:"corações",     target:"hearts"        },
        ],
      },
      // ── SPANISH (RV1909) ───────────────────────────────
      {
        type: "translate_to_target", lang: "es", source: "RV1909",
        verse: { ref: "Filipenses 4:7", ptBR: "E a paz de Deus, que excede todo o entendimento, guardará os seus corações e as suas mentes em Cristo Jesus." },
        target: "La paz de Dios, que sobrepasa todo entendimiento, guardará vuestros corazones.",
        wordBank: ["La","paz","de","Dios","que","sobrepasa","todo","entendimiento","guardará","vuestros","corazones","almas","mentes","Y"],
      },
      {
        type: "fill_blank", lang: "es", source: "RV1909",
        verse: { ref: "Filipenses 4:7" },
        sentence: "La paz de Dios, que ___ todo entendimiento, guardará vuestros corazones.",
        answer: "sobrepasa", options: ["sobrepasa","supera","excede","pasa"],
      },
      {
        type: "fill_blank", lang: "es", source: "RV1909",
        verse: { ref: "Filipenses 4:7" },
        sentence: "La paz de Dios, que sobrepasa todo entendimiento, ___ vuestros corazones.",
        answer: "guardará", options: ["guardará","protegerá","llenará","bendecirá"],
      },
      {
        type: "multiple_choice", lang: "es", source: "RV1909",
        verse: { ref: "Filipenses 4:7" },
        question: "Como se diz 'corações' em espanhol?",
        answer: "corazones", options: ["corazones","almas","mentes","manos"],
      },
      {
        type: "match_pairs", lang: "es", source: "RV1909",
        verse: { ref: "Filipenses 4:7" },
        pairs: [
          { pt:"paz",          target:"paz"            },
          { pt:"entendimento", target:"entendimiento"  },
          { pt:"excede",       target:"sobrepasa"      },
          { pt:"corações",     target:"corazones"      },
        ],
      },
    ],
  },

  // ═══════════════════════════════════════════════════════
  // LESSON 6 — Philippians 4:13
  // NIV: "I can do all this through him who gives me strength."
  // NVI: "Tudo posso naquele que me fortalece."
  // RV1909: "Todo lo puedo en Cristo que me fortalece."
  // ═══════════════════════════════════════════════════════
  {
    id: 6, stage: 2, title: "Força", icon: "💪", xpReward: 40,
    exercises: [
      // ── ENGLISH (NIV) ──────────────────────────────────
      {
        type: "translate_to_target", lang: "en", source: "NIV",
        verse: { ref: "Filipenses 4:13", ptBR: "Tudo posso naquele que me fortalece." },
        target: "I can do all this through him who gives me strength.",
        wordBank: ["I","can","do","all","this","through","him","who","gives","me","strength","things","Christ","power","God"],
      },
      {
        type: "fill_blank", lang: "en", source: "NIV",
        verse: { ref: "Philippians 4:13" },
        sentence: "I can do all this through him who ___ me strength.",
        answer: "gives", options: ["gives","brings","lends","offers"],
      },
      {
        type: "fill_blank", lang: "en", source: "NIV",
        verse: { ref: "Philippians 4:13" },
        sentence: "I can do all ___ through him who gives me strength.",
        answer: "this", options: ["this","things","it","that"],
      },
      {
        type: "multiple_choice", lang: "en", source: "NIV",
        verse: { ref: "Philippians 4:13" },
        question: "Quem nos fortalece segundo Filipenses 4:13?",
        answer: "Him (Christ who gives strength)",
        options: ["Him (Christ who gives strength)","The Holy Spirit alone","Our own will","The church"],
      },
      {
        type: "match_pairs", lang: "en", source: "NIV",
        verse: { ref: "Philippians 4:13" },
        pairs: [
          { pt:"posso",    target:"can"      },
          { pt:"tudo",     target:"all"      },
          { pt:"força",    target:"strength" },
          { pt:"através",  target:"through"  },
        ],
      },
      // ── SPANISH (RV1909) ───────────────────────────────
      {
        type: "translate_to_target", lang: "es", source: "RV1909",
        verse: { ref: "Filipenses 4:13", ptBR: "Tudo posso naquele que me fortalece." },
        target: "Todo lo puedo en Cristo que me fortalece.",
        wordBank: ["Todo","lo","puedo","en","Cristo","que","me","fortalece","Dios","da","fuerza","poder","hace"],
      },
      {
        type: "fill_blank", lang: "es", source: "RV1909",
        verse: { ref: "Filipenses 4:13" },
        sentence: "___ lo puedo en Cristo que me fortalece.",
        answer: "Todo", options: ["Todo","Algo","Nada","Mucho"],
      },
      {
        type: "fill_blank", lang: "es", source: "RV1909",
        verse: { ref: "Filipenses 4:13" },
        sentence: "Todo lo puedo en Cristo que me ___.",
        answer: "fortalece", options: ["fortalece","ayuda","guía","salva"],
      },
      {
        type: "multiple_choice", lang: "es", source: "RV1909",
        verse: { ref: "Filipenses 4:13" },
        question: "Como se diz 'força' em espanhol?",
        answer: "fuerza", options: ["fuerza","poder","amor","fe"],
      },
      {
        type: "match_pairs", lang: "es", source: "RV1909",
        verse: { ref: "Filipenses 4:13" },
        pairs: [
          { pt:"posso",     target:"puedo"     },
          { pt:"tudo",      target:"todo"      },
          { pt:"fortalece", target:"fortalece" },
          { pt:"força",     target:"fuerza"    },
        ],
      },
    ],
  },
];
