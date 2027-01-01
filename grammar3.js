/* 문법 추가 문제. 주제 key → [문장, [보기], 정답 번호, 설명(한국어), 설명(영어)].
   grammar.js, grammar2.js의 같은 주제 뒤에 붙습니다. */
(function () {
  const more = {
    /* ================= Spanish 1 ================= */
    nat: [
      ['Marie y Sophie son ___. (Francia)', ['francés', 'franceses', 'francesa', 'francesas'], 3, '여성 복수 → francesas', 'Feminine plural: francesas'],
      ['Mi profesor es ___. (México)', ['mexicano', 'mexicana', 'mexicanos', 'mexicanas'], 0, '남성 단수 → mexicano', 'Masculine singular: mexicano']
    ],
    ser: [
      ['Vosotros ___ profesores.', ['somos', 'sois', 'son', 'eres'], 1, 'vosotros → sois', 'vosotros → sois'],
      ['Yo ___ estudiante.', ['eres', 'es', 'soy', 'somos'], 2, 'yo → soy', 'yo → soy']
    ],
    tener: [
      ['Nosotros ___ un profesor.', ['tengo', 'tienen', 'tenéis', 'tenemos'], 3, 'nosotros → tenemos', 'nosotros → tenemos'],
      ['¿Vosotros ___ correo electrónico?', ['tenéis', 'tienen', 'tienes', 'tenemos'], 0, 'vosotros → tenéis', 'vosotros → tenéis']
    ],
    llamarse: [
      ['¿Usted ___ Carmen?', ['te llamas', 'se llama', 'me llamo', 'os llamáis'], 1, 'usted → se llama', 'usted → se llama'],
      ['¿Cómo ___ vosotros?', ['se llaman', 'te llamas', 'os llamáis', 'nos llamamos'], 2, 'vosotros → os llamáis', 'vosotros → os llamáis']
    ],
    defart: [
      ['___ ciudad', ['el', 'la', 'los', 'las'], 1, 'ciudad는 여성', 'ciudad is feminine'],
      ['___ ejercicios', ['el', 'la', 'los', 'las'], 2, 'ejercicio는 남성, 복수라서 los', 'ejercicio is masculine, plural: los']
    ],
    art: [
      ['___ concierto', ['un', 'una', 'unos', 'unas'], 0, 'concierto는 남성 단수라서 un', 'concierto is masculine singular: un'],
      ['___ películas', ['un', 'una', 'unos', 'unas'], 3, 'películas는 여성 복수라서 unas', 'películas is feminine plural: unas']
    ],
    ar: [
      ['Mi profesora ___ en un hospital. (trabajar)', ['trabajo', 'trabajas', 'trabaja', 'trabajan'], 2, 'él / ella → -a', 'él / ella → -a'],
      ['¿Tú ___ la radio? (escuchar)', ['escuchas', 'escucha', 'escucho', 'escucháis'], 0, 'tú → -as', 'tú → -as']
    ],
    er: [
      ['Yo ___ muchos libros. (leer)', ['lees', 'leo', 'lee', 'leen'], 1, 'yo → -o', 'yo → -o'],
      ['Ellos ___ una revista. (leer)', ['lee', 'leemos', 'leéis', 'leen'], 3, 'ellos → -en', 'ellos → -en']
    ],
    ir: [
      ['Ana ___ un mensaje. (escribir)', ['escribo', 'escribes', 'escribe', 'escriben'], 2, 'él / ella → -e', 'él / ella → -e'],
      ['Nosotros ___ un diario. (escribir)', ['escribimos', 'escribemos', 'escribís', 'escriben'], 0, 'nosotros → -imos', 'nosotros → -imos']
    ],
    porpara: [
      ['Voy a una escuela ___ aprender inglés.', ['por', 'para', 'porque', 'por qué'], 1, '목적: para + 동사 원형', 'Purpose: para + infinitive'],
      ['No voy al concierto ___ tengo que trabajar.', ['para', 'por qué', 'por', 'porque'], 3, '이유 + 활용한 동사 → porque', 'Reason + conjugated verb: porque']
    ],
    querer: [
      ['Ellos ___ ir a la playa. (querer)', ['quiere', 'queremos', 'quieren', 'queren'], 2, 'ellos → quieren', 'ellos → quieren'],
      ['¿Qué ___ tú con tus amigos? (hacer)', ['haces', 'hagas', 'hace', 'hago'], 0, 'tú → haces', 'tú → haces']
    ],
    muy: [
      ['El Sahara es un desierto ___ seco.', ['mucho', 'muy', 'mucha', 'muchas'], 1, '형용사 앞에는 muy', 'Use muy before an adjective'],
      ['En mi ciudad hay ___ museos.', ['muy', 'mucho', 'muchas', 'muchos'], 3, '남성 복수 명사 앞 → muchos', 'Before a masculine plural noun → muchos']
    ],
    hayestar: [
      ['¿___ una playa en Madrid?', ['Hay', 'Está', 'Están', 'Es'], 0, '있는지 물을 때 (una) → hay', 'Asking whether one exists (una): hay'],
      ['Mis bolígrafos ___ en la mesa.', ['hay', 'está', 'están', 'es'], 2, '복수의 위치 → están', 'Plural location: están']
    ],
    superl: [
      ['Es la montaña más fría ___ sur.', ['de', 'del', 'de la', 'en el'], 1, 'de + el = del', 'de + el = del'],
      ['Son ___ playas más tropicales de América.', ['los', 'la', 'el', 'las'], 3, 'playas는 여성 복수 → las', 'playas is feminine plural: las']
    ],
    preguntas: [
      ['¿___ te llamas?', ['Cómo', 'Dónde', 'Cuál', 'Cuántos'], 0, '이름을 물을 때 cómo', 'Ask a name with cómo'],
      ['¿___ universidades hay en tu ciudad?', ['Cuánto', 'Cuántos', 'Cuántas', 'Cuál'], 2, 'universidades는 여성 복수 → cuántas', 'universidades is feminine plural: cuántas']
    ],
    adj: [
      ['una camisa ___', ['amarillo', 'amarilla', 'amarillos', 'amarillas'], 1, '여성 단수 → amarilla', 'Feminine singular → amarilla'],
      ['unos vestidos ___', ['gris', 'grisos', 'grisas', 'grises'], 3, '자음으로 끝나면 복수는 -es → grises', 'Ends in a consonant, so add -es → grises']
    ],
    dem: [
      ['___ abrigo es muy caro.', ['Este', 'Esta', 'Estos', 'Estas'], 0, '남성 단수 → este', 'Masculine singular: este'],
      ['¿Cuánto cuestan ___ botas?', ['este', 'estos', 'estas', 'esto'], 2, 'botas는 여성 복수 → estas', 'botas is feminine plural: estas']
    ],
    irpref: [
      ['Mis amigos ___ al cine. (ir)', ['va', 'van', 'vamos', 'vais'], 1, 'ellos → van', 'ellos → van'],
      ['Yo ___ la falda verde. (preferir)', ['prefiere', 'preferimos', 'prefero', 'prefiero'], 3, 'yo → prefiero', 'yo → prefiero']
    ],
    gustar: [
      ['A Marta le ___ los festivales.', ['gusta', 'gustan', 'gusto', 'gustas'], 1, '복수 명사 → gustan', 'Plural noun: gustan'],
      ['A mí ___ gusta mucho leer.', ['te', 'le', 'me', 'se'], 2, 'a mí → me', 'a mí → me']
    ],
    poses: [
      ['Pablo y Ana viven con ___ abuela. (ellos)', ['su', 'sus', 'tu', 'mi'], 0, '그들 + 단수 → su', 'ellos + singular: su'],
      ['¿Dónde están ___ libros? (tú)', ['tu', 'su', 'mi', 'tus'], 3, 'tú + 복수 → tus', 'tú + plural: tus']
    ],
    tambien: [
      ['— Tengo novio. — Yo ___. 👍', ['tampoco', 'también', 'ni', 'nada'], 1, '긍정에 같은 말 → yo también', 'Me too: yo también'],
      ['— No hablo francés. — Yo ___. 👎', ['también', 'sí', 'tampoco', 'ni'], 2, '부정에 같은 말 → yo tampoco', 'Me neither: yo tampoco']
    ],
    tildes: [
      ['¿Es para ___? — Sí, es para ti. (me)', ['mi', 'mí', 'me', 'yo'], 1, '전치사 뒤의 "나"는 mí', 'After a preposition, "me" is mí'],
      ['___ libro es muy bueno. (the)', ['Él', 'Le', 'Lo', 'El'], 3, '관사 "그"는 el (악센트 없음)', 'el = the (no accent)']
    ],
    stem: [
      ['Yo ___ al fútbol los sábados. (jugar)', ['juego', 'jugo', 'juega', 'jugamos'], 0, 'u → ue: juego', 'u → ue: juego'],
      ['Ellos ___ a la una. (almorzar)', ['almorzan', 'almuerzo', 'almuerzan', 'almorzamos'], 2, 'o → ue: almuerzan', 'o → ue: almuerzan']
    ],
    reflex: [
      ['¿Vosotros ___ acostáis pronto?', ['se', 'os', 'te', 'nos'], 1, 'vosotros → os', 'vosotros → os'],
      ['Mi hermano ___ levanta tarde.', ['me', 'te', 'le', 'se'], 3, 'él → se', 'él → se']
    ],
    hora: [
      ['3:00 → Son ___ tres.', ['las', 'la', 'los', 'el'], 0, '2시부터는 las', 'From two o\'clock on: las'],
      ['7:40 → Las ocho ___ veinte.', ['y', 'cuarto', 'menos', 'media'], 2, '~분 전 → menos', 'Minutes to: menos']
    ],
    poner: [
      ['¿Nos ___ dos cafés, por favor? (poner, usted)', ['pongo', 'pone', 'pones', 'ponen'], 1, 'usted → pone', 'usted → pone'],
      ['¿Tú ___ la comida? (traer)', ['traigo', 'trae', 'traen', 'traes'], 3, 'tú → traes', 'tú → traes']
    ],
    directo: [
      ['¿Los huevos? ___ compro en esta tienda.', ['Lo', 'La', 'Los', 'Las'], 2, 'los huevos → los', 'los huevos → los'],
      ['¿La leche? ___ compro por la mañana.', ['Lo', 'La', 'Los', 'Las'], 1, 'la leche → la', 'la leche → la']
    ],
    decon: [
      ['Un plato ___ lentejas.', ['de', 'con la', 'a', 'en'], 0, '주재료 → de', 'Main ingredient: de'],
      ['Un café ___ leche, por favor.', ['a', 'en', 'con', 'al'], 2, '우유를 넣은 커피 → café con leche', 'Coffee with milk: café con leche']
    ],
    cuant: [
      ['En mi calle no hay ___ tienda.', ['ningún', 'ninguna', 'algún', 'algunos'], 1, 'tienda는 여성 → ninguna', 'tienda is feminine: ninguna'],
      ['Hay ___ semáforos. (too many)', ['demasiado', 'demasiada', 'demasiadas', 'demasiados'], 3, 'semáforos는 남성 복수 → demasiados', 'semáforos is masculine plural: demasiados']
    ],
    lugar: [
      ['El parque está cerca ___ mi hotel.', ['de', 'a', 'en', 'al'], 0, '~에서 가까운 → cerca de', 'Near: cerca de'],
      ['El museo está a la ___. (right)', ['izquierda', 'recto', 'derecha', 'final'], 2, '오른쪽 → derecha', 'Right: derecha']
    ],
    perfecto: [
      ['Vosotros ___ visto esa película.', ['han', 'habéis', 'hemos', 'has'], 1, 'vosotros → habéis', 'vosotros → habéis'],
      ['Mis padres ___ trabajado mucho.', ['ha', 'hemos', 'habéis', 'han'], 3, 'ellos → han', 'ellos → han']
    ],
    participio: [
      ['He ___ el vaso en la mesa. (poner)', ['puesto', 'ponido', 'pusto', 'poniendo'], 0, '불규칙: puesto', 'Irregular: puesto'],
      ['¿Has ___ a mi hermano? (ver)', ['veído', 'vido', 'visto', 'viendo'], 2, '불규칙: visto', 'Irregular: visto']
    ],
    saber: [
      ['¿___ conducir? — Sí, aprendí en Madrid.', ['Puedes', 'Sabes', 'Sabo', 'Podes'], 1, '배운 능력 → saber', 'A learned skill: saber'],
      ['Tengo que trabajar; no ___ ir a clase.', ['sé', 'sabo', 'podo', 'puedo'], 3, '상황 때문에 못 함 → poder', 'Prevented by circumstances: poder']
    ],

    /* ================= Spanish 2 ================= */
    's2-present': [
      ['Yo ___ de casa a las ocho.', ['salo', 'salgo', 'sale', 'salga'], 1, 'salir의 yo형은 salgo', 'The yo form of salir is salgo'],
      ['¿Tú ___ bien por la noche?', ['dormes', 'duerme', 'duermes', 'duermo'], 2, 'dormir: o → ue, tú duermes', 'dormir: o → ue, tú duermes']
    ],
    's2-pronominal': [
      ['¿Vosotros ___ pronto?', ['se acostáis', 'os acostáis', 'os acuestáis', 'se acuestan'], 1, 'vosotros → os acostáis (어간 안 바뀜)', 'vosotros → os acostáis (no stem change)'],
      ['Mi hermana ___ tarde los domingos.', ['me levanto', 'te levantas', 'levanta se', 'se levanta'], 3, '3인칭 단수 → se levanta', 'Third person singular → se levanta']
    ],
    's2-costar': [
      ['Nos ___ entender las películas.', ['cuesta', 'cuestan', 'costamos', 'cuestamos'], 0, '동사 원형 앞에는 cuesta', 'Use cuesta before an infinitive'],
      ['A Juan ___ cuesta escribir en español.', ['me', 'te', 'le', 'se'], 2, 'a Juan → le', 'a Juan → le']
    ],
    's2-desde': [
      ['Trabajo en esta empresa ___ 2019.', ['desde hace', 'desde', 'hace', 'durante'], 1, '시작 시점(연도) → desde', 'Starting year → desde'],
      ['No veo a mis abuelos ___ tres meses.', ['desde', 'hasta', 'de', 'desde hace'], 3, '기간 → desde hace', 'Length of time → desde hace']
    ],
    's2-pret-reg': [
      ['Anoche nosotros ___ en un restaurante. (cenar)', ['cenamos', 'cenemos', 'cenaron', 'cenasteis'], 0, '-ar nosotros → -amos', '-ar nosotros form ends in -amos'],
      ['Mis abuelos ___ en 1950. (nacer)', ['nació', 'nacimos', 'nacieron', 'nacen'], 2, '3인칭 복수 → -ieron', 'Third person plural → -ieron']
    ],
    's2-pret-spell': [
      ['Yo ___ al fútbol a las diez. (jugar)', ['jugé', 'jugué', 'jugó', 'jugue'], 1, '-gar: jugué', '-gar: jugué'],
      ['Yo ___ muchas fotos en Granada. (sacar)', ['sacé', 'sacó', 'saque', 'saqué'], 3, '-car: saqué', '-car: saqué']
    ],
    's2-pret-irr': [
      ['El año pasado nosotros ___ a México.', ['fuimos', 'vamos', 'íbamos a', 'fuisteis'], 0, 'ir의 nosotros 과거형 → fuimos', 'ir, nosotros preterite: fuimos'],
      ['Yo ___ la mesa antes de cenar.', ['poní', 'puso', 'puse', 'pusé'], 2, 'poner → puse', 'poner → puse']
    ],
    's2-time': [
      ['Empecé a estudiar español ___ septiembre.', ['el', 'en', 'a', 'hace'], 1, '달 이름 앞에는 en', 'Use en with months'],
      ['El concierto fue ___ 3 de mayo.', ['en', 'a', 'hace', 'el'], 3, '날짜 앞에는 el', 'Use el with dates']
    ],
    's2-demo': [
      ['___ montañas de allí son bonitas.', ['Aquellas', 'Aquellos', 'Estas', 'Aquel'], 0, '멀리 있는 여성 복수 → aquellas', 'Far, feminine plural → aquellas'],
      ['¿Cuánto cuesta ___ libro de aquí?', ['esta', 'aquel', 'este', 'estos'], 2, '가까운 남성 단수 → este', 'Near, masculine singular → este']
    ],
    's2-que': [
      ['___ lleva la camisa roja es mi profesor.', ['La que', 'El que', 'Los que', 'El de'], 1, '남성 단수(profesor) → el que', 'Masculine singular (profesor) → el que'],
      ['¿Ves a aquellas chicas? ___ de la derecha son mis hermanas.', ['Los', 'La', 'El', 'Las'], 3, '여성 복수 + de → las de', 'Feminine plural + de → las de']
    ],
    's2-relation': [
      ['Mis compañeros me ___ muy bien.', ['caen', 'cae', 'llevan', 'caigo'], 0, '복수 → caen', 'Plural → caen'],
      ['Yo ___ muy bien con mi profesora.', ['me cae', 'me lleva', 'me llevo', 'llevo'], 2, 'llevarse: yo me llevo', 'llevarse: yo me llevo']
    ],
    's2-compare': [
      ['Mi habitación es menos grande ___ la tuya.', ['como', 'que', 'de', 'tan'], 1, 'menos ... que', 'menos ... que'],
      ['En este barrio no hay ___ tiendas como en el centro.', ['tan', 'tanto', 'tantos', 'tantas'], 3, '여성 복수 → tantas', 'Feminine plural → tantas']
    ],
    's2-place': [
      ['Mi casa está ___ supermercado. (next to)', ['al lado del', 'al lado de la', 'encima del', 'entre el'], 0, '~ 옆에 = al lado de (de + el = del)', 'next to = al lado de (de + el = del)'],
      ['El coche está ___ la casa. (in front of)', ['detrás de', 'debajo de', 'delante de', 'entre'], 2, '~ 앞에 = delante de', 'in front of = delante de']
    ],
    's2-possessive': [
      ['Tus zapatos son negros y ___ son blancos. (yo)', ['los míos', 'las mías', 'el mío', 'mis'], 0, 'zapatos는 남성 복수 → los míos', 'zapatos is masculine plural → los míos'],
      ['Mi calle es ruidosa. ¿Cómo es ___? (vosotros)', ['el vuestro', 'vuestra', 'la vuestra', 'las vuestras'], 2, 'calle는 여성 → la vuestra', 'calle is feminine → la vuestra']
    ],
    's2-gustar2': [
      ['A mis padres les ___ las casas antiguas.', ['encanta', 'encantan', 'encantamos', 'encanto'], 1, '복수 → encantan', 'Plural → encantan'],
      ['¿Qué ___ tú, el sofá o la silla?', ['prefieros', 'prefiere', 'preferes', 'prefieres'], 3, 'preferir: tú prefieres', 'preferir: tú prefieres']
    ],
    's2-gerund': [
      ['comer → ___', ['comiendo', 'comendo', 'comando', 'comido'], 0, '-er → -iendo', '-er → -iendo'],
      ['pedir → ___', ['pediendo', 'pedando', 'pidiendo', 'pedido'], 2, 'e → i: pidiendo', 'e → i: pidiendo']
    ],
    's2-estar-ger': [
      ['¿Tú ___ estudiando ahora?', ['eres', 'estás', 'está', 'estoy'], 1, 'tú → estás', 'tú → estás'],
      ['Mis hijos están ___. (dormir)', ['dormiendo', 'dormido ya', 'duermiendo', 'durmiendo'], 3, 'o → u: durmiendo', 'o → u: durmiendo']
    ],
    's2-request': [
      ['¿Te importa si ___ el armario? (yo)', ['abro', 'abrir', 'abriendo', 'abierto'], 0, 'importar si + 현재형', 'importar si + present'],
      ['¿___ ver tu libro un momento? (yo)', ['Podo', 'Puede', 'Puedo', 'Puedes'], 2, '허락 구하기: ¿Puedo...?', 'Asking permission: ¿Puedo...?']
    ],
    's2-perfect': [
      ['¿Vosotros ___ estado en Japón?', ['han', 'habéis', 'hemos', 'has'], 1, 'vosotros → habéis', 'vosotros → habéis'],
      ['— ¿Y las fotos? — No ___ he visto.', ['lo', 'la', 'los', 'las'], 3, 'las fotos → las', 'las fotos → las']
    ],
    's2-participle': [
      ['decir → ___', ['dicho', 'decido', 'dijo', 'deciado'], 0, 'decir → dicho', 'decir → dicho'],
      ['romper → ___', ['rompado', 'rupto', 'roto', 'rompo'], 2, 'romper → roto', 'romper → roto']
    ],
    's2-ya': [
      ['¿___ has comido? — Sí, hace una hora. (already)', ['Todavía', 'Ya', 'Ya no', 'Nunca'], 1, '이미 → ya', 'Already → ya'],
      ['Este verano pensamos ___ a Perú.', ['de ir', 'a ir', 'que ir', 'ir'], 3, 'pensar + 원형 (전치사 없음)', 'pensar + infinitive (no preposition)']
    ],
    's2-se': [
      ['En España se ___ mucho jamón.', ['come', 'comen', 'comer', 'comes'], 0, '단수 → se come', 'Singular → se come'],
      ['Se ___ las patatas muy bien.', ['lava', 'lavar', 'lavan', 'lavas'], 2, '복수 → se lavan', 'Plural → se lavan']
    ],
    's2-do': [
      ['¿Quién hace la salsa? — ___ hago yo.', ['Lo', 'La', 'Los', 'Le'], 1, 'la salsa → la', 'la salsa → la'],
      ['¿Dónde has comprado esos tomates? — ___ he comprado en el mercado.', ['Lo', 'Las', 'Les', 'Los'], 3, 'esos tomates → los', 'esos tomates → los']
    ],
    's2-soler': [
      ['¿Tú ___ cenar tarde?', ['sueles', 'soles', 'suele', 'suelo'], 0, 'soler: tú sueles', 'soler: tú sueles'],
      ['Los españoles ___ comer a las dos.', ['suele', 'solemos', 'suelen', 'solen'], 2, '3인칭 복수 → suelen', 'Third person plural → suelen']
    ],
    's2-doler': [
      ['Me ___ el estómago.', ['duelen', 'duele', 'dolo', 'duelo'], 1, '단수 → duele', 'Singular → duele'],
      ['A nosotros ___ duelen las piernas.', ['os', 'les', 'se', 'nos'], 3, 'a nosotros → nos', 'a nosotros → nos']
    ],
    's2-serestar': [
      ['Hoy Marta ___ muy cansada.', ['está', 'es', 'son', 'estás'], 0, '지금 상태 → estar', 'A temporary state → estar'],
      ['Mis padres ___ de Sevilla.', ['están', 'estamos', 'son', 'es'], 2, '출신 → ser', 'Origin → ser']
    ],
    's2-imperative': [
      ['(tú) ___ la verdad. (decir)', ['Dice', 'Di', 'Diga', 'Dices'], 1, 'decir의 tú 명령형은 di', 'The tú command of decir is di'],
      ['(usted) ___ por aquí, por favor. (pasar)', ['Pasa', 'Pasad', 'Pasas', 'Pase'], 3, 'usted: -ar → -e', 'usted: -ar → -e']
    ],
    's2-imperfect': [
      ['Antes mis padres ___ en Barcelona. (vivir)', ['vivían', 'vivaban', 'vivíais', 'viven'], 0, '-ir 3인칭 복수 → -ían', '-ir third person plural → -ían'],
      ['De pequeño, tú ___ mucha leche. (beber)', ['bebabas', 'beberás', 'bebías', 'bebes'], 2, '-er tú → -ías', '-er tú form ends in -ías']
    ],
    's2-imperfect-irr': [
      ['De niños, nosotros ___ al parque todos los días.', ['ibamos a', 'íbamos', 'fuemos', 'vamos a ir'], 1, 'ir: íbamos', 'ir: íbamos'],
      ['Antes tú ___ muy tímido.', ['seías', 'sías', 'erabas', 'eras'], 3, 'ser: tú eras', 'ser: tú eras']
    ],
    's2-yano': [
      ['Mi abuelo antes trabajaba, pero ___ trabaja.', ['ya no', 'todavía', 'ya', 'antes'], 0, '더 이상 아님 → ya no', 'No longer → ya no'],
      ['Tiene 30 años y ___ vive con sus padres. (still)', ['ya no', 'antes', 'todavía', 'entonces'], 2, '아직도 → todavía', 'Still → todavía']
    ],
    's2-pret-stem': [
      ['El camarero ___ la cerveza. (servir)', ['servió', 'sirvió', 'sirve a', 'serví'], 1, '3인칭에서 e → i: sirvió', 'Third person e → i: sirvió'],
      ['Mis amigos ___ en mi casa. (dormir)', ['dormieron', 'duermieron', 'durmen', 'durmieron'], 3, '3인칭에서 o → u: durmieron', 'Third person o → u: durmieron']
    ],
    's2-pret-pret': [
      ['Cuando salí de casa, ___ mucho. (llover)', ['llovía', 'llueva', 'llover', 'llueve'], 0, '그때의 상황 → 불완료과거', 'Circumstances at that moment → imperfect'],
      ['El año pasado ___ tres veces a París.', ['iba', 'voy', 'fui', 'iré'], 2, '횟수가 정해진 일 → 단순과거', 'A counted, finished event → preterite']
    ],
    's2-story': [
      ['Al principio no entendía nada, pero ___ lo entendí todo. (in the end)', ['de repente que', 'al final', 'antes', 'mientras'], 1, '마침내 = al final', 'in the end = al final'],
      ['___ yo cocinaba, él ponía la mesa. (while)', ['De repente', 'Al final', 'Luego', 'Mientras'], 3, '~하는 동안 = mientras', 'while = mientras']
    ]
  };
  (window.GRAMMAR || []).forEach(t => { if (more[t.key]) t.q = t.q.concat(more[t.key]); });
})();
