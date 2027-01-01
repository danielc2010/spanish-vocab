/* Spanish 2 Q2 기말고사 대비 (2~4과). 선생님 학습 가이드가 다루는 범위를 따라 새로 쓴 정리와 문제.
   형식은 final1.js와 같음. 동사 변화 연습은 단순 과거(pretérito indefinido) */
(function () {
  const persons = ['yo', 'tú', 'él / ella / usted', 'nosotros/as', 'vosotros/as', 'ellos/as / ustedes'];
  const verbs = {
    visitar: ['to visit', 'visité', 'visitaste', 'visitó', 'visitamos', 'visitasteis', 'visitaron'],
    nacer: ['to be born', 'nací', 'naciste', 'nació', 'nacimos', 'nacisteis', 'nacieron'],
    escribir: ['to write', 'escribí', 'escribiste', 'escribió', 'escribimos', 'escribisteis', 'escribieron'],
    'ir / ser': ['to go / to be', 'fui', 'fuiste', 'fue', 'fuimos', 'fuisteis', 'fueron'],
    estar: ['to be (location)', 'estuve', 'estuviste', 'estuvo', 'estuvimos', 'estuvisteis', 'estuvieron'],
    tener: ['to have', 'tuve', 'tuviste', 'tuvo', 'tuvimos', 'tuvisteis', 'tuvieron'],
    hacer: ['to do, make', 'hice', 'hiciste', 'hizo', 'hicimos', 'hicisteis', 'hicieron'],
    decir: ['to say', 'dije', 'dijiste', 'dijo', 'dijimos', 'dijisteis', 'dijeron'],
    venir: ['to come', 'vine', 'viniste', 'vino', 'vinimos', 'vinisteis', 'vinieron'],
    poder: ['can, to be able to', 'pude', 'pudiste', 'pudo', 'pudimos', 'pudisteis', 'pudieron'],
    querer: ['to want', 'quise', 'quisiste', 'quiso', 'quisimos', 'quisisteis', 'quisieron'],
    saber: ['to know', 'supe', 'supiste', 'supo', 'supimos', 'supisteis', 'supieron'],
    poner: ['to put', 'puse', 'pusiste', 'puso', 'pusimos', 'pusisteis', 'pusieron']
  };
  const SUBJECT = ['주어', 'Subject'], EXAMPLE = ['예문', 'Example'];
  const verbTable = (...names) => ({
    head: [SUBJECT, ...names],
    rows: persons.map((p, i) => [p, ...names.map(n => '**' + verbs[n][i + 1] + '**')])
  });

  window.FINAL2 = {
    persons, verbs, verbAsk: ['단순 과거형을 쓰세요', 'Write the preterite'],
    units: [
      /* ================= 2과 ================= */
      { u: 2, title: 'Una vida de película', parts: [
        { id: 'b2-life', name: ['인생의 단계', 'Stages of life'],
          words: ['nacer|to be born', 'estudiar|to study', 'hacer amigos/as|to make friends', 'encontrar trabajo|to find a job', 'empezar a trabajar|to start working', 'pasar un verano en otro país|to spend a summer in another country', 'conocer a gente interesante|to meet interesting people', 'enamorarse|to fall in love',
            'ir a vivir con la pareja|to move in with a partner', 'casarse|to get married', 'tener hijos|to have children', 'separarse|to separate (a couple)', 'divorciarse|to get divorced', 'mudarse|to move (to a new home)', 'ir a vivir al campo|to go to live in the country', 'cambiar de trabajo|to change jobs', 'cambiar de ciudad|to move to another city',
            'perder el trabajo|to lose a job', 'dejar el trabajo|to quit a job', 'jubilarse|to retire', 'morir|to die'] },
        { id: 'b2-wins', name: ['이룬 일', 'Achievements'],
          words: ['ganar un premio|to win a prize', 'recibir un premio|to receive a prize', 'obtener una medalla|to get a medal', 'ganar una competición|to win a contest', 'ganar el Mundial|to win the World Cup', 'ganar las elecciones|to win an election', 'convertirse en campeón / convertirse en campeona|to become a champion', 'convertirse en director de cine / convertirse en directora de cine|to become a film director',
            'ser el primer presidente / ser la primera presidenta|to be the first president', 'ser el primero en ir al espacio / ser la primera en ir al espacio|to be the first to go into space', 'tener éxito|to be successful'] },
        { id: 'b2-film', name: ['영화의 세계', 'The world of film'],
          words: ['el director / la directora|director', 'el productor / la productora|producer', 'el actor|actor (man)', 'la actriz|actress', 'el guionista / la guionista|screenwriter', 'un largometraje|a feature film', 'un cortometraje|a short film', 'un documental|a documentary',
            'una película biográfica|a biographical film', 'una película romántica|a romantic film', 'una película histórica|a historical film', 'una película de miedo|a horror film', 'una película de aventuras|an adventure film', 'basada en una historia real|based on a true story', 'basada en una novela|based on a novel',
            'rodar una película / filmar una película|to shoot a film', 'dirigir una película|to direct a film', 'estrenar una película|to release a film', 'protagonizar una película|to star in a film', 'actuar en una película|to act in a film', 'el argumento|plot'] },
        { id: 'b2-pret', name: ['단순 과거: 규칙, ir, ser, estar', 'Preterite: regular verbs, ir, ser, estar'],
          table: verbTable('visitar', 'nacer', 'escribir', 'ir / ser', 'estar'),
          notes: [['과거에 **끝난 일**에 써요. 경험을 물을 땐 ¿**Has estado** en Chile?, 언제인지 말할 땐 Sí, **estuve** en mayo.', 'Use it for a **finished** past event. Ask about experience with ¿**Has estado** en Chile? Say when with Sí, **estuve** en mayo.'],
            ['-ar와 -ir의 nosotros는 현재와 모양이 같아요: Hoy **visitamos**… / Ayer **visitamos**…', 'For -ar and -ir verbs, nosotros looks the same in the present and the past: Hoy **visitamos**… / Ayer **visitamos**…'],
            ['yo의 철자: -zar → **-cé** (empecé), -gar → **-gué** (llegué), -car → **-qué** (busqué)', 'Spelling with yo: -zar → **-cé** (empecé), -gar → **-gué** (llegué), -car → **-qué** (busqué)']],
          quiz: [
            ['Ayer yo ___ a mis abuelos. (visitar)', 'visité', 'yo, -ar → -é', 'yo, -ar verb → -é'],
            ['Mis padres ___ en Corea. (nacer)', 'nacieron', 'ellos, -er → -ieron', 'ellos, -er verb → -ieron'],
            ['Anoche mi hermana ___ tres mensajes. (escribir)', 'escribió', 'ella, -ir → -ió', 'ella, -ir verb → -ió'],
            ['¿Tú ___ la película en mayo? (estrenar)', 'estrenaste', 'tú, -ar → -aste', 'tú, -ar verb → -aste'],
            ['El domingo nosotros ___ al museo. (ir)', 'fuimos', 'ir → fuimos', 'ir → fuimos'],
            ['Yo ___ tarde a clase. (llegar)', 'llegué', '-gar → -gué', '-gar → -gué'],
            ['Ayer yo ___ el trabajo a las ocho. (empezar)', 'empecé', '-zar → -cé', '-zar → -cé'],
            ['Yo ___ la mochila en casa. (buscar)', 'busqué', '-car → -qué', '-car → -qué'],
            ['Vosotros ___ el premio. (ganar)', 'ganasteis', 'vosotros, -ar → -asteis', 'vosotros, -ar verb → -asteis']
          ] },
        { id: 'b2-fue', name: ['fue와 estuvo, ir와 irse', 'fue or estuvo; ir or irse'],
          table: { head: [['동사', 'Verb'], EXAMPLE, ['뜻', 'Meaning']], rows: [
            [['**ir** + 목적지', '**ir** + destination'], 'Leo **fue** al teatro.', 'Leo went to the theater.'], [['**ser** + 역할', '**ser** + role'], 'Leo **fue** guionista.', 'Leo was a screenwriter.'],
            [['**estar** + 장소', '**estar** + location'], 'Leo **estuvo** en Quito.', 'Leo was in Quito.'], [['**irse** = 떠나다', '**irse** = to leave'], '**Me fui** del concierto.', 'I left the party.']] },
          notes: [['**empezar** + 명사: Empecé un curso. **empezar a** + 동사 원형: Empecé **a** estudiar.', '**empezar** + noun: Empecé un curso. **empezar a** + infinitive: Empecé **a** estudiar.']],
          quiz: [
            ['Marta ___ en Roma tres días.', ['fue', 'estuvo', 'hizo', 'fui'], 1, '장소에 있었음 → estuvo', 'Being in a place: estuvo'],
            ['Mi abuelo ___ profesor durante treinta años.', ['estuvo', 'tuvo', 'fue', 'hubo'], 2, '역할 → ser → fue', 'A role: ser → fue'],
            ['El viernes Pablo ___ a un concierto.', ['fue', 'estuvo', 'fui', 'hubo'], 0, '목적지 → ir → fue', 'A destination: ir → fue'],
            ['La película fue aburrida y ___ a las nueve. (I left)', 'me fui', '떠나다 → irse → me fui', 'To leave: irse → me fui'],
            ['El sábado yo ___ a la playa. (ir)', 'fui', '가다 → fui', 'To go: fui'],
            ['Mi hermana empezó ___ trabajar en junio.', ['de', 'en', 'por', 'a'], 3, 'empezar a + 동사 원형', 'empezar a + infinitive'],
            ['En enero ___ un curso de francés.', ['empecé a', 'empecé', 'empecé de', 'me empecé'], 1, 'empezar + 명사 (a 없음)', 'empezar + noun (no a)']
          ] },
        { id: 'b2-irr', name: ['불규칙 어간', 'Irregular stems'],
          table: { head: [['동사', 'Verb'], ['어간', 'Stem'], 'yo', 'él / ella'], rows: [
            ['tener', '**tuv-**', 'tuve', 'tuvo'], ['obtener', '**obtuv-**', 'obtuve', 'obtuvo'], ['estar', '**estuv-**', 'estuve', 'estuvo'], ['haber', '**hub-**', '', 'hubo'], ['venir', '**vin-**', 'vine', 'vino'], ['poder', '**pud-**', 'pude', 'pudo'], ['querer', '**quis-**', 'quise', 'quiso'],
            ['saber', '**sup-**', 'supe', 'supo'], ['poner', '**pus-**', 'puse', 'puso'], ['componer', '**compus-**', 'compuse', 'compuso'], ['hacer', '**hic-**', 'hice', '**hizo**'], ['decir', '**dij-**', 'dije', 'dijo']] },
          notes: [['어미는 모두 같고 악센트가 없어요: **-e, -iste, -o, -imos, -isteis, -ieron**', 'They all share these endings, with no accents: **-e, -iste, -o, -imos, -isteis, -ieron**'],
            ['주의: él **hizo** (z), ellos **dijeron** (i 없음)', 'Watch out: él **hizo** (with z), ellos **dijeron** (no i)'],
            ['**hubo** = 있었다. 단수·복수가 같아요: **Hubo** muchos problemas.', '**hubo** = there was, there were. It never changes: **Hubo** muchos problemas.']],
          quiz: [
            ['Ana ___ su primera película en 2015. (hacer)', 'hizo', 'él/ella → hizo (z)', 'él/ella → hizo (with z)'],
            ['Los directores ___ los nombres de los actores. (decir)', 'dijeron', 'dijeron (i 없음)', 'dijeron (no i)'],
            ['Nosotros no ___ ir al estreno. (poder)', 'pudimos', 'poder → pud-', 'poder → pud-'],
            ['Mis abuelos ___ tres hijos. (tener)', 'tuvieron', 'tener → tuv-', 'tener → tuv-'],
            ['¿Tú ___ al concierto ayer? (venir)', 'viniste', 'venir → vin-', 'venir → vin-'],
            ['Yo ___ el libro en la mesa. (poner)', 'puse', 'poner → pus-', 'poner → pus-'],
            ['En 2010 ___ dos elecciones. (haber)', 'hubo', '복수여도 hubo', 'Always hubo, even with a plural'],
            ['El músico ___ una canción bonita. (componer)', 'compuso', 'componer → compus-', 'componer → compus-'],
            ['Yo no ___ su nombre hasta el lunes. (saber)', 'supe', 'saber → sup-', 'saber → sup-']
          ] },
        { id: 'b2-when', name: ['언제 일어났나요?', 'When did it happen?'],
          table: { head: [['언제', 'When'], ['표현', 'Expression'], EXAMPLE], rows: [
            [['지난…', 'last…'], 'el mes **pasado**, la semana **pasada**', 'El mes pasado nació mi hijo.'], [['…전에', '…ago'], '**hace** tres años', 'Me mudé hace tres años.'],
            [['요일, 날짜', 'day, date'], '**el** martes, **el** 4 de abril', 'Murió el 4 de abril.'], [['달, 해, 계절', 'month, year, season'], '**en** abril, **en** 2005, **en** invierno', 'Se conocieron en invierno.'],
            [['…뒤에', '…later'], 'un mes **después** / **más tarde**', 'Un mes después se casaron.'], [['그다음…', 'the next…'], 'al año **siguiente**', 'Al año siguiente tuvieron un hijo.']] },
          quiz: [
            ['Viajé a México ___ dos años. (ago)', 'hace', '…전에 → hace + 시간', '…ago: hace + time'],
            ['Mi hermano nació ___ 2015.', ['el', 'a', 'en', 'hace'], 2, '해 앞 → en', 'Before a year: en'],
            ['La semana ___ fuimos al cine. (last)', 'pasada', 'semana는 여성 → pasada', 'semana is feminine: pasada'],
            ['Se casaron ___ 6 de junio.', ['el', 'en', 'de', 'hace'], 0, '날짜 앞 → el', 'Before a date: el'],
            ['Terminó sus estudios en 2020. Tres meses ___ encontró trabajo. (later)', 'después|más tarde', 'después 또는 más tarde', 'después or más tarde'],
            ['Ganó un premio en 2010. Al año ___ rodó otra película. (next)', 'siguiente', '그다음 → siguiente', 'Next: siguiente'],
            ['El año ___ cambié de trabajo. (last)', 'pasado', 'año는 남성 → pasado', 'año is masculine: pasado']
          ] },
        { id: 'b2-long', name: ['얼마 동안?', 'How long did it last?'],
          table: { head: [['무엇을', 'To say'], ['형태', 'Pattern'], EXAMPLE], rows: [
            [['끝난 기간', 'finished period'], '**durante**', 'Viví allí **durante** un año.'], [['시작점', 'starting point'], '**desde**', 'Trabajo aquí **desde** enero.'],
            [['지금까지의 기간', 'length of time up to now'], '**desde hace**', 'Trabajo aquí **desde hace** seis meses.'], [['끝점', 'end point'], '**hasta**', 'Estudié **hasta** las diez.'],
            [['시작과 끝', 'start and end'], '**de** … **a** / **desde** … **hasta**', '**de** 2010 **a** 2014 / **desde** 2010 **hasta** 2014']] },
          quiz: [
            ['Viví en Bogotá ___ tres años, pero ahora vivo en Lima.', ['desde', 'hasta', 'desde hace', 'durante'], 3, '끝난 기간 → durante', 'Finished period: durante'],
            ['Estudio español ___ septiembre. (since)', 'desde', '시작점 → desde', 'Starting point: desde'],
            ['Conozco a Marta ___ cinco años. (for five years now)', 'desde hace', '지금까지의 기간 → desde hace', 'Time up to now: desde hace'],
            ['Trabajó en el banco ___ 2020. (until)', 'hasta', '끝점 → hasta', 'End point: hasta'],
            ['Viví en Chile ___ 2015 a 2019.', ['de', 'durante', 'desde hace', 'hasta'], 0, 'de … a …', 'de … a …'],
            ['Fue presidenta desde 2012 ___ 2016.', ['desde', 'hasta', 'hace', 'durante'], 1, 'desde … hasta …', 'desde … hasta …'],
            ['Llegué a esta ciudad ___ un mes.', ['desde', 'durante', 'hace', 'hasta'], 2, '한 달 전에 도착 → hace', 'Arrived a month ago: hace']
          ] }
      ], write: [
        [['영화 하나를 만들어 장르와 줄거리를 쓰세요.', 'Invent a film. Give its genre and its plot.'], 'Es una película de aventuras. Cuenta la historia de dos hermanas que viajan a la selva.'],
        [['가족 한 사람의 인생을 세 문장으로 쓰세요. (단순 과거)', 'Write three sentences about a family member\'s life. (preterite)'], 'Mi abuela nació en 1950. Se casó en 1972 y dos años después tuvo a mi madre.']
      ] },

      /* ================= 3과 ================= */
      { u: 3, title: '¿Cómo es? ¿A quién se parece?', parts: [
        { id: 'b3-looks', name: ['외모', 'Physical appearance'],
          words: ['guapo/a|good-looking', 'feo/a|unattractive', 'alto/a|tall', 'bajo/a|short (height)', 'gordo/a|heavy', 'delgado/a|thin', 'atlético/a|athletic', 'rubio/a|blond', 'moreno/a|dark-haired', 'pelirrojo/a|red-haired', 'castaño/a|brown-haired', 'calvo/a|bald',
            'el pelo liso|straight hair', 'el pelo ondulado|wavy hair', 'el pelo rizado|curly hair', 'el pelo largo|long hair', 'el pelo corto|short hair', 'el pelo teñido|dyed hair', 'el pelo recogido|tied-back hair', 'los ojos oscuros|dark eyes', 'los ojos claros|light eyes', 'la barba|beard', 'el bigote|mustache', 'la perilla|goatee', 'las gafas|glasses'] },
        { id: 'b3-love', name: ['연인 관계', 'Relationships'],
          words: ['estar casado/a|to be married', 'estar soltero/a|to be single', 'estar divorciado/a|to be divorced', 'estar separado/a|to be separated', 'estar viudo/a|to be widowed', 'tener novio/a|to have a boyfriend or girlfriend', 'tener pareja|to have a partner', 'el marido / el esposo|husband', 'la mujer / la esposa|wife',
            'conocer a alguien|to meet someone', 'salir con alguien|to date someone', 'tener una relación seria|to be in a serious relationship', 'buscar pareja|to look for a partner'] },
        { id: 'b3-desc', name: ['사람 묘사하기', 'Describing people'],
          table: { head: [['동사', 'Verb'], ['무엇을', 'Use it for'], EXAMPLE], rows: [
            ['**es**', ['특징', 'what someone is like'], '**Es** morena y alta.'], ['**tiene**', ['머리, 눈', 'hair, eyes'], '**Tiene** el pelo liso.'], ['**tiene / lleva**', ['머리 모양, 수염, 안경', 'hairstyle, beard, glasses'], '**Lleva** perilla.'],
            ['**mide / pesa**', ['키, 몸무게', 'height, weight'], '**Mide** 1,65 m y **pesa** 58 kilos.'], ['**está**', ['결혼 여부', 'marital status'], '**Está** soltero.']] },
          notes: [['형용사는 꾸미는 명사에 맞춰요: Ella es **rubia**, pero tiene el pelo **corto** y los ojos **negros**.', 'The adjective matches the noun it describes: Ella es **rubia**, pero tiene el pelo **corto** y los ojos **negros**.']],
          quiz: [
            ['Mi abuelo ___ calvo.', ['tiene', 'lleva', 'es', 'mide'], 2, '특징 → es', 'What he is like: es'],
            ['Mi abuelo ___ bigote.', ['lleva', 'es', 'está', 'mide'], 0, '수염 → lleva / tiene', 'Facial hair: lleva or tiene'],
            ['Sara ___ 1,70 m.', ['pesa', 'es', 'lleva', 'mide'], 3, '키 → mide', 'Height: mide'],
            ['Mis padres ___ divorciados.', ['tienen', 'están', 'llevan', 'miden'], 1, '결혼 여부 → estar', 'Marital status: estar'],
            ['Mi madre es ___. (rubio)', 'rubia', 'madre는 여성 → rubia', 'madre is feminine: rubia'],
            ['Laura tiene el pelo ___. (rizado)', 'rizado', 'el pelo에 맞춤 → rizado', 'It matches el pelo: rizado'],
            ['Tiene los ojos ___. (azul)', 'azules', '복수 → azules', 'Plural: azules'],
            ['Mis hermanas son muy ___. (alto)', 'altas', '여성 복수 → altas', 'Feminine plural: altas']
          ] },
        { id: 'b3-dem', name: ['este, ese, aquel', 'este, ese, aquel'],
          table: { head: ['', ['남성 단수', 'Masc. singular'], ['여성 단수', 'Fem. singular'], ['남성 복수', 'Masc. plural'], ['여성 복수', 'Fem. plural']], rows: [
            [['aquí (여기)', 'aquí (here)'], '**este**', '**esta**', '**estos**', '**estas**'], [['ahí (거기)', 'ahí (there)'], '**ese**', '**esa**', '**esos**', '**esas**'], [['allí (저기)', 'allí (over there)'], '**aquel**', '**aquella**', '**aquellos**', '**aquellas**']] },
          notes: [['명사 없이도 써요: ¿Quién es **esa**? — Es mi hermana.', 'They also work without a noun: ¿Quién es **esa**? — Es mi hermana.']],
          quiz: [
            ['¿Quién es ___ chico de ahí?', 'ese', 'ahí + 남성 단수 → ese', 'ahí + masculine singular: ese'],
            ['¿Quiénes son ___ chicas de allí?', 'aquellas', 'allí + 여성 복수 → aquellas', 'allí + feminine plural: aquellas'],
            ['___ hombre de aquí es mi profesor.', 'este', 'aquí + 남성 단수 → este', 'aquí + masculine singular: este'],
            ['¿Quién es ___ de allí? — Es mi abuela.', ['aquel', 'esa', 'esta', 'aquella'], 3, 'allí + 여성 단수 → aquella', 'allí + feminine singular: aquella'],
            ['¿Quiénes son ___ de ahí? — Son mis hermanos.', ['esos', 'estos', 'aquellos', 'esas'], 0, 'ahí + 남성 복수 → esos', 'ahí + masculine plural: esos'],
            ['¿Quiénes son ___ de aquí? — Son mis hermanas.', ['esas', 'estas', 'estos', 'aquellas'], 1, 'aquí + 여성 복수 → estas', 'aquí + feminine plural: estas'],
            ['¿Quién es ___ de allí? — Es mi compañero.', ['ese', 'este', 'aquel', 'aquella'], 2, 'allí + 남성 단수 → aquel', 'allí + masculine singular: aquel']
          ] },
        { id: 'b3-who', name: ['el rubio, la de…, los que…', 'el rubio, la de…, los que…'],
          table: { head: [['형태', 'Pattern'], EXAMPLE, ['뜻', 'Meaning']], rows: [
            [['관사 + 형용사', 'article + adjective'], '**La morena** es Inés.', 'The dark-haired one is Inés.'], [['관사 + **de** + 명사', 'article + **de** + noun'], '**El de la barba** es Raúl.', 'The one with the beard is Raúl.'], [['관사 + **que** + 동사', 'article + **que** + verb'], '**Las que bailan** son mis hermanas.', 'The ones dancing are my cousins.']] },
          notes: [['관사 대신 ese, esa, aquel…도 돼요: **Esa** morena es Inés.', 'You can use ese, esa, aquel… instead of the article: **Esa** morena es Inés.'], ['de + el = **del**: la **del** pelo corto', 'de + el = **del**: la **del** pelo corto']],
          quiz: [
            ['El ___ lleva barba es mi padre.', ['de', 'del', 'que', 'con'], 2, '동사 앞 → que', 'Before a verb: que'],
            ['La ___ pelo rizado es Carmen.', ['del', 'de', 'que', 'de la'], 0, 'de + el pelo = del', 'de + el pelo = del'],
            ['La ___ las gafas es mi profesora.', ['que', 'de', 'del', 'con'], 1, '명사 앞 → de', 'Before a noun: de'],
            ['Los ___ están en la tienda son mis hermanos.', ['de', 'del', 'de los', 'que'], 3, '동사 앞 → que', 'Before a verb: que'],
            ['the tall one (a man) = ___', 'el alto', '관사 + 형용사', 'Article + adjective'],
            ['the blond one (a woman) = ___', 'la rubia', '관사 + 형용사', 'Article + adjective'],
            ['the one with the mustache (a man) = ___', 'el del bigote', 'el + de + el bigote → el del bigote', 'el + de + el bigote → el del bigote']
          ] },
        { id: 'b3-poss', name: ['una amiga mía', 'una amiga mía'],
          table: { head: [['누구의', 'Owner'], ['단수', 'Singular'], ['복수', 'Plural']], rows: [
            ['yo', '**mío/a**', '**míos/as**'], ['tú', '**tuyo/a**', '**tuyos/as**'], ['él / ella / usted', '**suyo/a**', '**suyos/as**'], ['nosotros/as', '**nuestro/a**', '**nuestros/as**'], ['vosotros/as', '**vuestro/a**', '**vuestros/as**'], ['ellos/as / ustedes', '**suyo/a**', '**suyos/as**']] },
          notes: [['명사 앞은 **mi**, 뒤는 **mío/a**: Es **mi** amiga. = Es una amiga **mía**.', '**mi** goes before the noun, **mío/a** after it: Es **mi** amiga. Es una amiga **mía**.'], ['주인이 아니라 명사에 맞춰요: Pablo dice: «Es una amiga **mía**».', 'Match the noun, not the owner: Pablo dice: «Es una amiga **mía**».']],
          quiz: [
            ['Clara es una amiga ___. (of mine)', 'mía', 'amiga에 맞춤 → mía', 'It matches amiga: mía'],
            ['Son unos amigos ___. (of ours)', 'nuestros', '남성 복수 → nuestros', 'Masculine plural: nuestros'],
            ['¿Es un compañero ___? (of yours, tú)', 'tuyo', '남성 단수 → tuyo', 'Masculine singular: tuyo'],
            ['Son unas amigas ___. (of hers)', 'suyas', '여성 복수 → suyas', 'Feminine plural: suyas'],
            ['Es ___ amigo.', ['mío', 'mi', 'mía', 'el mío'], 1, '명사 앞 → mi', 'Before the noun: mi'],
            ['Es un profesor ___. (of yours, vosotros)', 'vuestro', '남성 단수 → vuestro', 'Masculine singular: vuestro']
          ] },
        { id: 'b3-alike', name: ['parecerse와 llevarse', 'parecerse and llevarse'],
          table: { head: [SUBJECT, 'parecerse', 'llevarse'], rows: [
            ['yo', '**me parezco**', '**me llevo**'], ['tú', '**te pareces**', '**te llevas**'], ['él / ella / usted', '**se parece**', '**se lleva**'], ['nosotros/as', '**nos parecemos**', '**nos llevamos**'], ['vosotros/as', '**os parecéis**', '**os lleváis**'], ['ellos/as / ustedes', '**se parecen**', '**se llevan**']] },
          notes: [['**parecerse a** + 사람: Se parece **a** su abuelo. **parecerse en** + 특징: Se parecen **en** la boca.', '**parecerse a** + person: Se parece **a** su abuelo. **parecerse en** + feature: Se parecen **en** la boca.'],
            ['비슷하다: Tienen la boca **parecida**. 똑같다: Tienen **la misma** boca. ~같다: Es **como** su abuelo.', 'Similar: Tienen la boca **parecida**. The same: Tienen **la misma** boca. Like: Es **como** su abuelo.'],
            ['**llevarse bien / mal con** = ~와 사이가 좋다 / 나쁘다.', '**llevarse bien / mal con** = to get along well / badly with.']],
          quiz: [
            ['Yo ___ a mi abuela. (parecerse)', 'me parezco', 'yo → me parezco', 'yo → me parezco'],
            ['Mis hermanos y yo ___ mucho. (parecerse)', 'nos parecemos', 'nosotros → nos parecemos', 'nosotros → nos parecemos'],
            ['¿Tú ___ bien con tu hermana? (llevarse)', 'te llevas', 'tú → te llevas', 'tú → te llevas'],
            ['Ana y Luis ___ mal. (llevarse)', 'se llevan', 'ellos → se llevan', 'ellos → se llevan'],
            ['Vosotros ___ muy bien. (llevarse)', 'os lleváis', 'vosotros → os lleváis', 'vosotros → os lleváis'],
            ['Mi hijo se parece ___ su padre.', ['en', 'con', 'a', 'como'], 2, '사람 앞 → a', 'Before a person: a'],
            ['Las hermanas se parecen ___ la nariz.', ['a', 'en', 'con', 'de'], 1, '특징 앞 → en', 'Before a feature: en'],
            ['Mi hermana y yo tenemos la ___ sonrisa. (same)', 'misma', 'sonrisa는 여성 → misma', 'sonrisa is feminine: misma'],
            ['Los hermanos tienen los ojos ___. (similar)', 'parecidos', 'ojos에 맞춤 → parecidos', 'It matches ojos: parecidos']
          ] },
        { id: 'b3-caer', name: ['caer bien과 parecer', 'caer bien and parecer'],
          table: { head: [['스페인어', 'Spanish'], ['뜻', 'Meaning']], rows: [
            ['Raúl **me cae** bien.', 'I like Raúl.'], ['Tus amigos **me caen** mal.', 'I don\'t like your neighbors.'], ['A Inés **le cae** fatal Raúl.', 'Inés can\'t stand Raúl.'], ['Raúl **me parece** divertido.', 'Raúl seems fun to me.']] },
          notes: [['의견을 가진 사람 = **me, te, le, nos, os, les**. 상대가 한 명이면 **cae**, 여럿이면 **caen**.', 'The person with the opinion = **me, te, le, nos, os, les**. Use **cae** for one person and **caen** for several.'],
            ['**parecerse** = 닮다, **parecer** = ~해 보이다: **Me parezco** a Inés. / Inés **me parece** simpática.', '**parecerse** = to look like, **parecer** = to seem: **Me parezco** a Inés. / Inés **me parece** simpática.']],
          quiz: [
            ['Tus padres me ___ muy bien. (caer)', 'caen', '여럿 → caen', 'Several people: caen'],
            ['A Marta le ___ mal Pedro. (caer)', 'cae', '한 명 → cae', 'One person: cae'],
            ['A mis amigos ___ cae bien la profesora.', ['le', 'se', 'los', 'les'], 3, 'a mis amigos → les', 'a mis amigos → les'],
            ['A nosotros ___ caen fatal.', ['nos', 'os', 'les', 'se'], 0, 'a nosotros → nos', 'a nosotros → nos'],
            ['Carlos me ___ muy simpático. (parecer)', 'parece', '한 명 → parece', 'One person: parece'],
            ['Tus hermanas me ___ divertidas. (parecer)', 'parecen', '여럿 → parecen', 'Several people: parecen'],
            ['I like Eva. (as a person) = ___', ['Me parezco a Eva', 'Eva me cae bien', 'Eva me lleva bien', 'Yo caigo bien a Eva'], 1, '내가 의견을 가진 사람 → me cae bien', 'I have the opinion: me cae bien']
          ] }
      ], write: [
        [['친구 한 명을 두 문장으로 묘사하세요. (ser, tener / llevar)', 'Describe a friend in two sentences. (ser, tener or llevar)'], 'Mi amiga es alta y morena. Tiene el pelo largo y lleva gafas.'],
        [['가족 중 누구를 닮았고 누구와 사이가 좋은지 쓰세요.', 'Say who you look like and who you get along with in your family.'], 'Me parezco a mi padre en los ojos. Me llevo muy bien con mi hermana.']
      ] },

      /* ================= 4과 ================= */
      { u: 4, title: '¿Cómo es tu casa?', parts: [
        { id: 'b4-home', name: ['집의 종류와 묘사', 'Homes and how to describe them'],
          words: ['una casa|a house', 'una casa adosada|a townhouse', 'un chalé|a detached house', 'una cabaña|a cabin', 'un piso / un apartamento|an apartment', 'un estudio|a studio apartment', 'un ático|a top-floor apartment', 'una vivienda|a home',
            'luminoso/a|bright (a home)', 'acogedor / acogedora|cozy', 'tranquilo/a|quiet', 'ruidoso/a|noisy', 'grande|big', 'pequeño/a|small', 'amueblado/a|furnished', 'bien situado/a|well located', 'con vistas|with a view', 'sin terraza|without a terrace', 'con piscina|with a pool',
            'Da a un parque.|It overlooks a park.', 'Da al mar.|It overlooks the sea.', 'Está en la costa.|It\'s on the coast.', 'Está en el centro.|It\'s downtown.', 'el ascensor|elevator', 'mucha luz|lots of light', 'la calefacción|heating', 'el aire acondicionado|air conditioning'] },
        { id: 'b4-rooms', name: ['방과 가구', 'Rooms and furniture'],
          words: ['el baño|bathroom', 'la habitación|bedroom', 'el salón|living room', 'el despacho|study (room)', 'la cocina|kitchen', 'la terraza|terrace', 'el garaje|garage', 'la ducha|shower', 'la bañera|bathtub', 'el váter|toilet', 'el espejo|mirror', 'la cama|bed', 'la cuna|crib', 'la mesilla de noche|nightstand', 'el sofá|sofa', 'la mesa|table', 'la lámpara|lamp', 'la estantería|bookcase', 'la silla|chair', 'la nevera|fridge', 'el horno|oven', 'la lavadora|washing machine', 'el coche|car'] },
        { id: 'b4-made', name: ['재료', 'Materials'],
          notes: [['재료는 **de** + 재료: ¿**De qué** es la silla? — Es **de** metal.', 'Use **de** + material: ¿**De qué** es la silla? — Es **de** metal.']],
          words: ['una mesa de cristal|a glass table', 'una lámpara de metal|a metal lamp', 'una silla de plástico|a plastic chair', 'una mesa de piedra|a stone table', 'una mesa de mármol|a marble table', 'una caja de cartón|a cardboard box', 'un cojín de tela|a fabric cushion', 'un armario de madera|a wooden wardrobe', 'un sillón de piel|a leather armchair', 'una lámpara de papel|a paper lamp', 'un zapatero de hierro|an iron shoe rack'] },
        { id: 'b4-where', name: ['물건의 위치', 'Where things are'],
          table: { head: [['스페인어', 'Spanish'], ['뜻', 'Meaning']], rows: [
            ['**encima de** / **debajo de**', 'on top of / under'], ['**delante de** / **detrás de**', 'in front of / behind'], ['**a la derecha de** / **a la izquierda de**', 'to the right of / to the left of'], ['**entre** … **y** …', 'between … and …'], ['**en el centro de**', 'in the middle of'], ['**alrededor de**', 'around']] },
          notes: [['de + el = **del**: detrás **del** armario. a la는 줄지 않아요: detrás **de la** cama.', 'de + el = **del**: detrás **del** armario. de la never shortens: detrás **de la** cama.'], ['분명하면 뒤를 생략해요: ¿Está encima de la mesa? — No, está **debajo**.', 'Drop the rest if it is clear: ¿Está encima de la mesa? — No, está **debajo**.']],
          quiz: [
            ['El cojín está ___ la cama. (under)', 'debajo de', 'under → debajo de', 'under: debajo de'],
            ['El móvil está ___ la mesa. (on top of)', 'encima de', 'on top of → encima de', 'on top of: encima de'],
            ['La silla está ___ armario. (in front of)', 'delante del', 'delante de + el = delante del', 'delante de + el = delante del'],
            ['La lámpara está ___ sofá. (behind)', 'detrás del', 'detrás de + el = detrás del', 'detrás de + el = detrás del'],
            ['El baño está ___ la cocina y el salón. (between)', 'entre', '둘 사이 → entre … y …', 'Between two things: entre … y …'],
            ['Los sillones están ___ la mesa. (around)', 'alrededor de', 'around → alrededor de', 'around: alrededor de'],
            ['La cuna está a la izquierda ___ espejo.', ['de', 'del', 'de la', 'al'], 1, 'de + el espejo = del', 'de + el espejo = del'],
            ['El sofá está en el centro ___ habitación.', ['del', 'de', 'de la', 'a la'], 2, 'la habitación → de la', 'la habitación: de la'],
            ['La nevera está a la ___ del horno. (right)', 'derecha', 'a la derecha de', 'a la derecha de']
          ] },
        { id: 'b4-like', name: ['gustar, encantar, preferir', 'gustar, encantar, preferir'],
          table: { head: [['무엇이', 'What'], 'gustar', 'encantar', 'preferir'], rows: [
            [['하나', 'one thing'], 'Me **gusta** el ático.', 'Me **encanta** el ático.', '**Prefiero** el ático.'], [['여럿', 'several things'], 'Me **gustan** los áticos.', 'Me **encantan** los áticos.', '**Prefiero** los áticos.'], [['활동', 'an activity'], 'Me **gusta** leer.', 'Me **encanta** leer.', '**Prefiero** leer.']] },
          notes: [['gustar와 encantar는 **좋아하는 것**에, preferir는 **사람**에 맞춰요.', 'gustar and encantar agree with the **thing**. preferir agrees with the **person**.']],
          quiz: [
            ['Me ___ los pisos con terraza. (gustar)', 'gustan', '여럿 → gustan', 'Several things: gustan'],
            ['Nos ___ cocinar en casa. (encantar)', 'encanta', '동사 원형 → encanta', 'Infinitive: encanta'],
            ['A Pablo le ___ la cocina. (gustar)', 'gusta', '하나 → gusta', 'One thing: gusta'],
            ['Me ___ estos cojines. (encantar)', 'encantan', '여럿 → encantan', 'Several things: encantan'],
            ['Yo ___ el sillón de piel. (preferir)', 'prefiero', 'yo → prefiero', 'yo → prefiero'],
            ['Mis padres ___ vivir en el campo. (preferir)', 'prefieren', 'ellos → prefieren', 'ellos → prefieren'],
            ['¿Os ___ las casas antiguas?', ['gusta', 'gustáis', 'gustas', 'gustan'], 3, 'las casas: 여럿 → gustan', 'las casas is plural: gustan']
          ] },
        { id: 'b4-mine', name: ['el mío, la tuya', 'el mío, la tuya'],
          table: { head: [['누구의', 'Owner'], 'el piso', 'la casa', 'los pisos', 'las casas'], rows: [
            ['yo', '**el mío**', '**la mía**', '**los míos**', '**las mías**'], ['tú', '**el tuyo**', '**la tuya**', '**los tuyos**', '**las tuyas**'], ['él / ella / usted', '**el suyo**', '**la suya**', '**los suyos**', '**las suyas**'], ['nosotros/as', '**el nuestro**', '**la nuestra**', '**los nuestros**', '**las nuestras**'], ['vosotros/as', '**el vuestro**', '**la vuestra**', '**los vuestros**', '**las vuestras**'], ['ellos/as / ustedes', '**el suyo**', '**la suya**', '**los suyos**', '**las suyas**']] },
          notes: [['명사를 반복하지 않으려고 써요. 관사와 소유사를 **물건**에 맞춰요: Tu sofá es moderno; **el mío** es antiguo.', 'Use them to avoid repeating a noun. Match the **thing** owned: Tu sofá es moderno; **el mío** es antiguo.'], ['el suyo가 누구 것인지 헷갈리면: **el de** Raúl, **el de** ellas.', 'If el suyo is unclear, say **el de** Raúl or **el de** ellas.']],
          quiz: [
            ['Mi habitación es grande. ¿Y ___? (yours, tú)', 'la tuya', 'habitación은 여성 → la tuya', 'habitación is feminine: la tuya'],
            ['Tu coche es moderno. ___ es antiguo. (mine)', 'el mío', 'coche는 남성 → el mío', 'coche is masculine: el mío'],
            ['Vuestros compañeros son simpáticos. ___ son ruidosos. (ours)', 'los nuestros', '남성 복수 → los nuestros', 'Masculine plural: los nuestros'],
            ['Mis gafas están aquí. ¿Dónde están ___? (yours, tú)', 'las tuyas', '여성 복수 → las tuyas', 'Feminine plural: las tuyas'],
            ['Nuestra casa es pequeña. ___ es muy grande. (theirs)', 'la suya', 'casa는 여성 → la suya', 'casa is feminine: la suya'],
            ['Mi piso tiene ascensor, pero ___ no.', ['la de Ana', 'el Ana', 'el de Ana', 'los de Ana'], 2, 'piso는 남성 단수 → el de Ana', 'piso is masculine singular: el de Ana'],
            ['Mi cama es de metal y ___ es de madera.', ['la vuestra', 'el vuestro', 'vuestra', 'las vuestras'], 0, 'cama는 여성 단수 → la vuestra', 'cama is feminine singular: la vuestra']
          ] },
        { id: 'b4-more', name: ['비교: más, menos', 'Comparing: más, menos'],
          table: { head: [['비교하는 것', 'Comparing'], ['형태', 'Pattern'], EXAMPLE], rows: [
            [['명사', 'a noun'], ['más / menos + 명사 + que', 'más / menos + noun + que'], 'Tengo **más** espacio **que** tú.'], [['형용사', 'an adjective'], ['más / menos + 형용사 + que', 'más / menos + adjective + que'], 'Tu calle es **menos** ruidosa **que** la mía.'], [['동사', 'a verb'], ['동사 + más / menos que', 'verb + más / menos que'], 'Ella duerme **más que** yo.']] },
          notes: [['불규칙: **mejor(es)** = 더 좋은, **peor(es)** = 더 나쁜. más bueno, más malo라고 하지 않아요.', 'Irregular: **mejor(es)** = better, **peor(es)** = worse. Don\'t say más bueno or más malo.']],
          quiz: [
            ['Mi casa es más grande ___ la tuya.', ['como', 'de', 'que', 'tan'], 2, 'más … que', 'más … que'],
            ['Este piso cuesta 500 € y ese, 800 €. Este es ___ caro que ese.', 'menos', '500 < 800 → menos', '500 < 800: menos'],
            ['Esta cama es ___ que la mía. (better)', 'mejor', 'better → mejor', 'better: mejor'],
            ['Estos sofás son ___ que esos. (worse)', 'peores', '복수 → peores', 'Plural: peores'],
            ['Tengo ___ libros que tú. (more)', 'más', 'more → más', 'more: más'],
            ['La cama cuesta 600 € y el sofá, 700 €. El sofá cuesta ___ la cama.', ['más que', 'menos que', 'más de', 'tanto como'], 0, '700 > 600 → más que', '700 > 600: más que']
          ] },
        { id: 'b4-same', name: ['비교: tan, tanto, igual de', 'Comparing: tan, tanto, igual de'],
          table: { head: [['비교하는 것', 'Comparing'], ['형태', 'Pattern'], EXAMPLE], rows: [
            [['명사', 'a noun'], ['**tanto/a/os/as** + 명사 + **como**', '**tanto/a/os/as** + noun + **como**'], 'Tengo **tantas** sillas **como** tú.'], [['형용사', 'an adjective'], ['**tan** + 형용사 + **como**', '**tan** + adjective + **como**'], 'Es **tan** alto **como** tú.'], [['형용사', 'an adjective'], ['**igual de** + 형용사 + **que**', '**igual de** + adjective + **que**'], 'Es **igual de** alto **que** tú.'], [['동사', 'a verb'], ['동사 + **tanto como**', 'verb + **tanto como**'], 'Come **tanto como** tú.']] },
          notes: [['앞에 **no**를 붙이면 "~만큼은 아니다": **No** es **tan** alto **como** tú.', 'Add **no** for "not as…": **No** es **tan** alto **como** tú.']],
          quiz: [
            ['Tu salón es ___ luminoso como el mío.', ['tanto', 'tan', 'más', 'igual'], 1, '형용사 앞 → tan', 'Before an adjective: tan'],
            ['Tengo ___ espejos como tú.', 'tantos', '남성 복수 → tantos', 'Masculine plural: tantos'],
            ['Mi casa tiene ___ luz como la tuya.', 'tanta', 'luz는 여성 단수 → tanta', 'luz is feminine singular: tanta'],
            ['En el salón hay ___ lámparas como en la cocina.', 'tantas', '여성 복수 → tantas', 'Feminine plural: tantas'],
            ['Yo trabajo ___ como tú.', ['tan', 'tantos', 'más', 'tanto'], 3, '동사 뒤 → tanto (안 바뀜)', 'After a verb: tanto (never changes)'],
            ['Mi cocina es igual ___ pequeña que la tuya.', ['de', 'que', 'como', 'tan'], 0, 'igual de + 형용사 + que', 'igual de + adjective + que'],
            ['Este ático no es tan caro ___ el otro.', ['que', 'de', 'como', 'tan'], 2, 'tan … como', 'tan … como']
          ] }
      ], write: [
        [['살고 싶은 집을 두 문장으로 쓰세요. 특징 하나와 좋아하는 방 하나를 넣으세요.', 'Describe your ideal home in two sentences. Include one feature and one room you like.'], 'Mi casa ideal es luminosa y da al mar. Me encanta la cocina porque es muy grande.'],
        [['내 방에 있는 물건 두 개의 위치를 쓰세요.', 'Say where two things in your room are.'], 'La lámpara está encima de la mesilla de noche. La silla está delante de la mesa.'],
        [['우리 집과 친구 집을 비교하세요.', 'Compare your home with a friend\'s.'], 'Mi casa es más pequeña que la suya, pero tiene tantas habitaciones como la suya.']
      ] }
    ]
  };
})();
