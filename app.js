/* 스페인어 단어장 — 서버 없이 index.html만 열면 동작합니다. */
(function () {
  'use strict';

  /* ================= 기본 도구 ================= */
  const KEY = 'vocab-es-v1';
  const $ = (s, r) => (r || document).querySelector(s);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const today = () => {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  };
  const shuffle = a => {
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  // 악센트(á, ñ, ü …)를 뗀 글자. ñ → n 도 포함
  const strip = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC');
  const WORD_RE = /[A-Za-z\u00C0-\u024F]+/g; // 라틴 글자(악센트 포함)로 된 단어
  const ACCENTS = ['á', 'é', 'í', 'ó', 'ú', 'ñ', 'ü', '¿', '¡'];

  /* ================= 화면 언어 ================= */
  // T('한국어', 'English') → 지금 설정된 언어의 문구
  const T = (ko, en) => (db && db.settings.lang === 'en') ? en : ko;

  /* ================= 기본 단어장 (처음 열 때 들어 있음, 탭 구분) ================= */
  const SAMPLE_NAME = 'Spanish 1 Unit 4 Vocab';
  // 교과서 4과 Vocabulario 쪽에는 있는데 수업 단어 목록에는 없던 것
  const UNIT4_BOOK = [
    'un gorro\tbeanie',
    'estampado/a\tpatterned',
    'llevar\tto wear, to carry',
    'llevarse\tto take, to buy',
    'ir de compras\tto go shopping',
    'ir de viaje\tto go on a trip',
    'ir al gimnasio\tto go to the gym',
    'ir al extranjero\tto go abroad',
    'ir al mercado\tto go to the market',
    'ir a la playa\tto go to the beach',
    'ir a la universidad\tto go to university',
    'ir a un hotel\tto go to a hotel',
    'ir a un cámping\tto go to a campsite',
    'ir a una tienda\tto go to a shop'
  ];
  const SAMPLE = [
    'blanco/a\twhite',
    'amarillo/a\tyellow',
    'rojo/a\tred',
    'negro/a\tblack',
    'azul/es\tblue',
    'marrón/ones\tbrown',
    'naranja\torange',
    'rosa/s\tpink',
    'púrpura, lila/s\tpurple',
    'verde/s\tgreen',
    'gris/es\tgrey',
    'beis\tbeige',
    'morado\tpurple',
    'rosado\tpink',
    '¿De qué color...?\tWhat color...?',
    'cien\t100',
    'ciento uno\t101',
    'ciento dos\t102',
    'doscientos\t200',
    'trescientos\t300',
    'cuatrocientos\t400',
    'quinientos\t500',
    'seiscientos\t600',
    'setecientos\t700',
    'ochocientos\t800',
    'novecientos\t900',
    'mil\t1000',
    'dos mil\t2000',
    'diez mil\t10,000',
    'veinte mil\t20,000',
    'cien mil\t100,000',
    'doscientos mil\t200,000',
    'un millón\t1,000,000',
    'dos millones\t2,000,000',
    'mil millones\t1,000,000,000',
    'un jersey\tjumper',
    'un bolso\tpurse',
    'unos vaqueros\tjeans',
    'unas zapatillas\tsneakers',
    'una camiseta\tt-shirt',
    'Poloche\tpolo shirt',
    'unas pulseras\tbracelets',
    'brazalete\tbracelet',
    'un vestido\tdress',
    'unos pantalones\tpants',
    'unos zapatos\tshoes',
    'una bufanda\tscarf',
    'una gorra\tcap',
    'una camisa\tshirt',
    'una falda\tskirt',
    'un abrigo\tcoat',
    'unas botas\tboots',
    'unas gafas\tglasses',
    'una chaqueta\tjacket',
    'un cinturón\tbelt',
    'unas sandalias\tsandals',
    'bonito/a\tpretty',
    'fea\tugly',
    'elegante\telegant',
    'informal\tinformal',
    'clásica\tclassic',
    'práctica\tpractical',
    'moderno\tmodern',
    'original(es)\toriginal',
    'de manga corta\tshort sleeved',
    'de manga larga\tlong sleeved',
    'de tirantes\tsleeveless',
    'de rayas\tstriped',
    'de cuadros\tcheckered',
    'barata\tcheap',
    'cara\texpensive',
    'viaje\ttrip',
    'extranjero\tforeign',
    'mercado\tmarket',
    'mucho\tmany (quantifier)',
    'mucho + noun\ta lot of',
    'muy + adj.\tvery',
    'tener que + infinitive\tto have to do something',
    'preferir\tto prefer',
    ...UNIT4_BOOK
  ].join('\n');

  // 교과서 페이지: 외모 · 성격 · 음악 · 가족
  const SAMPLE2_NAME = 'Spanish 1 Unit 5 Vocab';
  const SAMPLE2 = [
    // ASPECTO FÍSICO
    'un chico / una chica\tboy / girl',
    'un hombre\tman',
    'una mujer\twoman',
    'una persona\tperson',
    'bastante\tquite',
    'un poco\ta little (only with negative adjectives)',
    'guapo/a\tgood-looking',
    'feo/a\tugly',
    'alto/a\ttall',
    'bajo/a\tshort (height)',
    'delgado/a\tthin',
    'gordo/a\tfat',
    'normal\taverage / normal',
    'moreno/a\tdark-haired',
    'rubio/a\tblond',
    'castaño/a\tbrown-haired',
    'calvo/a\tbald',
    'tiene\the/she has',
    'el pelo\thair',
    'la barba\tbeard',
    'el bigote\tmoustache',
    'los ojos\teyes',
    'corto\tshort (hair)',
    'largo\tlong',
    'liso\tstraight (hair)',
    'rizado\tcurly',
    'Tiene el pelo rubio.\tHe/She has blond hair.',
    // CARÁCTER
    'parece\the/she seems',
    'divertido/a\tfun',
    'aburrido/a\tboring',
    'abierto/a\topen / outgoing',
    'cerrado/a\treserved',
    'serio/a\tserious',
    'simpático/a\tnice / friendly',
    'tímido/a\tshy',
    'inteligente\tintelligent',
    'alegre\tcheerful',
    'agradable\tpleasant',
    'sociable\tsociable',
    'interesante\tinteresting',
    '¿Qué tal la nueva profesora?\tWhat is the new teacher like?',
    'Parece bastante interesante.\tShe seems quite interesting.',
    // LA MÚSICA
    'la música\tmusic',
    'el músico / la música\tmusician',
    'cantante\tsinger',
    'bailarín/a\tdancer',
    'compositor/a\tcomposer',
    'música electrónica\telectronic music',
    'música clásica\tclassical music',
    'el grupo de música\tband',
    'escuchar música\tto listen to music',
    'bailar\tto dance',
    'ir a conciertos\tto go to concerts',
    'ir a festivales\tto go to festivals',
    'escuchar música en vivo\tto listen to live music',
    'tocar un instrumento\tto play an instrument',
    'ir a karaokes\tto go to karaoke',
    // LA FAMILIA
    'los padres\tparents',
    'el padre\tfather',
    'la madre\tmother',
    'los hijos\tchildren (sons and daughters)',
    'el hijo\tson',
    'la hija\tdaughter',
    'los abuelos\tgrandparents',
    'el abuelo\tgrandfather',
    'la abuela\tgrandmother',
    'los hermanos\tsiblings',
    'el hermano\tbrother',
    'la hermana\tsister',
    'el exmarido\tex-husband',
    'la exmujer\tex-wife',
    'el novio / la novia\tboyfriend / girlfriend',
    'el compañero / la compañera\tpartner',
    'la pareja\tpartner / couple'
  ].join('\n');

  // 기본 단어장 목록. id는 한 번 넣은 단어장을 다시 넣지 않으려고 씀 (지운 단어장은 되살리지 않음)
  // 정렬 번호 (Spanish 1의 0~9과 다음에 Spanish 2). 과별 단어장이 아니면 -1
  const unitNo = x => { const m = /^Spanish (\d+) Unit (\d+) Vocab$/.exec(x.name); return m ? m[1] * 100 + +m[2] : -1; };
  const isUnit = x => unitNo(x) >= 0;
  const BUILTINS = [
    { key: 'unit4', name: SAMPLE_NAME, text: SAMPLE },
    { key: 'descr-music-family', name: SAMPLE2_NAME, text: SAMPLE2 },
    ...(window.UNITS || [])   // 나머지 과는 units.js, Spanish 2는 units2.js
  ].sort((a, b) => unitNo(a) - unitNo(b));

  /* ================= 가져오기 파서 ================= */
  // 한 줄 = 카드 하나, 줄마다 "첫 번째" 구분자에서만 나눔 (뜻 안의 쉼표는 그대로 유지)
  // 오류 이유는 코드(nosep/noterm/nodef)로 저장하고, 보여줄 때 번역
  // 탭 대신 쓸 수 있는 것: 아이폰 등에서 복사하면 탭이 공백 여러 개·특수 공백으로 바뀌기도 함
  const TAB_LIKE = /[ \u00A0]{2,}|[\u00A0\u2000-\u200A\u202F\u3000]| +[-–—:=] +/;
  function parse(text, sep) {
    const rows = [], errs = [];
    const lines = text.replace(/^\uFEFF/, '').split(/\r\n|\n|\r|\u2028|\u2029/);
    lines.forEach((line, i) => {
      if (!line.trim()) return;
      let k = line.indexOf(sep), len = sep.length;
      if (k < 0 && sep === '\t') {
        const lead = line.match(/^\s*/)[0].length; // 줄 앞 공백은 건너뜀
        const m = TAB_LIKE.exec(line.slice(lead));
        if (m) { k = lead + m.index; len = m[0].length; }
      }
      if (k < 0) { errs.push({ n: i + 1, line, why: 'nosep' }); return; }
      const term = line.slice(0, k).trim().normalize('NFC');
      const def = line.slice(k + len).trim().normalize('NFC');
      if (!term) { errs.push({ n: i + 1, line, why: 'noterm' }); return; }
      if (!def) { errs.push({ n: i + 1, line, why: 'nodef' }); return; }
      rows.push({ term, def });
    });
    return { rows, errs };
  }

  /* ================= 저장 ================= */
  const makeCard = (term, def) => ({ id: uid(), term, def, right: 0, wrong: 0, almost: 0, last: null });

  function load() {
    try {
      const d = JSON.parse(localStorage.getItem(KEY));
      if (d && Array.isArray(d.sets)) return d;
    } catch (e) { /* 저장된 값이 없거나 깨짐 */ }
    return null;
  }
  function fixUp(d) {
    d.settings = Object.assign({ flashFront: 'term', autoFix: false, spellCheck: true, tab: 'sets', lang: 'en', typeDir: 'es' }, d.settings);
    // 시험 방식 맞춤법 검사로 바꾸면서, 예전에 켜져 있던 자동 고침은 한 번만 끔
    if (!d.settings.examSpell) { d.settings.autoFix = false; d.settings.examSpell = true; }
    d.daily = d.daily || {};
    return d;
  }

  let db = load();
  if (!db) db = { sets: [], current: null, daily: {}, settings: {}, builtins: [] };
  // 예전부터 쓰던 사람은 첫 기본 단어장(Unit 4)을 이미 받았거나 직접 가져왔으니 다시 넣지 않음
  if (!db.builtins) db.builtins = ['unit4'];
  // 아직 받지 않은 기본 단어장을 추가
  const setCount = db.sets.length;
  BUILTINS.forEach(b => {
    if (db.builtins.includes(b.key)) return;
    const s = { id: uid(), name: b.name, cards: parse(b.text, '\t').rows.map(x => makeCard(x.term, x.def)), created: Date.now() };
    db.sets.push(s);
    db.builtins.push(b.key);
    if (!db.current) db.current = s.id;
  });
  // 예전 이름으로 저장된 기본 단어장은 새 이름으로 바꿈 (단어·기록은 그대로)
  db.sets.forEach(s => { if (s.name === 'Aspecto, carácter, música, familia') s.name = SAMPLE2_NAME; });
  // Unit 4: 이름 변경 + 오타 수정 (단어별 기록은 그대로)
  const UNIT4_FIX = {
    'amarillio/a': 'amarillo/a', 'marron/ones': 'marrón/ones', 'pulpura, lila/s': 'púrpura, lila/s',
    'mill millones': 'mil millones', 'unos vapueros': 'unos vaqueros', 'un camiseta': 'una camiseta',
    'brasalete': 'brazalete', 'un gorra': 'una gorra', 'una comisa': 'una camisa', 'una cahqueta': 'una chaqueta'
  };
  db.sets.forEach(s => {
    if (s.name !== 'Unit 4: colores, números, ropa') return;
    s.name = SAMPLE_NAME;
    s.cards.forEach(c => {
      if (UNIT4_FIX[c.term]) c.term = UNIT4_FIX[c.term];
      if (c.term === 'una camisa' && c.def === 'blous') c.def = 'shirt';
    });
  });
  // 이미 있는 Unit 4 단어장에 교과서 단어를 한 번만 덧붙임 (기존 단어·기록은 그대로)
  if (!db.builtins.includes('unit4-book')) {
    db.sets.filter(s => s.name === SAMPLE_NAME).forEach(s => {
      const have = new Set(s.cards.map(c => c.term.toLowerCase()));
      parse(UNIT4_BOOK.join('\n'), '\t').rows.forEach(x => {
        if (!have.has(x.term.toLowerCase())) s.cards.push(makeCard(x.term, x.def));
      });
    });
    db.builtins.push('unit4-book');
  }
  // 과별 단어장이 새로 들어왔으면 과 번호 순서로 정리 (직접 만든 단어장의 자리는 그대로)
  if (db.sets.length > setCount) {
    const units = db.sets.filter(isUnit).sort((a, b) => unitNo(a) - unitNo(b));
    let k = 0;
    db.sets = db.sets.map(s => isUnit(s) ? units[k++] : s);
  }
  fixUp(db);

  let warnedStorage = false;
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(db)); }
    catch (e) {
      if (!warnedStorage) {
        warnedStorage = true;
        toast(T('저장하지 못했어요. 브라우저 저장 공간이나 개인정보 보호 모드를 확인해 주세요.',
          "Couldn't save. Check your browser storage or private mode."));
      }
    }
  }

  const cur = () => db.sets.find(s => s.id === db.current) || db.sets[0] || null;
  const mastered = c => c.right >= 2 && c.right > c.wrong;
  const seen = c => c.right + c.wrong + c.almost + (c.half || 0) > 0; // half: 반만 앎 (예전 기록에는 없음)

  function record(card, result) {
    card[result] = (card[result] || 0) + 1;
    card.last = result;
    const t = today();
    db.daily[t] = (db.daily[t] || 0) + 1;
    save();
    renderHeader();
  }

  // 많이 틀린 단어일수록 자주 나오게 하는 가중치
  function weight(c) {
    if (!seen(c)) return 2;
    return Math.max(1, 1 + c.wrong * 2 + c.almost + (c.half || 0) - c.right);
  }
  function pick(pool, avoidId, wf) {
    wf = wf || weight;
    const p = pool.length > 1 ? pool.filter(c => c.id !== avoidId) : pool;
    const total = p.reduce((a, c) => a + wf(c), 0);
    let r = Math.random() * total;
    for (const c of p) { r -= wf(c); if (r < 0) return c; }
    return p[p.length - 1];
  }

  /* ----- 직접 입력 전용 출제 순서 -----
     카드마다 typing 기록을 따로 둠: tStreak(연속 정답 수), tAt(마지막으로 나온 문제 번호), tLast(마지막 결과).
     db.tTurn은 직접 입력/오답 복습에서 푼 문제 수. */
  const MISS_GAP = 3;       // 틀린 단어: 3문제 뒤에 다시
  const HALF_GAP = 6;       // 반만 아는 단어: 6문제 뒤에 다시
  const ONCE_GAP = 10;      // 한 번 맞힌 단어: 10문제 뒤부터 복습
  const learnedGap = n => 30 * Math.pow(2, n - 2); // 연속 2번: 30문제 뒤, 3번: 60, 4번: 120 …
  const MISS_SHARE = 0.5;   // 다시 낼 틀린 단어가 있으면 절반은 그 단어
  const HALF_SHARE = 0.35;  // 남은 문제 중 다시 낼 '반만 아는' 단어의 비율
  const NEW_SHARE = 0.75;   // 나머지 중 3/4은 새 단어, 1/4은 복습
  function typeState(c) {
    if (c.tStreak != null) return { streak: c.tStreak, at: c.tAt, last: c.tLast };
    // 예전 기록만 있는 카드: 마지막이 맞음이면 한 번 맞힌 걸로 봄, 언제 나왔는지는 모름(오래 전)
    if (!seen(c)) return null;
    return { streak: c.last === 'right' ? 1 : 0, at: -Infinity, last: c.last };
  }
  // 단어 상태: kind = 'new' | 'miss' | 'once' | 'learned', due = 다시 낼 때가 됐는지, over = 기다린 비율
  function typeDue(c) {
    const st = typeState(c);
    if (!st) return { kind: 'new', due: true, over: 1 };
    const gap = (db.tTurn || 0) - st.at;
    const kind = st.last === 'half' ? 'half' : st.last !== 'right' || st.streak === 0 ? 'miss' : st.streak === 1 ? 'once' : 'learned';
    const need = kind === 'miss' ? MISS_GAP : kind === 'half' ? HALF_GAP : kind === 'once' ? ONCE_GAP : learnedGap(st.streak);
    return { kind, due: gap >= need, over: gap / need };
  }
  function pickType(pool, avoidId) {
    const p = pool.length > 1 ? pool.filter(c => c.id !== avoidId) : pool;
    const info = new Map(p.map(c => [c, typeDue(c)]));
    const of = f => p.filter(c => { const d = info.get(c); return d.due && f(d.kind); });
    const miss = of(k => k === 'miss'), half = of(k => k === 'half'), fresh = of(k => k === 'new'), recap = of(k => k === 'once' || k === 'learned');
    // 틀린 단어는 많이 틀린 것부터, 복습은 한 번 맞힌 단어가 연속 정답 단어보다 3배 자주
    const fromMiss = () => pick(miss, null, c => 1 + c.wrong + c.almost);
    const fromRecap = () => pick(recap, null, c => info.get(c).kind === 'once' ? 3 : 1);
    const fromFresh = () => fresh[Math.floor(Math.random() * fresh.length)];
    // 새 단어도 복습할 단어도 없으면 틀린 단어를 반만 아는 단어보다 2배 자주
    if (!fresh.length && !recap.length && (miss.length || half.length)) return pick(miss.concat(half), null, c => info.get(c).kind === 'miss' ? 2 : 1);
    if (miss.length && Math.random() < MISS_SHARE) return fromMiss();
    if (half.length && Math.random() < HALF_SHARE) return pick(half, null, () => 1);
    if (fresh.length && recap.length) return Math.random() < NEW_SHARE ? fromFresh() : fromRecap();
    if (fresh.length) return fromFresh();
    if (recap.length) return fromRecap();
    // 모두 아직 때가 아니면(작은 단어장) 가장 오래 기다린 단어
    return p.reduce((best, c) => info.get(c).over > info.get(best).over ? c : best, p[0]);
  }
  function recordType(card, r) {
    db.tTurn = (db.tTurn || 0) + 1;
    const prev = typeState(card);
    card.tStreak = r === 'right' ? ((prev && prev.last === 'right') ? prev.streak : 0) + 1 : 0;
    card.tAt = db.tTurn;
    card.tLast = r;
  }

  /* ================= 악센트 사전 (자동 고침용) ================= */
  const BUILTIN = ('año años mañana niño niña niños niñas señor señora señorita español española españoles ' +
    'baño cumpleaños pequeño pequeña sueño otoño compañero compañera montaña enseñar diseño dueño extraño ' +
    'también está están estás estáis sábado miércoles teléfono música médico médica película plátano lápiz ' +
    'árbol fácil difícil útil azúcar café papá mamá sofá allá acá aquí allí así jamás además después detrás ' +
    'según quizás adiós perdón canción lección habitación estación información nación región religión ' +
    'televisión conversación corazón ratón jamón limón melón razón avión camión balón botón opinión pasión ' +
    'inglés francés japonés alemán holandés portugués irlandés ' +
    'qué cómo dónde cuándo cuánto cuánta cuántos cuántas quién quiénes cuál cuáles más aún ' +
    'número página práctica rápido rápida último última público pública química matemáticas física ' +
    'gramática simpático simpática antipático antipática fantástico fantástica clásico político económico ' +
    'histórico típico típica océano pájaro sílaba lámpara cámara brújula ' +
    'día días tío tía tíos río frío baúl maíz país países oído reír sonreír oír increíble ' +
    'bebé menú champú jóvenes exámenes imágenes todavía policía economía alegría energía geografía ' +
    'biología fotografía tecnología librería panadería cafetería frutería fútbol béisbol común ' +
    'éxito último próximo próxima difíciles fáciles débil árabe cómodo cómoda pingüino vergüenza ' +
    'cigüeña lingüística bilingüe').split(' ');
  // 악센트 없이도 올바른 단어 (예: que/qué, esta/está) → 자동 고침 안 하고 "확인 필요"로만 표시
  const AMBIG = ('el tu mi si mas se de te aun solo que como donde cuando cuanto cuanta cuantos cuantas ' +
    'quien quienes cual cuales esta estas este ese esa papa mama practica publico numero ultimo ultima ' +
    'publica rio animo continuo').split(' ');

  // 자주 쓰는 스페인어 단어: 단어장에 없어도 맞는 단어로 보고, 철자 추천에도 씀
  const COMMON = ('el la los las un una unos unas lo le les y o e u ni de del al a en con sin por para ' +
    'que se su sus mi mis tu tus nuestro nuestra es son soy eres somos estoy está están estás estamos hay ' +
    'muy más menos pero no sí yo tú él ella nosotros nosotras ellos ellas usted ustedes me te nos ' +
    'este esta estos estas ese esa esos esas aquí allí ahora siempre nunca también tampoco porque ' +
    'tengo tiene tienen tienes tenemos hace hacer ser estar ir voy va vas vamos van tener ver dar decir ' +
    'uno dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciséis ' +
    'diecisiete dieciocho diecinueve veinte veintiuno veintidós veintitrés treinta cuarenta cincuenta ' +
    'sesenta setenta ochenta noventa cien ciento doscientos trescientos cuatrocientos quinientos ' +
    'seiscientos setecientos ochocientos novecientos mil millón millones primero primera segundo segunda ' +
    'bien mal bueno buena malo mala grande pequeño pequeña mucho mucha muchos muchas poco poca otro otra ' +
    'hoy mañana ayer día noche tarde semana mes año hora casa todo toda todos todas cada mismo ' +
    'hola gracias favor perdón buenos buenas días tardes noches adiós luego hasta señor señora ' +
    'qué cómo dónde cuándo quién cuál cuánto mucho gusto encantado encantada vale claro ' +
    'puedo puede quiero quiere necesito gusta gustan como come vivo vive hablo habla tiene').split(' ');
  let DICT = new Map();
  let PLAIN = new Set();
  let KNOWN = new Set(); // 맞는 단어로만 인정 (단어장 단어의 성·수 변화형). 악센트 뗀 철자
  let MINE = new Set();  // 내 단어장에 있는 단어 (철자 추천에서 먼저 보여 줌). 악센트 뗀 철자
  // blanco → blanca, blancos, blancas / azul → azules / feliz → felices
  function inflect(k) {
    const out = [];
    if (/o$/.test(k)) out.push(k.slice(0, -1) + 'a', k + 's', k.slice(0, -1) + 'as');
    else if (/a$/.test(k)) out.push(k + 's', k.slice(0, -1) + 'o', k.slice(0, -1) + 'os');
    else if (/e$/.test(k)) out.push(k + 's');
    else if (/z$/.test(k)) out.push(k.slice(0, -1) + 'ces');
    else if (/[lrndjys]$/.test(k)) out.push(k + 'es', k + 'a', k + 'as');
    if (/on$/.test(k)) out.push(k.slice(0, -2) + 'ones', k.slice(0, -2) + 'ona', k.slice(0, -2) + 'onas');
    return out;
  }
  function addWord(w) {
    w = w.toLowerCase().normalize('NFC');
    const k = strip(w);
    if (k === w) { PLAIN.add(w); return; }
    if (!DICT.has(k)) DICT.set(k, new Set());
    DICT.get(k).add(w);
  }
  function buildDict() {
    DICT = new Map();
    PLAIN = new Set(AMBIG);
    BUILTIN.forEach(addWord);
    COMMON.forEach(addWord);
    // 내 단어장의 단어도 사전에 넣음 (악센트 없이 들어 있는 단어는 올바른 단어로 취급)
    // blanco/a → blanca, azul/es → azules 같은 변형도 넣음
    MINE = new Set();
    const addMine = w => { addWord(w); MINE.add(strip(w.toLowerCase().normalize('NFC'))); };
    db.sets.forEach(s => s.cards.forEach(c => {
      (c.term.match(WORD_RE) || []).forEach(addMine);
      variants(c.term).forEach(v => (v.match(WORD_RE) || []).forEach(addMine));
    }));
    // 기말 문제의 정답도 넣음 (맞는 답에 밑줄이 안 생기게). vos 형태는 문제에 안 나와서 뺌
    const addFinal = es => finForms(es).forEach(f => (f.match(WORD_RE) || []).forEach(addWord));
    [window.FINAL, window.FINAL2].filter(Boolean).forEach(f => {
      f.units.forEach(u => u.parts.forEach(p => {
        (p.words || []).forEach(w => addFinal(w.split('|')[0]));
        (p.quiz || []).forEach(q => { if (typeof q[1] === 'string') q[1].split('|').forEach(addFinal); });
      }));
      Object.values(f.verbs).forEach(v => f.persons.forEach((who, i) => { if (who !== 'vos') addFinal(v[i + 1]); }));
    });
    // 철자 추천용 단어 목록: 악센트 뗀 철자 → 올바른 형태들
    VOCAB = [];
    PLAIN.forEach(w => { if (w.length > 1) VOCAB.push([w, w]); });
    DICT.forEach((forms, k) => forms.forEach(f => VOCAB.push([k, f])));
    // 단어장 단어의 성·수 변화형은 틀린 철자로 표시하지 않음 (amarillo/a → amarillas)
    KNOWN = new Set();
    VOCAB.forEach(([k]) => { if (k.length > 2) inflect(k).forEach(x => KNOWN.add(x)); });
  }
  let VOCAB = [];
  function finForms(full) { // rojo/a, doscientos/as, estar casado/a → 쓸 수 있는 형태들
    return full.split(' / ').flatMap(x => {
      const m = /^(.*\S)\/(a|as)$/.exec(x);
      return m ? [m[1], m[1].replace(/os?$/, '') + m[2]] : [x];
    });
  }

  // 두 철자가 몇 글자 다른지 (바꿈·빠짐·더함·옆 글자 뒤바뀜). max를 넘으면 일찍 멈춤
  function editDist(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    let p2 = null, p = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
      const c = [i];
      let low = i;
      for (let j = 1; j <= b.length; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        let v = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + cost);
        if (p2 && i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, p2[j - 2] + 1);
        c[j] = v;
        if (v < low) low = v;
      }
      if (low > max) return max + 1;
      p2 = p; p = c;
    }
    return p[b.length];
  }
  // 비슷한 철자의 단어 (짧은 단어는 1글자, 6글자 이상은 2글자까지 차이) — 가까운 순으로 최대 3개
  function similar(w) {
    const k = strip(w);
    // 허용하는 차이: 4글자 이하 1글자, 5~8글자 2글자, 9글자 이상 3글자
    const max = k.length <= 4 ? 1 : k.length <= 8 ? 2 : 3;
    // 악센트 뗀 철자가 같은 단어(rio/río)는 하나만: 악센트 있는 형태를 우선
    const found = new Map();
    for (const [vk, f] of VOCAB) {
      if (vk.length < 3) continue; // a, el 같은 짧은 단어는 추천하지 않음
      const d = editDist(k, vk, max);
      if (d > max) continue;
      const prev = found.get(vk);
      if (!prev || prev.d > d || (prev.f === vk && f !== vk)) found.set(vk, { d, vk, f, mine: MINE.has(vk) });
    }
    // 가까운 순 → 내 단어장 단어 → 첫 글자가 같은 것 → 길이가 비슷한 것
    return [...found.values()].sort((a, b) => a.d - b.d
      || b.mine - a.mine
      || (b.vk[0] === k[0]) - (a.vk[0] === k[0])
      || Math.abs(a.vk.length - k.length) - Math.abs(b.vk.length - k.length))
      .slice(0, 3).map(x => x.f);
  }

  // 단어 하나 검사: null(문제 없음) / {type:'err'|'maybe'|'typo', forms:[...]}
  function check(word) {
    const w = word.toLowerCase().normalize('NFC');
    const k = strip(w);
    const forms = DICT.get(k);
    if (!forms) {
      if (PLAIN.has(w) || KNOWN.has(w) || w.length < 3) return null;
      // 악센트가 없어야 하는 단어에 악센트를 붙임 (pérro → perro)
      if (w !== k && (PLAIN.has(k) || KNOWN.has(k))) return { type: 'err', forms: [k] };
      // 모르는 단어면 비슷한 철자를 찾아 추천
      const near = similar(w);
      return near.length ? { type: 'typo', forms: near } : null;
    }
    if (forms.has(w)) return null;
    if (w === k && PLAIN.has(w)) {
      // el/tu/mi/si 같은 짧은 단어는 너무 자주 나와서 표시하지 않음
      return w.length > 2 ? { type: 'maybe', forms: [...forms] } : null;
    }
    return { type: 'err', forms: [...forms] };
  }
  function matchCase(src, f) {
    if (src.length > 1 && src === src.toUpperCase()) return f.toUpperCase();
    if (src[0] !== src[0].toLowerCase()) return f[0].toUpperCase() + f.slice(1);
    return f;
  }

  /* ================= 채점 ================= */
  const norm = s => s.normalize('NFC').toLowerCase()
    .replace(/(\d)[,.](?=\d{3}\b)/g, '$1')   // 20,000 = 20.000 = 20000
    .replace(/[¿¡?!.,;:"“”«»]/g, ' ').replace(/\s+/g, ' ').trim();
  // "blanco/a", "azul/es", "marrón/ones" 처럼 / 뒤가 어미면 → blanco, blanca, blanco/a 모두 정답
  const SUFFIX = /^(a|as|o|os|s|es|ones|ona|onas|ora|oras|ra|ras|na|nas)$/i;
  const SUF_RE = /([A-Za-z\u00C0-\u024F]+)\s*\/\s*([A-Za-z\u00C0-\u024F]+)/;
  function suffixForms(w, suf) {
    const out = [w];
    if (/^s/i.test(suf) || !/[aeiouáéíóú]$/i.test(w)) out.push(w + suf);  // rosa/s → rosas, azul/es → azules
    if (/[aeiouáéíóú]$/i.test(w)) out.push(w.slice(0, -1) + suf);         // blanco/a → blanca
    if (/[oó]n$/i.test(w) && /^o/i.test(suf)) out.push(w.slice(0, -2) + suf); // marrón/ones → marrones
    if (/[áéíóú]n$/i.test(w) && /^a/i.test(suf)) out.push(strip(w) + suf);     // bailarín/a → bailarina
    return out;
  }
  function variants(term) {
    const raw = [];
    const add = t => raw.push(t, t.replace(/\([^)]*\)/g, ' '), t.replace(/[()]/g, ' '));
    add(term);
    const m = term.match(SUF_RE);
    if (m && SUFFIX.test(m[2])) {
      const pre = term.slice(0, m.index), post = term.slice(m.index + m[0].length);
      suffixForms(m[1], m[2]).forEach(f => variants(pre + f + post).forEach(v => raw.push(v)));
    } else if (term.includes('/')) {
      term.split('/').forEach(p => { if (p.trim().length > 1) add(p); });  // tú / usted → 둘 다 정답
    }
    return [...new Set(raw.map(norm).filter(Boolean))];
  }
  // 관사: 정답에 있어도 안 써도 맞음 (el perro → perro). 영어 뜻은 a/an/the/to
  const ARTS = {
    es: 'el|la|los|las|un|una|unos|unas',
    en: 'a|an|the|to'
  };
  const artRes = {};
  Object.keys(ARTS).forEach(k => {
    artRes[k] = new RegExp(`^((?:${ARTS[k]})(?:\\s*/\\s*(?:${ARTS[k]}))*)\\s+(?=\\S)`);
  });
  // "el/la estudiante" → { arts: ['el','la'], rest: 'estudiante' }
  function splitArt(s, lang) {
    const m = s.match(artRes[lang]);
    if (!m) return { arts: [], rest: s };
    return { arts: m[1].split('/').map(a => a.trim()), rest: s.slice(m[0].length) };
  }
  // 스페인어 답을 느슨하게 비교: 악센트와 관사(문장 가운데 것도)를 뺀 글자
  const artWords = new Set(ARTS.es.split('|'));
  const artsIn = s => s.split(' ').filter(w => artWords.has(w));
  const plain = s => strip(s.split(' ').filter(w => !artWords.has(w)).join(' '));
  // dir: 'es' = 스페인어로 답하기, 'def' = 뜻으로 답하기
  // 돌려주는 값: { r: 'right'|'almost'|'half'|'wrong', why: ''|'accent'|'article'|'part' }
  // 악센트가 없거나 관사를 안 쓴 것은 정답. 틀린 관사를 쓴 것만 '거의 맞음'
  function grade(input, term, dir) {
    dir = dir || 'es';
    const lang = dir === 'es' ? 'es' : 'en';
    const x = norm(input);
    if (!x) return { r: 'wrong', why: '' };
    // 정답 후보: 원래 형태 + 관사 뗀 형태. 뜻 방향은 쉼표/세미콜론으로 나뉜 뜻 각각도 정답
    const pieces = [term];
    if (dir !== 'es') term.split(/;|,(?!\d)/).forEach(p => { if (p.trim()) pieces.push(p); });
    const A = new Set(), arts = new Set();
    pieces.forEach(p => {
      const head = splitArt(norm(p), lang);
      head.arts.forEach(a => arts.add(a));
      [...variants(p), ...variants(head.rest)].forEach(v => {
        const sp = splitArt(v, lang);
        sp.arts.forEach(a => arts.add(a));
        A.add(v); A.add(sp.rest);
      });
    });
    const xi = splitArt(x, lang);
    const has = v => A.has(v);
    const hasLoose = v => { const sv = strip(v); return [...A].some(a => strip(a) === sv); };
    // 스페인어에서 다른 관사를 쓰면 (el casa) 거의 맞음
    const wrongArt = lang === 'es' && xi.arts.length && arts.size && !xi.arts.some(a => arts.has(a));
    if (has(x) || has(xi.rest)) return wrongArt && !has(x) ? { r: 'almost', why: 'article' } : { r: 'right', why: '' };
    if (hasLoose(x) || hasLoose(xi.rest)) return wrongArt ? { r: 'almost', why: 'article' } : { r: 'right', why: 'accent' };
    if (lang === 'es' && plain(x)) { // 가운데 관사를 뺀 경우: leer el periódico → leer periódico
      const hit = [...A].filter(v => plain(v) === plain(x));
      if (hit.length) return artsIn(x).every(a => hit.some(v => artsIn(v).includes(a))) ? { r: 'right', why: '' } : { r: 'almost', why: 'article' };
    }
    if (isPart(xi.rest, pieces, lang)) return { r: 'half', why: 'part' }; // 맞음도 틀림도 아님
    return { r: 'wrong', why: '' };
  }
  // 여러 단어로 된 정답의 일부만 쓴 경우 (ver series → series)는 "반만 앎". 이어진 낱말만 인정하고,
  // 작은 말(de, a, to …)만 쓴 것과 괄호 속 설명은 제외
  const SMALL = {
    es: 'el la los las un una unos unas de del a al en con por para que y o se me te nos os le les lo su sus mi tu',
    en: 'a an the to of in on at for from with and or be is my your his her one some'
  };
  function isPart(typed, pieces, lang) {
    const small = SMALL[lang].split(' '), words = strip(typed).split(' ');
    if (words.every(w => small.includes(w))) return false;
    const sought = ' ' + words.join(' ') + ' ';
    return pieces.some(p => variants(p.replace(/\([^)]*\)/g, ' ')).some(v => {
      const full = strip(v);
      return full.split(' ').length > words.length && (' ' + full + ' ').includes(sought);
    }));
  }
  buildDict(); // variants()를 쓰므로 채점 코드 다음에 실행
  // 악센트가 있는 글자에 표시
  const markAccents = t => [...t].map(ch => (strip(ch) !== ch || ch === '¿' || ch === '¡') ? '<mark>' + esc(ch) + '</mark>' : esc(ch)).join('');

  /* ================= 화면 상태 ================= */
  const main = $('#main');
  let tab = db.settings.tab;
  let fc = null;      // 플래시카드
  let cq = null;      // 객관식
  const tq = { type: null, review: null }; // 직접 입력 / 오답 복습
  let spell = null;   // 지금 화면의 입력창 도우미
  let wEdit = null;   // 단어장 화면에서 고치는 중인 카드 id
  let lastEs = null;  // 악센트 버튼이 글자를 넣을 스페인어 입력칸
  let impDraft = { name: '', text: '', sep: 'tab', custom: '' };

  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => t.classList.remove('show'), 2600);
  }

  // index.html의 고정 글자(data-ko / data-en)를 지금 언어로
  function applyStatic() {
    const en = db.settings.lang === 'en';
    document.documentElement.lang = en ? 'en' : 'ko';
    document.title = en ? 'Spanish Vocab' : '스페인어 단어장';
    document.querySelectorAll('[data-ko]').forEach(el => { el.textContent = en ? el.dataset.en : el.dataset.ko; });
    document.querySelectorAll('[data-ko-label]').forEach(el => el.setAttribute('aria-label', en ? el.dataset.enLabel : el.dataset.koLabel));
    applyTheme();
    const picked = { lang: db.settings.lang, theme: db.settings.theme || 'auto', size: db.settings.size || 'normal', newcap: String(newCap()) };
    Object.keys(picked).forEach(k => document.querySelectorAll(`[data-act="${k}"]`).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === picked[k]))));
  }

  // 화면 색과 글자 크기. '자동'은 기기의 밝게/어둡게 설정을 따라감
  const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');
  function applyTheme() {
    const th = db.settings.theme || 'auto';
    document.documentElement.dataset.theme = th === 'auto' ? (darkQuery.matches ? 'dark' : 'light') : th;
    document.documentElement.dataset.size = db.settings.size || 'normal';
  }
  if (darkQuery.addEventListener) darkQuery.addEventListener('change', applyTheme);

  const QUIZ = ['choice', 'type', 'review']; // '퀴즈' 탭 안의 세 가지 방식
  function quizNav() {
    const seg = (v, label) => `<button type="button" data-act="tab" data-tab="${v}" aria-pressed="${tab === v}">${label}</button>`;
    return `<div class="seg quiznav" role="group" aria-label="${T('퀴즈 방식', 'Quiz type')}">${seg('choice', T('객관식', 'Multiple choice'))}${seg('type', T('직접 입력', 'Type it'))}${seg('review', T('오답 복습', 'Mistakes'))}</div>`;
  }

  // 단어장 목록은 과정별로 접었다 펴는 묶음. 과별 단어장이 아닌 것은 "내 단어장"
  const setOpen = new Set(); // 펼쳐 둔 묶음 (옆 메뉴와 단어장 화면이 같이 씀)
  // 이름을 바꾼 기본 단어장도 제 과를 찾음: 카드 대부분(70% 이상)이 그 과의 단어면 같은 과로 봄.
  // 몇 단어만 겹치는 직접 만든 단어장은 빼려고, 그 과 단어의 절반 이상이 있어야 함
  let builtinWords = null;
  function unitOf(set) {
    if (isUnit(set)) return unitNo(set);
    builtinWords = builtinWords || BUILTINS.map(b => ({ no: unitNo(b), words: new Set(parse(b.text, '\t').rows.map(r => r.term.toLowerCase())) }));
    const hit = builtinWords.find(b => {
      const n = set.cards.filter(c => b.words.has(c.term.toLowerCase())).length;
      return n >= set.cards.length * 0.7 && n >= b.words.size * 0.5;
    });
    return hit ? hit.no : -1;
  }
  // 듣는 수업에 맞춰 Spanish 1 또는 2를 숨김 (db.settings.hideCourse). 직접 만든 단어장은 항상 보이고, 기록은 그대로
  const courseOfSet = set => Math.max(0, Math.floor(unitOf(set) / 100));
  const isHidden = set => !!db.settings.hideCourse && courseOfSet(set) === db.settings.hideCourse;
  function setGroups(item, wrap) {
    const s = cur(), by = new Map(), no = new Map();
    db.sets.filter(x => !isHidden(x)).forEach(x => {
      no.set(x, unitOf(x));
      const id = no.get(x) >= 0 ? 'Spanish ' + Math.floor(no.get(x) / 100) : 'mine';
      if (!by.has(id)) by.set(id, []);
      by.get(id).push(x);
    });
    return [...by.keys()].sort((a, b) => (a === 'mine') - (b === 'mine') || a.localeCompare(b)).map(id => {
      const sets = by.get(id).sort((a, b) => no.get(a) - no.get(b)), open = setOpen.has(id);
      return `<div><button type="button" class="gunit" data-act="setgroup" data-v="${id}" aria-expanded="${open}">
        <span>${id === 'mine' ? T('내 단어장', 'My sets') : id}</span><span class="muted">${T(sets.length + '개', sets.length + (sets.length === 1 ? ' set' : ' sets'))}</span>
        ${!open && sets.includes(s) ? `<span class="badge-on">${T('선택됨', 'Selected')}</span>` : ''}</button>
        ${open ? wrap(sets.map(item).join('')) : ''}</div>`;
    }).join('');
  }

  // 좁은 화면에서 고른 탭이 가려져 있으면 보이게 밀어 줌
  function showTab() {
    const bar = $('.tabs-in'), on = bar.querySelector('[aria-current]');
    if (on) {
      const x = on.getBoundingClientRect(), y = bar.getBoundingClientRect();
      if (x.right > y.right) bar.scrollLeft += x.right - y.right + 12; else if (x.left < y.left) bar.scrollLeft -= y.left - x.left + 12;
    }
  }
  // 글꼴이 늦게 오거나 글자 크기를 바꿔서 탭 너비가 달라졌을 때도
  if (window.ResizeObserver) new ResizeObserver(showTab).observe($('#roadTab'));

  function renderHeader() {
    const curId = (cur() || {}).id;
    $('#setSel').innerHTML = db.sets.length
      ? setGroups(s => `<button type="button" data-act="setpick" data-id="${esc(s.id)}"${s.id === curId ? ' aria-current="true"' : ''}>${esc(s.name)} <span class="muted">${s.cards.length}</span></button>`,
        items => `<div class="gtopics">${items}</div>`)
      : `<p class="muted">${T('단어장 없음', 'No sets')}</p>`;
    const off = db.settings.hideCourse || 0;
    $('#setSel').innerHTML += `<div class="course-hide">${[1, 2].map(c => `<button type="button" data-act="hidecourse" data-v="${c}"${off && off !== c ? ' disabled' : ''}>${off === c ? T(`Spanish ${c} 보이기`, `Show Spanish ${c}`) : T(`Spanish ${c} 숨기기`, `Hide Spanish ${c}`)}</button>`).join('')}</div>`;
    const n = db.daily[today()] || 0;
    $('#today').textContent = T('오늘 ' + n + '문제', 'Today: ' + n);
    const set = cur();
    $('#setChip').textContent = set ? set.name : T('단어장 없음', 'No sets');
    document.querySelectorAll('.tabs button, #menu [data-tab]').forEach(b => {
      if (b.dataset.tab === tab || (b.dataset.tab === 'quiz' && QUIZ.includes(tab))) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    });
    showTab();
  }

  /* ================= 게임 ================= */
  // open: 앞면이 보이는 채로 빨리 맞추기 / hidden: 뒤집힌 카드를 기억해서 맞추기 / yn: 예·아니요 / cross: 가로세로 낱말 / search: 낱말 찾기
  // 한 번 나온 단어는 단어장의 단어가 다 나올 때까지 그 게임에 다시 안 나옴 (단어장의 seen[게임]에 카드 id 저장)
  const GAMES = { open: ['빨리 맞추기', 'Speed match'], hidden: ['기억해서 맞추기', 'Memory flip'], yn: ['예 / 아니요', 'Yes or No'], cross: ['가로세로 낱말', 'Crossword'], search: ['낱말 찾기', 'Word search'] };
  let game = null, gameClock = null;
  const gameMode = () => GAMES[db.settings.gameMode] ? db.settings.gameMode : 'open';
  // 겹치는 뜻이나 글자가 없게 n개 고름. 많이 틀린 단어가 먼저 나올 때가 많음
  function drawFrom(cards, n, got, keyOf) {
    const pool = cards.slice(), out = got.slice(), keys = new Set(out.flatMap(keyOf));
    while (out.length < n && pool.length) {
      const c = pick(pool);
      pool.splice(pool.indexOf(c), 1);
      const k = keyOf(c);
      if (k.some(x => keys.has(x))) continue;
      k.forEach(x => keys.add(x)); out.push(c);
    }
    return out;
  }
  const cardKeys = c => ['t:' + norm(c.term), 'd:' + norm(c.def)];
  // 아직 안 나온 단어에서 고름. 3개도 안 남았으면 나왔던 단어로 채우고 새 바퀴를 시작 (wrap)
  function drawCards(s, mode, cards, n, keyOf) {
    const used = new Set((s.seen || {})[mode]);
    const fresh = drawFrom(cards.filter(c => !used.has(c.id)), n, [], keyOf || cardKeys);
    if (fresh.length >= 3) return { list: fresh, wrap: false };
    return { list: drawFrom(cards.filter(c => used.has(c.id)), n, fresh, keyOf || cardKeys), wrap: true };
  }
  // 화면에 나온 단어를 '나옴'으로 기록. 그리는 중에는 부르지 않음 (저장하기 때문)
  function gameUse(ids) {
    const s = db.sets.find(x => x.id === game.setId);
    if (!s) return;
    const all = s.seen = s.seen || {}, had = game.wrap ? [] : all[game.mode] || [];
    game.wrap = false;
    all[game.mode] = [...new Set(had.concat(ids))];
    save();
  }
  function gameUseAll() {
    if (!game || game.used || game.none) return;
    game.used = true;
    gameUse(game.mode === 'yn' ? game.qs.slice(0, game.n + 1).map(q => q.id) : game.mode === 'cross' || game.mode === 'search' ? game.words.map(w => w.id) : game.tiles.map(x => x.id));
  }
  function newGame(s) {
    const mode = gameMode();
    clearInterval(gameClock);
    game = { setId: s.id, mode };
    if (mode === 'yn') return newYesNo(s);
    if (mode === 'cross') return newCross(s);
    if (mode === 'search') return newSearch(s);
    const { list, wrap } = drawCards(s, mode, s.cards, 6), tiles = [];
    list.forEach(c => tiles.push({ id: c.id, es: true, text: c.term }, { id: c.id, es: false, text: c.def }));
    // 마지막 판이 6쌍보다 적으면 기록은 남기지 않음 (쉬워서 불공평함)
    Object.assign(game, { wrap, full: list.length >= Math.min(6, s.cards.length), tiles: shuffle(tiles), sel: [], done: new Set(), tries: 0, start: 0, end: 0, wait: null, record: false });
  }
  const gameSec = () => game.start ? Math.floor(((game.end || Date.now()) - game.start) / 1000) : 0;
  const gameStat = () => T(`${gameSec()}초 · ${game.tries}번 시도`, `${gameSec()}s · tries: ${game.tries}`);
  function viewGame(s) {
    if (!game || game.setId !== s.id) newGame(s);
    const m = game.mode;
    const body = game.none ? `<p class="hint">${T('이 단어장에는 이 게임을 할 만한 단어가 모자라요. 다른 단어장을 골라 보세요.', "This set doesn't have enough words that fit this game. Try another set.")}</p>`
      : m === 'yn' ? viewYesNo() : m === 'cross' ? viewCross() : m === 'search' ? viewSearch() : viewMatch(s);
    return `<section class="panel">
      <div class="gmodes" role="group" aria-label="${T('게임 고르기', 'Choose a game')}">${Object.keys(GAMES).map(v => `<button type="button" data-act="gmode" data-v="${v}" aria-pressed="${m === v}">${L(GAMES[v])}</button>`).join('')}</div>
      ${body}
      ${game.none ? '' : `<div class="row between gfoot"><span class="hint">${T('단어장의 단어가 다 나올 때까지 같은 단어는 다시 안 나와요.', "Words don't repeat until you've seen the whole set.")}</span>
        <button type="button" data-act="gnew">${T('새 게임', 'New game')}</button></div>`}
    </section>`;
  }
  function viewMatch(s) {
    const hidden = game.mode === 'hidden';
    const best = (s.best || {})[game.mode];
    const bestText = best == null ? '' : hidden ? T(`최고 기록: ${best}번 시도`, `Best: ${best} tries`) : T(`최고 기록: ${best}초`, `Best: ${best}s`);
    const tiles = game.tiles.map((x, i) => {
      const done = game.done.has(x.id), on = game.sel.includes(i);
      const down = hidden && !done && !on;
      return `<button type="button" class="tile${done ? ' done' : ''}${on ? ' on' : ''}${down ? ' down' : ''}" data-act="gtile" data-i="${i}"${done ? ' disabled' : ''}${down ? ` aria-label="${T('뒤집힌 카드', 'Face-down card')} ${i + 1}"` : `${x.es ? ' lang="es"' : ''}`}>${down ? '?' : esc(x.text)}</button>`;
    }).join('');
    const over = game.end ? `<div class="fb right"><h3>${game.record ? T('새 기록!', 'New best!') : T('다 맞췄어요!', 'All matched!')}</h3><p>${gameStat()}</p></div>` : '';
    return `<p class="hint">${hidden ? T('카드를 두 장씩 뒤집어 단어와 뜻의 짝을 찾으세요.', 'Flip two cards at a time to find each word and its meaning.')
        : T('단어와 뜻을 차례로 눌러 짝을 맞추세요.', 'Tap a word and then its meaning.')}</p>
      <p class="gstat"><span id="gStat">${gameStat()}</span> <span class="muted">${bestText}</span></p>
      <div class="tiles">${tiles}</div>
      ${over}`;
  }

  /* ---------- 예 / 아니요 ---------- */
  function newYesNo(s) {
    const { list, wrap } = drawCards(s, 'yn', s.cards, 10);
    const parts = d => d.split(/[,;\/]/).map(norm).filter(Boolean);
    const shown = new Set();
    const yes = shuffle(list.map((_, i) => i % 2 === 0)); // 예와 아니요를 반씩
    const qs = list.map((c, i) => {
      const mine = parts(c.def);
      // 뜻이 일부라도 겹치거나 같은 단어의 다른 뜻이면 가짜 뜻으로 쓰지 않음
      const fake = yes[i] ? null : shuffle(s.cards.filter(x => norm(x.term) !== norm(c.term) && !shown.has(norm(x.def)) && !parts(x.def).some(p => mine.includes(p))))[0];
      const def = fake ? fake.def : c.def;
      shown.add(norm(def));
      return { id: c.id, term: c.term, def: c.def, shown: def, yes: !fake };
    });
    Object.assign(game, { wrap, qs, n: 0, picked: null, missed: [], none: qs.length < 2 });
  }
  function viewYesNo() {
    const total = game.qs.length, q = game.qs[game.n];
    if (!q) {
      const ok = total - game.missed.length;
      return `<div class="fb ${ok === total ? 'right' : 'almost'}"><h3>${ok} / ${total}</h3><p>${ok === total ? T('다 맞았어요!', 'All correct!') : T('다시 볼 단어', 'Look at these again')}</p>
        ${game.missed.map(x => `<p><b lang="es">${esc(x.term)}</b> = ${esc(x.def)}</p>`).join('')}</div>`;
    }
    const done = game.picked != null, right = game.picked === q.yes;
    const btn = (v, label) => `<button type="button" data-act="ynpick" data-v="${v ? 1 : 0}" class="${done && v === q.yes ? 'ok' : done && v === game.picked ? 'no' : ''}"${done ? ' disabled' : ''}>${label}</button>`;
    return `<div class="toolbar"><span class="qlabel">${T('이 뜻이 맞나요?', 'Is this the right meaning?')}</span><span class="count">${game.n + 1} / ${total}</span></div>
      <div class="prompt ynterm" lang="es">${esc(q.term)}</div><p class="yndef">= ${esc(q.shown)}</p>
      <div class="ynbtns">${btn(true, T('예', 'Yes'))}${btn(false, T('아니요', 'No'))}</div>
      ${done ? `<div class="fb ${right ? 'right' : 'wrong'}"><h3>${right ? T('정답!', 'Correct!') : T('오답', 'Wrong')}</h3><p><span lang="es">${esc(q.term)}</span> = <b>${esc(q.def)}</b></p></div>
        <div class="row end" style="margin-top:12px"><button type="button" class="primary" id="ynNext" data-act="ynnext">${game.n + 1 < total ? T('다음', 'Next') : T('결과 보기', 'See score')}</button></div>`
        : `<p class="hint hide-sm" style="margin-top:12px">${T('Y / N 키로도 답할 수 있어요.', 'You can also press Y or N.')}</p>`}`;
  }
  function ynPick(yes) {
    const q = game && game.mode === 'yn' && !game.none && game.qs[game.n];
    if (!q || game.picked != null) return;
    game.picked = yes;
    if (yes !== q.yes) game.missed.push(q);
    gameUse([q.id]);
    render();
    const n = $('#ynNext'); if (n) n.focus({ preventScroll: true });
  }

  /* ---------- 가로세로 낱말과 낱말 찾기에 쓸 단어 ---------- */
  const gridKey = t => Array.from(t.normalize('NFC').toUpperCase()).map(ch => ch === 'Ñ' ? ch : strip(ch)).join('');
  // 'el abrigo' → ABRIGO, 'rojo/a' → ROJO, 'Hace calor.' → HACECALOR (4, 5). 못 쓰는 단어는 null
  function gridWord(c) {
    const t = c.term.split(' / ')[0].replace(/\(.*?\)/g, ' ').replace(/[¿¡?!.;:"“”…]/g, ' ').trim();
    let ws = t.split(/\s+/).map(w => w.split('/')[0]);
    if (ws.length > 1 && /^(el|la|los|las|un|una|unos|unas)$/i.test(ws[0])) ws = ws.slice(1);
    const w = gridKey(ws.join(''));
    return /^[A-ZÑ]{3,12}$/.test(w) ? { id: c.id, w, lens: ws.map(x => x.length).join(', '), show: c.term, def: c.def, right: c.right, wrong: c.wrong, card: c } : null;
  }
  function drawWords(s, mode, n) {
    const by = new Map();
    s.cards.forEach(c => { const g = gridWord(c); if (g) by.set(c.id, g); });
    const { list, wrap } = drawCards(s, mode, s.cards.filter(c => by.has(c.id)), n, c => ['w:' + by.get(c.id).w, 'd:' + norm(c.def)]);
    return { list: list.map(c => { const { id, w, lens, show, def } = by.get(c.id); return { id, w, lens, show, def, done: false }; }), wrap };
  }

  /* ---------- 가로세로 낱말 ---------- */
  const CW_MAX = 12, CW_WORDS = 8;
  function buildCross(cands) {
    let best = null;
    for (let t = 0; t < 60; t++) {
      const grid = new Map(), placed = [];
      let r0 = 0, r1 = 0, c0 = 0, c1 = 0;
      const put = (x, r, c, down) => {
        for (let i = 0; i < x.w.length; i++) {
          const k = (down ? r + i : r) + ',' + (down ? c : c + i), g = grid.get(k) || { ch: x.w[i] };
          g[down ? 'd' : 'a'] = true; grid.set(k, g);
        }
        placed.push({ x, r, c, down });
        r0 = Math.min(r0, r); c0 = Math.min(c0, c);
        r1 = Math.max(r1, down ? r + x.w.length - 1 : r); c1 = Math.max(c1, down ? c : c + x.w.length - 1);
      };
      const fits = (w, r, c, down) => {
        const at = i => grid.get((down ? r + i : r) + ',' + (down ? c : c + i));
        const er = down ? r + w.length - 1 : r, ec = down ? c : c + w.length - 1;
        if (Math.max(r1, er) - Math.min(r0, r) >= CW_MAX || Math.max(c1, ec) - Math.min(c0, c) >= CW_MAX) return 0;
        if (at(-1) || at(w.length)) return 0;
        let hits = 0;
        for (let i = 0; i < w.length; i++) {
          const g = at(i);
          if (g) { if (g.ch !== w[i] || g[down ? 'd' : 'a']) return 0; hits++; }
          else { // 옆에 다른 낱말이 붙으면 안 됨
            const y = down ? r + i : r, z = down ? c : c + i;
            if (grid.has(down ? y + ',' + (z - 1) : (y - 1) + ',' + z) || grid.has(down ? y + ',' + (z + 1) : (y + 1) + ',' + z)) return 0;
          }
        }
        return hits;
      };
      const order = shuffle(cands.slice());
      put(order.shift(), 0, 0, Math.random() < 0.5);
      for (let round = 0; round < 2; round++) for (let j = 0; j < order.length && placed.length < CW_WORDS; j++) {
        const x = order[j], spots = [];
        grid.forEach((g, k) => {
          const [r, c] = k.split(',').map(Number);
          for (let i = 0; i < x.w.length; i++) if (x.w[i] === g.ch) [true, false].forEach(down => {
            const h = fits(x.w, down ? r - i : r, down ? c : c - i, down);
            if (h) spots.push({ r: down ? r - i : r, c: down ? c : c - i, down, h: h + Math.random() });
          });
        });
        if (!spots.length) continue;
        const p = spots.reduce((a, b) => b.h > a.h ? b : a);
        put(x, p.r, p.c, p.down); order.splice(j--, 1);
      }
      const score = placed.length * 1000 - (r1 - r0 + 1) * (c1 - c0 + 1);
      if (!best || score > best.score) best = { score, placed, r0, c0, R: r1 - r0 + 1, C: c1 - c0 + 1 };
    }
    return best;
  }
  function newCross(s) {
    let d = drawWords(s, 'cross', 14), b = d.list.length > 1 ? buildCross(d.list) : null;
    if (!d.wrap && b.placed.length < 3) { // 남은 새 단어끼리 안 엮이면 나왔던 단어도 섞음
      const all = drawWords({ cards: s.cards }, 'cross', 60).list, ids = new Set(d.list.map(x => x.id));
      d = { list: d.list.concat(shuffle(all.filter(x => !ids.has(x.id) && !d.list.some(y => y.w === x.w || norm(y.def) === norm(x.def)))).slice(0, 14)), wrap: true };
      b = buildCross(d.list);
    }
    if (!b || b.placed.length < 2) { game.none = true; return; }
    const cells = [], at = new Map(), words = b.placed.map(p => Object.assign(p.x, { r: p.r - b.r0, c: p.c - b.c0, down: p.down, cells: [] }))
      .sort((x, y) => x.r - y.r || x.c - y.c || x.down - y.down);
    let num = 0;
    words.forEach((w, wi) => {
      for (let i = 0; i < w.w.length; i++) {
        const r = w.down ? w.r + i : w.r, c = w.down ? w.c : w.c + i, k = r + ',' + c;
        if (!at.has(k)) { at.set(k, cells.length); cells.push({ r, c, ch: w.w[i], val: '', bad: false, num: 0 }); }
        const n = at.get(k);
        cells[n][w.down ? 'd' : 'a'] = wi; w.cells.push(n);
      }
      const first = cells[w.cells[0]];
      w.num = first.num = first.num || ++num;
    });
    Object.assign(game, { wrap: d.wrap, words, cells, R: b.R, C: b.C, word: 0, cell: words[0].cells[0], given: 0, end: 0 });
  }
  const cwLock = n => { const c = game.cells[n]; return (c.a != null && game.words[c.a].done) || (c.d != null && game.words[c.d].done); };
  function viewCross() {
    const label = w => `${w.num} ${w.down ? T('세로', 'Down') : T('가로', 'Across')}`;
    // 화면낭독기와 키보드 순서를 위해 위에서 아래, 왼쪽에서 오른쪽으로
    const order = game.cells.map((_, i) => i).sort((x, y) => game.cells[x].r - game.cells[y].r || game.cells[x].c - game.cells[y].c);
    const grid = order.map(n => {
      const c = game.cells[n];
      return `<span class="cwcell" style="grid-area:${c.r + 1}/${c.c + 1}">${c.num ? `<small>${c.num}</small>` : ''}<input type="text" data-cw="${n}" lang="es" value="${c.val}" inputmode="text" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" aria-label="${[c.a, c.d].filter(x => x != null).map(x => label(game.words[x])).join(', ')}"></span>`;
    }).join('');
    const list = down => game.words.map((w, i) => w.down !== down ? '' : `<li><button type="button" data-act="cwclue" data-i="${i}"><b>${w.num}</b> <span>${esc(w.def)} <span class="muted">(${w.lens})</span><span class="cwans" lang="es"></span></span></button></li>`).join('');
    const ok = game.words.length - game.given;
    return `${game.end ? `<div class="fb ${game.given ? 'almost' : 'right'}"><h3>${T('다 풀었어요!', 'Solved!')}</h3><p>${T(`${game.words.length}개 중 ${ok}개를 스스로 풀었어요.`, `You got ${ok} of ${game.words.length} words on your own.`)}</p></div>`
      : `<p class="hint">${T('뜻을 보고 스페인어를 쓰세요. 악센트와 관사(el, la, un, una)는 안 써도 되고, ñ는 n으로 써도 돼요.', 'Read the meaning and type the Spanish. Skip accents and articles (el, la, un, una). You can type n for ñ.')}</p>
      <p class="cwnow" id="cwNow" aria-live="polite"></p>`}
      <div class="cwgrid" style="grid-template-columns:repeat(${game.C},minmax(0,1fr));max-width:${game.C * 42}px">${grid}</div>
      ${game.end ? '' : `<div class="row cwtools"><button type="button" data-act="cwcheck">${T('틀린 글자 보기', 'Check letters')}</button><button type="button" data-act="cwshow">${T('이 단어 보여 주기', 'Show this word')}</button></div>`}
      <div class="cwclues"><div><h3>${T('가로', 'Across')}</h3><ul>${list(false)}</ul></div><div><h3>${T('세로', 'Down')}</h3><ul>${list(true)}</ul></div></div>`;
  }
  // 글자를 쓸 때마다 화면을 새로 그리면 휴대폰 키보드가 닫혀서, 모양만 바꿈
  function cwPaint() {
    if (tab !== 'game' || !game || game.mode !== 'cross' || game.none) return;
    const w = game.words[game.word];
    document.querySelectorAll('[data-cw]').forEach(el => {
      const n = +el.dataset.cw, c = game.cells[n], lock = cwLock(n);
      if (el.value !== c.val) el.value = c.val;
      el.readOnly = lock || !!game.end;
      el.className = (lock ? 'ok ' : c.bad ? 'bad ' : '') + (!game.end && w.cells.includes(n) ? 'word ' : '') + (!game.end && n === game.cell ? 'cur' : '');
    });
    document.querySelectorAll('[data-act="cwclue"]').forEach(b => {
      const x = game.words[+b.dataset.i];
      b.classList.toggle('done', x.done);
      b.setAttribute('aria-current', String(!game.end && +b.dataset.i === game.word));
      b.querySelector('.cwans').textContent = x.done ? x.show : '';
    });
    const now = $('#cwNow');
    if (now) now.textContent = `${w.num} ${w.down ? T('세로', 'Down') : T('가로', 'Across')}: ${w.def} (${w.lens})`;
  }
  function cwGo(n) { // 칸으로 이동
    game.cell = n;
    const el = document.querySelector(`[data-cw="${n}"]`);
    if (el && document.activeElement !== el) el.focus({ preventScroll: false });
    cwPaint();
  }
  function cwWord(i) { // 단어로 이동: 첫 빈칸, 없으면 첫 칸
    game.word = i;
    const w = game.words[i], open = w.cells.filter(n => !cwLock(n));
    cwGo(open.find(n => !game.cells[n].val) ?? open[0] ?? w.cells[0]);
  }
  function cwSolved() { // 다 맞은 단어를 잠금. 새로 맞은 단어가 있으면 true
    let hit = false;
    game.words.forEach(w => {
      if (w.done || !w.cells.every(n => game.cells[n].val === game.cells[n].ch)) return;
      w.done = hit = true;
    });
    if (game.words.every(w => w.done)) { game.end = Date.now(); render(); window.scrollTo(0, 0); }
    return hit;
  }
  function cwNextWord() {
    const n = game.words.length;
    for (let i = 1; i <= n; i++) { const j = (game.word + i) % n; if (!game.words[j].done) return cwWord(j); }
  }
  function cwInput(el, data) {
    if (!game || game.mode !== 'cross' || game.end) return;
    const n = +el.dataset.cw, c = game.cells[n];
    if (!el.value) { c.val = ''; c.bad = false; return cwPaint(); }
    let ch = gridKey((data || el.value).slice(-1));
    if (cwLock(n) || !/^[A-ZÑ]$/.test(ch)) { el.value = c.val; return; }
    if (ch === 'N' && c.ch === 'Ñ') ch = 'Ñ';
    c.val = ch; c.bad = false; el.value = ch;
    gameUseAll();
    const hit = cwSolved();
    if (game.end) return;
    if (hit && game.words[game.word].done) return cwNextWord();
    const cells = game.words[game.word].cells;
    const next = cells.slice(cells.indexOf(n) + 1).find(k => !cwLock(k));
    cwGo(next == null ? n : next);
  }
  function cwKey(e) {
    const n = +e.target.dataset.cw, c = game.cells[n], w = game.words[game.word];
    const step = { ArrowLeft: [0, -1], ArrowRight: [0, 1], ArrowUp: [-1, 0], ArrowDown: [1, 0] }[e.key];
    if (step) {
      e.preventDefault();
      // 그 방향으로 가장 가까운 칸
      const go = game.cells.map((x, i) => ({ i, d: (x.r - c.r) * step[0] + (x.c - c.c) * step[1], side: step[0] ? x.c - c.c : x.r - c.r })).filter(x => x.d > 0 && !x.side).sort((a, b) => a.d - b.d)[0];
      if (go) { const t = game.cells[go.i], k = step[0] ? t.d : t.a; if (k != null) game.word = k; cwGo(go.i); }
    } else if (e.key === 'Backspace' && (!c.val || cwLock(n))) {
      e.preventDefault();
      const prev = w.cells.slice(0, Math.max(0, w.cells.indexOf(n))).reverse().find(k => !cwLock(k));
      if (prev != null) { game.cells[prev].val = ''; game.cells[prev].bad = false; cwGo(prev); }
    } else if (e.key === ' ') { e.preventDefault(); cwTurn(n); }
    else if (e.key === 'Enter') { e.preventDefault(); if (!game.end) cwNextWord(); }
  }
  function cwTurn(n) { // 가로 ↔ 세로
    const c = game.cells[n];
    if (c.a != null && c.d != null) game.word = game.word === c.a ? c.d : c.a;
    cwPaint();
  }
  function cwFocus(n) {
    if (!game || game.mode !== 'cross' || game.end) return;
    const c = game.cells[n];
    game.cell = n;
    if (c.a !== game.word && c.d !== game.word) game.word = c.a != null && !(game.words[c.a].done && c.d != null) ? c.a : c.d;
    cwPaint();
  }
  function cwCheck() {
    let bad = 0;
    game.cells.forEach(c => { c.bad = !!c.val && c.val !== c.ch; if (c.bad) bad++; });
    cwPaint();
    toast(bad ? T(`틀린 글자 ${bad}개`, `${bad} wrong letter${bad === 1 ? '' : 's'}`) : game.cells.some(c => c.val) ? T('지금까지 다 맞아요', 'All good so far') : T('먼저 글자를 써 보세요', 'Type some letters first'));
  }
  function cwShow() {
    const w = game.words[game.word];
    if (w.done) return cwNextWord();
    game.given++;
    w.cells.forEach(n => { game.cells[n].val = game.cells[n].ch; game.cells[n].bad = false; });
    gameUseAll(); cwSolved();
    if (!game.end) cwNextWord();
  }

  /* ---------- 낱말 찾기 ---------- */
  function newSearch(s) {
    const d = drawWords(s, 'search', 8);
    if (d.list.length < 2) { game.none = true; return; }
    const N = Math.min(12, Math.max(10, ...d.list.map(x => x.w.length)));
    let best = null;
    for (let t = 0; t < 30 && (!best || best.words.length < d.list.length); t++) {
      const cells = Array(N * N).fill(''), words = [];
      d.list.slice().sort((a, b) => b.w.length - a.w.length).forEach(x => {
        for (let k = 0; k < 300; k++) {
          const [dr, dc] = [[0, 1], [1, 0], [1, 1], [-1, 1]][Math.floor(Math.random() * 4)], len = x.w.length - 1;
          const r = Math.floor(Math.random() * N), c = Math.floor(Math.random() * N);
          if (r + dr * len < 0 || r + dr * len >= N || c + dc * len >= N) continue;
          const at = Array.from(x.w, (_, i) => (r + dr * i) * N + c + dc * i);
          if (at.some((n, i) => cells[n] && cells[n] !== x.w[i]) || at.every(n => cells[n])) continue;
          at.forEach((n, i) => { cells[n] = x.w[i]; });
          words.push(Object.assign({}, x, { cells: at }));
          return;
        }
      });
      if (!best || words.length > best.words.length) best = { cells, words };
    }
    const fill = 'AAAAEEEEOOOIIUSSNNRRLLDDTTCCMMPPBGVHFJQZ';
    Object.assign(game, { wrap: d.wrap, N, words: shuffle(best.words), cells: best.cells.map(ch => ch || fill[Math.floor(Math.random() * fill.length)]), from: null, line: [], tip: null, peek: false, end: 0 });
  }
  function viewSearch() {
    const left = game.words.filter(w => !w.done).length;
    return `${game.end ? `<div class="fb right"><h3>${T('다 찾았어요!', 'You found them all!')}</h3></div>`
      : `<p class="hint">${T('뜻에 맞는 스페인어를 찾아 끌거나, 첫 글자와 끝 글자를 누르세요. 가로, 세로, 대각선으로 숨어 있고 악센트는 없어요.', 'Find the Spanish for each meaning. Drag across it, or tap its first and last letters. Words go across, down and diagonally, with no accents.')}</p>
      <div class="toolbar"><span class="count" aria-live="polite">${T(`남은 단어 ${left}개`, `${left} left`)}</span><span class="row"><button type="button" data-act="wshint">${T('힌트', 'Hint')}</button><button type="button" data-act="wspeek" aria-pressed="${game.peek}">${T('스페인어 보기', 'Show Spanish')}</button></span></div>`}
      <div class="wsbox"><div class="wsgrid" style="grid-template-columns:repeat(${game.N},minmax(0,1fr))">${game.cells.map((ch, n) => `<button type="button" data-ws="${n}" tabindex="${n === (game.focus || 0) ? 0 : -1}" aria-label="${ch}, ${T(`${Math.floor(n / game.N) + 1}행 ${n % game.N + 1}열`, `row ${Math.floor(n / game.N) + 1} column ${n % game.N + 1}`)}">${ch}</button>`).join('')}</div>
      <ul class="wslist">${game.words.map(w => `<li class="${w.done ? 'done' : ''}">${esc(w.def)} ${w.done || game.peek ? `<b lang="es">${esc(w.show)}</b>` : `<span class="muted">(${w.lens})</span>`}</li>`).join('')}</ul></div>`;
  }
  function wsPaint() {
    if (tab !== 'game' || !game || game.mode !== 'search' || game.none) return;
    const found = new Set(game.words.filter(w => w.done).flatMap(w => w.cells)), line = new Set(game.line);
    document.querySelectorAll('[data-ws]').forEach(b => {
      const n = +b.dataset.ws;
      b.className = line.has(n) || n === game.from ? 'on' : found.has(n) ? 'ok' : n === game.tip ? 'tip' : '';
    });
  }
  function wsLine(a, b) { // 두 칸을 잇는 곧은 줄. 곧지 않으면 null
    const N = game.N, r = Math.floor(b / N) - Math.floor(a / N), c = b % N - a % N, len = Math.max(Math.abs(r), Math.abs(c));
    if (r && c && Math.abs(r) !== Math.abs(c)) return null;
    return Array.from({ length: len + 1 }, (_, i) => a + (Math.sign(r) * N + Math.sign(c)) * i);
  }
  function wsTry(line) {
    const t = line.map(n => game.cells[n]).join(''), back = Array.from(t).reverse().join('');
    const w = game.words.find(x => !x.done && (x.w === t || x.w === back));
    if (!w) return false;
    w.done = true; w.cells = line; game.from = null; game.line = []; game.tip = null;
    gameUseAll();
    if (game.words.every(x => x.done)) game.end = Date.now();
    render();
    if (game.end) window.scrollTo(0, 0);
    return true;
  }
  function wsTap(n) {
    if (game.end) return;
    const line = game.from != null && game.from !== n && wsLine(game.from, n);
    if (line && wsTry(line)) return;
    game.from = game.from === n ? null : n; // 틀리면 방금 누른 칸이 새 시작
    game.line = [];
    wsPaint();
  }
  function wsHint() {
    const w = shuffle(game.words.filter(x => !x.done))[0];
    if (!w) return;
    gameUseAll();
    game.tip = w.cells[0]; wsPaint();
    toast(T(`'${w.def}'의 첫 글자를 표시했어요`, `Marked the first letter of "${w.def}"`));
  }
  let wsDrag = null; // 끄는 중: 시작 칸
  const wsAt = e => { const el = document.elementFromPoint(e.clientX, e.clientY), b = el && el.closest('[data-ws]'); return b ? +b.dataset.ws : null; };
  main.addEventListener('pointerdown', e => {
    const b = e.target.closest('[data-ws]');
    if (b && game && !game.end && e.button === 0) wsDrag = +b.dataset.ws;
    const cw = e.target.closest('[data-cw]');
    if (cw && cw === document.activeElement && game && !game.end) cwTurn(+cw.dataset.cw); // 같은 칸을 다시 누르면 방향 바꾸기
  });
  document.addEventListener('pointermove', e => {
    if (wsDrag == null || !game || game.mode !== 'search') return;
    const n = wsAt(e), line = n != null && n !== wsDrag && wsLine(wsDrag, n);
    if (line) { game.from = null; game.line = line; wsPaint(); }
    else if (n === wsDrag && game.line.length) { game.line = []; wsPaint(); }
  });
  document.addEventListener('pointerup', e => {
    const a = wsDrag; wsDrag = null;
    if (a == null || !game || game.mode !== 'search' || game.none) return;
    const n = wsAt(e), line = game.line;
    game.line = [];
    if (n === a) return wsTap(a);
    if (!line.length || !wsTry(line)) wsPaint();
  });
  document.addEventListener('pointercancel', () => { if (wsDrag != null) { wsDrag = null; if (game && game.line) { game.line = []; wsPaint(); } } });
  function wsKey(e) {
    const n = +e.target.dataset.ws, N = game.N;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault(); game.focus = n; wsTap(n);
    } else {
      const to = { ArrowLeft: n % N ? n - 1 : n, ArrowRight: n % N < N - 1 ? n + 1 : n, ArrowUp: n - N, ArrowDown: n + N }[e.key];
      if (to == null) return;
      e.preventDefault();
      if (to < 0 || to >= N * N) return;
      game.focus = to; e.target.tabIndex = -1;
      const b = document.querySelector(`[data-ws="${to}"]`); b.tabIndex = 0;
      return b.focus();
    }
    const b = document.querySelector(`[data-ws="${n}"]`); if (b) b.focus({ preventScroll: true });
  }

  /* ---------- 짝 맞추기 ---------- */
  function gameSettle() { // 틀린 두 장을 되돌림
    clearTimeout(game.wait); game.wait = null; game.sel = [];
  }
  function gameTap(i) {
    const s = cur();
    if (!s || !game || game.end) return;
    if (game.wait) gameSettle();
    const x = game.tiles[i];
    if (!x || game.done.has(x.id) || game.sel.includes(i)) return render();
    if (!game.start) {
      gameUseAll();
      game.start = Date.now();
      clearInterval(gameClock);
      gameClock = setInterval(() => {
        const el = $('#gStat');
        if (el && game && !game.end) el.textContent = gameStat();
      }, 500);
    }
    game.sel.push(i);
    let wrong = false;
    if (game.sel.length === 2) {
      const a = game.tiles[game.sel[0]];
      game.tries++;
      if (a.id === x.id && a.es !== x.es) {
        game.done.add(x.id); game.sel = [];
        if (game.done.size * 2 === game.tiles.length) {
          game.end = Date.now();
          clearInterval(gameClock);
          const score = game.mode === 'hidden' ? game.tries : gameSec();
          s.best = s.best || {};
          game.record = game.full && (s.best[game.mode] == null || score < s.best[game.mode]);
          if (game.record) { s.best[game.mode] = score; save(); }
        }
      } else wrong = true;
    }
    render();
    if (wrong) {
      game.sel.forEach(j => { const el = document.querySelector(`.tile[data-i="${j}"]`); if (el) el.classList.add('miss'); });
      const g = game;
      g.wait = setTimeout(() => {
        if (game !== g) return;
        gameSettle();
        if (tab === 'game') render();
      }, g.mode === 'hidden' ? 1100 : 600);
    }
    const next = document.querySelector(`.tile[data-i="${i}"]`);
    if (next && !next.disabled) next.focus({ preventScroll: true });
  }

  /* ================= 문법 ================= */
  // 단어장과 상관없이 grammar.js의 문제를 풂. 결과는 저장하지 않음
  let gram = null; // { key, order, n, picked, score }
  let gramCourse = 1;
  const gramOpen = new Set(); // 펼쳐 둔 과 ("과정-과")
  function startGram(key) {
    const topic = (window.GRAMMAR || []).find(x => x.key === key);
    if (!topic) { gram = null; return; }
    const order = topic.q.map((_, i) => i);
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    gram = { key, order, n: 0, picked: null, score: 0 };
  }
  // 아직 안 배운 단어: 기본 단어장에 처음 나오는 과가 지금 과보다 뒤이거나, 어디에도 없는 단어
  let firstUnit = null; // 단어 → 처음 나오는 과 (과정 * 100 + 과)
  function learnedBy(word, no) {
    if (!firstUnit) {
      firstUnit = new Map();
      BUILTINS.slice().sort((a, b) => unitNo(a) - unitNo(b)).forEach(b => parse(b.text, '\t').rows.forEach(r => {
        r.term.toLowerCase().split(/[^a-záéíóúüñ\/]+/).forEach(t => {
          const [base, suffix] = t.split('/'); // blanco/a → blanco, blanca
          if (!base) return;
          (suffix === 'a' ? [base, base.replace(/o$/, '') + 'a'] : [base]).forEach(x => { if (!firstUnit.has(x)) firstUnit.set(x, unitNo(b)); });
        });
      }));
    }
    // 복수형 · 여성형도 같은 단어로 봄
    return [word, word.replace(/s$/, ''), word.replace(/es$/, ''), word.replace(/a$/, 'o'), word.replace(/as$/, 'o'), word.replace(/os$/, 'o')]
      .some(f => firstUnit.has(f) && firstUnit.get(f) <= no);
  }
  // 문장 속 안 배운 단어의 뜻을 작게 보여 줌. 뜻풀이는 gloss.js
  // 문장에 나온 지명, 유명인, 어려운 말 (notes.js). 소문자 한 단어는 이미 배웠으면 뺌
  const LETTER = 'A-Za-zÁÉÍÓÚÜÑáéíóúüñ';
  const notesIn = (text, no) => (window.NOTES || []).filter(([w]) => {
    const word = /^[a-záéíóúüñ]+$/.test(w);
    return new RegExp(`(^|[^${LETTER}])${w}(?![${LETTER}])`, word ? 'i' : '').test(text) && !(word && learnedBy(w, no));
  }).map(([w, ko, en]) => ({ w, text: T(ko, en) }));
  const noteHtml = (title, items) => !items.length ? '' : `<p class="gloss"><span>${title}</span>${items.map(x => `<span class="gword"><b lang="es">${esc(x.w)}</b> ${esc(x.text)}</span>`).join('')}</p>`;
  function glossNote(text, no) {
    const gloss = window.GLOSS || {};
    const words = [...new Set(text.toLowerCase().match(/[a-záéíóúüñ]+/g) || [])]
      .filter(w => Object.prototype.hasOwnProperty.call(gloss, w) && !learnedBy(w, no));
    const items = words.map(w => ({ w: gloss[w][2] || w, text: T(gloss[w][0], gloss[w][1]) }));
    const names = notesIn(text, no).filter(x => !words.includes(x.w.toLowerCase()));
    return noteHtml(T('새 단어', 'New words'), items.concat(names));
  }
  function viewGrammar() {
    const off = db.settings.hideCourse || 0;
    const topics = (window.GRAMMAR || []).filter(x => (x.c || 1) !== off);
    if (gramCourse === off) gramCourse = 3 - off;
    const head = `<h2>${T('문법', 'Grammar')}</h2>
      <p class="hint">${T('문법 문제의 기록은 저장되지 않아요.', 'Grammar results are not saved.')}</p>`;
    const topic = gram && topics.find(x => x.key === gram.key);
    if (!topic) {
      const button = x => `<button type="button" data-act="gramtopic" data-k="${x.key}">${T(x.ko, x.en)} <span class="muted">${x.q.length}</span></button>`;
      // c: 과정 번호 (Spanish 1은 생략). 위의 버튼으로 과정을 고름
      const courseOf = x => x.c || 1;
      const courses = [...new Set(topics.map(courseOf))].map(c =>
        `<button type="button" data-act="gramcourse" data-v="${c}" aria-pressed="${c === gramCourse}">Spanish ${c}</button>`).join('');
      const mine = topics.filter(x => courseOf(x) === gramCourse);
      // 과마다 접었다 펴는 목록. 펼친 과는 문제를 풀고 돌아와도 그대로
      const groups = [...new Set(mine.map(x => x.u))].map(u => {
        const id = gramCourse + '-' + u, open = gramOpen.has(id), list = mine.filter(x => x.u === u);
        return `<div><button type="button" class="gunit" data-act="gramunit" data-v="${id}" aria-expanded="${open}">
          <span>${T(u + '과', 'Unit ' + u)}</span><span class="muted">${T(list.length + '개 주제', list.length + (list.length === 1 ? ' topic' : ' topics'))}</span></button>
          ${open ? `<div class="gtopics">${list.map(button).join('')}</div>` : ''}</div>`;
      }).join('');
      return `<section class="panel">${head}<div class="seg">${courses}</div><div class="gunits">${groups}</div></section>`;
    }
    const back = `<button type="button" data-act="gramback">${T('다른 주제', 'Other topics')}</button>`;
    if (gram.n >= gram.order.length) {
      return `<section class="panel">${head}<div class="fb right"><h3>${T('끝!', 'Done!')}</h3><p>${gram.score} / ${gram.order.length}</p></div>
        <div class="row between" style="margin-top:12px">${back}<button type="button" class="primary" data-act="gramtopic" data-k="${topic.key}">${T('다시 풀기', 'Try again')}</button></div></section>`;
    }
    const [text, options, answer, whyKo, whyEn] = topic.q[gram.order[gram.n]];
    const done = gram.picked != null, right = gram.picked === answer;
    const opts = options.map((o, i) => `<button type="button" lang="es" data-act="grampick" data-i="${i}" class="${done && i === answer ? 'ok' : done && i === gram.picked ? 'no' : ''}"${done ? ' disabled' : ''}>${esc(o)}</button>`).join('');
    return `<section class="panel">${head}
      <div class="toolbar">${back}<span class="muted">${T(topic.ko, topic.en)} · ${gram.n + 1} / ${gram.order.length}</span></div>
      <div class="prompt" lang="es">${esc(text)}</div>
      ${glossNote(text, (topic.c || 1) * 100 + topic.u)}
      <div class="gopts">${opts}</div>
      ${done ? `<div class="fb ${right ? 'right' : 'wrong'}"><h3>${right ? T('정답!', 'Correct!') : T('오답', 'Wrong')}</h3><p>${esc(T(whyKo, whyEn))}</p></div>
        <div class="row end" style="margin-top:12px"><button type="button" class="primary" data-act="gramnext">${T('다음', 'Next')}</button></div>` : ''}
    </section>`;
  }
  function gramPick(i) {
    const topic = gram && (window.GRAMMAR || []).find(x => x.key === gram.key);
    if (!topic || gram.picked != null) return;
    gram.picked = i;
    if (i === topic.q[gram.order[gram.n]][2]) gram.score++;
    render();
  }

  /* ================= Q2 기말 대비 ================= */
  // final1.js(Spanish 1), final2.js(Spanish 2)의 2~4과 정리와 문제. 숨긴 과정의 것은 안 보임. 주제별 최고 점수만 저장 (db.settings.finalBest)
  const FINALS = { 1: window.FINAL, 2: window.FINAL2 };
  // 전체 복습: 모든 과의 문제를 섞어 20개씩. 맞힌 문제는 전부 끝날 때까지 다시 안 나옴 (db.settings.finSeen에 문제 번호 저장)
  const MIX = { 'mix-all': ['전부 섞기', 'Everything'], 'mix-words': ['단어만', 'Vocab only'], 'mix-quiz': ['문법만', 'Grammar only'] };
  const MIX_N = 20, EXAM_N = 30;
  // 모의고사 1~3은 문제가 정해져 있고 서로 겹치지 않음. 'exam'은 매번 새로 섞음
  const EXAMS = { exam1: ['모의고사 1', 'Practice final 1'], exam2: ['모의고사 2', 'Practice final 2'], exam3: ['모의고사 3', 'Practice final 3'], exam: ['랜덤 모의고사', 'Random practice final'] };
  function fixedShuffle(a, seed) { // 언제 섞어도 같은 순서
    const out = a.slice();
    for (let i = out.length - 1; i > 0; i--) {
      seed = (seed * 1103515245 + 12345) % 2147483648;
      const j = Math.floor(seed / 2147483648 * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }
  let finPick = 1; // 둘 다 보일 때 고른 과정
  const finCourse = () => db.settings.hideCourse ? 3 - db.settings.hideCourse : finPick;
  const finData = () => FINALS[finCourse()];
  const finKey = id => (EXAMS[id] || id === 'verbs' || MIX[id]) && finCourse() === 2 ? id + '2' : id; // 점수 저장용 이름
  const finOpen = new Set(); // 펼쳐 둔 과와 주제
  let finMode = 'study';     // study: 정리 / practice: 주제별 연습 / exam: 모의고사
  let fin = null;            // 푸는 중: { c: 과정, id, items, n, log, answered, input, retry }
  const L = x => Array.isArray(x) ? T(x[0], x[1]) : x;
  const rich = x => esc(L(x)).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  const finParts = () => finData().units.flatMap(u => u.parts);
  // 건너뛴 주제는 전체 복습, 모의고사, 로드맵에서 빠짐 (db.settings.finSkip = { 주제: true })
  const finSkipped = id => !!(db.settings.finSkip || {})[finKey(id)];
  const finLive = () => finParts().filter(p => !finSkipped(p.id));
  function finSkipSet(ids, on) {
    const all = db.settings.finSkip = db.settings.finSkip || {};
    ids.forEach(id => { if (on) all[finKey(id)] = true; else delete all[finKey(id)]; });
    save(); render();
  }
  const wordItem = w => { const [es, en] = w.split('|'); return { p: en, en: true, a: es.split(' / '), show: es }; };
  const quizItem = q => Array.isArray(q[1])
    ? { p: q[0], o: q[1], i: q[2], show: q[1][q[2]], why: [q[3], q[4]] }
    : { p: q[0], a: q[1].split('|'), show: q[1].split('|')[0], why: [q[2], q[3]] };
  Object.keys(FINALS).forEach(c => FINALS[c] && FINALS[c].units.forEach(u => u.parts.forEach(p => { p.no = c * 100 + u.u; }))); // 도움말에서 배운 단어를 가릴 때 씀
  const partItems = part => (part.words ? part.words.map(wordItem).concat((part.use || []).map(quizItem)) : part.quiz.map(quizItem)).map(x => Object.assign(x, { no: part.no })); // use: 단어를 문장 속에서 고르기 (more.js)
  function verbItems() { // 동사 변화표에서 문제를 만듦 (vos는 뺌)
    const { verbs, persons } = finData();
    return Object.keys(verbs).flatMap(v => persons.map((who, i) => ({ who, i })).filter(x => x.who !== 'vos')
      .map(x => ({ p: x.who + ' · ' + v, a: [verbs[v][x.i + 1]], show: verbs[v][x.i + 1], why: [v + ' = ' + verbs[v][0], v + ' = ' + verbs[v][0]] })));
  }
  const mixPool = id => finLive().filter(p => id === 'mix-all' || (id === 'mix-words' ? p.words : p.quiz))
    .flatMap(p => partItems(p).map((x, i) => Object.assign(x, { k: p.id + '#' + i })));
  const mixSeen = id => (db.settings.finSeen || {})[finKey(id)] || [];
  const mixLeft = id => { const seen = new Set(mixSeen(id)); return mixPool(id).filter(x => !seen.has(x.k)); };
  function startFinal(id) {
    let items;
    if (MIX[id]) {
      if (!mixLeft(id).length && db.settings.finSeen) { // 다 맞혔으면 처음부터 (건너뛴 주제의 기록은 남김)
        const pool = new Set(mixPool(id).map(x => x.k));
        db.settings.finSeen[finKey(id)] = mixSeen(id).filter(k => !pool.has(k));
      }
      items = shuffle(mixLeft(id)).slice(0, MIX_N);
    } else if (id === 'verbs') items = shuffle(verbItems()).slice(0, 20);
    else if (EXAMS[id]) { // 단어 12문제 + 문법 18문제를 과마다 똑같이. 건너뛴 주제가 있으면 남은 것으로 채움
      const live = finData().units.map(u => u.parts.filter(p => !finSkipped(p.id))), turn = +id.slice(4);
      const mixed = turn ? a => fixedShuffle(a, 7) : shuffle;
      const pools = k => live.map(ps => mixed(ps.filter(p => p[k]).flatMap(partItems)));
      const size = a => a.reduce((n, x) => n + x.length, 0);
      let words = pools('words'), quiz = pools('quiz'), out;
      const W = size(words), Q = size(quiz), q = Math.min(EXAM_N - Math.min(12, W), Q), w = Math.min(EXAM_N - q, W);
      const deal = (from, n) => { for (let i = 0; n > 0; i = (i + 1) % from.length) if (from[i].length) { out[i].push(from[i].pop()); n--; } };
      for (let t = 1; t <= (turn || 1); t++) { // 앞 번호의 시험이 쓴 문제를 빼고 나눠 줌. 문제가 모자라면 처음부터 다시
        if (size(words) < w) words = pools('words');
        if (size(quiz) < q) quiz = pools('quiz');
        out = live.map(() => []);
        deal(words, w); deal(quiz, q);
      }
      items = out.flatMap(x => shuffle(x));
    } else {
      const part = finParts().find(p => p.id === id);
      if (!part) return;
      items = shuffle(partItems(part));
    }
    fin = { c: finCourse(), id, items, n: 0, log: [], answered: false, input: '', retry: false };
  }
  // 악센트나 관사를 안 쓴 것은 정답(full = 제대로 쓴 답). 단어 문제에서 틀린 관사를 쓰면 almost
  function finGrade(input, answers, vocab) {
    const x = norm(input);
    if (!x) return { r: 'wrong' };
    const forms = answers.flatMap(full => [full, ...finForms(full)].map(f => ({ f: norm(f), full })));
    if (forms.some(y => y.f === x)) return { r: 'right' };
    const near = forms.filter(y => strip(y.f) === strip(x) || (plain(x) && plain(y.f) === plain(x)));
    const ok = near.find(y => artsIn(x).every(a => artsIn(y.f).includes(a)));
    if (ok) return { r: 'right', full: ok.full };
    return near.length && vocab ? { r: 'almost', why: 'article' } : { r: 'wrong' };
  }
  const finScore = () => fin.log.reduce((n, x) => n + (x.r === 'right' ? 1 : x.r === 'almost' ? 0.5 : 0), 0);
  function finAnswer(input, choice) {
    if (!fin || fin.answered || !fin.items[fin.n]) return;
    const it = fin.items[fin.n];
    const g = it.o ? { r: choice === it.i ? 'right' : 'wrong' } : finGrade(input, it.a, it.en);
    fin.log.push({ it, r: g.r, why: g.why, full: g.full, input: it.o ? (choice == null ? '' : it.o[choice]) : input.trim(), choice });
    fin.answered = true;
    if (MIX[fin.id] && g.r === 'right' && !mixSeen(fin.id).includes(it.k)) {
      const all = db.settings.finSeen = db.settings.finSeen || {};
      all[finKey(fin.id)] = mixSeen(fin.id).concat(it.k);
      save();
    }
    if (EXAMS[fin.id] && !fin.retry) return finNext(); // 모의고사는 끝나고 한꺼번에 채점
    render();
    const next = document.querySelector('[data-act="finnext"]');
    if (next) next.focus({ preventScroll: true });
  }
  function finNext() {
    if (!fin) return;
    fin.n++; fin.answered = false; fin.input = ''; fin.fixes = []; fin.ignored = [];
    if (fin.n >= fin.items.length && !fin.retry && !MIX[fin.id]) {
      const best = db.settings.finalBest = db.settings.finalBest || {};
      best[finKey(fin.id)] = Math.max(best[finKey(fin.id)] || 0, Math.round(finScore() / fin.items.length * 100));
      save();
    }
    if (fin.n >= fin.items.length && !fin.retry) roadMark(Math.round(finScore() / fin.items.length * 100));
    render();
    if (fin.n >= fin.items.length) window.scrollTo(0, 0);
    const inp = $('#finIn');
    if (inp) inp.focus({ preventScroll: true });
  }
  const finWhy = x => x.why === 'article' ? T('관사가 달라요. 관사는 안 써도 되지만, 쓴다면 맞는 걸 써야 해요.', 'Wrong article. You can leave it out, but if you write one it has to be the right one.') : '';

  const mixProgress = id => { const n = mixPool(id).length; if (!n) return T('건너뜀', 'Skipped'); const done = n - mixLeft(id).length; return T(`${n}문제 중 ${done}개 맞힘`, `${done} of ${n} done`); };

  function finName() { // [한국어, 영어]
    const part = finParts().find(p => p.id === fin.id), mix = MIX[fin.id];
    return part ? [].concat(part.name, part.name).slice(0, 2) : mix ? ['전체 복습 · ' + mix[0], 'Whole review · ' + mix[1]] : fin.id === 'verbs' ? ['동사 변화', 'Verb forms'] : EXAMS[fin.id];
  }
  const finAsk = it => it.en ? ['스페인어로 쓰세요', 'Write it in Spanish'] : it.o ? ['알맞은 답을 고르세요', 'Choose the answer'] : fin.id === 'verbs' ? finData().verbAsk || ['현재형을 쓰세요', 'Write the present tense'] : ['빈칸에 들어갈 말을 쓰세요', 'Type what goes in the blank'];
  // 결과를 PDF로 저장: 점수, 모든 문제, 내 답, 정답, 설명. PDF 글꼴에 한글이 없어서 항상 영어로 만듦
  function finPdf() {
    if (!fin || fin.n < fin.items.length) return;
    const grey = [0.4, 0.4, 0.43], green = [0.08, 0.45, 0.22], amber = [0.6, 0.38, 0], red = [0.72, 0.13, 0.16];
    const total = fin.items.length, score = finScore(), d = new Date(), two = n => String(n).padStart(2, '0');
    const date = `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`;
    const title = `Spanish ${fin.c} Q2 Final · ${finName()[1]}${fin.retry ? ' (missed only)' : ''}`;
    const missed = fin.log.map((x, i) => x.r === 'right' ? 0 : i + 1).filter(Boolean);
    const blocks = [[{ t: title, size: 18, bold: true },
      { t: `Score: ${score} / ${total} (${Math.round(score / total * 100)}%)`, size: 13, bold: true, gap: 6 },
      { t: date, color: grey, gap: 2 },
      { t: missed.length ? 'Look at these again: ' + missed.join(', ') : 'Everything correct!', gap: 2 }]];
    fin.log.forEach((x, i) => {
      const it = x.it, why = it.why && it.why[1];
      const [word, color] = { right: ['Correct', green], almost: ['Almost, check the article', amber], wrong: ['Wrong', red] }[x.r];
      blocks.push([{ t: `${i + 1}. ${it.p}`, bold: true, size: 12, gap: 14 }, { t: finAsk(it)[1], size: 9, color: grey, indent: 18 }]
        .concat((it.o || []).map((o, k) => ({ t: 'abcdefgh'[k] + ') ' + o, indent: 18 })),
          { t: `Your answer: ${x.input || '(blank)'} - ${word}`, color, indent: 18, gap: 2 },
          x.r === 'right' ? (x.full ? { t: 'Full spelling: ' + x.full, indent: 18 } : []) : { t: 'Answer: ' + it.show, bold: true, indent: 18 },
          why ? { t: why, size: 10, color: grey, indent: 18 } : []));
    });
    saveFile(makePdf(title, blocks), `Spanish-${fin.c}-Final-${finName()[1].replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '')}${fin.retry ? '-missed' : ''}-${date}.pdf`);
  }

  function viewFinalRun(head) {
    const mix = MIX[fin.id], name = L(finName());
    const back = `<button type="button" data-act="finback">${T('나가기', 'Exit')}</button>`;
    const total = fin.items.length;
    if (fin.n >= total) {
      const missed = fin.log.filter(x => x.r !== 'right'), pct = Math.round(finScore() / total * 100);
      const rows = missed.map(x => `<li><p${x.it.en ? '' : ' lang="es"'}>${esc(x.it.p)}</p>
        <p><b class="finok" lang="es">${esc(x.it.show)}</b> <span class="muted">${T('내 답', 'You')}: ${esc(x.input) || '—'}</span></p>
        ${finWhy(x) || x.it.why ? `<p class="hint">${esc(finWhy(x) || L(x.it.why))}</p>` : ''}</li>`).join('');
      return `<section class="panel">${head}
        <div class="fb ${pct >= 80 ? 'right' : 'almost'}"><h3>${esc(name)}: ${pct}%</h3><p>${finScore()} / ${total}${fin.log.some(x => x.r === 'almost') ? ' · ' + T('관사만 틀리면 반 점', 'half a point if only the article is wrong') : ''}</p>${mix ? `<p>${mixProgress(fin.id)}</p>` : ''}</div>
        <div class="row" style="margin-top:12px"><button type="button" data-act="finpdf">${T('결과 PDF 다운로드 (영어)', 'Download results PDF')}</button></div>
        ${missed.length ? `<h3 style="margin-top:18px">${T('다시 볼 문제', 'Look at these again')}</h3><ul class="finmiss">${rows}</ul>` : ''}
        <div class="row between" style="margin-top:12px">${back}<span class="row">${missed.length ? `<button type="button" data-act="finretry">${T('틀린 것만 다시', 'Retry missed')}</button>` : ''}<button type="button" class="primary" data-act="finstart" data-k="${fin.id}">${!mix ? T('다시 풀기', 'Try again') : mixLeft(fin.id).length ? T('이어서 풀기', 'Keep going') : T('처음부터 다시', 'Start over')}</button></span></div></section>`;
    }
    const it = fin.items[fin.n], last = fin.answered ? fin.log[fin.log.length - 1] : null;
    const label = L(finAsk(it));
    const body = it.o
      ? `<div class="gopts">${it.o.map((o, i) => `<button type="button" lang="es" data-act="finpick" data-i="${i}" class="${last && i === it.i ? 'ok' : last && i === last.choice ? 'no' : ''}"${last ? ' disabled' : ''}>${esc(o)}</button>`).join('')}</div>`
      : `<form id="finForm" autocomplete="off">${spellBox(`<input type="text" id="finIn" class="finin" lang="es" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="${T('답', 'Answer')}" value="${esc(last ? last.input : fin.input)}"${last ? ' disabled' : ''}>`)}
        ${last ? '' : `<div class="accents">${ACCENTS.map(ch => `<button type="button" data-act="acc" data-ch="${ch}" aria-label="${T(ch + ' 넣기', 'Insert ' + ch)}">${ch}</button>`).join('')}</div>
        <div class="row between"><button type="button" data-act="finskip">${T('모르겠어요', "I don't know")}</button><button type="submit" class="primary">${T('확인', 'Check')}</button></div>`}</form>${last ? '' : spellFoot()}`;
    const fb = !last ? '' : `<div class="fb ${last.r}"><h3>${last.r === 'right' ? T('정답!', 'Correct!') : last.r === 'almost' ? T('거의 맞음', 'Almost') : T('오답', 'Wrong')}</h3>
        ${last.r === 'right' ? (last.full ? `<p>${T('정확한 철자', 'Full spelling')}: <b lang="es">${markAccents(last.full)}</b></p>` : '') : `<p class="ans" lang="es">${esc(it.show)}</p>`}${finWhy(last) ? `<p>${finWhy(last)}</p>` : ''}${it.why ? `<p>${esc(L(it.why))}</p>` : ''}</div>
      <div class="row end" style="margin-top:12px"><button type="button" class="primary" data-act="finnext">${T('다음', 'Next')}</button></div>`;
    return `<section class="panel">${head}
      <div class="toolbar">${back}<span class="muted">${esc(name)} · ${fin.n + 1} / ${total}</span></div>
      <span class="qlabel">${label}</span><div class="prompt finprompt"${it.en ? '' : ' lang="es"'}>${esc(it.p)}</div>${it.en ? '' : noteHtml(T('도움말', 'Help'), notesIn(it.p, it.no || 0))}${body}${fb}</section>`;
  }

  // 숨긴 과정이 없을 때만 Spanish 1 / 2를 고름
  const finWhich = c => db.settings.hideCourse ? '' : `<div class="seg fincourse">${[1, 2].map(n => `<button type="button" data-act="fincourse" data-v="${n}" aria-pressed="${n === c}">Spanish ${n}</button>`).join('')}</div>`;

  function viewFinal() {
    const c = finCourse(), head = `<h2>${T(`Spanish ${c} Q2 기말 대비`, `Spanish ${c} Q2 Final`)}</h2>`;
    if (fin) return viewFinalRun(head);
    const seg = (v, label) => `<button type="button" data-act="finmode" data-v="${v}" aria-pressed="${finMode === v}">${label}</button>`;
    const nav = `${finWhich(c)}${head}<p class="hint">${T('시험 범위: 2과, 3과, 4과', 'Covers Units 2, 3 and 4')}</p>
      <div class="seg finnav">${seg('study', T('정리', 'Study'))}${seg('practice', T('연습', 'Practice'))}${seg('exam', T('모의고사', 'Practice final'))}</div>`;
    const bestOf = id => (db.settings.finalBest || {})[finKey(id)];
    const best = id => bestOf(id) == null ? '' : ` <span class="st ${bestOf(id) >= 80 ? 'done' : 'learn'}">${T('최고', 'Best')} ${bestOf(id)}%</span>`;
    if (finMode === 'exam') {
      const n = Math.min(EXAM_N, mixPool('mix-all').length), some = finLive().length < finParts().length;
      const about = !n ? T('모든 주제를 건너뛰었어요. 연습에서 하나 이상 되돌리세요.', 'You skipped every section. Bring at least one back under Practice.')
        : some ? T(`한 시험에 ${n}문제예요. 건너뛴 주제는 나오지 않아요. 채점은 다 푼 뒤에 해요.`, `${n} question${n === 1 ? '' : 's'} each, only from the sections you haven't skipped. You see your score and mistakes at the end.`)
        : T('한 시험에 30문제: 과마다 단어 4개와 문법 6개예요. 1, 2, 3은 서로 다른 문제예요. 채점은 다 푼 뒤에 해요.', '30 questions each: 4 vocab and 6 grammar from each unit. Tests 1, 2 and 3 have different questions. You see your score and mistakes at the end.');
      const sub = id => id === 'exam' ? T('매번 새로 섞음', 'New mix every time') : T(`${n}문제`, `${n} questions`);
      return `<section class="panel">${nav}<p style="margin-top:16px">${about}</p>
        <div class="gtopics">${Object.keys(EXAMS).map(id => `<button type="button" data-act="finstart" data-k="${id}"${n ? '' : ' disabled'}>${L(EXAMS[id])} <span class="muted">${sub(id)}</span>${best(id)}</button>`).join('')}</div></section>`;
    }
    const table = t => `<div class="scroll"><table class="fintable"><thead><tr>${t.head.map(h => `<th>${rich(h)}</th>`).join('')}</tr></thead><tbody>${t.rows.map(r => `<tr>${r.map(c => `<td>${rich(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    const study = p => `<div class="finbody">${(p.notes || []).map(n => `<p>${rich(n)}</p>`).join('')}${p.table ? table(p.table) : ''}
      ${p.words ? `<label class="switch"><input type="checkbox" data-fincover> ${T('스페인어 가리기 (누르면 보여요)', 'Cover the Spanish (tap to peek)')}</label>
        <div class="finwords">${p.words.map(w => { const [es, en] = w.split('|'); return `<div><button type="button" class="peek" lang="es" data-act="finpeek">${esc(es)}</button><span>${esc(en)}</span></div>`; }).join('')}</div>` : ''}
      <button type="button" class="primary" data-act="finstart" data-k="${p.id}">${T('이 주제 연습하기', 'Practice this topic')}</button></div>`;
    // 주제 한 줄: 다 한 표시(로드맵과 같은 체크) + 주제 + 건너뛰기
    const done = roadNow().done, isDone = id => done[id] != null;
    const row = (id, name, button) => { const off = finSkipped(id); return `<div class="fsec${off ? ' off' : isDone(id) ? ' done' : ''}">
        <button type="button" class="rdcheck" data-act="roadcheck" data-k="${id}" aria-pressed="${isDone(id)}" aria-label="${esc(name)}: ${T('다 했어요', 'done')}">${isDone(id) ? '✓' : ''}</button>${button}
        <button type="button" class="fskip" data-act="finsec" data-v="${id}" aria-label="${esc(name)}: ${off ? T('되돌리기', 'Bring back') : T('건너뛰기', 'Skip')}">${off ? T('되돌리기', 'Bring back') : T('건너뛰기', 'Skip')}</button></div>`; };
    const units = finData().units.map(u => {
      const live = u.parts.filter(p => !finSkipped(p.id));
      const uid = finMode + c + '-' + u.u, open = finOpen.has(uid);
      const list = u.parts.map(p => {
        if (finMode === 'practice') return row(p.id, L(p.name), `<button type="button" data-act="finstart" data-k="${p.id}">${esc(L(p.name))} <span class="muted">${partItems(p).length}</span>${best(p.id)}</button>`);
        const on = finOpen.has(p.id);
        return `<div>${row(p.id, L(p.name), `<button type="button" class="gunit finpart" data-act="fintoggle" data-v="${p.id}" aria-expanded="${on}"><span>${esc(L(p.name))}</span></button>`)}${on ? study(p) : ''}</div>`;
      }).join('');
      const write = finMode === 'practice' ? `<div class="finbody"><b>${T('직접 써 보기', 'Write your own')}</b>${u.write.map(w => `<details><summary>${esc(L(w[0]))}</summary><p lang="es">${T('예시', 'Sample')}: ${esc(w[1])}</p></details>`).join('')}</div>` : '';
      return `<div><button type="button" class="gunit" data-act="fintoggle" data-v="${uid}" aria-expanded="${open}"><span>${T(u.u + '과', 'Unit ' + u.u)}</span><span class="muted fintitle" lang="es">${esc(u.title)}</span><span class="st fincount">${live.length ? `✓ ${live.filter(p => isDone(p.id)).length}/${live.length}` : T('건너뜀', 'Skipped')}</span></button>${open ? `<div class="gtopics">${list}<button type="button" class="link funit" data-act="finsecunit" data-v="${u.u}">${live.length ? T(`${u.u}과 전체 건너뛰기`, `Skip all of Unit ${u.u}`) : T(`${u.u}과 전체 되돌리기`, `Bring back all of Unit ${u.u}`)}</button>${write}</div>` : ''}</div>`;
    }).join('');
    const verbs = finMode === 'practice' ? `<div class="gtopics finverbs">${row('verbs', T('동사 변화', 'Verb forms'), `<button type="button" data-act="finstart" data-k="verbs">${T('동사 변화 (2~4과 전체)', 'Verb forms (all units)')} <span class="muted">20</span>${best('verbs')}</button>`)}</div>` : '';
    const whole = finMode !== 'practice' ? '' : `<div class="finwhole"><b>${T('전체 복습 · 2~4과', 'Whole review · Units 2–4')}</b>
      <p class="hint">${T('모든 과를 섞어서 20문제씩 나와요. 맞힌 문제는 빠지고, 틀린 문제는 다시 나와요.', 'All units mixed, 20 questions at a time. Questions you get right are done, and ones you miss come back.')}</p>
      <div class="gtopics finverbs">${Object.keys(MIX).map(id => `<button type="button" data-act="finstart" data-k="${id}"${mixPool(id).length ? '' : ' disabled'}>${L(MIX[id])} <span class="muted">${mixProgress(id)}</span></button>`).join('')}</div>
      <b>${T('과별 연습', 'Practice by unit')}</b></div>`;
    const tip = `<p class="hint fintip">${T('다 한 주제는 동그라미를 누르세요. 건너뛴 주제는 전체 복습, 모의고사, 로드맵에서 빠져요.', 'Tap the circle when you finish a section. Skipped sections stay out of the whole review, the practice final and Road to Final.')}</p>`;
    return `<section class="panel">${nav}${whole}${tip}<div class="gunits">${units}${verbs}</div></section>`;
  }

  /* ================= 기말 로드맵 (D-14 → 시험 날) ================= */
  // 앞의 9일은 과마다 3일씩 단어와 문법을 섞고, 뒤의 5일은 전체 복습과 모의고사
  const ROAD_LAST = [['verbs', 'mix-words'], ['mix-quiz', 'write'], ['exam1'], ['weak', 'mix-all'], ['exam2']];
  const ROAD = {
    1: [['w2-culture', 'w2-free'], ['w2-class', 'g2-verbs', 'g2-art'], ['g2-prep', 'g2-why'],
      ['w3-geo', 'g3-be'], ['w3-map', 'g3-muy', 'g3-sup'], ['w3-weather', 'g3-ask'],
      ['w4-clothes', 'g4-this', 'g4-shop'], ['w4-desc', 'g4-color', 'g4-pick'], ['w4-num', 'g4-price', 'g4-verbs']],
    2: [['b2-life', 'b2-wins', 'b2-pret'], ['b2-film', 'b2-fue', 'b2-irr'], ['b2-when', 'b2-long'],
      ['b3-looks', 'b3-desc', 'b3-dem'], ['b3-love', 'b3-alike', 'b3-caer'], ['b3-who', 'b3-poss'],
      ['b4-home', 'b4-more', 'b4-same'], ['b4-rooms', 'b4-where'], ['b4-made', 'b4-like', 'b4-mine']]
  };
  const ROAD_TASKS = { // 과별 주제가 아닌 할 일: [이름, 설명, 시작할 연습]
    verbs: [['동사 변화', 'Verb forms'], ['2~4과의 동사를 모두 섞어서 20문제', '20 questions with the verbs from all units'], 'verbs'],
    'mix-words': [['전체 단어 복습', 'All vocab, mixed'], ['2~4과 단어 20문제', '20 words from Units 2–4'], 'mix-words'],
    'mix-quiz': [['전체 문법 복습', 'All grammar, mixed'], ['2~4과 문법 20문제', '20 grammar questions from Units 2–4'], 'mix-quiz'],
    write: [['직접 써 보기', 'Write your own'], ['질문에 스페인어로 답을 쓰고 예시와 비교한 뒤 동그라미를 누르세요.', 'Answer each question in Spanish, compare with the sample, then tap the circle.']],
    exam1: [['모의고사 1', 'Practice final 1'], ['30문제. 끝나면 "틀린 것만 다시"도 해 보세요.', '30 questions. Use Retry missed when you finish.'], 'exam1'],
    weak: [['약한 주제 다시', 'Fix your weak topics'], ['80%보다 낮은 주제를 다시 연습한 뒤 동그라미를 누르세요.', 'Practice the topics below 80% again, then tap the circle.']],
    'mix-all': [['전부 섞기', 'Everything, mixed'], ['단어와 문법을 섞어서 20문제', '20 questions, vocab and grammar together'], 'mix-all'],
    exam2: [['모의고사 2', 'Practice final 2'], ['새로 섞은 30문제. 첫 점수와 비교해 보세요.', '30 fresh questions. Compare with your first score.'], 'exam2']
  };
  const ROAD_LEN = 14;
  const ROAD_EXAM = Date.UTC(2027, 0, 11) / 864e5; // 시험 날: 2027년 1월 11일 (고정)
  const roadOpen = new Map(); // 눌러서 펼치거나 접은 날 (과정-D값 → 펼침)
  let roadRun = null;         // 로드맵에서 시작한 할 일
  const roadPlan = c => ROAD[c].concat(ROAD_LAST);
  const roadSaved = () => (db.settings.road || {})[finCourse()] || null;
  // 시작한 날부터 시험까지 할 일을 나눔. 시작 전에는 오늘부터, 시험 날부터는 원래의 14일 계획
  const roadNow = () => ({ start: dayNo() < ROAD_EXAM ? dayNo() : ROAD_EXAM - ROAD_LEN, done: {}, ...roadSaved(), exam: ROAD_EXAM });
  function roadEdit(change) { // 저장된 로드맵을 고침. 없으면 오늘부터 시작
    const all = db.settings.road = db.settings.road || {}, c = finCourse();
    change(all[c] = all[c] || roadNow());
    save();
  }
  // 건너뛴 주제와, 그래서 문제가 하나도 안 남은 복습은 로드맵에서 뺌
  function roadLive(k) {
    if (k === 'verbs' || finParts().some(p => p.id === k)) return !finSkipped(k);
    return mixPool(MIX[k] ? k : 'mix-all').length > 0;
  }
  // D값 → 그날 할 일. 시험까지 14일이 안 되면 14일치를 남은 날에 나눠 담음
  function roadDays(r, c) {
    const n = Math.min(ROAD_LEN, Math.max(1, r.exam - r.start)), days = [];
    const groups = roadPlan(c).map(tasks => tasks.filter(roadLive)).filter(tasks => tasks.length); // 다 건너뛴 묶음은 빼고 나눔
    groups.forEach((tasks, i) => {
      const d = n - Math.floor(i * n / groups.length), last = days[days.length - 1];
      if (last && last.d === d) last.tasks.push(...tasks); else days.push({ d, tasks });
    });
    return days;
  }
  // 연습이나 모의고사를 끝까지 풀었을 때. 기말 탭에서 풀어도 같은 주제는 표시됨
  function roadMark(pct) {
    const done = roadNow().done;
    const key = roadRun || (fin.id !== 'exam' && fin.id !== 'exam3' ? fin.id : done.exam1 == null ? 'exam1' : 'exam2');
    if (!roadPlan(fin.c).some(t => t.includes(key))) return;
    roadEdit(r => { r.done[key] = Math.max(+r.done[key] || 0, pct); });
  }
  const dayText = n => new Date(n * 864e5).toLocaleDateString(db.settings.lang === 'en' ? 'en-US' : 'ko-KR', { timeZone: 'UTC', month: 'short', day: 'numeric', weekday: 'short' });
  const roadD = d => d > 0 ? 'D-' + d : d === 0 ? 'D-Day' : 'D+' + -d;

  function viewRoad() {
    const c = finCourse(), head = `<h2>${T(`Spanish ${c} 기말 로드맵`, `Road to Final: Spanish ${c}`)}</h2>`;
    if (fin) return viewFinalRun(head);
    const saved = roadSaved(), r = roadNow(), left = r.exam - dayNo(), days = roadDays(r, c);
    const isDone = k => r.done[k] != null;
    const total = days.reduce((n, x) => n + x.tasks.length, 0), did = days.reduce((n, x) => n + x.tasks.filter(isDone).length, 0);
    const late = days.filter(x => x.d > left).reduce((n, x) => n + x.tasks.filter(k => !isDone(k)).length, 0);
    const part = id => finParts().find(p => p.id === id);
    const unitOf = id => finData().units.find(u => u.parts.some(p => p.id === id)).u;
    const pctText = k => typeof r.done[k] === 'number' ? ` <span class="st ${r.done[k] >= 80 ? 'done' : 'learn'}">${r.done[k]}%</span>` : '';
    const go = (k, id) => `<button type="button" class="${isDone(k) ? '' : 'primary'}" data-act="roadgo" data-k="${k}" data-id="${id}">${isDone(k) ? T('다시 풀기', 'Again') : T('연습', 'Practice')}</button>`;
    const task = k => {
      const p = part(k), t = ROAD_TASKS[k], name = L(p ? p.name : t[0]);
      let sub = p ? T(`${unitOf(k)}과 · ${p.words ? '단어' : '문법'} · ${partItems(p).length}문제`, `Unit ${unitOf(k)} · ${p.words ? 'Vocab' : 'Grammar'} · ${partItems(p).length} questions`) : L(t[1]), more = '';
      if (k === 'write') more = finData().units.filter(u => u.parts.some(p => !finSkipped(p.id))).flatMap(u => u.write).map(w => `<details><summary>${esc(L(w[0]))}</summary><p lang="es">${T('예시', 'Sample')}: ${esc(w[1])}</p></details>`).join('');
      if (k === 'weak') {
        const best = db.settings.finalBest || {};
        const low = finLive().map(x => ({ x, b: Math.max(best[x.id] ?? -1, typeof r.done[x.id] === 'number' ? r.done[x.id] : -1) })).filter(y => y.b >= 0 && y.b < 80).sort((a, b) => a.b - b.b).slice(0, 5);
        more = low.length ? `<div class="gtopics">${low.map(y => `<button type="button" data-act="roadgo" data-k="${y.x.id}" data-id="${y.x.id}">${esc(L(y.x.name))} <span class="st learn">${y.b}%</span></button>`).join('')}</div>`
          : `<p class="hint">${T('지금은 80%보다 낮은 주제가 없어요.', 'No topics below 80% right now.')}</p>`;
      }
      return `<li class="rdtask${isDone(k) ? ' done' : ''}">
        <button type="button" class="rdcheck" data-act="roadcheck" data-k="${k}" aria-pressed="${isDone(k)}" aria-label="${esc(name)}: ${T('다 했어요', 'done')}">${isDone(k) ? '✓' : ''}</button>
        <div class="rdbody"><b>${esc(name)}</b>${pctText(k)}<span class="mini">${esc(sub)}</span>${more}</div>
        <div class="rdgo">${p ? `<button type="button" data-act="roadstudy" data-k="${k}">${T('정리', 'Study')}</button>${go(k, k)}` : t[2] ? go(k, t[2]) : ''}</div></li>`;
    };
    // 처음에는 오늘(할 일이 없는 날이면 그다음 날)만 펼침
    const first = days.find(x => x.d <= left);
    const list = days.map(x => {
      const n = x.tasks.filter(k => !isDone(k)).length, id = c + '-' + x.d;
      const state = !n ? 'done' : x.d === left ? 'now' : x.d > left ? 'late' : '';
      const open = roadOpen.has(id) ? roadOpen.get(id) : x === first;
      const units = [...new Set(x.tasks.map(k => part(k) ? unitOf(k) : 0))];
      const title = units.every(Boolean) ? T(units.join(', ') + '과', (units.length > 1 ? 'Units ' : 'Unit ') + units.join(', '))
        : x.tasks.length === 1 ? L(ROAD_TASKS[x.tasks[0]][0]) : units.some(Boolean) ? T('과별 정리 + 전체 복습', 'Units + full review') : T('전체 복습', 'Full review');
      const note = !n ? T('끝!', 'Done') : x.d === left ? T(`오늘 · ${n}개 남음`, `Today · ${n} left`) : x.d > left ? T(`밀림 · ${n}개 남음`, `Catch up · ${n} left`) : T(`${n}개`, `${n} task${n === 1 ? '' : 's'}`);
      return `<li class="rdday ${state}"><span class="rddot" aria-hidden="true">${!n ? '✓' : ''}</span>
        <button type="button" class="gunit" data-act="roadday" data-v="${id}" aria-expanded="${open}"${x.d === left ? ' aria-current="date"' : ''}><span class="rdd">${roadD(x.d)}</span><span class="rdt"><span>${title}</span><span class="muted">${dayText(r.exam - x.d)}</span></span><span class="st rdn">${note}</span></button>
        ${open ? `<ul class="rdtasks">${x.tasks.map(task).join('')}</ul>` : ''}</li>`;
    }).join('');
    const goal = `<li class="rdday goal${left === 0 ? ' now' : ''}"><span class="rddot" aria-hidden="true">★</span><div class="rdgoal"><b>D-Day · ${dayText(r.exam)}</b>
      <p>${T('시험 날이에요. 새로운 것은 그만 보고, 헷갈리던 주제의 정리만 가볍게 보세요. ¡Buena suerte!', 'Test day. Skip anything new and take a light look at the notes for topics that gave you trouble. ¡Buena suerte!')}</p></div></li>`;
    const skips = finParts().filter(p => finSkipped(p.id)).length + finSkipped('verbs');
    const msg = left < 0 ? T('기말고사가 끝났어요. 수고했어요!', 'The final is over. Nice work!')
      : !total ? T('모든 주제를 건너뛰었어요. 기말 탭에서 되돌릴 수 있어요.', 'You skipped every section. You can bring them back in the Final tab.')
      : did === total ? T('할 일을 모두 끝냈어요!', "You've finished every task!")
      : left === 0 ? T('오늘이 시험 날이에요!', 'Today is the test!')
      : late ? T(`밀린 할 일이 ${late}개 있어요. 오늘 것부터 하고 조금씩 따라잡으세요.`, `You have ${late} task${late === 1 ? '' : 's'} to catch up on. Do today's first, then catch up a little at a time.`)
      : !saved ? T('오늘 할 일부터 하나씩 해 보세요. 남은 날에 맞춰 나눠 두었어요.', "Start with today's tasks. The plan is spread over the days you have left.")
      : left > days[0].d ? T(`계획은 D-${days[0].d}부터예요. 먼저 시작해도 돼요.`, `The plan starts at D-${days[0].d}. You can start early.`)
      : T('계획대로 가고 있어요.', "You're on track.");
    return `<section class="panel">${finWhich(c)}${head}
      <div class="rdtop"><strong class="rdbig">${roadD(left)}</strong><div class="rdbar"><p>${msg}</p><div class="prog" aria-hidden="true"><i style="width:${Math.round(did / (total || 1) * 100)}%"></i></div><span class="mini">${T(`할 일 ${total}개 중 ${did}개 끝냄`, `${did} of ${total} tasks done`)}</span></div></div>
      <div class="row rddate"><span><b>${T('시험 날짜', 'Test date')}</b> ${dayText(r.exam)}</span>${saved ? `<button type="button" data-act="roadreset">${T('처음부터', 'Start over')}</button>` : ''}</div>
      ${skips ? `<p class="hint">${T(`건너뛴 주제 ${skips}개는 빠져 있어요.`, `${skips} skipped section${skips === 1 ? ' is' : 's are'} left out.`)} <button type="button" class="link" data-act="tab" data-tab="final">${T('기말 탭에서 바꾸기', 'Change in Final')}</button></p>` : ''}
      <ol class="road">${list}${goal}</ol></section>`;
  }
  async function roadReset() {
    const c = finCourse();
    const yes = await ask({
      title: T('로드맵을 처음부터 할까요?', 'Start the road over?'),
      msg: T(`Spanish ${c} 로드맵의 체크 표시를 지우고 남은 날에 맞춰 다시 나눠요. 기말 탭의 최고 점수는 남아요.`, `Clears the check marks on the Spanish ${c} road and spreads the plan over the days left. Your best scores in the Final tab stay.`),
      ok: T('처음부터', 'Start over'), danger: true
    });
    if (!yes || !db.settings.road) return;
    delete db.settings.road[c];
    save(); roadOpen.clear(); render();
  }

  function render() {
    applyStatic();
    if (fin && fin.c !== finCourse()) fin = null; // 풀던 기말의 과정을 숨기면 그만둠
    // 고른 단어장이 숨긴 과정이면 보이는 단어장으로 옮김
    if (cur() && isHidden(cur())) {
      const next = db.sets.find(x => courseOfSet(x) && !isHidden(x)) || db.sets.find(x => !isHidden(x));
      if (next) db.current = next.id; // 여기서 저장하지 않음: 다른 탭의 새 설정을 옛 값으로 덮어쓰지 않게
    }
    renderHeader();
    spell = null;
    const s = cur();
    let html = '';
    if (tab === 'sets') html = viewSets();
    else if (tab === 'import') html = viewImport();
    else if (tab === 'grammar') html = viewGrammar();
    else if (tab === 'final') html = viewFinal();
    else if (tab === 'road') html = viewRoad();
    else if (!s) html = noSet();
    else if (!s.cards.length) html = `<section class="panel empty"><p>${T('이 단어장에는 카드가 없어요.', 'This set has no cards.')}</p></section>`;
    else if (tab === 'flash') html = rs ? viewReview() : viewFlash(s);
    else if (tab === 'choice') html = viewChoice(s);
    else if (tab === 'game') html = viewGame(s);
    else html = viewType(s, tab);
    main.innerHTML = (QUIZ.includes(tab) ? quizNav() : '') + html;
    if (tab === 'import') { updatePreview(); }
    if (tab === 'game') { cwPaint(); wsPaint(); }
    if ((tab === 'type' || tab === 'review') && s && s.cards.length) bindType(s, tab);
    if (tab === 'final' || tab === 'road') { const i = $('#finIn'); if (i) spell = bindSpell(i, fin); }
    if (tab === 'flash') { const i = $('#rvIn'); if (i) spell = bindSpell(i, rs, { off: i.lang !== 'es' }); }
    if (tab === 'sets') ['#awTerm', '#weTerm'].forEach(q => { const i = $(q); if (i) bindSpell(i, { input: i.value }, { quiet: true }); });
  }

  const noSet = () => `<section class="panel empty"><p>${T('아직 단어장이 없어요.', "You don't have any sets yet.")}</p>
    <button type="button" class="primary" data-act="tab" data-tab="import">${T('단어 가져오기', 'Import words')}</button></section>`;

  function statusOf(c) {
    if (c.last === 'half') return `<span class="st learn">${T('반만 앎', 'Half known')}</span>`;
    if (mastered(c)) return `<span class="st done">${T('익힘', 'Learned')}</span>`;
    if (seen(c)) return `<span class="st learn">${T('학습 중', 'Learning')}</span>`;
    return `<span class="st new">${T('새 단어', 'New')}</span>`;
  }

  /* ---------- 단어장 ---------- */
  function viewSets() {
    const s = cur();
    const item = set => {
      const n = set.cards.length, m = set.cards.filter(mastered).length;
      const p = n ? Math.round(m / n * 100) : 0;
      const on = s && set.id === s.id;
      return `<li class="setitem${on ? ' on' : ''}">
        <button type="button" class="setname" data-act="select" data-id="${esc(set.id)}">${esc(set.name)}${on ? `<span class="badge-on">${T('선택됨', 'Selected')}</span>` : ''}</button>
        <div class="mini">${T(`${n}단어 · 익힘 ${m}/${n} (${p}%)`, `${n} words · learned ${m}/${n} (${p}%)`)}</div>
        <div class="prog" aria-hidden="true"><i style="width:${p}%"></i></div>
        <div class="acts">
          ${on ? '' : `<button type="button" data-act="select" data-id="${esc(set.id)}">${T('선택', 'Select')}</button>`}
          <button type="button" data-act="rename" data-id="${esc(set.id)}">${T('이름 변경', 'Rename')}</button>
          <button type="button" class="bad" data-act="del" data-id="${esc(set.id)}">${T('삭제', 'Delete')}</button>
        </div></li>`;
    };
    const list = db.sets.length ? `<div class="setgroups">${setGroups(item, items => `<ul class="setlist">${items}</ul>`)}</div>`
      : `<p class="muted">${T('아직 단어장이 없어요.', "You don't have any sets yet.")}</p>`;

    let detail = '';
    if (s) {
      const rows = s.cards.slice().sort((a, b) => (b.wrong + b.almost + (b.half || 0) - b.right) - (a.wrong + a.almost + (a.half || 0) - a.right));
      detail = `<section class="panel">
        <div class="row between"><h2><button type="button" class="titlebtn" data-act="inlineRename" data-id="${esc(s.id)}" title="${T('눌러서 이름 바꾸기', 'Click to rename')}">${esc(s.name)}<span class="pen">${T('이름 수정', 'Edit name')}</span></button></h2>
          <button type="button" class="link" data-act="reset" data-id="${esc(s.id)}">${T('학습 기록 초기화', 'Reset progress')}</button></div>
        <form id="addWord" class="addword" autocomplete="off">
          ${spellBox(`<input type="text" id="awTerm" class="es-in" lang="es" placeholder="${T('스페인어 단어', 'Spanish word')}" aria-label="${T('새 스페인어 단어', 'New Spanish word')}" spellcheck="false" autocapitalize="off">`)}
          <input type="text" id="awDef" placeholder="${T('뜻', 'Meaning')}" aria-label="${T('새 단어의 뜻', 'Meaning of the new word')}">
          <button type="submit" class="primary">${T('+ 단어 추가', '+ Add word')}</button>
        </form>
        <div class="accents small" aria-label="${T('특수문자 입력', 'Special characters')}">${ACCENTS.map(ch => `<button type="button" data-act="wacc" data-ch="${ch}" aria-label="${T(ch + ' 넣기', 'Insert ' + ch)}">${ch}</button>`).join('')}</div>
        <p class="hint">${T('많이 틀린 단어가 위에 있어요. 퀴즈에도 더 자주 나와요. ✎를 눌러 철자나 뜻을 고칠 수 있어요.', 'Words you miss most are at the top. They also come up more often in quizzes. Press ✎ to fix a spelling or meaning.')}</p>
        <div class="scroll"><table class="words">
          <thead><tr><th><span class="sr">${T('편집', 'Edit')}</span></th><th>${T('단어', 'Term')}</th><th>${T('뜻', 'Meaning')}</th><th>${T('맞음', 'Right')}</th><th>${T('틀림', 'Wrong')}</th><th class="hide-sm">${T('거의', 'Almost')}</th><th>${T('상태', 'Status')}</th></tr></thead>
          <tbody>${rows.map(c => wEdit === c.id
            ? `<tr class="editing"><td colspan="7"><div class="editrow">
                ${spellBox(`<input type="text" id="weTerm" class="we-in es-in" lang="es" value="${esc(c.term)}" aria-label="${T('스페인어 단어', 'Spanish word')}" spellcheck="false" autocapitalize="off">`)}
                <input type="text" id="weDef" class="we-in" value="${esc(c.def)}" aria-label="${T('뜻', 'Meaning')}">
                <span class="wacts"><button type="button" class="primary" data-act="wsave" data-id="${esc(c.id)}">${T('저장', 'Save')}</button><button type="button" data-act="wcancel">${T('취소', 'Cancel')}</button></span>
              </div></td></tr>`
            : `<tr><td class="wacts"><button type="button" class="icon" data-act="wedit" data-id="${esc(c.id)}" title="${T('고치기', 'Edit')}" aria-label="${T(`${c.term} 고치기`, `Edit ${c.term}`)}">✎</button><button type="button" class="icon bad" data-act="wdel" data-id="${esc(c.id)}" title="${T('삭제', 'Delete')}" aria-label="${T(`${c.term} 삭제`, `Delete ${c.term}`)}">✕</button></td>
            <td lang="es"><b>${esc(c.term)}</b></td><td>${esc(c.def)}</td>
            <td class="num">${c.right}</td><td class="num">${c.wrong}</td><td class="num hide-sm">${c.almost}</td><td>${statusOf(c)}</td></tr>`).join('')}</tbody>
        </table></div></section>`;
    }
    return `<section class="panel">
      <div class="row between"><h2>${T('내 단어장', 'My sets')}</h2>
        <button type="button" class="primary" data-act="tab" data-tab="import">${T('+ 새 단어장 가져오기', '+ Import a new set')}</button></div>
      ${list}</section>${detail}`;
  }

  /* ---------- 단어 추가 · 고치기 ---------- */
  const sameWord = (a, b) => norm(a) === norm(b);
  // 단어가 바뀐 뒤: 저장, 악센트 사전 다시 만들기, 퀴즈 진행 상태 정리
  function wordsChanged(s) {
    save(); buildDict();
    if (fc && fc.setId === s.id) fc = null;
    if (cq && cq.setId === s.id) cq = null;
    render();
  }
  function addCardToSet() { // 이름 주의: addWord는 악센트 사전용 함수
    const s = cur();
    const ti = $('#awTerm'), di = $('#awDef');
    if (!s || !ti || !di) return;
    const term = ti.value.trim(), def = di.value.trim();
    if (!term) { toast(T('스페인어 단어를 써 주세요', 'Type the Spanish word')); ti.focus(); return; }
    if (!def) { toast(T('뜻을 써 주세요', 'Type the meaning')); di.focus(); return; }
    if (s.cards.some(c => sameWord(c.term, term) && sameWord(c.def, def))) {
      toast(T('이미 있는 단어예요', 'That word is already in this set')); ti.focus(); return;
    }
    s.cards.push(makeCard(term, def));
    wordsChanged(s);
    toast(T(`'${term}' 추가했어요`, `Added '${term}'`));
    const t2 = $('#awTerm'); if (t2) t2.focus(); // 이어서 다음 단어 입력
  }
  function saveWordEdit() {
    const s = cur();
    const c = s && s.cards.find(x => x.id === wEdit);
    const ti = $('#weTerm'), di = $('#weDef');
    if (!c || !ti || !di) { wEdit = null; render(); return; }
    const term = ti.value.trim(), def = di.value.trim();
    if (!term || !def) { toast(T('단어와 뜻을 모두 써 주세요', 'Fill in both the word and the meaning')); (term ? di : ti).focus(); return; }
    if (s.cards.some(x => x.id !== c.id && sameWord(x.term, term) && sameWord(x.def, def))) {
      toast(T('같은 단어가 이미 있어요', 'The same word is already in this set')); ti.focus(); return;
    }
    const changed = c.term !== term || c.def !== def;
    c.term = term; c.def = def; // 학습 기록은 그대로 둠
    wEdit = null;
    if (changed) { wordsChanged(s); toast(T('고쳤어요', 'Saved')); } else render();
  }

  /* ---------- 가져오기 · 내보내기 ---------- */
  function sepValue() {
    if (impDraft.sep === 'tab') return '\t';
    if (impDraft.sep === 'comma') return ',';
    return impDraft.custom.replace(/\\t/g, '\t');
  }
  function sepName() {
    return impDraft.sep === 'tab' ? T('탭', 'Tab') : impDraft.sep === 'comma' ? T('쉼표', 'Comma') : T(`구분자 "${impDraft.custom}"`, `Separator "${impDraft.custom}"`);
  }
  function whyText(code) {
    if (code === 'nosep') return T(sepName() + ' 없음', 'no ' + sepName().toLowerCase());
    if (code === 'noterm') return T('단어가 비어 있음', 'term is empty');
    return T('뜻이 비어 있음', 'meaning is empty');
  }
  const exportText = s => s.cards.map(c => c.term + '\t' + c.def).join('\n');

  function viewImport() {
    const d = impDraft, s = cur();
    const chip = (v, label) => `<label class="chip"><input type="radio" name="sep" value="${v}"${d.sep === v ? ' checked' : ''}> ${label}</label>`;
    const exp = s ? `<section class="panel">
        <h2>${T('내보내기', 'Export')}: ${esc(s.name)}</h2>
        <p class="hint">${T('가져오기와 같은 형식이에요 (단어 탭 뜻, 한 줄에 한 카드). Quizlet이나 Blooket에 그대로 붙여넣을 수 있어요.',
          'Same format as import (term, Tab, meaning; one card per line). You can paste it straight into Quizlet or Blooket.')}</p>
        <textarea id="expText" rows="6" readonly>${esc(exportText(s))}</textarea>
        <div class="row" style="margin-top:10px">
          <button type="button" data-act="copy">${T('복사', 'Copy')}</button>
          <button type="button" data-act="download">${T('.txt 다운로드', 'Download .txt')}</button>
        </div></section>` : '';
    return `<section class="panel">
        <h2>${T('단어 가져오기', 'Import words')}</h2>
        <p class="hint">${T('Quizlet 세트에서 <b>⋯ → 내보내기</b>를 누르고 텍스트를 복사해 붙여넣으세요. 단어와 뜻 사이는 탭, 카드 사이는 줄바꿈이에요.',
          'In your Quizlet set, choose <b>⋯ → Export</b>, copy the text and paste it here. Tab between term and meaning, new line between cards.')}</p>
        <div class="field"><label for="impName">${T('단어장 이름', 'Set name')}</label>
          <input type="text" id="impName" placeholder="${T('예: 스페인어 3과', 'e.g. Spanish unit 3')}" value="${esc(d.name)}"></div>
        <fieldset class="seps"><legend>${T('단어와 뜻 사이 구분자', 'Between term and meaning')}</legend>
          ${chip('tab', T('탭 (기본)', 'Tab (default)'))}${chip('comma', T('쉼표', 'Comma'))}${chip('custom', T('직접 입력', 'Custom'))}
          <input type="text" id="impCustom" placeholder="${T('예: - 또는 ;', 'e.g. - or ;')}" value="${esc(d.custom)}" aria-label="${T('직접 입력할 구분자', 'Custom separator')}"${d.sep === 'custom' ? '' : ' hidden'}>
        </fieldset>
        <div class="field"><label for="impText">${T('단어 붙여넣기', 'Paste your words')}</label>
          <textarea id="impText" rows="10" spellcheck="false" placeholder="hola&#9;안녕하세요&#10;gracias&#9;고맙습니다">${esc(d.text)}</textarea></div>
        <div class="row between">
          <label class="filebtn">${T('.txt 파일 열기', 'Open .txt file')}<input type="file" id="impFile" accept=".txt,text/plain"></label>
          <button type="button" class="primary" id="impBtn" data-act="import" disabled>${T('가져오기', 'Import')}</button>
        </div>
        <div id="impPreview" style="margin-top:16px"></div>
      </section>${exp}`;
  }

  function updatePreview() {
    const box = $('#impPreview'), btn = $('#impBtn');
    if (!box) return;
    const sep = sepValue();
    const base = T('가져오기', 'Import');
    if (!sep) { box.innerHTML = `<p class="errc">${T('구분자를 입력해 주세요.', 'Enter a separator.')}</p>`; btn.disabled = true; btn.textContent = base; return; }
    if (!impDraft.text.trim()) { box.innerHTML = `<p class="hint">${T('붙여넣으면 여기에 미리보기가 나와요.', 'A preview shows up here once you paste.')}</p>`; btn.disabled = true; btn.textContent = base; return; }
    const r = parse(impDraft.text, sep);
    const show = s => esc(s.length > 60 ? s.slice(0, 60) + '…' : s).replace(/\t/g, '<b class="errc">⇥</b>');
    const nR = r.rows.length, nE = r.errs.length;
    let html = `<p><span class="okline">${T(`카드 ${nR}개를 찾았어요`, `Found ${nR} cards`)}</span>${nE ? ` · <b class="errc">${T(`잘못된 줄 ${nE}개 (가져오지 않아요)`, `${nE} bad lines (skipped)`)}</b>` : ''}</p>`;
    if (nE) {
      html += `<ul class="errs">${r.errs.slice(0, 20).map(e => `<li><b>${T(`${e.n}번째 줄`, `Line ${e.n}`)}</b> · ${esc(whyText(e.why))}: <code>${show(e.line)}</code></li>`).join('')}${nE > 20 ? `<li>${T(`외 ${nE - 20}줄`, `and ${nE - 20} more`)}</li>` : ''}</ul>`;
      if (impDraft.sep === 'tab' && nE >= nR) {
        const t = impDraft.text;
        const commas = r.errs.filter(e => e.line.includes(',')).length;
        const hint = commas > nE / 2 ? T('쉼표로 나뉜 것 같아요. 구분자를 "쉼표"로 바꿔 보세요.', 'Looks comma-separated. Try the "Comma" separator.')
          : / - /.test(t) ? T('" - "로 나뉜 것 같아요. "직접 입력"에 - 를 넣어 보세요.', 'Looks separated by " - ". Choose "Custom" and type - .')
          : T('복사하는 중에 탭이 공백 한 칸으로 바뀐 것 같아요(아이폰에서 자주 생겨요). 단어와 뜻 사이에 " - "를 넣거나, 컴퓨터에서 가져와 보세요.',
            'Tabs seem to have turned into single spaces while copying (common on iPhone). Put " - " between each term and meaning, or import on a computer.');
        html += `<p class="tip">${hint}</p>`;
      }
    }
    if (nR) {
      html += `<div class="scroll"><table><thead><tr><th>#</th><th>${T('단어', 'Term')}</th><th>${T('뜻', 'Meaning')}</th></tr></thead><tbody>${r.rows.slice(0, 50).map((x, i) =>
        `<tr><td class="num">${i + 1}</td><td lang="es"><b>${esc(x.term)}</b></td><td>${esc(x.def)}</td></tr>`).join('')}</tbody></table></div>
        ${nR > 50 ? `<p class="hint">${T(`외 ${nR - 50}개`, `and ${nR - 50} more`)}</p>` : ''}`;
    }
    box.innerHTML = html;
    btn.disabled = !nR;
    btn.textContent = nR ? T(`가져오기 (${nR}개)`, `Import (${nR})`) : base;
  }

  function doImport() {
    const sep = sepValue();
    if (!sep) return;
    const r = parse(impDraft.text, sep);
    if (!r.rows.length) return;
    const name = impDraft.name.trim() || (T('새 단어장 ', 'New set ') + today());
    const s = { id: uid(), name, cards: r.rows.map(x => makeCard(x.term, x.def)), created: Date.now() };
    db.sets.push(s);
    db.current = s.id;
    if (isHidden(s)) db.settings.hideCourse = 0; // 방금 가져온 단어장이 안 보이면 안 됨
    buildDict();
    impDraft = { name: '', text: '', sep: impDraft.sep, custom: impDraft.custom };
    tab = 'sets'; db.settings.tab = tab;
    save();
    render();
    const nR = r.rows.length, nE = r.errs.length;
    toast(T(`'${name}' 단어장을 만들었어요 (${nR}개${nE ? `, 잘못된 줄 ${nE}개 제외` : ''})`,
      `Created '${name}' (${nR} cards${nE ? `, ${nE} bad lines skipped` : ''})`));
  }

  function copyText(text) {
    const fallback = () => {
      const ta = $('#expText');
      if (ta) { ta.focus(); ta.select(); }
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      toast(ok ? T('복사했어요', 'Copied') : T('복사하지 못했어요. 글상자를 선택해서 직접 복사해 주세요.', "Couldn't copy. Select the text box and copy it yourself."));
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(() => toast(T('복사했어요', 'Copied')), fallback);
    } else fallback();
  }
  const download = s => saveFile(new Blob([exportText(s)], { type: 'text/plain;charset=utf-8' }), (s.name.replace(/[\\/:*?"<>|]/g, '_').trim() || 'vocab') + '.txt');
  function saveFile(blob, name) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 60000); // 아이폰은 저장할지 먼저 물어봐서 넉넉히 둠
  }

  /* ---------- 플래시카드 ---------- */
  function fcCard(s) { return s.cards.find(c => c.id === fc.order[fc.i]); }
  function viewFlash(s) {
    if (!fc || fc.setId !== s.id || fc.order.length !== s.cards.length || !fc.order.every(id => s.cards.some(c => c.id === id))) {
      fc = { setId: s.id, order: s.cards.map(c => c.id), i: 0, flipped: false };
    }
    const c = fcCard(s);
    const termFront = db.settings.flashFront === 'term';
    const F = termFront ? c.term : c.def, B = termFront ? c.def : c.term;
    const last = c.last === 'right' ? T('지난번: 알아요', 'Last time: knew it') : c.last === 'half' ? T('지난번: 반만 알아요', 'Last time: half knew it') : c.last ? T('지난번: 몰라요', "Last time: didn't know") : '';
    const m = s.cards.filter(mastered).length;
    const es = T('스페인어', 'Spanish'), mean = T('뜻', 'Meaning');
    const enter = fcEnter ? ' enter' : '';
    fcEnter = false;
    return `<section class="panel">
      ${revBar()}
      <div class="toolbar">
        <div class="seg" role="group" aria-label="${T('앞면', 'Front side')}">
          <button type="button" data-act="fcfront" data-v="term" aria-pressed="${termFront}">${T('앞면 스페인어', 'Spanish first')}</button>
          <button type="button" data-act="fcfront" data-v="def" aria-pressed="${!termFront}">${T('앞면 뜻', 'Meaning first')}</button>
        </div>
        <button type="button" data-act="fcshuffle">${T('섞기', 'Shuffle')}</button>
        <span class="count">${fc.i + 1} / ${s.cards.length} · ${T('익힘', 'learned')} ${m}</span>
      </div>
      <button type="button" class="flip${fc.flipped ? ' flipped' : ''}${enter}" id="fcCard" data-act="flip" aria-label="${T('카드 뒤집기', 'Flip card')}">
        <span class="inner">
          <span class="face front"><span class="lastmark">${last}</span><small>${termFront ? es : mean}</small><b${termFront ? ' lang="es"' : ''}>${esc(F)}</b><small>${T('눌러서 뒤집기', 'Tap to flip')}</small></span>
          <span class="face back"><small>${termFront ? mean : es}</small><b${termFront ? '' : ' lang="es"'}>${esc(B)}</b></span>
        </span>
      </button>
      <div class="row center fc-acts">
        <button type="button" data-act="fcprev">${T('이전', 'Back')}</button>
        <button type="button" class="bad" data-act="fcno">${T('몰라요', "Didn't know")}</button>
        <button type="button" class="good" data-act="fcyes">${T('알아요', 'Knew it')}</button>
        <button type="button" data-act="fcnext">${T('다음', 'Next')}</button>
      </div>
      <p class="hint hide-sm" style="text-align:center;margin-top:12px">${T('↑ ↓ 또는 스페이스: 뒤집기 · ←: 몰라요 · →: 알아요',
        "↑ ↓ or Space: flip · ←: didn't know · →: knew it")}</p>
    </section>`;
  }
  function flip() {
    if (!fc) return;
    fc.flipped = !fc.flipped;
    const el = $('#fcCard');
    if (el) el.classList.toggle('flipped', fc.flipped);
  }
  function fcMove(d) {
    const s = cur();
    if (!fc || !s) return;
    const n = fc.order.length;
    const ni = fc.i + d;
    if (ni >= n) toast(T('한 바퀴 끝! 처음 카드로 돌아갔어요', 'Round done! Back to the first card'));
    fc.i = (ni + n) % n;
    fc.flipped = false;
    render();
  }
  let fcBusy = false, fcEnter = false;
  function fcMark(r) {
    const s = cur();
    if (!fc || !s || fcBusy) return;
    record(fcCard(s), r);
    const el = $('#fcCard');
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!el || reduce) { fcMove(1); return; }
    // 도장 찍고 → 카드가 오른쪽(알아요)/왼쪽(몰라요)으로 날아간 뒤 다음 카드
    fcBusy = true;
    const yes = r === 'right';
    const st = document.createElement('span');
    st.className = 'stamp ' + (yes ? 'yes' : 'no');
    st.textContent = yes ? T('알아요', 'Knew it') : T('몰라요', "Didn't know");
    el.appendChild(st);
    el.classList.remove('enter'); // 들어오는 애니메이션이 남아 있으면 날아가는 애니메이션을 덮어씀
    el.classList.add(yes ? 'out-yes' : 'out-no');
    setTimeout(() => { fcBusy = false; fcEnter = true; fcMove(1); }, 480);
  }

  /* ================= 오늘의 복습 (Anki식 간격 반복) =================
     카드의 rv = { iv: 간격(일, 0이면 다시 외우는 중), ef: 간격 배수, due: 나올 날 번호, at: 마지막으로 본 날 번호 }. rv가 없으면 새 단어.
     db.rev = { day, fresh: 오늘 시작한 새 단어 수, old: 오늘 푼 예정 복습 수 }.
     퀴즈와 일반 플래시카드는 이 날짜를 바꾸지 않음 (시험 직전 벼락치기로 날짜가 멀리 밀리지 않게) */
  const REV_CAP = 100;  // 하루에 낼 예정 복습의 최대 개수
  const AGAIN_GAP = 4;  // '다시'를 누른 단어는 다른 카드 몇 장 뒤에 나옴
  const MAX_IV = 365;
  const dayNo = () => { const d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };
  // g: 1 다시, 2 어려움, 3 좋음, 4 쉬움 → 새 rv
  function schedule(rv, g, day) {
    const ef = rv ? rv.ef : 2.5;
    if (!rv || !rv.iv) return { iv: [0, 1, 1, 4][g - 1], ef, due: day + [0, 1, 1, 4][g - 1], at: day };
    if (g === 1) return { iv: 0, ef: Math.max(1.3, ef - 0.2), due: day, at: day };
    const late = Math.max(0, day - rv.due); // 늦게 봤는데도 기억하면 간격을 더 늘림
    const hard = Math.max(rv.iv + 1, Math.round(rv.iv * 1.2));
    const good = Math.max(hard + 1, Math.round((rv.iv + late / 2) * ef));
    const easy = Math.max(good + 1, Math.round((rv.iv + late) * ef * 1.3));
    const iv = Math.min(MAX_IV, [hard, good, easy][g - 2]);
    return { iv, ef: Math.max(1.3, ef + [-0.15, 0, 0.15][g - 2]), due: day + iv, at: day };
  }
  const ivText = n => n === 0 ? T('조금 뒤', 'soon')
    : n < 30 ? T(n + '일', n + (n === 1 ? ' day' : ' days'))
    : n < 360 ? T(`약 ${Math.round(n / 30)}개월`, `${Math.round(n / 30)} month${Math.round(n / 30) === 1 ? '' : 's'}`)
    : T('1년', '1 year');

  const newCap = () => +db.settings.newcap || 10;
  const revDay = () => db.rev && db.rev.day === dayNo() ? db.rev : { day: dayNo(), fresh: 0, old: 0 };
  let rs = null; // 복습 중: { id, flipped, input, result, turn, wait: {카드 id: 다시 나올 차례}, tally: [다시, 어려움, 좋음, 쉬움] }

  // 오늘 볼 카드. due: 예정된 복습(많이 밀린 것부터), again: 다시 외우는 중, fresh: 고른 단어장의 새 단어
  function revPlan() {
    const day = dayNo(), did = revDay(), due = [], again = [];
    db.sets.filter(x => !isHidden(x)).forEach(x => x.cards.forEach(c => {
      if (c.rv && c.rv.due <= day) (c.rv.iv ? due : again).push(c);
    }));
    due.sort((a, b) => a.rv.due - b.rv.due);
    const s = cur();
    const fresh = s && !isHidden(s) ? s.cards.filter(c => !c.rv).slice(0, Math.max(0, newCap() - did.fresh)) : [];
    return { due: due.slice(0, Math.max(0, REV_CAP - did.old)), again, fresh };
  }
  const revCard = id => { for (const x of db.sets) { const c = !isHidden(x) && x.cards.find(k => k.id === id); if (c) return c; } return null; };
  function revNext() {
    const p = revPlan(), last = rs.id;
    const any = a => a[Math.floor(Math.random() * a.length)];
    const ready = p.again.filter(c => (rs.wait[c.id] || 0) <= rs.turn && c.id !== last);
    let c = null;
    if (ready.length) c = ready[0];
    else if (p.due.length || p.fresh.length) {
      // 예정 복습과 새 단어를 섞음. 같은 날짜로 밀린 것끼리는 무작위
      c = Math.random() * (p.due.length + p.fresh.length) < p.due.length ? any(p.due.filter(x => x.rv.due === p.due[0].rv.due)) : p.fresh[0];
    } else if (p.again.length) { // 남은 게 '다시'뿐이면 가장 오래 기다린 것
      const q = p.again.length > 1 ? p.again.filter(x => x.id !== last) : p.again;
      c = q.reduce((a, b) => (rs.wait[b.id] || 0) < (rs.wait[a.id] || 0) ? b : a);
    }
    Object.assign(rs, { id: c ? c.id : null, isNew: !!c && !c.rv, flipped: false, input: '', fixes: [], ignored: [], result: null });
  }
  function revRate(c, g, r) {
    const day = dayNo(), did = revDay();
    if (!c.rv) did.fresh++; else if (c.rv.iv) did.old++;
    c.rv = schedule(c.rv, g, day);
    db.rev = did;
    rs.turn++;
    rs.tally[g - 1]++;
    if (g === 1) rs.wait[c.id] = rs.turn + AGAIN_GAP;
    record(c, r); // 맞음/틀림 횟수도 같이 셈. record()가 저장함
  }
  function revFlip() {
    if (!rs || !rs.id || db.settings.revMode === 'type') return;
    const el = $('#rvCard');
    if (!el) return;
    el.classList.toggle('flipped');
    if (rs.flipped) return;
    rs.flipped = true; // 한 번 뒤집으면 평가 버튼은 계속 보임
    $('#rvShow').hidden = true; $('#rvRate').hidden = false;
  }
  function revPress(g) {
    if (!rs || !rs.flipped || db.settings.revMode === 'type') return;
    const c = revCard(rs.id);
    if (c) revRate(c, g, ['wrong', 'half', 'right', 'right'][g - 1]);
    revNext(); render();
  }
  function revType(skip) {
    const c = rs && !rs.result && revCard(rs.id), i = $('#rvIn');
    if (!c || !i) return;
    if (!skip && spell) spell.fixAll();
    const input = skip ? '' : i.value.trim();
    if (!skip && !input) { toast(T('답을 입력해 주세요', 'Type an answer first')); i.focus(); return; }
    const rev = db.settings.typeDir === 'def';
    const x = skip ? { r: 'wrong', why: '' } : rev ? grade(input, c.def, 'def') : grade(input, c.term, 'es');
    revRate(c, x.r === 'right' ? 3 : x.r === 'wrong' ? 1 : 2, x.r);
    rs.result = Object.assign(x, { input });
    render();
    const n = $('#rvNext'); if (n) n.focus({ preventScroll: true });
  }
  const revFocus = () => { const i = $('#rvIn'); if (i && !i.disabled) i.focus({ preventScroll: true }); };

  // 플래시카드 화면 위의 시작 버튼
  function revBar() {
    const p = revPlan(), n = p.due.length + p.again.length;
    const left = n + p.fresh.length;
    return `<button type="button" class="revbar${left ? ' on' : ''}" data-act="rvstart"><b>${T('오늘의 복습', 'Daily review')}</b><span>${left
      ? T(`복습 ${n} · 새 단어 ${p.fresh.length}`, `${n} due · ${p.fresh.length} new`) : T('오늘은 끝!', 'Done for today')}</span></button>`;
  }
  function viewReview() {
    const p = revPlan(), typing = db.settings.revMode === 'type';
    let c = rs.id && revCard(rs.id);
    // 단어가 지워지거나 숨겨졌거나 다른 탭에서 이미 복습했으면 다음 카드로
    if (!rs.result && (!c || !(p.due.includes(c) || p.again.includes(c) || p.fresh.includes(c)))) { revNext(); c = rs.id && revCard(rs.id); }
    const back = `<button type="button" data-act="rvexit">${T('나가기', 'Exit')}</button>`;
    if (!c) {
      const day = dayNo(), total = rs.tally.reduce((a, b) => a + b, 0);
      let tomorrow = 0;
      db.sets.filter(x => !isHidden(x)).forEach(x => x.cards.forEach(k => { if (k.rv && k.rv.due <= day + 1) tomorrow++; }));
      const names = [T('다시', 'Again'), T('어려움', 'Hard'), T('좋음', 'Good'), T('쉬움', 'Easy')];
      return `<section class="panel empty"><h2>${T('오늘 복습 끝!', 'Done for today!')}</h2>
        ${total ? `<p>${T(`이번에 ${total}번 답했어요.`, `You answered ${total} card${total === 1 ? '' : 's'} this time.`)}</p><p class="muted">${names.map((n, i) => n + ' ' + rs.tally[i]).join(' · ')}</p>` : ''}
        <p>${T(`내일 복습할 단어: ${Math.min(tomorrow, REV_CAP)}개`, `Due tomorrow: ${Math.min(tomorrow, REV_CAP)}`)}</p>
        <p class="muted">${T(`새 단어는 하루 ${newCap()}개까지, 지금 고른 단어장에서 나와요. 옆 메뉴의 설정에서 바꿀 수 있어요.`, `New words come from your selected set, up to ${newCap()} a day. Change this under Settings in the side menu.`)}</p>
        <button type="button" class="primary" data-act="rvexit">${T('플래시카드로', 'Back to flashcards')}</button></section>`;
    }
    const esFirst = typing ? db.settings.typeDir === 'def' : db.settings.flashFront === 'term';
    const F = esFirst ? c.term : c.def, B = esFirst ? c.def : c.term;
    const fl = esFirst ? ' lang="es"' : '', bl = esFirst ? '' : ' lang="es"';
    const seg = (act, v, on, label) => `<button type="button" data-act="${act}" data-v="${v}" aria-pressed="${on}">${label}</button>`;
    const head = `<div class="toolbar">${back}
        <div class="seg" role="group" aria-label="${T('복습 방식', 'Review style')}">${seg('rvmode', 'flip', !typing, T('뒤집기', 'Flip'))}${seg('rvmode', 'type', typing, T('쓰기', 'Type'))}</div>
        <div class="seg" role="group" aria-label="${T('앞면', 'Front side')}">${seg('rvfront', 'es', esFirst, T('스페인어 먼저', 'Spanish first'))}${seg('rvfront', 'def', !esFirst, T('뜻 먼저', 'Meaning first'))}</div>
        <span class="count">${T(`복습 ${p.due.length + p.again.length} · 새 단어 ${p.fresh.length}`, `${p.due.length + p.again.length} due · ${p.fresh.length} new`)}</span></div>
      ${rs.isNew ? `<span class="st new">${T('새 단어', 'New word')}</span>` : ''}`;
    if (!typing) {
      const day = dayNo(), names = [T('다시', 'Again'), T('어려움', 'Hard'), T('좋음', 'Good'), T('쉬움', 'Easy')];
      const es = T('스페인어', 'Spanish'), mean = T('뜻', 'Meaning');
      return `<section class="panel revcard">${head}
        <button type="button" class="flip enter${rs.flipped ? ' flipped' : ''}" id="rvCard" data-act="rvflip" aria-label="${T('카드 뒤집기', 'Flip card')}"><span class="inner">
          <span class="face front"><small>${esFirst ? es : mean}</small><b${fl}>${esc(F)}</b><small>${T('눌러서 뒤집기', 'Tap to flip')}</small></span>
          <span class="face back"><small>${esFirst ? mean : es}</small><b${bl}>${esc(B)}</b></span></span></button>
        <div class="row center fc-acts" id="rvShow"${rs.flipped ? ' hidden' : ''}><button type="button" class="primary" data-act="rvflip">${T('정답 보기', 'Show answer')}</button></div>
        <div class="rvrate" id="rvRate" role="group" aria-label="${T('얼마나 잘 기억했나요?', 'How well did you remember?')}"${rs.flipped ? '' : ' hidden'}>${names.map((n, i) =>
          `<button type="button" class="${['bad', '', 'good', 'good'][i]}" data-act="rvrate" data-v="${i + 1}"><b>${n}</b><small>${ivText(schedule(c.rv, i + 1, day).iv)}</small></button>`).join('')}</div>
        <p class="hint hide-sm" style="text-align:center;margin-top:12px">${T('스페이스: 뒤집기 · 1~4: 평가', 'Space: flip · 1–4: rate')}</p></section>`;
    }
    const R = rs.result;
    const title = !R ? '' : R.r === 'right' ? T('정답!', 'Correct!') : R.r === 'half' ? T('반만 앎 · 전체를 써 보세요', 'Half known · type the whole phrase')
      : R.r === 'almost' ? T('거의 맞음 · 관사를 확인하세요', 'Almost · check the article')
      : R.input ? T('오답', 'Wrong') : T('정답은 이거예요', "Here's the answer");
    return `<section class="panel">${head}
      <span class="qlabel">${esFirst ? T('스페인어를 보고 뜻을 쓰세요', 'Write the meaning') : T('뜻을 보고 스페인어로 쓰세요', 'Write it in Spanish')}</span>
      <div class="prompt"${fl}>${esc(F)}</div>
      <form id="rvForm" autocomplete="off">${spellBox(`<input type="text" id="rvIn" class="finin"${bl} autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="${T('답', 'Answer')}" value="${esc(R ? R.input : rs.input)}"${R ? ' disabled' : ''}>`)}
        ${R ? '' : `${esFirst ? '<div style="height:12px"></div>' : `<div class="accents">${ACCENTS.map(ch => `<button type="button" data-act="acc" data-ch="${ch}" aria-label="${T(ch + ' 넣기', 'Insert ' + ch)}">${ch}</button>`).join('')}</div>`}
        <div class="row between"><button type="button" data-act="rvskip">${T('모르겠어요', "I don't know")}</button><button type="submit" class="primary">${T('확인', 'Check')}</button></div>`}</form>${R || esFirst ? '' : spellFoot()}
      ${R ? `<div class="fb ${R.r === 'half' ? 'almost' : R.r}"><h3>${title}</h3><p class="ans"${bl}>${R.why === 'accent' ? markAccents(B) : esc(B)}</p>${R.input && norm(R.input) !== norm(B) ? `<p>${T('내 답', 'Your answer')}: <span${bl}>${esc(R.input)}</span></p>` : ''}
        <p class="mini">${T('다음 복습', 'Next review')}: ${ivText(c.rv ? c.rv.iv : 0)}</p></div>
        <div class="row end" style="margin-top:12px"><button type="button" class="primary" id="rvNext" data-act="rvnext">${T('다음 단어', 'Next word')}</button></div>` : ''}</section>`;
  }

  /* ---------- 객관식 ---------- */
  function newChoice(s) {
    const defs = [...new Set(s.cards.map(c => c.def))];
    if (defs.length < 4) { cq = { setId: s.id, none: true }; return; }
    const card = pick(s.cards, cq && cq.cardId);
    const others = shuffle(defs.filter(d => d !== card.def)).slice(0, 3);
    cq = { setId: s.id, cardId: card.id, opts: shuffle([card.def, ...others]), picked: null };
  }
  function viewChoice(s) {
    if (!cq || cq.setId !== s.id || cq.none || !s.cards.some(c => c.id === cq.cardId)) newChoice(s);
    if (cq.none) return `<section class="panel empty"><p>${T('객관식은 서로 다른 뜻이 4개 이상 있어야 해요.', 'Multiple choice needs at least 4 different meanings.')}</p></section>`;
    const card = s.cards.find(c => c.id === cq.cardId);
    const done = cq.picked != null;
    const ok = done && cq.opts[cq.picked] === card.def;
    // 답을 고른 뒤에는 상자 어디를 눌러도 다음 문제로
    return `<section class="panel${done ? ' tapnext' : ''}"${done ? ' data-act="cnext"' : ''}>
      <div class="toolbar"><span class="qlabel">${T('이 단어의 뜻은?', 'What does this mean?')}</span><span class="count">${T('맞음', 'Right')} ${card.right} · ${T('틀림', 'Wrong')} ${card.wrong}</span></div>
      <div class="prompt" lang="es">${esc(card.term)}</div>
      <div class="opts">${cq.opts.map((o, i) => {
        let cls = '';
        if (done && o === card.def) cls = ' right';
        else if (done && i === cq.picked) cls = ' wrong';
        return `<button type="button" class="opt${cls}" data-act="pick" data-i="${i}"${done ? ' disabled' : ''}><span class="num">${i + 1}</span><span>${esc(o)}</span></button>`;
      }).join('')}</div>
      ${done ? `<div class="fb ${ok ? 'right' : 'wrong'}"><h3>${ok ? T('정답!', 'Correct!') : T('오답', 'Wrong')}</h3>
        ${ok ? '' : `<p><span lang="es">${esc(card.term)}</span> = <b>${esc(card.def)}</b></p>`}</div>
        <div class="row between tapnext-row"><span class="tapnext-hint">${T('상자 아무 곳이나 누르면 다음 문제로 넘어가요', 'Click anywhere in this box for the next question')}</span>
        <button type="button" class="primary" id="nextBtn" data-act="cnext">${T('다음 문제', 'Next question')}</button></div>`
        : `<p class="hint" style="margin-top:12px">${T('숫자 키 1~4로도 고를 수 있어요.', 'You can also press 1–4.')}</p>`}
    </section>`;
  }
  function choosePick(i) {
    const s = cur();
    if (!cq || cq.none || cq.picked != null || !s) return;
    const card = s.cards.find(c => c.id === cq.cardId);
    cq.picked = i;
    cq.pickedAt = Date.now();
    record(card, cq.opts[i] === card.def ? 'right' : 'wrong');
    render();
    const nb = $('#nextBtn'); if (nb) nb.focus();
  }

  /* ---------- 직접 입력 / 오답 복습 ---------- */
  const poolFor = (s, mode) => mode === 'review' ? s.cards.filter(c => c.last === 'wrong' || c.last === 'almost' || c.last === 'half') : s.cards;

  function newType(s, mode) {
    const pool = poolFor(s, mode);
    const prev = tq[mode];
    if (!pool.length) { tq[mode] = { setId: s.id, empty: true }; return; }
    const card = pickType(pool, prev && prev.cardId);
    tq[mode] = { setId: s.id, cardId: card.id, input: '', result: null, fixes: [], ignored: [] };
  }

  function viewType(s, mode) {
    let t = tq[mode];
    if (!t || t.setId !== s.id || (t.empty && poolFor(s, mode).length) || (!t.empty && !s.cards.some(c => c.id === t.cardId))) {
      newType(s, mode); t = tq[mode];
    }
    if (t.empty) {
      return `<section class="panel empty"><h2>${T('복습할 단어가 없어요', 'Nothing to review')}</h2>
        <p class="muted">${T('틀리거나 "거의 맞음", "반만 앎"이 나온 단어가 여기에 모여요. 다시 맞히면 목록에서 빠져요.',
          'Words you get wrong, "almost" right or only half know collect here. They leave the list once you get them right.')}</p>
        <button type="button" class="primary" data-act="tab" data-tab="type">${T('직접 입력 퀴즈 하러 가기', 'Go to the typing quiz')}</button></section>`;
    }
    const card = s.cards.find(c => c.id === t.cardId);
    const R = t.result;
    const left = poolFor(s, mode).length;
    const rev = db.settings.typeDir === 'def';
    const dirSeg = `<div class="seg" role="group" aria-label="${T('답하는 방향', 'Answer in')}">
          <button type="button" data-act="tdir" data-v="es" aria-pressed="${!rev}">${T('뜻 → 스페인어', 'Meaning → Spanish')}</button>
          <button type="button" data-act="tdir" data-v="def" aria-pressed="${rev}">${T('스페인어 → 뜻', 'Spanish → Meaning')}</button>
        </div>`;
    const head = mode === 'review'
      ? `<span class="qlabel">${T(`오답 복습 · 남은 단어 ${left}개`, `Review · ${left} left`)}</span>`
      : `<span class="qlabel">${rev ? T('스페인어를 보고 뜻을 쓰세요', 'Write the meaning') : T('뜻을 보고 스페인어로 쓰세요', 'Write it in Spanish')}</span>`;
    const mine = T('내 답', 'Your answer');
    // 문제와 정답 (방향에 따라 바뀜)
    const Q = rev ? card.term : card.def, A = rev ? card.def : card.term;
    const qLang = rev ? ' lang="es"' : '', aLang = rev ? '' : ' lang="es"';
    // 관사를 빼고 맞혔을 때 정답 전체를 같이 보여줌
    const fullLine = R && R.r === 'right' && norm(R.input) !== norm(A)
      ? `<p class="mini">${mine}: <span${rev ? '' : ' lang="es"'}>${esc(R.input)}</span></p>` : '';
    let fb = '';
    if (R) {
      const fixLine = R.fixes.length ? `<p class="mini">${T('고친 철자', 'Fixed')}: ${R.fixes.map(esc).join(', ')}</p>` : '';
      if (R.r === 'right') fb = `<div class="fb right"><h3>${T('정답!', 'Correct!')}</h3><p class="ans"${aLang}>${R.why === 'accent' ? markAccents(A) : esc(A)}</p>${fullLine}${fixLine}</div>`;
      else if (R.r === 'almost') fb = `<div class="fb almost"><h3>${T('거의 맞음 · 관사를 확인하세요', 'Almost · check the article')}</h3>
          <p class="ans" lang="es">${esc(A)}</p><p>${mine}: <span lang="es">${esc(R.input)}</span></p>
          <p class="mini">${T('관사(el, la, un, una…)는 안 써도 되지만, 쓴다면 맞는 걸 써야 해요.', 'You can leave out the article (el, la, un, una…), but if you write one it has to be the right one.')}</p></div>`;
      else if (R.r === 'half') fb = `<div class="fb almost"><h3>${T('반만 앎 · 전체를 써 보세요', 'Half known · type the whole phrase')}</h3>
          <p class="ans"${aLang}>${esc(A)}</p><p>${mine}: <span${rev ? '' : ' lang="es"'}>${esc(R.input)}</span></p></div>`;
      else fb = `<div class="fb wrong"><h3>${R.input ? T('오답', 'Wrong') : T('정답은 이거예요', "Here's the answer")}</h3>
          <p class="ans"${aLang}>${esc(A)}</p>${R.input ? `<p>${mine}: <span${rev ? '' : ' lang="es"'}>${esc(R.input)}</span></p>` : ''}</div>`;
      fb += `<div class="row end" style="margin-top:12px"><button type="button" class="primary" id="nextBtn" data-act="tnext">${T('다음 문제', 'Next question')}</button></div>`;
    }
    return `<section class="panel">
      <div class="toolbar">${dirSeg}${head}
        ${rev ? '' : spellSwitches()}</div>
      <div class="prompt"${qLang}>${esc(Q)}</div>
      <form id="typeForm" autocomplete="off">
        ${spellBox(`<input type="text" id="typeIn"${aLang} aria-label="${rev ? T('뜻 답', 'Meaning answer') : T('스페인어 답', 'Spanish answer')}" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" enterkeyhint="done"${R ? ' disabled' : ''}>`)}
        ${R ? '' : `${rev ? '' : `<div class="accents" aria-label="${T('특수문자 입력', 'Special characters')}">${ACCENTS.map(ch => `<button type="button" data-act="acc" data-ch="${ch}" aria-label="${T(ch + ' 넣기', 'Insert ' + ch)}">${ch}</button>`).join('')}</div>`}
        <div class="row between">
          <button type="button" data-act="skip">${T('모르겠어요', "I don't know")}</button>
          <button type="submit" class="primary">${T('확인', 'Check')}</button>
        </div>`}
      </form>
      <div class="fixnote" id="fixNote" aria-live="polite"></div>
      ${fb}
      ${R || rev ? '' : spellLegend()}
    </section>`;
  }

  /* ---------- 맞춤법 도우미: 밑줄 + 추천 목록 + 자동 고침 ---------- */
  const spellBox = input => `<div class="spell"><div class="mirror" aria-hidden="true"><span class="mirrorIn"></span></div>${input}<div class="sugg" hidden></div></div>`;
  const spellSwitches = () => `<label class="switch"><input type="checkbox" id="spellOn"${db.settings.spellCheck ? ' checked' : ''}> ${T('맞춤법 검사', 'Spell check')}</label>
        ${!db.settings.spellCheck ? '' : `<label class="switch"><input type="checkbox" id="autoFix"${db.settings.autoFix ? ' checked' : ''}> ${T('악센트 자동 고침', 'Auto-fix accents')}</label>`}`;
  const spellLegend = () => !db.settings.spellCheck ? '' : `<div class="legend"><span class="l-err">${T('철자를 확인하세요', 'Check the spelling')}</span><span>${T('밑줄 친 단어를 누르면 추천 단어가 나와요', 'Tap an underlined word to see suggestions')}</span></div>`;
  const spellFoot = () => `<div class="fixnote" id="fixNote" aria-live="polite"></div><div class="row">${spellSwitches()}</div>${spellLegend()}`;

  // inp: spellBox 안의 입력창, t: { input, fixes, ignored }를 담아 둘 곳 (다시 그려도 남게)
  // off: 검사 안 함 (뜻으로 답할 때), quiet: 새 단어를 적는 칸이라 저절로 고치거나 Tab을 가로채지 않음
  function bindSpell(inp, t, { off, quiet } = {}) {
    const box = inp.closest('.spell'), mir = box.querySelector('.mirrorIn'), sug = box.querySelector('.sugg');
    const note = quiet ? document.createElement('div') : $('#fixNote') || document.createElement('div');
    let open = null, undo = null;
    t.fixes = t.fixes || []; t.ignored = t.ignored || [];
    const autoOn = () => !off && !quiet && db.settings.spellCheck && db.settings.autoFix;

    const ignored = w => t.ignored.includes(w.toLowerCase());
    const toks = () => {
      const out = [];
      inp.value.replace(WORD_RE, (w, s0) => {
        out.push({ w, s: s0, e: s0 + w.length, chk: off || !db.settings.spellCheck || ignored(w) ? null : check(w) });
        return w;
      });
      return out;
    };
    const sync = () => { mir.style.transform = `translateX(${-inp.scrollLeft}px)`; };
    function paint() {
      const v = inp.value;
      let h = '', p = 0;
      if (!inp.disabled) {
        // 지금 치고 있는 마지막 단어는 다 칠 때까지 철자 추천 밑줄을 보류 (깜빡임 방지)
        const typing = document.activeElement === inp && inp.selectionStart === v.length;
        toks().forEach(k => {
          if (!k.chk) return;
          if (typing && k.e === v.length && !(open && open.s === k.s)) return;
          h += esc(v.slice(p, k.s)) + `<span class="sp ${k.chk.type}" data-s="${k.s}">${esc(k.w)}</span>`;
          p = k.e;
        });
      }
      mir.innerHTML = h + esc(v.slice(p)) + ' ';
      sync();
    }
    function close() { sug.hidden = true; open = null; }
    function show(k) {
      open = k;
      const forms = k.chk.forms.map(f => matchCase(k.w, f));
      const label = k.chk.type === 'err' ? T('악센트 고치기', 'Fix accent')
        : k.chk.type === 'typo' ? T('혹시 이 단어인가요?', 'Did you mean?')
        : T('악센트가 필요할 수도 있어요', 'Might need an accent');
      const keys = T('Tab/Enter: 첫 번째 선택', 'Tab/Enter: pick first');
      sug.innerHTML = `<span class="sg-l">${label} · ${keys}</span>` +
        forms.map((f, i) => `<button type="button" class="${i === 0 ? 'pick1' : ''}" data-f="${esc(f)}" lang="es">${esc(f)}</button>`).join('') +
        `<button type="button" class="ign" data-ign="1">${T('그대로 두기', 'Keep as is')}</button>`;
      sug.hidden = false;
      const span = mir.querySelector(`.sp[data-s="${k.s}"]`);
      const wrapW = inp.offsetWidth;
      let left = span ? span.offsetLeft - inp.scrollLeft : 0;
      left = Math.max(0, Math.min(left, wrapW - sug.offsetWidth));
      sug.style.left = left + 'px';
    }
    function atCaret() {
      const c = inp.selectionStart;
      return toks().find(k => k.chk && c >= k.s && c <= k.e) || null;
    }
    function replaceTok(k, form, caretAfter) {
      const v = inp.value;
      inp.value = v.slice(0, k.s) + form + v.slice(k.e);
      const pos = caretAfter != null ? caretAfter : k.s + form.length;
      inp.setSelectionRange(pos, pos);
      t.input = inp.value;
    }
    function applyFix(k, form) {
      replaceTok(k, form);
      t.fixes.push(k.w + ' → ' + form);
      note.innerHTML = `${T('고침', 'Fixed')}: ${esc(k.w)} → <b lang="es">${esc(form)}</b>`;
      undo = null;
      close();
      paint();
    }
    function autoFix(k) {
      const before = inp.value, pos = inp.selectionStart;
      const form = matchCase(k.w, k.chk.forms[0]);
      replaceTok(k, form, pos + (form.length - k.w.length));
      t.fixes.push(k.w + ' → ' + form);
      undo = { before, pos, w: k.w };
      note.innerHTML = `${T('자동 고침', 'Auto-fixed')}: ${esc(k.w)} → <b lang="es">${esc(form)}</b> <button type="button" class="link" data-act="undofix">${T('되돌리기', 'Undo')}</button>`;
    }
    // 전부 고치기 (제출할 때)
    function autoFixAll() {
      if (!autoOn()) return;
      toks().filter(k => k.chk && k.chk.type === 'err' && k.chk.forms.length === 1).reverse().forEach(k => {
        const form = matchCase(k.w, k.chk.forms[0]);
        replaceTok(k, form);
        t.fixes.push(k.w + ' → ' + form);
      });
    }

    const tool = {
      close, fixAll: autoFixAll,
      undo() {
        if (!undo) return;
        inp.value = undo.before;
        inp.setSelectionRange(undo.pos, undo.pos);
        t.input = inp.value;
        t.ignored.push(undo.w.toLowerCase());
        t.fixes.pop();
        note.textContent = T(`되돌렸어요. "${undo.w}"는 이번 문제에서 그대로 둘게요.`, `Undone. "${undo.w}" stays as is for this question.`);
        undo = null;
        paint();
        inp.focus();
      },
      insert(ch) {
        if (inp.disabled) return;
        const a = inp.selectionStart, b = inp.selectionEnd;
        inp.setRangeText(ch, a, b, 'end');
        t.input = inp.value;
        close(); paint();
        inp.focus();
      }
    };

    inp.addEventListener('input', e => {
      t.input = inp.value;
      if (autoOn() && e.inputType && e.inputType.indexOf('insert') === 0) {
        const c = inp.selectionStart, ch = inp.value[c - 1];
        if (ch && /[\s.,;:!?¿¡]/.test(ch)) {
          const k = toks().find(x => x.e === c - 1);
          if (k && k.chk && k.chk.type === 'err' && k.chk.forms.length === 1) autoFix(k);
        }
      }
      close();
      paint();
    });
    const caretCheck = () => { sync(); const k = atCaret(); if (k) show(k); else close(); };
    inp.addEventListener('click', caretCheck);
    inp.addEventListener('keyup', e => { if (/^(Arrow|Home|End)/.test(e.key)) caretCheck(); else sync(); });
    inp.addEventListener('scroll', sync);
    inp.addEventListener('keydown', e => {
      if (e.key === 'Tab' && !e.shiftKey) {
        if (open) { e.preventDefault(); e.stopPropagation(); applyFix(open, matchCase(open.w, open.chk.forms[0])); return; }
        const k = !quiet && (atCaret() || toks().find(x => x.chk));
        if (k) { e.preventDefault(); show(k); }
      } else if (e.key === 'Enter' && open) {
        e.preventDefault(); e.stopPropagation(); applyFix(open, matchCase(open.w, open.chk.forms[0]));
      } else if (e.key === 'Escape') {
        if (open) e.stopPropagation();
        // 철자 추천을 닫으면 그 단어는 이번 문제에서 다시 묻지 않음
        if (open && open.chk.type === 'typo') { t.ignored.push(open.w.toLowerCase()); e.preventDefault(); }
        close(); paint();
      }
    });
    inp.addEventListener('blur', () => setTimeout(() => { if (document.activeElement !== inp) { close(); paint(); } }, 150));
    sug.addEventListener('pointerdown', e => e.preventDefault());
    sug.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b || !open) return;
      if (b.dataset.ign) { t.ignored.push(open.w.toLowerCase()); close(); paint(); inp.focus(); return; }
      applyFix(open, b.dataset.f);
      inp.focus();
    });
    paint();
    return tool;
  }

  function bindType(s, mode) {
    const t = tq[mode], inp = $('#typeIn');
    if (!t || t.empty || !inp) return;
    const rev = db.settings.typeDir === 'def'; // 뜻으로 답하기면 악센트/철자 검사 안 함
    inp.value = t.result ? t.result.input : t.input;
    spell = bindSpell(inp, t, { off: rev });
    const submit = spell.submit = skip => {
      if (t.result) return;
      spell.close();
      let r, why = '';
      const card = s.cards.find(c => c.id === t.cardId);
      if (skip) r = 'wrong';
      else {
        if (!inp.value.trim()) { toast(T('답을 입력해 주세요', 'Type an answer first')); inp.focus(); return; }
        spell.fixAll();
        ({ r, why } = rev ? grade(inp.value, card.def, 'def') : grade(inp.value, card.term, 'es'));
      }
      t.result = { r, why, input: skip ? '' : inp.value, fixes: r === 'right' ? t.fixes.slice() : [] };
      recordType(card, r);
      record(card, r); // record()가 저장함
      render();
      const nb = $('#nextBtn'); if (nb) nb.focus();
    };
    $('#typeForm').addEventListener('submit', e => { e.preventDefault(); submit(false); });
    if (!t.result) {
      const coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
      if (!coarse) inp.focus();
      const end = inp.value.length; try { inp.setSelectionRange(end, end); } catch (e) { /* ok */ }
    }
  }

  /* ================= 대화상자 ================= */
  function ask(opt) {
    const dlg = $('#dlg');
    if (!dlg.showModal) { // 아주 오래된 브라우저
      if (opt.input != null) { const v = window.prompt(opt.title, opt.input); return Promise.resolve(v); }
      return Promise.resolve(window.confirm(opt.title + '\n' + (opt.msg || '')) ? true : null);
    }
    $('#dlgTitle').textContent = opt.title;
    $('#dlgMsg').textContent = opt.msg || '';
    const inp = $('#dlgInput');
    inp.hidden = opt.input == null;
    inp.value = opt.input || '';
    const ok = $('#dlgOk');
    ok.textContent = opt.ok || T('확인', 'OK');
    ok.className = opt.danger ? 'danger' : 'primary';
    dlg.returnValue = '';
    dlg.showModal();
    if (opt.input != null) { inp.focus(); inp.select(); }
    return new Promise(res => {
      dlg.addEventListener('close', () => {
        if (dlg.returnValue !== 'ok') return res(null);
        res(opt.input != null ? inp.value : true);
      }, { once: true });
    });
  }
  // 입력창에서 Enter = 확인
  $('#dlgInput').addEventListener('keydown', e => {
    if (e.key === 'Enter') { e.preventDefault(); $('#dlg').close('ok'); }
  });

  /* ================= 이벤트 ================= */
  document.addEventListener('pointerdown', e => {
    // 악센트 버튼을 눌러도 입력창 포커스(모바일 키보드)가 유지되게
    if (e.target.closest('.accents button')) e.preventDefault();
  });

  document.addEventListener('click', async e => {
    const b = e.target.closest('[data-act]');
    if (!b) return;
    const act = b.dataset.act;
    const s = cur();
    switch (act) {
      case 'lang':
        db.settings.lang = b.dataset.v; save(); render(); break;
      case 'theme': db.settings.theme = b.dataset.v; save(); applyStatic(); break;
      case 'size': db.settings.size = b.dataset.v; save(); applyStatic(); break;
      case 'newcap': db.settings.newcap = +b.dataset.v; save(); render(); break;
      case 'settings': {
        const box = $('#settingsBox');
        box.hidden = !box.hidden;
        b.setAttribute('aria-expanded', String(!box.hidden));
        if (!box.hidden) box.scrollIntoView({ block: 'nearest' });
        break;
      }
      case 'tab':
        tab = b.dataset.tab === 'quiz' ? (db.settings.quiz || 'choice') : b.dataset.tab;
        if (QUIZ.includes(tab)) db.settings.quiz = tab;
        if ($('#menu').open) $('#menu').close();
        db.settings.tab = tab; game = null; gram = null; fin = null; roadRun = null; rs = null; save(); render(); window.scrollTo(0, 0); break;
      case 'menu': if ($('#menu').showModal) $('#menu').showModal(); else $('#menu').setAttribute('open', ''); break;
      case 'menuclose': $('#menu').close(); break;
      case 'gtile': gameTap(+b.dataset.i); break;
      case 'gnew': gameUseAll(); game = null; render(); break;
      case 'ynpick': ynPick(b.dataset.v === '1'); break;
      case 'ynnext': if (game && game.mode === 'yn') { game.n++; game.picked = null; render(); } break;
      case 'cwclue': if (game && game.mode === 'cross' && !game.end) cwWord(+b.dataset.i); break;
      case 'cwcheck': cwCheck(); break;
      case 'cwshow': cwShow(); break;
      case 'wshint': wsHint(); break;
      case 'wspeek': game.peek = !game.peek; render(); break;
      case 'gmode': db.settings.gameMode = b.dataset.v; save(); game = null; render(); break;
      case 'finsec': {
        const id = b.dataset.v;
        finSkipSet([id], !finSkipped(id));
        const again = document.querySelector(`[data-act="finsec"][data-v="${id}"]`);
        if (again) again.focus({ preventScroll: true });
        break;
      }
      case 'finsecunit': {
        const u = finData().units.find(x => String(x.u) === b.dataset.v), ids = u.parts.map(p => p.id);
        finSkipSet(ids, !ids.every(finSkipped));
        const again = document.querySelector(`[data-act="finsecunit"][data-v="${u.u}"]`);
        if (again) again.focus({ preventScroll: true });
        break;
      }
      case 'finmode': finMode = b.dataset.v; render(); break;
      case 'fincourse': {
        finPick = +b.dataset.v; render();
        const again = document.querySelector(`[data-act="fincourse"][data-v="${finPick}"]`);
        if (again) again.focus({ preventScroll: true });
        break;
      }
      case 'fintoggle': {
        const id = b.dataset.v;
        if (!finOpen.delete(id)) finOpen.add(id);
        render();
        const again = document.querySelector(`[data-act="fintoggle"][data-v="${id}"]`);
        if (again) again.focus({ preventScroll: true });
        break;
      }
      case 'finpeek': b.classList.toggle('show'); break;
      case 'finstart': {
        startFinal(b.dataset.k); render(); window.scrollTo(0, 0);
        const i = $('#finIn'); if (i) i.focus({ preventScroll: true });
        break;
      }
      case 'finretry':
        if (fin) { fin = { c: fin.c, id: fin.id, items: shuffle(fin.log.filter(x => x.r !== 'right').map(x => x.it)), n: 0, log: [], answered: false, input: '', retry: true }; render(); window.scrollTo(0, 0); }
        break;
      case 'finback': fin = null; roadRun = null; render(); if (tab === 'road') window.scrollTo(0, 0); break;
      case 'roadday': {
        const id = b.dataset.v;
        roadOpen.set(id, b.getAttribute('aria-expanded') !== 'true');
        render();
        document.querySelector(`[data-act="roadday"][data-v="${id}"]`).focus({ preventScroll: true });
        break;
      }
      case 'roadcheck': {
        const k = b.dataset.k;
        roadEdit(r => { if (r.done[k] == null) r.done[k] = true; else delete r.done[k]; });
        render();
        const again = document.querySelector(`[data-act="roadcheck"][data-k="${k}"]`);
        if (again) again.focus({ preventScroll: true });
        break;
      }
      case 'roadgo': {
        roadRun = b.dataset.k;
        startFinal(b.dataset.id); render(); window.scrollTo(0, 0);
        const i = $('#finIn'); if (i) i.focus({ preventScroll: true });
        break;
      }
      case 'roadstudy': { // 기말 탭의 정리에서 그 주제를 펼쳐서 보여 줌
        const k = b.dataset.k, u = finData().units.find(x => x.parts.some(p => p.id === k));
        tab = db.settings.tab = 'final'; finMode = 'study';
        finOpen.add('study' + finCourse() + '-' + u.u); finOpen.add(k);
        save(); render();
        const el = document.querySelector(`[data-act="fintoggle"][data-v="${k}"]`);
        if (el) { el.scrollIntoView({ block: 'start' }); el.focus({ preventScroll: true }); }
        break;
      }
      case 'roadreset': roadReset(); break;
      case 'finpick': finAnswer('', +b.dataset.i); break;
      case 'finskip': finAnswer('', null); break;
      case 'finnext': finNext(); break;
      case 'gramtopic': startGram(b.dataset.k); render(); break;
      case 'gramback': gram = null; render(); break;
      case 'gramcourse': gramCourse = +b.dataset.v; render(); break;
      case 'gramunit': {
        const id = b.dataset.v;
        if (!gramOpen.delete(id)) gramOpen.add(id);
        render();
        const again = document.querySelector(`[data-act="gramunit"][data-v="${id}"]`);
        if (again) again.focus({ preventScroll: true }); // 키보드로도 이어서 쓸 수 있게
        break;
      }
      case 'setgroup': {
        const id = b.dataset.v, inMenu = !!b.closest('#menu');
        if (!setOpen.delete(id)) setOpen.add(id);
        if (inMenu) renderHeader(); else render(); // 메뉴에서는 뒤 화면을 다시 그리지 않음
        const again = (inMenu ? $('#menu') : main).querySelector(`[data-act="setgroup"][data-v="${id}"]`);
        if (again) again.focus({ preventScroll: true });
        break;
      }
      case 'hidecourse': {
        const v = +b.dataset.v;
        db.settings.hideCourse = db.settings.hideCourse === v ? 0 : v;
        save(); game = null; render();
        const again = document.querySelector(`[data-act="hidecourse"][data-v="${v}"]`);
        if (again) again.focus({ preventScroll: true });
        break;
      }
      case 'setpick': db.current = b.dataset.id; save(); $('#menu').close(); render(); break;
      case 'grampick': gramPick(+b.dataset.i); break;
      case 'gramnext': if (gram) { gram.n++; gram.picked = null; render(); } break;
      case 'select':
        db.current = b.dataset.id; save(); render(); break;
      case 'rename': {
        const set = db.sets.find(x => x.id === b.dataset.id);
        if (!set) break;
        const v = await ask({ title: T('단어장 이름 변경', 'Rename set'), input: set.name, ok: T('변경', 'Rename') });
        if (v != null && v.trim()) { set.name = v.trim(); save(); render(); toast(T('이름을 바꿨어요', 'Renamed')); }
        break;
      }
      case 'inlineRename': {
        // 제목을 그 자리에서 입력창으로 바꿔 이름 수정
        const set = db.sets.find(x => x.id === b.dataset.id);
        const h = b.closest('h2');
        if (!set || !h) break;
        h.innerHTML = `<input type="text" id="renameIn" class="rename-in" value="${esc(set.name)}" aria-label="${T('단어장 이름', 'Set name')}" maxlength="80">`;
        const i = $('#renameIn');
        i.focus(); i.select();
        let done = false;
        const commit = ok => {
          if (done) return;
          done = true;
          const v = i.value.trim();
          if (ok && v && v !== set.name) { set.name = v; save(); toast(T('이름을 바꿨어요', 'Renamed')); }
          render();
        };
        i.addEventListener('keydown', ev => {
          if (ev.key === 'Enter') { ev.preventDefault(); commit(true); }
          else if (ev.key === 'Escape') commit(false);
        });
        i.addEventListener('blur', () => commit(true));
        break;
      }
      case 'wedit': {
        wEdit = b.dataset.id; render();
        const i = $('#weTerm'); if (i) { i.focus(); i.select(); }
        break;
      }
      case 'wcancel': wEdit = null; render(); break;
      case 'wsave': saveWordEdit(); break;
      case 'wacc': {
        const i = lastEs && document.body.contains(lastEs) ? lastEs : ($('#weTerm') || $('#awTerm'));
        if (!i) break;
        i.setRangeText(b.dataset.ch, i.selectionStart, i.selectionEnd, 'end');
        i.focus();
        i.dispatchEvent(new Event('input', { bubbles: true })); // 밑줄도 다시 그림
        break;
      }
      case 'wdel': {
        if (!s) break;
        const c = s.cards.find(x => x.id === b.dataset.id);
        if (!c) break;
        const yes = await ask({
          title: T(`'${c.term}' 삭제`, `Delete '${c.term}'`),
          msg: T('이 단어와 학습 기록이 지워져요.', 'This word and its progress will be deleted.'),
          ok: T('삭제', 'Delete'), danger: true
        });
        if (!yes) break;
        s.cards = s.cards.filter(x => x.id !== c.id);
        wordsChanged(s);
        toast(T(`'${c.term}'을(를) 지웠어요`, `Deleted '${c.term}'`));
        break;
      }
      case 'del': {
        const set = db.sets.find(x => x.id === b.dataset.id);
        if (!set) break;
        const yes = await ask({
          title: T(`'${set.name}' 삭제`, `Delete '${set.name}'`),
          msg: T(`단어 ${set.cards.length}개와 학습 기록이 모두 지워지고 되돌릴 수 없어요. 필요하면 먼저 내보내기로 저장해 두세요.`,
            `All ${set.cards.length} words and their progress will be deleted. This can't be undone, so export it first if you need it.`),
          ok: T('삭제', 'Delete'), danger: true
        });
        if (!yes) break;
        db.sets = db.sets.filter(x => x.id !== set.id);
        if (db.current === set.id) db.current = db.sets[0] ? db.sets[0].id : null;
        save(); buildDict(); render(); toast(T('단어장을 삭제했어요', 'Set deleted'));
        break;
      }
      case 'reset': {
        if (!s) break;
        const yes = await ask({
          title: T('학습 기록 초기화', 'Reset progress'),
          msg: T(`'${s.name}'의 맞음/틀림 기록과 복습 날짜를 모두 지워요. 단어는 그대로 남아요.`,
            `Clears all right/wrong counts and review dates in '${s.name}'. The words stay.`),
          ok: T('초기화', 'Reset'), danger: true
        });
        if (!yes) break;
        s.cards.forEach(c => { c.right = 0; c.wrong = 0; c.almost = 0; delete c.half; c.last = null; delete c.tStreak; delete c.tAt; delete c.tLast; delete c.rv; });
        save(); render(); toast(T('기록을 초기화했어요', 'Progress reset'));
        break;
      }
      case 'import': doImport(); break;
      case 'copy': if (s) copyText(exportText(s)); break;
      case 'download': if (s) download(s); break;
      case 'finpdf': finPdf(); break;
      case 'flip': flip(); break;
      case 'rvstart': rs = { id: null, turn: 0, wait: {}, tally: [0, 0, 0, 0] }; revNext(); render(); window.scrollTo(0, 0); revFocus(); break;
      case 'rvexit': rs = null; render(); break;
      case 'rvflip': revFlip(); break;
      case 'rvrate': revPress(+b.dataset.v); break;
      case 'rvskip': revType(true); break;
      case 'rvnext': if (rs) { revNext(); render(); revFocus(); } break;
      case 'rvmode': case 'rvfront':
        if (!rs) break;
        if (act === 'rvmode') db.settings.revMode = b.dataset.v;
        else if (db.settings.revMode === 'type') db.settings.typeDir = b.dataset.v === 'es' ? 'def' : 'es';
        else db.settings.flashFront = b.dataset.v === 'es' ? 'term' : 'def';
        save();
        if (rs.result) revNext(); // 이미 답한 단어는 넘어감
        rs.flipped = false; rs.input = '';
        render(); revFocus();
        break;
      case 'fcfront': db.settings.flashFront = b.dataset.v; if (fc) fc.flipped = false; save(); render(); break;
      case 'fcshuffle': {
        if (!fc) break;
        // 이미 몇 장 넘겼으면, 섞으면 1번 카드로 돌아간다고 먼저 경고
        if (fc.i > 0) {
          const n = fc.order.length;
          const yes = await ask({
            title: T('카드를 섞을까요?', 'Shuffle the cards?'),
            msg: T(`지금 ${fc.i + 1} / ${n}번째 카드를 보고 있어요. 섞으면 진행 위치가 처음(1번 카드)으로 돌아가요. 알아요/몰라요 기록은 그대로 남아요.`,
              `You're on card ${fc.i + 1} of ${n}. Shuffling takes you back to card 1. Your knew it / didn't know records are kept.`),
            ok: T('섞기', 'Shuffle')
          });
          if (!yes) break;
        }
        fc.order = shuffle(fc.order.slice()); fc.i = 0; fc.flipped = false;
        render(); toast(T('카드를 섞었어요', 'Cards shuffled'));
        break;
      }
      case 'fcprev': fcMove(-1); break;
      case 'fcnext': fcMove(1); break;
      case 'fcyes': fcMark('right'); break;
      case 'fcno': fcMark('wrong'); break;
      case 'pick': choosePick(+b.dataset.i); break;
      case 'cnext':
        // 답을 고르자마자 한 번 더 누른 클릭(더블클릭)은 무시해서 결과를 볼 시간을 줌
        if (b.tagName === 'SECTION' && cq && Date.now() - (cq.pickedAt || 0) < 400) break;
        if (s) { newChoice(s); render(); }
        break;
      case 'tnext': if (s) { newType(s, tab); render(); } break;
      case 'tdir':
        if (db.settings.typeDir === b.dataset.v) break;
        db.settings.typeDir = b.dataset.v; save();
        // 방향을 바꾸면 새 문제로 (답을 이미 낸 문제는 그대로 다음으로)
        if (s) newType(s, tab);
        render();
        { const ti = $('#typeIn'); if (ti) ti.focus(); }
        break;
      case 'skip': if (spell) spell.submit(true); break;
      case 'acc': if (spell) spell.insert(b.dataset.ch); break;
      case 'undofix': if (spell) spell.undo(); break;
    }
  });

  // 가져오기 입력값
  main.addEventListener('input', e => {
    const el = e.target;
    if (el.dataset.cw) return cwInput(el, e.data);
    if (el.id === 'rvIn') { if (rs) rs.input = el.value; return; }
    if (el.id === 'impText') impDraft.text = el.value;
    else if (el.id === 'impName') { impDraft.name = el.value; return; }
    else if (el.id === 'impCustom') impDraft.custom = el.value;
    else return;
    updatePreview();
  });
  main.addEventListener('change', e => {
    const el = e.target;
    if (el.id === 'autoFix') { db.settings.autoFix = el.checked; save(); return; }
    if (el.id === 'spellOn') { db.settings.spellCheck = el.checked; save(); render(); $('#spellOn').focus({ preventScroll: true }); return; }
    if (el.name === 'sep') {
      impDraft.sep = el.value;
      const c = $('#impCustom');
      c.hidden = el.value !== 'custom';
      if (el.value === 'custom') c.focus();
      updatePreview();
    } else if (el.id === 'impFile' && el.files && el.files[0]) {
      const f = el.files[0];
      const fr = new FileReader();
      fr.onload = () => {
        impDraft.text = String(fr.result);
        if (!impDraft.name.trim()) impDraft.name = f.name.replace(/\.[^.]+$/, '');
        render();
      };
      fr.onerror = () => toast(T('파일을 읽지 못했어요', "Couldn't read the file"));
      fr.readAsText(f, 'UTF-8');
    }
  });
  // 붙여넣기 칸에서 Tab 키 = 탭 문자 넣기 (직접 입력할 때)
  main.addEventListener('change', e => { // 기말 정리: 스페인어 가리기
    if (!e.target.matches('[data-fincover]')) return;
    const box = e.target.closest('.finbody');
    box.classList.toggle('cover', e.target.checked);
    box.querySelectorAll('.peek.show').forEach(x => x.classList.remove('show'));
  });
  main.addEventListener('submit', e => {
    if (e.target.id === 'addWord') { e.preventDefault(); addCardToSet(); }
    if (e.target.id === 'rvForm') { e.preventDefault(); revType(false); }
    if (e.target.id === 'finForm') { e.preventDefault(); if (spell) spell.fixAll(); if ($('#finIn').value.trim()) finAnswer($('#finIn').value, null); }
  });
  main.addEventListener('focusin', e => {
    if (e.target.classList && e.target.classList.contains('es-in')) lastEs = e.target;
    if (e.target.dataset.cw) cwFocus(+e.target.dataset.cw);
  });
  main.addEventListener('keydown', e => {
    if (e.target.dataset.cw && !e.ctrlKey && !e.metaKey && !e.altKey) return cwKey(e);
    if (e.target.dataset.ws && !e.ctrlKey && !e.metaKey && !e.altKey) return wsKey(e);
    // 단어 추가: 단어 칸에서 Enter → 뜻 칸으로
    if (e.target.id === 'awTerm' && e.key === 'Enter') { e.preventDefault(); $('#awDef').focus(); return; }
    // 단어 고치기: Enter 저장, Esc 취소
    if (e.target.classList && e.target.classList.contains('we-in')) {
      if (e.key === 'Enter') { e.preventDefault(); saveWordEdit(); return; }
      if (e.key === 'Escape') { e.preventDefault(); wEdit = null; render(); return; }
    }
    if (e.target.id === 'impText' && e.key === 'Tab' && !e.shiftKey) {
      e.preventDefault();
      const ta = e.target;
      ta.setRangeText('\t', ta.selectionStart, ta.selectionEnd, 'end');
      impDraft.text = ta.value;
      updatePreview();
    }
  });

  // 메뉴 바깥(어두운 부분)을 누르면 닫힘
  $('#menu').addEventListener('click', e => { if (e.target === $('#menu')) $('#menu').close(); });
  // 단축키
  document.addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.target.closest && e.target.closest('input, textarea, select, dialog')) return;
    const s = cur();
    if (!s || !s.cards.length) return;
    if (tab === 'flash' && rs) {
      if (e.key === ' ' && e.target.closest('button')) return; // 버튼 기본 동작
      if (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); revFlip(); }
      else if (/^[1-4]$/.test(e.key)) revPress(+e.key);
    } else if (tab === 'flash') {
      // ← 몰라요(카드가 왼쪽으로), → 알아요(오른쪽으로), ↑ ↓ 스페이스 뒤집기. 이전/다음은 버튼으로만
      if (e.key === ' ') {
        if (e.target.id === 'fcCard') return; // 버튼 기본 동작이 뒤집음
        e.preventDefault(); flip();
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); flip(); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); fcMark('wrong'); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); fcMark('right'); }
    } else if (tab === 'choice' && /^[1-4]$/.test(e.key)) {
      choosePick(+e.key - 1);
    } else if (tab === 'game' && (e.code === 'KeyY' || e.code === 'KeyN')) ynPick(e.code === 'KeyY'); // 한글 자판에서도 되게 글자 대신 자리로 확인
  });

  // 다른 탭에서 바뀐 내용 반영
  window.addEventListener('storage', e => {
    if (e.key !== KEY) return;
    const d = load();
    if (d) { db = fixUp(d); buildDict(); render(); }
  });

  save();
  render();
})();
