/* 문법 Spanish 2 — Aula internacional Plus 2의 Gramática y comunicación 쪽.
   c는 과정 번호, u는 과 번호. [문장, [보기], 정답 번호, 설명(한국어), 설명(영어)] */
window.GRAMMAR = (window.GRAMMAR || []).concat([
  /* ---------- 1과 ---------- */
  { c: 2, u: 1, key: 's2-present', ko: '불규칙 현재형', en: 'Irregular present tense', q: [
    ['Yo no ___ ir mañana.', ['podo', 'puedo', 'puede', 'pueda'], 1, 'poder: o → ue, yo puedo', 'poder: o → ue, yo puedo'],
    ['¿Tú ___ venir al concierto?', ['queres', 'quiero', 'quieres', 'quiere'], 2, 'querer: e → ie, tú quieres', 'querer: e → ie, tú quieres'],
    ['Ella siempre ___ un café con leche.', ['pede', 'pide', 'pido', 'piden'], 1, 'pedir: e → i, ella pide', 'pedir: e → i, ella pide'],
    ['Yo no ___ a tu hermano.', ['conoco', 'conozco', 'conoce', 'conozo'], 1, 'c → zc: yo conozco', 'c → zc: yo conozco'],
    ['Yo ___ deporte tres días a la semana.', ['hago', 'haco', 'hace', 'hazo'], 0, 'hacer의 yo형은 hago', 'The yo form of hacer is hago'],
    ['Nosotros ___ a las seis.', ['vuelvemos', 'volvemos', 'vuelven', 'volven'], 1, 'nosotros는 어간이 안 바뀜', 'No stem change with nosotros']
  ] },
  { c: 2, u: 1, key: 's2-pronominal', ko: '재귀동사 · sentirse', en: 'Pronominal verbs · sentirse', q: [
    ['Yo ___ a las siete.', ['me levanto', 'levanto', 'se levanta', 'te levantas'], 0, 'yo → me levanto', 'yo → me levanto'],
    ['¿Cómo ___ tú hoy?', ['te sentes', 'te sientes', 'se siente', 'sientes te'], 1, 'sentirse: e → ie, tú te sientes', 'sentirse: e → ie, tú te sientes'],
    ['Nosotros ___ inseguros.', ['nos sientemos', 'se sienten', 'nos sentimos', 'os sentís'], 2, 'nosotros → nos sentimos', 'nosotros → nos sentimos'],
    ['Ellos ___ a las siete.', ['se levanta', 'se levantan', 'nos levantamos', 'levantan se'], 1, '3인칭 복수 → se levantan', 'Third person plural → se levantan'],
    ['Ana ___ ridícula cuando habla en público.', ['se siente', 'me siento', 'se sienta', 'te sientes'], 0, '3인칭 단수 → se siente', 'Third person singular → se siente']
  ] },
  { c: 2, u: 1, key: 's2-costar', ko: 'costar · ir bien', en: 'costar · va/van bien', q: [
    ['Me ___ mucho hablar en público.', ['cuesta', 'cuestan', 'costo', 'cuesto'], 0, '동사 원형 앞에는 cuesta', 'Use cuesta before an infinitive'],
    ['Me ___ mucho las reglas de gramática.', ['cuesta', 'cuestan', 'costan', 'cuesto'], 1, '복수 명사는 cuestan', 'Plural noun → cuestan'],
    ['¿A ti ___ cuesta la gramática?', ['te', 'me', 'le', 'se'], 0, 'a ti → te', 'a ti → te'],
    ['Para aprender, ___ muy bien ver series.', ['va', 'van', 'voy', 'vas'], 0, '동사 원형에는 va bien', 'With an infinitive use va bien'],
    ['También ___ muy bien los intercambios.', ['va', 'van', 'vamos', 'vais'], 1, '복수 명사는 van bien', 'Plural noun → van bien']
  ] },
  { c: 2, u: 1, key: 's2-desde', ko: 'desde · desde hace', en: 'desde · desde hace', q: [
    ['Estudio español ___ dos años.', ['desde', 'desde hace', 'hace desde', 'de'], 1, '기간 앞에는 desde hace', 'Before a length of time use desde hace'],
    ['Vivo aquí ___ el verano.', ['desde hace', 'desde', 'hace', 'durante de'], 1, '시작 시점 앞에는 desde', 'Before a starting point use desde'],
    ['Conozco a Pedro ___ el lunes.', ['desde', 'desde hace', 'hace', 'en desde'], 0, '시작 시점 → desde', 'Starting point → desde'],
    ['Juego al tenis ___ seis meses.', ['desde', 'desde hace', 'a', 'hasta'], 1, '기간 → desde hace', 'Length of time → desde hace']
  ] },

  /* ---------- 2과 ---------- */
  { c: 2, u: 2, key: 's2-pret-reg', ko: '단순과거 규칙형', en: 'Preterite: regular verbs', q: [
    ['Ayer yo ___ el museo.', ['visité', 'visitó', 'visito', 'visitaste'], 0, '-ar의 yo형 → -é', '-ar yo form ends in -é'],
    ['Cervantes ___ en 1547.', ['nací', 'nació', 'nace', 'naciste'], 1, '3인칭 단수 → -ió', 'Third person singular → -ió'],
    ['¿Tú ___ el mensaje?', ['escribiste', 'escribisteis', 'escribió', 'escribes'], 0, 'tú → -iste', 'tú → -iste'],
    ['Ellos ___ en 2016.', ['se casaron', 'se casan', 'se casó', 'se casasteis'], 0, '-ar 3인칭 복수 → -aron', '-ar third person plural → -aron'],
    ['Vosotros ___ en Madrid dos años.', ['viviste', 'vivisteis', 'vivieron', 'vivimos'], 1, 'vosotros → -isteis', 'vosotros → -isteis']
  ] },
  { c: 2, u: 2, key: 's2-pret-spell', ko: '단순과거 철자 변화', en: 'Preterite: spelling changes', q: [
    ['Yo ___ a trabajar en 2020.', ['empezé', 'empecé', 'empiecé', 'empezó'], 1, '-zar: z → c (empecé)', '-zar: z → c (empecé)'],
    ['Yo ___ tarde al cine.', ['llegé', 'llegó', 'llegué', 'llege'], 2, '-gar: llegué', '-gar: llegué'],
    ['Yo ___ español en Madrid en 2019.', ['practicé', 'practiqué', 'practicó', 'practiqó'], 1, '-car: c → qu', '-car: c → qu'],
    ['Yo ___ al fútbol el sábado.', ['jugé', 'juegué', 'jugué', 'jugó'], 2, '-gar: jugué', '-gar: jugué'],
    ['Yo ___ la guitarra en el concierto.', ['tocé', 'toqué', 'tocó', 'toque'], 1, '-car: toqué', '-car: toqué']
  ] },
  { c: 2, u: 2, key: 's2-pret-irr', ko: '단순과거 불규칙 · ser/ir', en: 'Preterite: irregular verbs · ser/ir', q: [
    ['El domingo yo ___ a una exposición.', ['fue', 'fui', 'iba', 'voy'], 1, 'ir의 yo 과거형은 fui', 'The yo preterite of ir is fui'],
    ['Ayer nosotros ___ en casa.', ['estuvimos', 'estamos', 'estábamos a', 'estuvisteis'], 0, 'estar → estuv-', 'estar → estuv-'],
    ['Ella ___ que viajar.', ['tenió', 'tuvo', 'tuve', 'tiene'], 1, 'tener → tuv-', 'tener → tuv-'],
    ['Ellos ___ mi nombre.', ['dijeron', 'dijieron', 'decieron', 'dicieron'], 0, 'decir → dijeron (dijieron 아님)', 'decir → dijeron, not dijieron'],
    ['Él ___ una película.', ['hico', 'hizo', 'hació', 'hice'], 1, 'hacer 3인칭 단수는 hizo', 'Third person of hacer is hizo'],
    ['Yo no ___ venir.', ['podí', 'pude', 'pudo', 'puedí'], 1, 'poder → pud-', 'poder → pud-']
  ] },
  { c: 2, u: 2, key: 's2-time', ko: '과거 시간 표현', en: 'Time expressions', q: [
    ['Dejé el trabajo ___ dos años.', ['hace', 'desde', 'durante', 'hasta'], 0, '~ 전 → hace', '"ago" → hace'],
    ['Trabajé como periodista ___ tres años.', ['desde', 'durante', 'desde hace', 'en'], 1, '~ 동안 → durante', '"for / during" → durante'],
    ['Viví con mis padres ___ los 19 años.', ['desde hace', 'hasta', 'hace', 'de'], 1, '~까지 → hasta', '"until" → hasta'],
    ['Nací ___ 1998.', ['en', 'el', 'a', 'hace'], 0, '연도 앞에는 en', 'Use en with years'],
    ['La semana ___ fui a Sevilla.', ['pasado', 'pasada', 'pasados', 'pasó'], 1, 'semana는 여성 → pasada', 'semana is feminine → pasada']
  ] },

  /* ---------- 3과 ---------- */
  { c: 2, u: 3, key: 's2-demo', ko: '지시사 este · ese · aquel', en: 'este · ese · aquel', q: [
    ['___ chica de aquí es mi hermana.', ['Este', 'Esta', 'Estas', 'Aquel'], 1, '가까운 여성 단수 → esta', 'Near, feminine singular → esta'],
    ['___ chicos de allí son mis amigos.', ['Aquellos', 'Aquellas', 'Estos', 'Aquel'], 0, '멀리 있는 남성 복수 → aquellos', 'Far, masculine plural → aquellos'],
    ['¿Quién es ___ chico de ahí?', ['esa', 'ese', 'esos', 'esta'], 1, '중간 거리 남성 단수 → ese', 'Middle distance, masculine → ese'],
    ['___ gafas de aquí son mías.', ['Estos', 'Estas', 'Esas', 'Este'], 1, 'gafas는 여성 복수 → estas', 'gafas is feminine plural → estas']
  ] },
  { c: 2, u: 3, key: 's2-que', ko: 'el que · la de', en: 'el que · la de', q: [
    ['___ está en la tienda es mi profesora.', ['La que', 'El que', 'Las que', 'La de'], 0, '여성 단수 + 동사 → la que', 'Feminine singular + verb → la que'],
    ['___ del jersey azul son mis amigos.', ['Los', 'Las que', 'El', 'Lo que'], 0, '남성 복수 + de → los de', 'Masculine plural + de → los de'],
    ['El chico alto es Juan. ___ rubio es mi hermano.', ['La', 'El', 'Lo', 'Un de'], 1, '관사 + 형용사', 'Article + adjective'],
    ['___ llevan gafas son mis hermanas.', ['Las que', 'Las de', 'La que', 'Los de'], 0, '동사 앞에는 que', 'Use que before a verb']
  ] },
  { c: 2, u: 3, key: 's2-relation', ko: 'parecerse · llevarse · caer', en: 'parecerse · llevarse · caer', q: [
    ['Yo ___ a mi padre.', ['me parezco', 'me pareco', 'parezco', 'me parece'], 0, 'parecerse: yo me parezco', 'parecerse: yo me parezco'],
    ['Mi hermano y yo ___ mucho.', ['nos parecemos', 'se parecen', 'nos parezcamos', 'os parecéis'], 0, 'nosotros → nos parecemos', 'nosotros → nos parecemos'],
    ['Merche ___ bien con Luis.', ['se lleva', 'le cae', 'se llevan', 'lleva se'], 0, 'llevarse bien con', 'llevarse bien con'],
    ['Miguel me ___ muy bien.', ['lleva', 'cae', 'caigo', 'caen'], 1, '사람 한 명 → me cae', 'One person → me cae'],
    ['Esas chicas me ___ fatal.', ['cae', 'caen', 'caigo', 'llevan'], 1, '복수 → caen', 'Plural → caen']
  ] },

  /* ---------- 4과 ---------- */
  { c: 2, u: 4, key: 's2-compare', ko: '비교급', en: 'Comparisons', q: [
    ['Madrid es más grande ___ Toledo.', ['como', 'que', 'de que', 'tan'], 1, 'más ... que', 'más ... que'],
    ['Aquí las casas son tan caras ___ en mi ciudad.', ['que', 'como', 'de', 'más'], 1, 'tan ... como', 'tan ... como'],
    ['Esta casa tiene ___ luz como la otra.', ['tan', 'tanto', 'tanta', 'tantas'], 2, 'luz는 여성 → tanta', 'luz is feminine → tanta'],
    ['Mi piso tiene ___ baños como el tuyo.', ['tantos', 'tantas', 'tanto', 'tan'], 0, '남성 복수 → tantos', 'Masculine plural → tantos'],
    ['Esta calle es mala, pero la otra es ___.', ['más mala', 'peor', 'mejor mala', 'menos'], 1, 'más malo → peor', 'más malo → peor'],
    ['Aquí la gente sale ___ como en España.', ['tan', 'tanto', 'más', 'tanta'], 1, '동사 비교 → tanto como', 'With verbs: tanto como']
  ] },
  { c: 2, u: 4, key: 's2-place', ko: '위치 표현', en: 'Location words', q: [
    ['La lámpara está ___ la mesa. (on top of)', ['encima de', 'debajo de', 'detrás de', 'delante de'], 0, '~ 위에 = encima de', 'on top of = encima de'],
    ['El cojín está ___ la cama. (under)', ['encima de', 'debajo de', 'entre', 'alrededor de'], 1, '~ 아래 = debajo de', 'under = debajo de'],
    ['La silla está ___ sofá. (behind)', ['detrás del', 'delante del', 'encima del', 'al lado'], 0, '~ 뒤에 = detrás de (de + el = del)', 'behind = detrás de (de + el = del)'],
    ['El espejo está ___ la ducha y la bañera.', ['entre', 'en el centro', 'debajo', 'detrás'], 0, 'A와 B 사이 = entre A y B', 'between A and B = entre A y B'],
    ['La lámpara está a la ___. (left)', ['derecha', 'izquierda', 'delante', 'centro'], 1, '왼쪽 = izquierda', 'left = izquierda']
  ] },
  { c: 2, u: 4, key: 's2-possessive', ko: '소유대명사 el mío', en: 'el mío · la mía', q: [
    ['Mi ciudad es bonita. ¿Y ___? (tú)', ['la tuya', 'el tuyo', 'tu', 'la tu'], 0, 'ciudad는 여성 → la tuya', 'ciudad is feminine → la tuya'],
    ['Tu barrio es tranquilo, pero ___ no. (yo)', ['la mía', 'el mío', 'mi', 'el mi'], 1, 'barrio는 남성 → el mío', 'barrio is masculine → el mío'],
    ['Esta no es nuestra casa. ___ es más pequeña.', ['El nuestro', 'La nuestra', 'Nuestra la', 'La nuestro'], 1, 'casa는 여성 → la nuestra', 'casa is feminine → la nuestra'],
    ['Mis sillones son de madera. ___ son de metal. (él)', ['Los suyos', 'Las suyas', 'El suyo', 'Sus'], 0, 'sillones는 남성 복수 → los suyos', 'sillones is masculine plural → los suyos']
  ] },
  { c: 2, u: 4, key: 's2-gustar2', ko: 'gustar · encantar · preferir', en: 'gustar · encantar · preferir', q: [
    ['Me ___ este sillón.', ['gusta', 'gustan', 'gusto', 'gustas'], 0, '단수 → gusta', 'Singular → gusta'],
    ['Me ___ estos cuadros.', ['encanta', 'encantan', 'encanto', 'encantas'], 1, '복수 → encantan', 'Plural → encantan'],
    ['Yo ___ vivir en el centro.', ['prefiero', 'me prefiere', 'prefero', 'prefiere'], 0, 'preferir: yo prefiero', 'preferir: yo prefiero'],
    ['¿___ gusta esta lámpara? (a ti)', ['Te', 'Me', 'Le', 'Tú'], 0, 'a ti → te', 'a ti → te']
  ] },

  /* ---------- 5과 ---------- */
  { c: 2, u: 5, key: 's2-gerund', ko: '현재분사 만들기', en: 'Forming the gerund', q: [
    ['hablar → ___', ['hablando', 'hablendo', 'hablado', 'habliendo'], 0, '-ar → -ando', '-ar → -ando'],
    ['escribir → ___', ['escribando', 'escribiendo', 'escrito', 'escribendo'], 1, '-ir → -iendo', '-ir → -iendo'],
    ['leer → ___', ['leiendo', 'leendo', 'leyendo', 'leído'], 2, '모음 뒤에는 -yendo', 'After a vowel: -yendo'],
    ['dormir → ___', ['dormiendo', 'durmiendo', 'duermiendo', 'durmando'], 1, 'o → u: durmiendo', 'o → u: durmiendo'],
    ['decir → ___', ['deciendo', 'diciendo', 'dijendo', 'diceiendo'], 1, 'e → i: diciendo', 'e → i: diciendo'],
    ['ir → ___', ['iendo', 'yendo', 'vayendo', 'iyendo'], 1, 'ir → yendo', 'ir → yendo']
  ] },
  { c: 2, u: 5, key: 's2-estar-ger', ko: 'estar + 현재분사', en: 'estar + gerund', q: [
    ['No puede hablar ahora; ___ duchando.', ['se está', 'está se', 'es', 'se es'], 0, 'se está duchando', 'se está duchando'],
    ['Yo ___ leyendo el Quijote.', ['estoy', 'soy', 'estás', 'está'], 0, 'yo → estoy', 'yo → estoy'],
    ['Nosotros ___ haciendo la cama.', ['somos', 'estamos', 'estáis', 'están'], 1, 'nosotros → estamos', 'nosotros → estamos'],
    ['Ellos están ___ en una tienda.', ['trabajar', 'trabajando', 'trabajado', 'trabajan'], 1, 'estar + 현재분사', 'estar + gerund'],
    ['¿Qué estás ___?', ['hacer', 'haciendo', 'hecho', 'haces'], 1, 'hacer → haciendo', 'hacer → haciendo']
  ] },
  { c: 2, u: 5, key: 's2-request', ko: '부탁 · 허락', en: 'Requests and permission', q: [
    ['(formal) ¿Le ___ dejarme pasar?', ['importaría', 'importas', 'importo', 'importaríamos'], 0, '정중한 부탁: ¿Le importaría...?', 'Polite request: ¿Le importaría...?'],
    ['¿___ dejar la bolsa aquí un momento? (yo)', ['Puedo', 'Puede', 'Podo', 'Puedes'], 0, '허락 구하기: ¿Puedo...?', 'Asking permission: ¿Puedo...?'],
    ['¿Te importa si ___ una foto?', ['hago', 'hacer', 'haciendo', 'hecho'], 0, 'importar si + 현재형', 'importar si + present'],
    ['No puedo. ___ tengo que estudiar.', ['Es que', 'Porque que', 'Que es', 'Es porque de'], 0, '변명할 때 es que', 'Use es que to give an excuse'],
    ['¿Me ___ traer un vaso de agua? (usted)', ['podría', 'podrías', 'podré a', 'puedo'], 0, 'usted → podría', 'usted → podría']
  ] },

  /* ---------- 6과 ---------- */
  { c: 2, u: 6, key: 's2-perfect', ko: '현재완료', en: 'Present perfect', q: [
    ['Yo ___ estado en Roma dos veces.', ['he', 'ha', 'has', 'hemos'], 0, 'yo → he', 'yo → he'],
    ['¿Tú ___ visitado Perú?', ['he', 'has', 'ha', 'habéis'], 1, 'tú → has', 'tú → has'],
    ['Hoy nosotros ___ comido fuera.', ['han', 'habéis', 'hemos', 'ha'], 2, 'nosotros → hemos', 'nosotros → hemos'],
    ['Ellas han ___ en Cuba.', ['vividas', 'vivido', 'viviendo', 'vivir'], 1, '과거분사는 변하지 않음', 'The participle does not change'],
    ['Este libro es buenísimo. ¿___?', ['Lo has leído', 'Has lo leído', 'Has leído lo', 'Lo leído has'], 0, '대명사는 haber 앞', 'The pronoun goes before haber']
  ] },
  { c: 2, u: 6, key: 's2-participle', ko: '불규칙 과거분사', en: 'Irregular participles', q: [
    ['ver → ___', ['veído', 'visto', 'vido', 'viso'], 1, 'ver → visto', 'ver → visto'],
    ['hacer → ___', ['hacido', 'hecho', 'hizo', 'hacho'], 1, 'hacer → hecho', 'hacer → hecho'],
    ['escribir → ___', ['escribido', 'escrito', 'escribto', 'escripto'], 1, 'escribir → escrito', 'escribir → escrito'],
    ['poner → ___', ['ponido', 'puesto', 'pusto', 'puso'], 1, 'poner → puesto', 'poner → puesto'],
    ['volver → ___', ['volvido', 'vuelto', 'vuelvo', 'volto'], 1, 'volver → vuelto', 'volver → vuelto'],
    ['abrir → ___', ['abrido', 'abierto', 'abrito', 'abiero'], 1, 'abrir → abierto', 'abrir → abierto']
  ] },
  { c: 2, u: 6, key: 's2-ya', ko: 'ya · todavía no · 계획', en: 'ya · todavía no · plans', q: [
    ['___ he salido del trabajo. ¿Vamos al cine? (already)', ['Ya', 'Todavía no', 'Ya no', 'Todavía'], 0, '이미 끝남 → ya', 'Already done → ya'],
    ['___ he ido al museo. Vamos mañana. (not yet)', ['Ya', 'Todavía no', 'Antes', 'Nunca ya'], 1, '아직 안 끝남 → todavía no', 'Not yet → todavía no'],
    ['El fin de semana voy ___ ir a Málaga.', ['de', 'a', 'que', 'en'], 1, 'ir a + 원형', 'ir a + infinitive'],
    ['Esta noche Elena ___ salir a cenar.', ['piensa', 'pensa', 'piensa a', 'pienso'], 0, 'pensar + 원형', 'pensar + infinitive'],
    ['Los museos me ___ una maravilla.', ['pareció', 'parecieron', 'ha parecido', 'parecí'], 1, '주어가 복수 → parecieron', 'Plural subject → parecieron']
  ] },

  /* ---------- 7과 ---------- */
  { c: 2, u: 7, key: 's2-se', ko: '비인칭 se · hay que', en: 'Impersonal se · hay que', q: [
    ['Primero se ___ las patatas.', ['pela', 'pelan', 'pelar', 'pelas'], 1, '목적어가 복수 → se pelan', 'Plural object → se pelan'],
    ['Luego se ___ el aceite.', ['calienta', 'calientan', 'calenta', 'calentar'], 0, '단수 → se calienta (e → ie)', 'Singular → se calienta (e → ie)'],
    ['Se ___ los huevos en la sartén.', ['fríe', 'fríen', 'freen', 'freír'], 1, '복수 → se fríen', 'Plural → se fríen'],
    ['Hay que ___ la lechuga.', ['lava', 'lavar', 'se lava', 'lavando'], 1, 'hay que + 원형', 'hay que + infinitive'],
    ['El arroz se ___ en agua.', ['cuece', 'coce', 'cuecen', 'cocer'], 0, 'cocer: o → ue', 'cocer: o → ue']
  ] },
  { c: 2, u: 7, key: 's2-do', ko: '직접목적대명사', en: 'Direct object pronouns', q: [
    ['¿Dónde está el queso? ___ puse en la nevera.', ['Lo', 'La', 'Los', 'Le'], 0, 'el queso → lo', 'el queso → lo'],
    ['¿Y la harina? ___ he puesto en el armario.', ['Lo', 'La', 'Las', 'Le'], 1, 'la harina → la', 'la harina → la'],
    ['¿Están buenas las manzanas? No ___ he probado.', ['los', 'la', 'las', 'les'], 2, 'las manzanas → las', 'las manzanas → las'],
    ['¿Has traído los libros? No, ___ he dejado en casa.', ['los', 'lo', 'las', 'les'], 0, 'los libros → los', 'los libros → los'],
    ['La ternera está lista. Hay que ___.', ['la comer', 'comerla', 'comerlo', 'comer la'], 1, '원형 뒤에 붙여 씀', 'Attach the pronoun to the infinitive']
  ] },
  { c: 2, u: 7, key: 's2-soler', ko: 'soler · 접속어', en: 'soler · connectors', q: [
    ['Yo ___ desayunar pan con tomate.', ['suelo', 'solo', 'suele', 'soleo'], 0, 'soler: yo suelo', 'soler: yo suelo'],
    ['Nosotros no ___ comer en casa.', ['suelemos', 'solemos', 'suelen', 'soléis'], 1, 'nosotros → solemos', 'nosotros → solemos'],
    ['En mi país la gente ___ llevar vino.', ['suele', 'suelen', 'suelo', 'sole'], 0, 'gente는 단수 → suele', 'gente is singular → suele'],
    ['No es muy bonito ___ muy moderno. (nor)', ['y', 'ni', 'pero', 'además'], 1, '부정문에서 덧붙일 때 ni', 'After a negative use ni'],
    ['El restaurante es bonito, ___ la comida es muy cara. (but)', ['ni', 'pero', 'además', 'y también'], 1, '반대 내용 → pero', 'Contrast → pero']
  ] },

  /* ---------- 8과 ---------- */
  { c: 2, u: 8, key: 's2-doler', ko: 'doler 동사', en: 'The verb doler', q: [
    ['Me ___ la cabeza.', ['duele', 'duelen', 'dole', 'duelo'], 0, '단수 → duele', 'Singular → duele'],
    ['Me ___ las muelas.', ['duele', 'duelen', 'dolen', 'duelo'], 1, '복수 → duelen', 'Plural → duelen'],
    ['A mi padre ___ duele la espalda.', ['me', 'te', 'le', 'se'], 2, 'a mi padre → le', 'a mi padre → le'],
    ['¿___ duelen los pies? (a ti)', ['Te', 'Tú', 'Le', 'Se'], 0, 'a ti → te', 'a ti → te']
  ] },
  { c: 2, u: 8, key: 's2-serestar', ko: 'ser와 estar', en: 'ser and estar', q: [
    ['Sandra ___ médica.', ['es', 'está', 'son', 'estás'], 0, '직업(명사) → ser', 'Professions (nouns) → ser'],
    ['La farmacia ___ abierta.', ['es', 'está', 'son', 'soy'], 1, '과거분사 상태 → estar', 'Participles → estar'],
    ['Hoy ___ muy bien.', ['soy', 'estoy', 'es', 'eres'], 1, 'bien, mal은 estar', 'bien and mal take estar'],
    ['Carlos ___ un amigo de la escuela.', ['está', 'es', 'están', 'estás'], 1, '명사 → ser', 'Nouns → ser'],
    ['Las tiendas ___ cerradas.', ['son', 'están', 'es', 'está'], 1, '상태, 복수 → están', 'State, plural → están']
  ] },
  { c: 2, u: 8, key: 's2-imperative', ko: '명령형', en: 'Affirmative imperative', q: [
    ['(tú) ___ las gafas de sol. (ponerse)', ['Ponte', 'Pónese', 'Pones', 'Te pon'], 0, 'poner → pon + te', 'poner → pon + te'],
    ['(tú) ___ deporte. (hacer)', ['Hace', 'Haz', 'Haga', 'Hazte de'], 1, 'hacer의 tú 명령형은 haz', 'The tú command of hacer is haz'],
    ['(usted) ___ más agua. (beber)', ['Bebe', 'Beba', 'Bebed', 'Bebas'], 1, 'usted: -er → -a', 'usted: -er → -a'],
    ['(tú) ___ poco por la noche. (cenar)', ['Cena', 'Cene', 'Cenas', 'Cenad'], 0, 'tú 명령형 = 현재형에서 -s 빼기', 'tú command = present without -s'],
    ['(vosotros) ___ el pollo. (comer)', ['Come', 'Comed', 'Coman', 'Coméis'], 1, 'vosotros: 원형의 r → d', 'vosotros: replace the final r with d'],
    ['(tú) ___ aquí. (venir)', ['Vien', 'Ven', 'Venga', 'Vene'], 1, 'venir → ven', 'venir → ven']
  ] },

  /* ---------- 9과 ---------- */
  { c: 2, u: 9, key: 's2-imperfect', ko: '불완료과거 규칙형', en: 'Imperfect: regular verbs', q: [
    ['De niño, yo ___ mucha televisión en casa de mi abuela. (mirar)', ['miraba', 'miré', 'miro', 'miraía'], 0, '-ar → -aba', '-ar → -aba'],
    ['Antes nosotros ___ en un piso del centro. (vivir)', ['vivíamos', 'vivimos a', 'vivábamos', 'vivían'], 0, '-ir → -íamos', '-ir → -íamos'],
    ['Cuando tenía 10 años, ___ una bici. (tener, yo)', ['tenía', 'tenaba', 'tuvo', 'tengo'], 0, '-er → -ía', '-er → -ía'],
    ['En esa época ellos ___ mucho. (trabajar)', ['trabajaban', 'trabajían', 'trabajaron a', 'trabajan'], 0, '-ar 복수 → -aban', '-ar plural → -aban'],
    ['¿Dónde ___ (tú) de joven? (estar)', ['estabas', 'estías', 'estuvas', 'estaba'], 0, 'tú → -abas', 'tú → -abas']
  ] },
  { c: 2, u: 9, key: 's2-imperfect-irr', ko: '불완료과거 불규칙 ser · ir · ver', en: 'Imperfect: ser · ir · ver', q: [
    ['Cuando ___ niños, jugábamos en la calle.', ['éramos', 'somos', 'seíamos', 'eramos a'], 0, 'ser: éramos', 'ser: éramos'],
    ['De pequeña yo ___ a clase en bici.', ['iba', 'ía', 'fue', 'vaía'], 0, 'ir: iba', 'ir: iba'],
    ['Mi abuelo ___ muy alto.', ['era', 'sía', 'eraba', 'eran'], 0, 'ser 3인칭 → era', 'ser third person → era'],
    ['Antes nosotros ___ series juntos.', ['veíamos', 'víamos', 'vábamos', 'veábamos'], 0, 'ver: veíamos', 'ver: veíamos']
  ] },
  { c: 2, u: 9, key: 's2-yano', ko: 'ya no · todavía', en: 'ya no · todavía', q: [
    ['Antes vivía en Madrid, pero ___ vivo allí.', ['ya no', 'todavía', 'ya', 'aún sí'], 0, '더 이상 아님 → ya no', 'No longer → ya no'],
    ['Empecé hace años y ___ estudio español. (still)', ['ya no', 'todavía', 'antes', 'entonces'], 1, '계속됨 → todavía', 'Still → todavía'],
    ['___ la gente viaja mucho en tren.', ['Hoy en día', 'En aquella época', 'De niño', 'Entonces'], 0, '현재 → hoy en día', 'Present time → hoy en día'],
    ['___ no había internet.', ['En aquella época', 'Actualmente', 'Ahora', 'En estos momentos'], 0, '과거 → en aquella época', 'Past time → en aquella época']
  ] },

  /* ---------- 10과 ---------- */
  { c: 2, u: 10, key: 's2-pret-stem', ko: '단순과거 모음 변화', en: 'Preterite: stem changes', q: [
    ['Ella ___ un café.', ['pedió', 'pidió', 'pide a', 'pidí'], 1, '3인칭에서 e → i', 'Third person: e → i'],
    ['El bebé ___ toda la noche.', ['dormió', 'durmió', 'duermió', 'durmí'], 1, '3인칭에서 o → u', 'Third person: o → u'],
    ['Ellos se ___ muy mal ayer. (sentirse)', ['sentieron', 'sintieron', 'sientieron', 'sentían a'], 1, '3인칭 복수 e → i: sintieron', 'Third person plural e → i: sintieron'],
    ['Yo ___ doce horas.', ['durmí', 'dormí', 'durmió', 'duermí'], 1, 'yo형은 안 바뀜', 'No change in the yo form'],
    ['Picasso ___ en 1973.', ['morió', 'murió', 'muerió', 'murí'], 1, 'morir: murió', 'morir: murió']
  ] },
  { c: 2, u: 10, key: 's2-pret-pret', ko: '단순과거와 불완료과거', en: 'Preterite or imperfect', q: [
    ['___ verano y hacía mucho calor.', ['Era', 'Fue a', 'Es', 'Ha sido'], 0, '배경 묘사 → 불완료과거', 'Background description → imperfect'],
    ['Visité Madrid por primera vez en 1988. ___ mucho frío.', ['Hacía', 'Hice', 'Hago', 'Haría'], 0, '상황 묘사 → hacía', 'Describing circumstances → hacía'],
    ['Ayer ___ a casa a las ocho.', ['llegué', 'llegaba', 'llego', 'llegar'], 0, '끝난 사건 → 단순과거', 'A completed event → preterite'],
    ['Cuando Marta me llamó, yo ___ en ella.', ['estaba pensando', 'estuve pensar', 'pensé a', 'estoy pensando'], 0, '진행 중이던 일 → estaba + 현재분사', 'Ongoing action → estaba + gerund'],
    ['El martes ___ todo el día estudiando.', ['estuve', 'estaba a', 'estoy', 'era'], 0, '기간이 정해짐 → estuve', 'A defined period → estuve']
  ] },
  { c: 2, u: 10, key: 's2-story', ko: '이야기 연결어', en: 'Story markers', q: [
    ['___ me pasó una cosa increíble.', ['El otro día', 'Mañana', 'De repente que', 'Dentro de un año'], 0, '이야기 시작: el otro día', 'Starting a story: el otro día'],
    ['Estaba durmiendo y, ___, sonó el teléfono.', ['de repente', 'una vez que', 'antes', 'resulta'], 0, '갑자기 = de repente', 'suddenly = de repente'],
    ['___ que yo no tenía el móvil.', ['Resulta', 'Luego de', 'Una vez', 'Entonces de'], 0, 'resulta que = 알고 보니', 'resulta que = it turns out that'],
    ['Cenamos y un poco ___ nos fuimos.', ['después', 'antes de', 'entonces que', 'repente'], 0, 'un poco después = 조금 뒤에', 'un poco después = a little later']
  ] }
]);
