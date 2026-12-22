/* Spanish 1 Q2 기말고사 대비 (2~4과). 선생님 학습 가이드가 다루는 범위를 따라 새로 쓴 정리와 문제.
   [한국어, 영어] 쌍은 화면 언어에 맞춰 나옴. **굵게** 표시 가능.
   words: '스페인어|영어' ( ' / ' = 둘 다 정답, 'rojo/a' = rojo, roja 모두 정답)
   quiz:  직접 입력 [문장, '정답|다른 정답', 설명ko, 설명en]
          객관식    [문장, [보기], 정답 번호, 설명ko, 설명en] */
(function () {
  const persons = ['yo', 'tú', 'vos', 'él / ella / usted', 'nosotros/as', 'vosotros/as', 'ellos/as / ustedes'];
  const verbs = {
    hablar: ['to speak', 'hablo', 'hablas', 'hablás', 'habla', 'hablamos', 'habláis', 'hablan'],
    comprender: ['to understand', 'comprendo', 'comprendes', 'comprendés', 'comprende', 'comprendemos', 'comprendéis', 'comprenden'],
    escribir: ['to write', 'escribo', 'escribes', 'escribís', 'escribe', 'escribimos', 'escribís', 'escriben'],
    hacer: ['to do, make', 'hago', 'haces', 'hacés', 'hace', 'hacemos', 'hacéis', 'hacen'],
    querer: ['to want', 'quiero', 'quieres', 'querés', 'quiere', 'queremos', 'queréis', 'quieren'],
    ser: ['to be', 'soy', 'eres', 'sos', 'es', 'somos', 'sois', 'son'],
    estar: ['to be (location)', 'estoy', 'estás', 'estás', 'está', 'estamos', 'estáis', 'están'],
    tener: ['to have', 'tengo', 'tienes', 'tenés', 'tiene', 'tenemos', 'tenéis', 'tienen'],
    preferir: ['to prefer', 'prefiero', 'prefieres', 'preferís', 'prefiere', 'preferimos', 'preferís', 'prefieren'],
    ir: ['to go', 'voy', 'vas', 'vas', 'va', 'vamos', 'vais', 'van'],
    llevar: ['to wear, carry', 'llevo', 'llevas', 'llevás', 'lleva', 'llevamos', 'lleváis', 'llevan']
  };
  const verbTable = (...names) => ({
    head: [['주어', 'Subject'], ...names],
    rows: persons.map((p, i) => [p, ...names.map(n => '**' + verbs[n][i + 1] + '**')])
  });

  window.FINAL = {
    persons, verbs,
    units: [
      /* ================= 2과 ================= */
      { u: 2, title: 'Quiero aprender español', parts: [
        { id: 'w2-culture', name: ['문화와 언어', 'Culture and languages'],
          notes: [['언어 이름은 소문자로 써요: **Hablo inglés y estudio español.**', 'Languages are not capitalized: **Hablo inglés y estudio español.**']],
          words: ['la historia|history', 'la comida|food', 'la música|music', 'la literatura|literature', 'la naturaleza|nature', 'los pueblos|towns', 'las ciudades|cities', 'el arte|art', 'el cine|cinema', 'la vida nocturna|nightlife',
            'el inglés|English', 'el francés|French', 'el alemán|German', 'el chino|Chinese', 'el ruso|Russian', 'el árabe|Arabic', 'el italiano|Italian', 'el español|Spanish', 'el idioma / la lengua|language'] },
        { id: 'w2-free', name: ['여가 활동', 'Free time'],
          notes: [['동사 뒤의 작은 단어(a, al, de, con)까지 통째로 외우세요.', 'Learn the small word after the verb too (a, al, de, con).']],
          words: ['ir a un concierto|to go to a concert', 'ir a un museo|to go to a museum', 'ir a una exposición|to go to an exhibition', 'ir a la playa|to go to the beach', 'ir al cine|to go to the movies', 'ir al teatro|to go to the theater', 'ir de compras|to go shopping', 'ir de excursión|to go on a day trip',
            'salir a cenar|to go out for dinner', 'salir a bailar|to go out dancing', 'salir de noche|to go out at night', 'salir con amigos|to go out with friends', 'salir con compañeros de clase|to go out with classmates',
            'ver la televisión|to watch TV', 'ver una serie|to watch a series', 'ver una película|to watch a movie', 'escuchar música|to listen to music', 'escuchar la radio|to listen to the radio', 'escuchar un pódcast|to listen to a podcast', 'hacer fotos|to take photos',
            'visitar lugares históricos|to visit historic sites', 'visitar a la familia|to visit family', 'visitar a los amigos|to visit friends', 'jugar a videojuegos|to play video games', 'jugar al fútbol|to play soccer', 'jugar al tenis|to play tennis'] },
        { id: 'w2-class', name: ['스페인어 배우기', 'Learning Spanish'],
          words: ['hacer un curso de teatro|to take a drama class', 'hacer un intercambio|to do a language exchange', 'hacer ejercicios de gramática|to do grammar exercises', 'leer el periódico|to read the newspaper', 'leer una revista|to read a magazine', 'leer un libro|to read a book',
            'escribir un mensaje|to write a message', 'escribir un texto|to write a text', 'escribir un diario|to write a journal', 'hablar un idioma|to speak a language', 'hablar español|to speak Spanish', 'hablar con nativos|to talk to native speakers', 'hablar con hispanohablantes|to talk to Spanish speakers',
            'visitar páginas web|to visit websites', 'practicar la pronunciación|to practice pronunciation', 'practicar el español / practicar español|to practice Spanish', 'aprender un idioma|to learn a language', 'aprender a bailar|to learn to dance', 'aprender a tocar la guitarra|to learn to play the guitar'] },
        { id: 'g2-prep', name: ['a, al, de, con', 'a, al, de, con'],
          notes: [['**a + el = al**. a la는 줄지 않아요: ir **al** cine, ir **a la** playa.', '**a + el = al**, but a la never shortens: ir **al** cine, ir **a la** playa.'],
            ['**ir de**: compras, excursión, viaje · **salir a** + 동사 원형 · **salir con** + 사람 · **jugar a / al** + 게임 · **aprender a** + 동사 원형', '**ir de**: compras, excursión, viaje · **salir a** + infinitive · **salir con** + people · **jugar a / al** + game · **aprender a** + infinitive']],
          quiz: [
            ['Quiero ir ___ teatro.', ['a', 'al', 'de', 'con'], 1, 'el teatro: a + el = al', 'el teatro: a + el = al'],
            ['El domingo quiero ir ___ playa.', ['al', 'de', 'a la', 'a'], 2, 'la playa: a la (줄지 않음)', 'la playa: a la never shortens'],
            ['Quiero salir ___ cenar.', ['a', 'al', 'de', 'con'], 0, 'salir a + 동사 원형', 'salir a + infinitive'],
            ['Salgo ___ mis compañeros de clase.', ['a', 'de', 'al', 'con'], 3, '사람과 함께 → con', 'With people: con'],
            ['Mis padres van ___ excursión.', ['a', 'de', 'al', 'con'], 1, 'ir de excursión', 'ir de excursión'],
            ['¿Quieres jugar ___ tenis?', ['a', 'de', 'al', 'con'], 2, 'jugar a + el tenis = al', 'jugar a + el tenis = al'],
            ['Quiero aprender ___ bailar.', ['a', 'al', 'de', 'con'], 0, 'aprender a + 동사 원형', 'aprender a + infinitive'],
            ['Los sábados me gusta salir ___ noche.', ['a', 'con', 'al', 'de'], 3, 'salir de noche', 'salir de noche'],
            ['Hablo español ___ nativos.', ['con', 'de', 'al', 'a la'], 0, '~와 이야기하다 → hablar con', 'To talk with someone: hablar con']
          ] },
        { id: 'g2-art', name: ['성과 관사', 'Gender and articles'],
          notes: [['보통 -o는 남성, -a는 여성이에요. -e는 둘 다 가능: el mensaje, la serie.', 'Usually -o is masculine and -a is feminine. -e can be either: el mensaje, la serie.'],
            ['**예외:** la mano, la moto, la foto / el idioma, el pijama, el sofá, el clima, el sistema', '**Exceptions:** la mano, la moto, la foto / el idioma, el pijama, el sofá, el clima, el sistema']],
          table: { head: ['', 'the', 'a / some'], rows: [
            [['남성 단수', 'Masculine singular'], '**el** libro', '**un** libro'], [['남성 복수', 'Masculine plural'], '**los** libros', '**unos** libros'],
            [['여성 단수', 'Feminine singular'], '**la** revista', '**una** revista'], [['여성 복수', 'Feminine plural'], '**las** revistas', '**unas** revistas']] },
          quiz: [
            ['___ mano (the)', 'la', '예외: la mano', 'Exception: la mano'],
            ['___ clima (the)', 'el', '예외: el clima', 'Exception: el clima'],
            ['___ idiomas (the)', 'los', 'idioma는 남성 → los idiomas', 'idioma is masculine: los idiomas'],
            ['___ moto (a)', 'una', '예외: la moto → una moto', 'Exception: la moto → una moto'],
            ['___ películas (some)', 'unas', '여성 복수 → unas', 'Feminine plural: unas'],
            ['___ sistema (a)', 'un', '예외: el sistema → un sistema', 'Exception: el sistema → un sistema'],
            ['___ serie (the)', 'la', 'la serie는 여성', 'serie is feminine'],
            ['___ mensajes (some)', 'unos', 'el mensaje는 남성 → unos', 'mensaje is masculine: unos'],
            ['___ fotos (the)', 'las', '예외: la foto → las fotos', 'Exception: la foto → las fotos']
          ] },
        { id: 'g2-verbs', name: ['현재형과 querer + 동사 원형', 'Present tense and querer + infinitive'],
          notes: [['-ar, -er, -ir을 떼고 주어에 맞는 어미를 붙여요. hacer는 yo만 **hago**, querer는 nosotros·vosotros 빼고 **e → ie**.', 'Drop -ar, -er or -ir and add the ending. hacer has an irregular yo form, **hago**. querer changes **e → ie** except with nosotros and vosotros.'],
            ['계획: **querer(활용) + 동사 원형**. Quiero **leer**. (Quiero leo ✗)', 'Plans: **conjugated querer + infinitive**. Quiero **leer**. (Quiero leo ✗)'],
            ['**vos**는 중남미 일부에서 쓰는 "너"예요. vosotros와 ustedes는 "너희/여러분".', '**vos** is "you" (one person) in parts of Latin America. vosotros and ustedes are plural.']],
          table: verbTable('hablar', 'comprender', 'escribir', 'hacer', 'querer'),
          quiz: [
            ['Yo ___ fotos en la playa. (hacer)', 'hago', 'yo → hago (불규칙)', 'yo → hago (irregular)'],
            ['Mis amigos ___ italiano. (hablar)', 'hablan', 'ellos → -an', 'ellos → -an'],
            ['Tú ___ un diario. (escribir)', 'escribes', 'tú → -es', 'tú → -es'],
            ['Nosotras ___ la pregunta. (comprender)', 'comprendemos', 'nosotras → -emos', 'nosotras → -emos'],
            ['Pablo ___ aprender chino. (querer)', 'quiere', 'él → quiere (e → ie)', 'él → quiere (e → ie)'],
            ['Laura y yo ___ ver una serie. (querer)', 'queremos', 'Laura y yo = nosotros → queremos', 'Laura y yo = nosotros → queremos'],
            ['Vosotros ___ mensajes. (escribir)', 'escribís', 'vosotros, -ir → -ís', 'vosotros, -ir verb → -ís'],
            ['¿Qué ___ tú los sábados? (hacer)', 'haces', 'tú → haces', 'tú → haces'],
            ['Quiero ___ un libro.', ['leo', 'lee', 'leer', 'lees'], 2, 'querer 뒤에는 동사 원형', 'Use the infinitive after querer']
          ] },
        { id: 'g2-why', name: ['por, para, porque', 'por, para, porque'],
          table: { head: [['언제', 'Use'], ['형태', 'Pattern'], ['예문', 'Example']], rows: [
            [['이유', 'Reason'], ['**por** + 명사', '**por** + noun'], 'Estudio español **por** mi familia.'],
            [['목적', 'Purpose'], ['**para** + 동사 원형', '**para** + infinitive'], 'Estudio español **para** hablar con mis amigos.'],
            [['설명', 'Explanation'], ['**porque** + 활용한 동사', '**porque** + conjugated verb'], 'Estudio español **porque** me gusta la música.']] },
          notes: [['질문은 두 단어 **¿por qué?**, 대답은 한 단어 **porque**.', 'The question is two words, **¿por qué?** The answer is one word, **porque**.']],
          quiz: [
            ['Estudio francés ___ viajar a París.', ['por', 'para', 'porque', 'por qué'], 1, '목적 + 동사 원형 → para', 'Purpose + infinitive: para'],
            ['Estudio inglés ___ mi trabajo.', ['por', 'porque', 'por qué', 'que'], 0, '이유 + 명사 → por', 'Reason + noun: por'],
            ['Aprendo español ___ quiero vivir en Chile.', ['para', 'por', 'porque', 'por qué'], 2, '활용한 동사 앞 → porque', 'Before a conjugated verb: porque'],
            ['¿___ estudias alemán?', ['Porque', 'Para', 'Por', 'Por qué'], 3, '"왜?" → ¿Por qué?', '"Why?" is ¿Por qué?'],
            ['Quiero ir a Perú ___ la comida.', ['por', 'para', 'porque', 'por qué'], 0, '이유 + 명사 → por', 'Reason + noun: por'],
            ['Voy al museo ___ me gusta el arte.', ['para', 'porque', 'por', 'por qué'], 1, '활용한 동사 앞 → porque', 'Before a conjugated verb: porque']
          ] }
      ], write: [
        [['이번 주말에 하고 싶은 일 두 가지를 쓰세요. (querer + 동사 원형)', 'Write two things you want to do this weekend. (querer + infinitive)'], 'Este fin de semana quiero ir al cine y salir con mis amigos.'],
        [['왜 스페인어를 공부하는지 쓰세요.', 'Say why you study Spanish.'], 'Estudio español porque quiero viajar a España.']
      ] },

      /* ================= 3과 ================= */
      { u: 3, title: '¿Dónde está Santiago?', parts: [
        { id: 'w3-geo', name: ['지형과 나라 정보', 'Geography and country facts'],
          words: ['el volcán|volcano', 'la montaña|mountain', 'la cordillera|mountain range', 'el desierto|desert', 'el río|river', 'el lago|lake', 'la selva|rainforest', 'el bosque|forest', 'la costa|coast', 'la península|peninsula', 'la isla|island', 'la catarata|waterfall',
            'la capital|capital city', 'la lengua oficial|official language', 'la moneda|currency', 'la población|population', 'el clima|climate', 'el producto importante|major product', 'el plato típico|typical dish', 'el lugar de interés turístico|tourist attraction'] },
        { id: 'w3-map', name: ['방향, 대륙, 바다', 'Directions, continents, oceans'],
          words: ['el norte|north', 'el sur|south', 'el este|east', 'el oeste|west', 'el noreste|northeast', 'el noroeste|northwest', 'el sureste|southeast', 'el suroeste|southwest', 'Europa|Europe', 'África|Africa', 'América|the Americas', 'Asia|Asia', 'Oceanía|Oceania', 'el Índico / el océano Índico|Indian Ocean', 'el Atlántico / el océano Atlántico|Atlantic Ocean', 'el Pacífico / el océano Pacífico|Pacific Ocean'] },
        { id: 'w3-weather', name: ['계절, 날씨, 기후', 'Seasons, weather, climate'],
          notes: [['**Hace** + calor, frío, viento, sol · **Está** nublado · **Hay** nubes · **Llueve / Nieva**는 동사 하나로 끝', '**Hace** + calor, frío, viento, sol · **Está** nublado · **Hay** nubes · **Llueve** and **Nieva** stand alone']],
          words: ['el invierno|winter', 'la primavera|spring', 'el verano|summer', 'el otoño|fall, autumn', 'Hace calor.|It\'s hot.', 'Hace frío.|It\'s cold.', 'Hace viento.|It\'s windy.', 'Hace sol.|It\'s sunny.', 'Está nublado.|It\'s cloudy.', 'Hay nubes.|There are clouds.', 'Llueve.|It\'s raining.', 'Nieva.|It\'s snowing.',
            'templado|mild (climate)', 'tropical|tropical (climate)', 'frío|cold (climate)', 'árido|arid (climate)', 'seco|dry (climate)', 'cálido|warm (climate)', 'húmedo|humid (climate)'] },
        { id: 'g3-be', name: ['hay, estar, ser', 'hay, estar, ser'],
          table: { head: [['무엇을 말할 때', 'To say'], ['동사', 'Verb'], ['예문', 'Example']], rows: [
            [['무엇이 있는지', 'what exists'], '**hay**', '**Hay** un lago.'], [['아는 것이 어디 있는지', 'where a known thing is'], '**está / están**', 'El lago **está** en el este.'],
            [['무엇인지', 'what it is'], '**es / son**', 'Chile **es** un país.'], [['어떤지', 'what it is like'], '**es / son**', 'Los lagos **son** grandes.']] },
          notes: [['**hay**는 단수·복수가 같고, 뒤에 el, la, los, las가 오지 않아요: Hay **un** río, hay **dos** ríos.', '**hay** is the same for one or many, and el, la, los, las never follow it: Hay **un** río, hay **dos** ríos.'],
            ['**estar**: estoy, estás, está, estamos, estáis, están', '**estar**: estoy, estás, está, estamos, estáis, están']],
          quiz: [
            ['En mi país ___ muchas montañas.', ['hay', 'están', 'son', 'está'], 0, '존재 → hay', 'Existence: hay'],
            ['El desierto ___ en el norte.', ['hay', 'es', 'está', 'están'], 2, '아는 것의 위치 → está', 'Location of a known place: está'],
            ['Las islas ___ en el Pacífico.', ['son', 'hay', 'está', 'están'], 3, '복수의 위치 → están', 'Plural location: están'],
            ['El clima ___ seco.', ['está', 'es', 'hay', 'son'], 1, '특징 → es', 'What it is like: es'],
            ['Los bosques ___ muy bonitos.', ['son', 'están', 'hay', 'es'], 0, '복수의 특징 → son', 'Plural description: son'],
            ['Bogotá ___ la capital de Colombia.', ['está', 'hay', 'es', 'son'], 2, '무엇인지 → es', 'What it is: es'],
            ['¿___ un volcán en la isla?', ['Está', 'Es', 'Son', 'Hay'], 3, 'un volcán: 있는지 → hay', 'un volcán: does one exist? → hay'],
            ['Nosotros ___ en la costa. (estar)', 'estamos', 'nosotros → estamos', 'nosotros → estamos'],
            ['Yo ___ en la playa. (estar)', 'estoy', 'yo → estoy', 'yo → estoy']
          ] },
        { id: 'g3-muy', name: ['muy와 mucho', 'muy and mucho'],
          table: { head: [['형태', 'Pattern'], ['예문', 'Example']], rows: [
            [['**muy** + 형용사', '**muy** + adjective'], 'El lago es **muy** grande.'], [['**mucho/a/os/as** + 명사', '**mucho/a/os/as** + noun'], '**mucho** viento, **mucha** comida, **muchos** lagos, **muchas** playas'],
            [['동사 + **mucho**', 'verb + **mucho**'], 'Nieva **mucho**.']] },
          notes: [['muy는 절대 바뀌지 않아요. mucho는 명사에 맞추지만, 동사 뒤에서는 그대로예요.', 'muy never changes. mucho matches a noun, but stays the same after a verb.']],
          quiz: [
            ['Hay ___ islas.', ['muy', 'mucho', 'muchas', 'muchos'], 2, '여성 복수 → muchas', 'Feminine plural: muchas'],
            ['El río es ___ largo.', ['mucho', 'muy', 'mucha', 'muchos'], 1, '형용사 앞 → muy', 'Before an adjective: muy'],
            ['En otoño llueve ___.', ['mucho', 'muy', 'mucha', 'muchos'], 0, '동사 뒤 → mucho', 'After a verb: mucho'],
            ['Hay ___ gente en la playa.', ['muy', 'mucho', 'muchas', 'mucha'], 3, 'gente는 여성 단수 → mucha', 'gente is feminine singular: mucha'],
            ['Hay ___ volcanes.', ['muchas', 'muchos', 'muy', 'mucho'], 1, '남성 복수 → muchos', 'Masculine plural: muchos'],
            ['Las playas son ___ bonitas.', ['muchas', 'mucho', 'muy', 'mucha'], 2, '형용사 앞 → muy (안 바뀜)', 'Before an adjective: muy (never changes)'],
            ['En verano hace ___ calor.', ['mucho', 'muy', 'mucha', 'muchos'], 0, 'calor는 남성 명사 → mucho', 'calor is a masculine noun: mucho']
          ] },
        { id: 'g3-sup', name: ['최상급', 'The superlative'],
          notes: [['**el / la / los / las + 명사 + más + 형용사 + de**: Es **el lago más grande de** la isla. 영어 "in"이지만 스페인어는 **de**예요.', '**el / la / los / las + noun + más + adjective + de**: Es **el lago más grande de** la isla. English says "in", Spanish says **de**.'], ['de + el = **del**: el río más largo **del** país', 'de + el = **del**: el río más largo **del** país']],
          quiz: [
            ['Es ___ de la isla. (the biggest beach)', 'la playa más grande', 'la + playa + más + grande', 'la + playa + más + grande'],
            ['Es ___ del país. (the longest river)', 'el río más largo', 'el + río + más + largo', 'el + río + más + largo'],
            ['Son ___ del mundo. (the highest mountains)', 'las montañas más altas', '여성 복수 → las … altas', 'Feminine plural: las … altas'],
            ['Es el volcán más alto ___ la isla.', ['en', 'de', 'del', 'que'], 1, '최상급 뒤에는 de', 'Use de after a superlative'],
            ['Es la ciudad ___ bonita del país.', ['muy', 'mucha', 'más', 'mucho'], 2, '최상급 → más', 'Superlative: más']
          ] },
        { id: 'g3-ask', name: ['의문사', 'Question words'],
          table: { head: [['묻는 것', 'Ask about'], ['질문', 'Question'], ['대답', 'Answer']], rows: [
            [['정의', 'definition'], '**¿Qué** es el Teide?', 'Es un volcán.'], [['종류 (qué + 명사)', 'category (qué + noun)'], '**¿Qué** idiomas hablas?', 'Inglés y español.'],
            [['하나 고르기', 'one answer'], '**¿Cuál** es la moneda de México?', 'El peso.'], [['여럿 고르기', 'several answers'], '**¿Cuáles** son los productos importantes?', 'El café y el maíz.'],
            [['어떤지', 'description'], '**¿Cómo** es el clima?', 'Es seco.'], [['어디', 'location'], '**¿Dónde** está el lago?', 'En el oeste.'], [['몇 개', 'number'], '**¿Cuántos** lagos / **cuántas** islas hay?', 'Hay tres.']] },
          quiz: [
            ['¿___ es la capital de Perú? — Lima.', ['Qué', 'Cuál', 'Cómo', 'Dónde'], 1, '하나를 고르는 답 → cuál', 'One answer: cuál'],
            ['¿___ está el volcán? — En el sur.', ['Cómo', 'Qué', 'Dónde', 'Cuál'], 2, '장소 → dónde', 'Location: dónde'],
            ['¿___ playas hay? — Cuatro.', ['Cuántas', 'Cuántos', 'Cuáles', 'Cuánto'], 0, 'playas는 여성 → cuántas', 'playas is feminine: cuántas'],
            ['¿___ es el clima? — Es húmedo.', ['Cuál', 'Qué', 'Dónde', 'Cómo'], 3, '어떤지 → cómo', 'Description: cómo'],
            ['¿___ es Cancún? — Una ciudad.', ['Qué', 'Cuál', 'Cómo', 'Cuántas'], 0, '정의 → qué', 'Definition: qué'],
            ['¿___ ríos hay? — Dos.', 'cuántos', 'ríos는 남성 복수 → cuántos', 'ríos is masculine plural: cuántos'],
            ['¿___ son tus lugares favoritos? — La playa y el bosque.', ['Cuál', 'Qué', 'Cuáles', 'Cómo'], 2, '답이 여럿 → cuáles', 'Several answers: cuáles']
          ] }
      ], write: [
        [['상상의 섬을 세 문장으로 소개하세요. (hay, está, es)', 'Describe an imaginary island in three sentences. (hay, está, es)'], 'En la isla hay tres playas. El volcán está en el este. El clima es tropical y llueve mucho.'],
        [['호수가 몇 개 있는지 묻고 대답하세요.', 'Ask how many lakes there are, then answer.'], '¿Cuántos lagos hay? Hay dos lagos.']
      ] },

      /* ================= 4과 ================= */
      { u: 4, title: '¿Cuál prefieres?', parts: [
        { id: 'w4-clothes', name: ['옷과 액세서리', 'Clothes and accessories'],
          words: ['el jersey|sweater', 'la camiseta|T-shirt', 'la camisa|shirt', 'los vaqueros|jeans', 'los pantalones|pants', 'el vestido|dress', 'la chaqueta|jacket', 'la falda|skirt', 'el abrigo|coat', 'las zapatillas deportivas|sneakers', 'el bolso|handbag', 'la pulsera|bracelet', 'la bufanda|scarf', 'el gorro|knit hat', 'las gafas|glasses', 'el cinturón|belt', 'los zapatos|shoes', 'las botas|boots', 'las sandalias|sandals', 'las gafas de sol|sunglasses'] },
        { id: 'w4-desc', name: ['색과 묘사', 'Colors and descriptions'],
          words: ['blanco/a|white', 'amarillo/a|yellow', 'rojo/a|red', 'negro/a|black', 'naranja|orange', 'rosa|pink', 'lila|lilac', 'verde|green', 'azul|blue', 'gris|gray', 'marrón|brown', 'beis|beige',
            'caro/a|expensive', 'barato/a|inexpensive, cheap', 'bonito/a|pretty', 'feo/a|ugly', 'elegante|elegant', 'informal|casual', 'clásico/a|classic', 'práctico/a|practical', 'moderno/a|modern', 'original|original', 'de manga corta|short-sleeved', 'de manga larga|long-sleeved', 'de tirantes|with straps', 'de rayas|striped', 'de cuadros|checked', 'estampado/a|printed (pattern)'] },
        { id: 'w4-num', name: ['100부터의 숫자', 'Numbers from 100'],
          notes: [['딱 100은 **cien**, 101~199는 **ciento**: cien euros, ciento diez euros. 단, 100 000은 **cien mil**.', 'Exactly 100 is **cien**; 101 to 199 use **ciento**: cien euros, ciento diez euros. But 100 000 is **cien mil**.'],
            ['200~900은 명사의 성에 맞춰요: trescient**os** euros, trescient**as** camisas.', '200 to 900 match the noun: trescient**os** euros, trescient**as** camisas.'],
            ['불규칙: **quinientos** (500), **setecientos** (700), **novecientos** (900). 31부터는 십과 일 사이에 **y**.', 'Irregular: **quinientos** (500), **setecientos** (700), **novecientos** (900). From 31 on, put **y** between tens and units.']],
          words: ['cien|100', 'ciento uno|101', 'ciento dos|102', 'doscientos/as|200', 'trescientos/as|300', 'cuatrocientos/as|400', 'quinientos/as|500', 'seiscientos/as|600', 'setecientos/as|700', 'ochocientos/as|800', 'novecientos/as|900', 'mil|1 000', 'dos mil|2 000', 'diez mil|10 000', 'veinte mil|20 000', 'cien mil|100 000', 'doscientos mil|200 000', 'un millón|1 000 000', 'dos millones|2 000 000', 'mil millones|1 000 000 000'] },
        { id: 'g4-price', name: ['가격 말하기', 'Saying prices'],
          notes: [['하나: **¿Cuánto cuesta** el bolso? 여럿: **¿Cuánto cuestan** los zapatos?', 'One thing: **¿Cuánto cuesta** el bolso? More than one: **¿Cuánto cuestan** los zapatos?']],
          quiz: [
            ['¿Cuánto ___ la falda?', ['cuestan', 'cuesta', 'cuesto', 'cuestas'], 1, '단수 → cuesta', 'Singular: cuesta'],
            ['¿Cuánto ___ estos vaqueros?', ['cuesta', 'cuestas', 'cuestan', 'cuesto'], 2, '복수 → cuestan', 'Plural: cuestan'],
            ['150 € = ___ euros', 'ciento cincuenta', '101~199는 ciento', '101 to 199 use ciento'],
            ['245 € = ___ euros', 'doscientos cuarenta y cinco', '십과 일 사이에 y', 'Put y between tens and units'],
            ['500 € = ___ euros', 'quinientos', '불규칙: quinientos', 'Irregular: quinientos'],
            ['300 camisas = ___ camisas', 'trescientas', 'camisas는 여성 → trescientas', 'camisas is feminine: trescientas'],
            ['720 € = ___ euros', 'setecientos veinte', '불규칙: setecientos', 'Irregular: setecientos'],
            ['100 € = ___ euros', ['ciento', 'cientos', 'cien', 'un cien'], 2, '딱 100은 cien', 'Exactly 100: cien'],
            ['1 900 € = ___ euros', 'mil novecientos', 'mil 앞에 un을 쓰지 않음', 'No un before mil']
          ] },
        { id: 'g4-color', name: ['색 일치시키기', 'Making colors agree'],
          notes: [['색은 명사 **뒤**에 오고 성과 수를 맞춰요: una camisa **negra**, unos zapatos **negros**.', 'Colors go **after** the noun and match it: una camisa **negra**, unos zapatos **negros**.'],
            ['azul, gris, marrón, verde, naranja, rosa, lila는 남성·여성이 같아요. 복수: **azules, grises, marrones** (악센트 없음), **verdes, naranjas, rosas, lilas**.', 'azul, gris, marrón, verde, naranja, rosa and lila are the same for both genders. Plurals: **azules, grises, marrones** (no accent), **verdes, naranjas, rosas, lilas**.']],
          quiz: [
            ['unas sandalias ___ (white)', 'blancas', '여성 복수 → blancas', 'Feminine plural: blancas'],
            ['unos zapatos ___ (brown)', 'marrones', '복수에는 악센트가 없음', 'The plural has no accent'],
            ['una bufanda ___ (blue)', 'azul', 'azul은 성에 따라 안 바뀜', 'azul does not change for gender'],
            ['un abrigo ___ (yellow)', 'amarillo', '남성 단수 → amarillo', 'Masculine singular: amarillo'],
            ['unos pantalones ___ (gray)', 'grises', '자음 + es → grises', 'Consonant + es: grises'],
            ['una chaqueta ___ (red)', 'roja', '여성 단수 → roja', 'Feminine singular: roja'],
            ['the green dress = ___', 'el vestido verde', '명사 뒤에 색', 'The color goes after the noun'],
            ['the black boots = ___', 'las botas negras', '여성 복수 → negras', 'Feminine plural: negras'],
            ['unas faldas ___ (green)', 'verdes', '복수 → verdes', 'Plural: verdes']
          ] },
        { id: 'g4-this', name: ['este, esta, estos, estas, esto', 'este, esta, estos, estas, esto'],
          table: { head: ['', ['단수', 'Singular'], ['복수', 'Plural']], rows: [[['남성', 'Masculine'], '**este** abrigo', '**estos** vaqueros'], [['여성', 'Feminine'], '**esta** camisa', '**estas** gafas']] },
          notes: [['명사를 빼고 혼자 쓸 수도 있어요: Prefiero **este**. 무엇인지 모를 때만 **esto**: ¿Qué es **esto**?', 'They also work without the noun: Prefiero **este**. Use **esto** only for something unknown: ¿Qué es **esto**?']],
          quiz: [
            ['___ falda es bonita.', ['Este', 'Esta', 'Estos', 'Esto'], 1, '여성 단수 → esta', 'Feminine singular: esta'],
            ['___ vaqueros son caros.', ['Estas', 'Este', 'Esto', 'Estos'], 3, '남성 복수 → estos', 'Masculine plural: estos'],
            ['___ jersey es muy práctico.', ['Este', 'Esta', 'Esto', 'Estos'], 0, '남성 단수 → este', 'Masculine singular: este'],
            ['¿Cuánto cuestan ___ gafas?', ['estos', 'esta', 'estas', 'esto'], 2, '여성 복수 → estas', 'Feminine plural: estas'],
            ['¿Qué es ___? — No sé.', ['este', 'esto', 'esta', 'estos'], 1, '모르는 것 → esto', 'Something unknown: esto'],
            ['¿Las botas? Prefiero ___. (these)', 'estas', '여성 복수 → estas', 'Feminine plural: estas']
          ] },
        { id: 'g4-pick', name: ['명사 없이 고르기, qué와 cuál', 'Choosing without the noun; qué and cuál'],
          notes: [['명사를 빼고 관사는 남겨요: la falda roja → **la roja**, el jersey de rayas → **el de rayas**.', 'Drop the noun and keep the article: la falda roja → **la roja**, el jersey de rayas → **el de rayas**.'],
            ['**¿Qué + 명사?** ¿Qué bolso prefieres? · 명사 없이 하나 **¿Cuál?** · 여럿 **¿Cuáles?**', '**¿Qué + noun?** ¿Qué bolso prefieres? · No noun, one: **¿Cuál?** · No noun, several: **¿Cuáles?**']],
          quiz: [
            ['¿___ bolso prefieres? — El negro.', ['Cuál', 'Qué', 'Cuáles', 'Cómo'], 1, '명사 앞 → qué', 'Before a noun: qué'],
            ['Hay dos faldas. ¿___ prefieres? — La azul.', ['Cuál', 'Qué', 'Cuáles', 'Cuánto'], 0, '하나 고르기 → cuál', 'Choosing one: cuál'],
            ['Hay muchos zapatos. ¿___ prefieres? — Los marrones.', ['Qué', 'Cuál', 'Cuáles', 'Cuántos'], 2, '여럿 고르기 → cuáles', 'Choosing several: cuáles'],
            ['Prefiero el abrigo gris. → Prefiero ___.', 'el gris', '관사 + 색', 'Article + color'],
            ['Prefiero las botas negras. → Prefiero ___.', 'las negras', '관사 + 색', 'Article + color'],
            ['Prefiero la camisa de cuadros. → Prefiero ___.', 'la de cuadros', '관사 + de + 특징', 'Article + de + feature'],
            ['Prefiero los vestidos de tirantes. → Prefiero ___.', 'los de tirantes', '관사 + de + 특징', 'Article + de + feature']
          ] },
        { id: 'g4-verbs', name: ['tener que, preferir, ir', 'tener que, preferir, ir'],
          table: verbTable('tener', 'preferir', 'ir'),
          notes: [['**tener que + 동사 원형** = ~해야 한다: Tengo que **comprar** un gorro.', '**tener que + infinitive** = to have to: Tengo que **comprar** un gorro.'],
            ['ir **de** compras / viaje · ir **al** gimnasio, mercado, extranjero · ir **a la** playa, universidad · ir **a un / una** hotel, tienda', 'ir **de** compras / viaje · ir **al** gimnasio, mercado, extranjero · ir **a la** playa, universidad · ir **a un / una** hotel, tienda']],
          quiz: [
            ['Yo ___ que comprar un cinturón. (tener)', 'tengo', 'yo → tengo', 'yo → tengo'],
            ['Nosotros ___ el rojo. (preferir)', 'preferimos', 'nosotros는 어간이 안 바뀜', 'No stem change with nosotros'],
            ['¿Tú ___ esta chaqueta? (preferir)', 'prefieres', 'e → ie: prefieres', 'e → ie: prefieres'],
            ['Mis hermanas ___ de compras. (ir)', 'van', 'ellas → van', 'ellas → van'],
            ['Eva y yo ___ al mercado. (ir)', 'vamos', 'Eva y yo = nosotros → vamos', 'Eva y yo = nosotros → vamos'],
            ['Ella ___ que ir a la universidad. (tener)', 'tiene', 'ella → tiene', 'ella → tiene'],
            ['Tengo que ___ un abrigo.', ['compro', 'compra', 'comprar', 'compras'], 2, 'tener que + 동사 원형', 'tener que + infinitive'],
            ['Este verano voy ___ viaje.', ['a', 'de', 'al', 'a la'], 1, 'ir de viaje', 'ir de viaje'],
            ['Voy ___ extranjero.', ['al', 'a la', 'de', 'a un'], 0, 'ir al extranjero', 'ir al extranjero']
          ] },
        { id: 'g4-shop', name: ['가게에서, llevar와 llevarse', 'At the store; llevar and llevarse'],
          table: { head: [['스페인어', 'Spanish'], ['뜻', 'English']], rows: [
            ['**¿Qué desea?**', 'What would you like?'], ['**Quería** una bufanda.', 'I\'d like a scarf.'], ['**¿Cuánto cuesta?**', 'How much does it cost?'], ['Es un poco caro. **¿Tiene algo más barato?**', 'It\'s a bit expensive. Do you have anything cheaper?'],
            ['**Me llevo** la verde.', 'I\'ll take the green one.'], ['**¿Algo más?**', 'Anything else?'], ['**Aquí tiene.**', 'Here you are.']] },
          notes: [['**llevar** = 입다 / 가지고 있다: Leo **lleva** gafas. **llevarse** = (사기로) 고르다: **Me llevo** estas.', '**llevar** = to wear or to carry: Leo **lleva** gafas. **llevarse** = to take, when you decide to buy: **Me llevo** estas.']],
          quiz: [
            ['Buenas tardes. ___ unas sandalias. (I\'d like)', 'quería', '가게에서 공손하게 → Quería', 'Polite request in a store: Quería'],
            ['Perfecto. ___ el azul. (I\'ll take)', 'me llevo', '사기로 정할 때 → Me llevo', 'Deciding to buy: Me llevo'],
            ['Hoy Marta ___ una falda verde. (llevar)', 'lleva', 'ella → lleva', 'ella → lleva'],
            ['Leo y Sara ___ vaqueros. (llevar)', 'llevan', 'ellos → llevan', 'ellos → llevan'],
            ['Es muy caro. ¿Tiene algo más ___?', ['caro', 'barato', 'bonita', 'larga'], 1, '더 싼 것 → más barato', 'Something cheaper: más barato'],
            ['— Son veinte euros. — ___.', ['¿Qué desea?', '¿Algo más?', 'Aquí tiene', 'Quería'], 2, '돈을 줄 때 → Aquí tiene', 'Handing over money: Aquí tiene'],
            ['¿De qué color ___ los pantalones? — Azules.', ['es', 'son', 'está', 'hay'], 1, '복수 → son', 'Plural: son']
          ] }
      ], write: [
        [['지금 입고 있는 것 두 가지를 색과 함께 쓰세요.', 'Write two things you are wearing, with their colors.'], 'Llevo una camiseta blanca y unos vaqueros azules.'],
        [['친구가 입은 옷을 두 문장으로 쓰세요.', 'Describe a friend\'s clothes in two sentences.'], 'Mi amigo lleva una camisa de cuadros. Sus pantalones son negros.'],
        [['계획 하나(quiero)와 사야 하는 것 하나(tengo que)를 쓰세요.', 'Write one plan (quiero) and one thing you need to buy (tengo que).'], 'Quiero ir a la playa. Tengo que comprar unas gafas de sol.']
      ] }
    ]
  };
})();
