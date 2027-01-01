/* 문법 — 문제 데이터. u는 교과서 과 번호. [문장, [보기], 정답 번호, 설명(한국어), 설명(영어)] */
window.GRAMMAR = [
  /* ---------- 1과 ---------- */
  { u: 1, key: 'nat', ko: '국적 · 직업의 성', en: 'Gender: nationalities and professions', q: [
    ['Ella es ___. (Italia)', ['italiano', 'italiana', 'italianos', 'italianas'], 1, '여성은 -o → -a', 'Feminine: -o becomes -a'],
    ['Él es ___. (Alemania)', ['alemana', 'alemán', 'alemanes', 'alemanas'], 1, '남성 단수는 alemán', 'Masculine singular: alemán'],
    ['Laura es ___. (Francia)', ['francés', 'franceses', 'francesa', 'francesas'], 2, '자음으로 끝나면 여성은 +a → francesa', 'After a consonant add -a: francesa'],
    ['Mi profesora es ___. (Bélgica)', ['belgo', 'belgas', 'belgos', 'belga'], 3, 'belga는 남녀가 같음', 'belga is the same for both genders'],
    ['Ana es ___. (profesor)', ['profesor', 'profesora', 'profesores', 'profesoras'], 1, '여성 단수 → profesora', 'Feminine singular: profesora'],
    ['Luis es ___. (periodista)', ['periodisto', 'periodistas', 'periodista', 'periodiste'], 2, '-ista는 남녀가 같음', '-ista is the same for both genders']
  ] },
  { u: 1, key: 'ser', ko: 'ser 동사', en: 'The verb ser', q: [
    ['Yo ___ cocinero.', ['soy', 'eres', 'es', 'son'], 0, 'yo → soy', 'yo → soy'],
    ['Tú ___ profesora.', ['soy', 'eres', 'es', 'son'], 1, 'tú → eres', 'tú → eres'],
    ['Juan ___ periodista.', ['soy', 'eres', 'es', 'son'], 2, '3인칭 단수 → es', 'Third person singular → es'],
    ['Marta y Leo ___ cocineros.', ['es', 'somos', 'son', 'eres'], 2, '3인칭 복수 → son', 'Third person plural → son'],
    ['Nosotros ___ estudiantes.', ['son', 'somos', 'sois', 'soy'], 1, 'nosotros → somos', 'nosotros → somos']
  ] },
  { u: 1, key: 'tener', ko: 'tener · tener que', en: 'tener · tener que', q: [
    ['Yo ___ un bolígrafo.', ['tengo', 'tienes', 'tiene', 'tienen'], 0, 'yo → tengo', 'yo → tengo'],
    ['Ella ___ una mochila.', ['tengo', 'tienes', 'tiene', 'tienen'], 2, 'ella → tiene', 'ella → tiene'],
    ['¿Tú ___ móvil?', ['tengo', 'tienes', 'tiene', 'tenemos'], 1, 'tú → tienes', 'tú → tienes'],
    ['Tengo que ___.', ['estudio', 'estudiar', 'estudias', 'estudia'], 1, 'tener que 뒤에는 동사 원형', 'Use the infinitive after tener que'],
    ['Ana y Luis ___ dos ordenadores.', ['tiene', 'tenemos', 'tienen', 'tienes'], 2, '3인칭 복수 → tienen', 'Third person plural → tienen']
  ] },
  { u: 1, key: 'llamarse', ko: 'llamarse · 자기소개', en: 'llamarse · introductions', q: [
    ['Yo ___ Daniel.', ['me llamo', 'te llamas', 'se llama', 'nos llamamos'], 0, 'yo → me llamo', 'yo → me llamo'],
    ['¿Cómo ___ tú?', ['me llamo', 'te llamas', 'se llama', 'os llamáis'], 1, 'tú → te llamas', 'tú → te llamas'],
    ['Mi profesora ___ Rosa.', ['me llamo', 'te llamas', 'se llama', 'se llaman'], 2, '3인칭 단수 → se llama', 'Third person singular → se llama'],
    ['Ellos ___ Pablo y Juan.', ['se llama', 'nos llamamos', 'os llamáis', 'se llaman'], 3, '3인칭 복수 → se llaman', 'Third person plural → se llaman'],
    ['Nosotras ___ Eva y Sara.', ['nos llamamos', 'se llaman', 'os llamáis', 'me llamo'], 0, 'nosotras → nos llamamos', 'nosotras → nos llamamos'],
    ['¿___ años tienes?', ['Cuánto', 'Cuántos', 'Cuánta', 'Cuántas'], 1, 'años는 남성 복수 → cuántos', 'años is masculine plural: cuántos']
  ] },

  /* ---------- 2과 ---------- */
  { u: 2, key: 'defart', ko: '정관사 el · la · los · las', en: 'Definite articles el · la · los · las', q: [
    ['___ libro', ['el', 'la', 'los', 'las'], 0, 'libro는 남성 단수', 'libro is masculine singular'],
    ['___ mano', ['el', 'la', 'los', 'las'], 1, 'mano는 -o로 끝나도 여성', 'mano is feminine even though it ends in -o'],
    ['___ idiomas', ['el', 'la', 'los', 'las'], 2, 'idioma는 -a로 끝나도 남성', 'idioma is masculine even though it ends in -a'],
    ['___ series', ['el', 'la', 'los', 'las'], 3, 'serie는 여성, 복수라서 las', 'serie is feminine, plural: las'],
    ['___ clima', ['el', 'la', 'los', 'las'], 0, 'clima는 남성', 'clima is masculine'],
    ['___ foto', ['el', 'la', 'los', 'las'], 1, 'foto(grafía)는 여성', 'foto (fotografía) is feminine']
  ] },
  { u: 2, key: 'art', ko: '부정관사 un · una · unos · unas', en: 'Indefinite articles un · una · unos · unas', q: [
    ['___ revista', ['un', 'una', 'unos', 'unas'], 1, 'revista는 여성 단수라서 una', 'revista is feminine singular: una'],
    ['___ periódico', ['un', 'una', 'unos', 'unas'], 0, 'periódico는 남성 단수라서 un', 'periódico is masculine singular: un'],
    ['___ mensajes', ['un', 'una', 'unos', 'unas'], 2, 'mensajes는 남성 복수라서 unos', 'mensajes is masculine plural: unos'],
    ['___ páginas', ['un', 'una', 'unos', 'unas'], 3, 'páginas는 여성 복수라서 unas', 'páginas is feminine plural: unas'],
    ['___ museo', ['un', 'una', 'unos', 'unas'], 0, 'museo는 남성 단수라서 un', 'museo is masculine singular: un'],
    ['___ tienda', ['un', 'una', 'unos', 'unas'], 1, 'tienda는 여성 단수라서 una', 'tienda is feminine singular: una']
  ] },
  { u: 2, key: 'ar', ko: '규칙 동사 -ar (hablar)', en: 'Regular -ar verbs (hablar)', q: [
    ['Yo ___ español. (hablar)', ['hablo', 'hablas', 'habla', 'hablan'], 0, 'yo → -o', 'yo → -o'],
    ['Tú ___ inglés. (hablar)', ['hablo', 'hablas', 'habla', 'habláis'], 1, 'tú → -as', 'tú → -as'],
    ['Ella ___ mucho. (hablar)', ['hablo', 'hablas', 'habla', 'hablan'], 2, 'él / ella / usted → -a', 'él / ella / usted → -a'],
    ['Nosotros ___ español. (hablar)', ['hablan', 'habláis', 'hablamos', 'hablas'], 2, 'nosotros → -amos', 'nosotros → -amos'],
    ['Vosotros ___ español. (hablar)', ['hablamos', 'habláis', 'hablan', 'hablas'], 1, 'vosotros → -áis', 'vosotros → -áis'],
    ['Ellos ___ francés. (hablar)', ['habla', 'hablamos', 'habláis', 'hablan'], 3, 'ellos / ellas / ustedes → -an', 'ellos / ellas / ustedes → -an']
  ] },
  { u: 2, key: 'er', ko: '규칙 동사 -er (comer)', en: 'Regular -er verbs (comer)', q: [
    ['Yo ___ en un restaurante. (comer)', ['como', 'comes', 'come', 'comen'], 0, 'yo → -o', 'yo → -o'],
    ['Tú ___ mucho. (comer)', ['como', 'comes', 'come', 'coméis'], 1, 'tú → -es', 'tú → -es'],
    ['Mi amigo ___ en un bar. (comer)', ['como', 'comes', 'come', 'comen'], 2, 'él / ella / usted → -e', 'él / ella / usted → -e'],
    ['Nosotros ___ a las dos. (comer)', ['comen', 'coméis', 'comemos', 'comes'], 2, 'nosotros → -emos', 'nosotros → -emos'],
    ['Vosotros ___ en la universidad. (comer)', ['comemos', 'coméis', 'comen', 'comes'], 1, 'vosotros → -éis', 'vosotros → -éis'],
    ['Ellas ___ mucho. (comer)', ['come', 'comemos', 'coméis', 'comen'], 3, 'ellos / ellas / ustedes → -en', 'ellos / ellas / ustedes → -en']
  ] },
  { u: 2, key: 'ir', ko: '규칙 동사 -ir (vivir)', en: 'Regular -ir verbs (vivir)', q: [
    ['Yo ___ en Corea. (vivir)', ['vivo', 'vives', 'vive', 'viven'], 0, 'yo → -o', 'yo → -o'],
    ['Tú ___ aquí. (vivir)', ['vivo', 'vives', 'vive', 'vivís'], 1, 'tú → -es', 'tú → -es'],
    ['Él ___ con sus amigos. (vivir)', ['vivo', 'vives', 'vive', 'viven'], 2, 'él / ella / usted → -e', 'él / ella / usted → -e'],
    ['Nosotros ___ en Madrid. (vivir)', ['viven', 'vivís', 'vivimos', 'vives'], 2, 'nosotros → -imos', 'nosotros → -imos'],
    ['Vosotros ___ en Madrid. (vivir)', ['vivimos', 'vivís', 'viven', 'vives'], 1, 'vosotros → -ís', 'vosotros → -ís'],
    ['Mis compañeros ___ en Londres. (vivir)', ['vive', 'vivimos', 'vivís', 'viven'], 3, 'ellos / ellas / ustedes → -en', 'ellos / ellas / ustedes → -en']
  ] },
  { u: 2, key: 'porpara', ko: 'por · para · porque', en: 'por · para · porque', q: [
    ['Estudio español ___ vivir en México.', ['por', 'para', 'porque', 'por qué'], 1, '앞으로의 목적: para + 동사 원형', 'A future goal: para + infinitive'],
    ['Estudio español ___ mi trabajo.', ['por', 'porque', 'por qué', 'que'], 0, '지금의 이유: por + 명사', 'A current reason: por + noun'],
    ['Estudio inglés ___ quiero vivir en Londres.', ['por', 'para', 'porque', 'por qué'], 2, '동사가 있는 문장 앞에는 porque', 'porque goes before a conjugated verb'],
    ['¿___ estudias español?', ['Por', 'Para', 'Porque', 'Por qué'], 3, '"왜"라고 물을 때는 por qué', 'Ask "why" with por qué'],
    ['Quiero ir a España ___ aprender flamenco.', ['porque', 'por qué', 'para', 'de'], 2, '목적: para + 동사 원형', 'Purpose: para + infinitive'],
    ['Trabajo aquí ___ hablo tres idiomas.', ['para', 'porque', 'por qué', 'de'], 1, '이유 + 활용한 동사 → porque', 'Reason + conjugated verb: porque']
  ] },
  { u: 2, key: 'querer', ko: 'querer · hacer', en: 'querer · hacer', q: [
    ['Yo ___ bailar. (querer)', ['quiero', 'quieres', 'quiere', 'queremos'], 0, 'yo → quiero', 'yo → quiero'],
    ['¿Tú ___ ir al cine? (querer)', ['quiero', 'quieres', 'quiere', 'quieren'], 1, 'tú → quieres', 'tú → quieres'],
    ['Nosotros ___ aprender español. (querer)', ['quieremos', 'queremos', 'quieren', 'queréis'], 1, 'nosotros는 e가 안 바뀜 → queremos', 'No stem change for nosotros: queremos'],
    ['Yo ___ fotos. (hacer)', ['haco', 'hace', 'hago', 'haces'], 2, 'yo만 특별함 → hago', 'Irregular yo form: hago'],
    ['Ellos ___ un curso de teatro. (hacer)', ['hace', 'hacemos', 'hacéis', 'hacen'], 3, 'ellos → hacen', 'ellos → hacen'],
    ['Quiero ___ en España.', ['vivo', 'vivir', 'vive', 'vives'], 1, 'querer 뒤에는 동사 원형', 'Use the infinitive after querer']
  ] },

  /* ---------- 3과 ---------- */
  { u: 3, key: 'muy', ko: 'muy · mucho', en: 'muy · mucho', q: [
    ['La isla es ___ cálida.', ['muy', 'mucho', 'mucha', 'muchas'], 0, '형용사 앞에는 muy', 'Use muy before an adjective'],
    ['Yo como ___.', ['muy', 'mucho', 'mucha', 'muchos'], 1, '동사를 꾸밀 때는 mucho (변하지 않음)', 'After a verb use mucho, which does not change'],
    ['Tengo ___ revistas.', ['muy', 'mucho', 'muchos', 'muchas'], 3, '여성 복수 명사 앞 → muchas', 'Before a feminine plural noun → muchas'],
    ['Hay ___ bosques.', ['muy', 'muchos', 'mucha', 'muchas'], 1, '남성 복수 명사 앞 → muchos', 'Before a masculine plural noun → muchos'],
    ['Hay ___ comida.', ['muy', 'mucho', 'mucha', 'muchas'], 2, 'comida는 여성 단수 → mucha', 'comida is feminine singular → mucha'],
    ['Los inviernos son ___ fríos.', ['muy', 'mucho', 'muchos', 'muchas'], 0, '형용사 앞에는 복수여도 muy', 'Before an adjective it stays muy, even in the plural']
  ] },
  { u: 3, key: 'hayestar', ko: 'hay · estar', en: 'hay · estar', q: [
    ['En mi ciudad ___ un museo.', ['hay', 'está', 'están', 'es'], 0, '"~이 있다" (un/una) → hay', 'Existence with un/una: hay'],
    ['El museo ___ en el norte.', ['hay', 'está', 'están', 'son'], 1, '정해진 것의 위치 → está', 'Location of a known thing: está'],
    ['Las islas Galápagos ___ en Ecuador.', ['hay', 'está', 'están', 'es'], 2, '복수의 위치 → están', 'Plural location: están'],
    ['En Chile ___ muchas montañas.', ['están', 'está', 'son', 'hay'], 3, 'hay는 복수에도 그대로', 'hay does not change in the plural'],
    ['¿Dónde ___ Santiago?', ['hay', 'está', 'estáis', 'estoy'], 1, '위치를 물을 때는 está', 'Ask about location with está'],
    ['En el sur ___ dos lagos.', ['hay', 'está', 'están', 'es'], 0, '숫자 + 명사가 있다 → hay', 'A number of things exist: hay']
  ] },
  { u: 3, key: 'superl', ko: '최상급', en: 'The superlative', q: [
    ['Es la ciudad ___ fría de Europa.', ['más', 'muy', 'mucho', 'mucha'], 0, '가장 ~한: el/la + 명사 + más + 형용사', 'el/la + noun + más + adjective'],
    ['Es el desierto más seco ___ norte.', ['de', 'del', 'de la', 'en la'], 1, 'de + el = del', 'de + el = del'],
    ['Es ___ volcán más turístico de la isla.', ['la', 'los', 'el', 'las'], 2, 'volcán은 남성 단수 → el', 'volcán is masculine singular: el'],
    ['Son ___ selvas más húmedas de América.', ['el', 'la', 'los', 'las'], 3, 'selvas는 여성 복수 → las', 'selvas is feminine plural: las'],
    ['Es ___ isla más cálida de Europa.', ['la', 'el', 'los', 'las'], 0, 'isla는 여성 단수 → la', 'isla is feminine singular: la'],
    ['Son los lagos más fríos ___ Chile.', ['del', 'de', 'a', 'de la'], 1, '범위는 de로 나타냄', 'Use de for the group or place']
  ] },
  { u: 3, key: 'preguntas', ko: '의문사 qué · cuál · dónde …', en: 'Question words qué · cuál · dónde …', q: [
    ['¿___ es la capital de Venezuela?', ['Qué', 'Cuál', 'Cuáles', 'Cuánto'], 1, '여럿 중 하나를 고를 때 ser 앞에서는 cuál', 'Use cuál before ser to pick one'],
    ['¿___ es el Teide? — Un volcán.', ['Qué', 'Cómo', 'Dónde', 'Cuáles'], 0, '뜻(정의)을 물을 때 qué', 'Use qué to ask for a definition'],
    ['¿___ está Panamá? — En Centroamérica.', ['Qué', 'Dónde', 'Cuál', 'Cuántos'], 1, '장소 → dónde', 'Place: dónde'],
    ['¿___ lenguas oficiales hay en Perú? — Dos.', ['Cuánto', 'Cuántos', 'Cuántas', 'Cuál'], 2, 'lenguas는 여성 복수 → cuántas', 'lenguas is feminine plural: cuántas'],
    ['¿___ volcanes hay en la isla? — Cuatro.', ['Cuántas', 'Cuánto', 'Qué', 'Cuántos'], 3, 'volcanes는 남성 복수 → cuántos', 'volcanes is masculine plural: cuántos'],
    ['¿___ es el clima en Cuba? — Tropical.', ['Cómo', 'Dónde', 'Cuántos', 'Cuáles'], 0, '어떤지 물을 때 cómo', 'Ask what something is like with cómo'],
    ['¿___ son las lenguas oficiales de Canadá? — El inglés y el francés.', ['Cuál', 'Cuáles', 'Cómo', 'Dónde'], 1, '복수 → cuáles', 'Plural: cuáles']
  ] },

  /* ---------- 4과 ---------- */
  { u: 4, key: 'adj', ko: '형용사 성·수 일치', en: 'Adjective agreement', q: [
    ['una falda ___', ['rojo', 'roja', 'rojos', 'rojas'], 1, '여성 단수 명사 → roja', 'Feminine singular noun → roja'],
    ['unos zapatos ___', ['negro', 'negra', 'negros', 'negras'], 2, '남성 복수 명사 → negros', 'Masculine plural noun → negros'],
    ['unas botas ___', ['blanco', 'blanca', 'blancos', 'blancas'], 3, '여성 복수 명사 → blancas', 'Feminine plural noun → blancas'],
    ['unos pantalones ___', ['azul', 'azules', 'azulos', 'azulas'], 1, '자음으로 끝나면 복수는 -es → azules', 'Ends in a consonant, so add -es → azules'],
    ['una bufanda ___', ['caro', 'cara', 'caros', 'caras'], 1, '여성 단수 → cara', 'Feminine singular → cara'],
    ['un jersey ___', ['verde', 'verda', 'verdes', 'verdo'], 0, '-e로 끝나는 형용사는 남녀가 같음', 'Adjectives ending in -e are the same for both genders']
  ] },
  { u: 4, key: 'dem', ko: '지시사 este · esta · esto', en: 'Demonstratives este · esta · esto', q: [
    ['___ jersey es bonito.', ['Este', 'Esta', 'Estos', 'Estas'], 0, '남성 단수 → este', 'Masculine singular: este'],
    ['___ camiseta es cara.', ['Este', 'Esta', 'Estos', 'Estas'], 1, '여성 단수 → esta', 'Feminine singular: esta'],
    ['___ zapatos son negros.', ['Este', 'Esta', 'Estos', 'Estas'], 2, '남성 복수 → estos', 'Masculine plural: estos'],
    ['___ sandalias son rojas.', ['Este', 'Esta', 'Estos', 'Estas'], 3, '여성 복수 → estas', 'Feminine plural: estas'],
    ['¿Qué es ___?', ['este', 'esta', 'esto', 'estos'], 2, '무엇인지 모를 때는 esto', 'Use esto when you do not know the noun'],
    ['¿Cuánto cuesta ___ falda?', ['este', 'esta', 'esto', 'estas'], 1, 'falda는 여성 단수 → esta', 'falda is feminine singular: esta']
  ] },
  { u: 4, key: 'irpref', ko: 'ir · preferir · el/la + 형용사', en: 'ir · preferir · el/la + adjective', q: [
    ['Yo ___ al gimnasio. (ir)', ['voy', 'vas', 'va', 'vamos'], 0, 'yo → voy', 'yo → voy'],
    ['Nosotros ___ a la playa. (ir)', ['van', 'vais', 'vamos', 'va'], 2, 'nosotros → vamos', 'nosotros → vamos'],
    ['¿Tú ___ la camisa azul o la roja? (preferir)', ['prefiero', 'prefieres', 'prefiere', 'preferís'], 1, 'tú → prefieres', 'tú → prefieres'],
    ['Nosotros ___ el negro. (preferir)', ['prefierimos', 'preferimos', 'prefieren', 'preferís'], 1, 'nosotros는 e가 안 바뀜', 'No stem change for nosotros'],
    ['Ellos ___ de compras. (ir)', ['va', 'vamos', 'vais', 'van'], 3, 'ellos → van', 'ellos → van'],
    ['¿Qué camiseta quieres? — ___ azul.', ['El', 'La', 'Los', 'Las'], 1, '명사를 빼고: la camiseta azul → la azul', 'Drop the noun: la camiseta azul → la azul']
  ] },

  /* ---------- 5과 ---------- */
  { u: 5, key: 'gustar', ko: 'gustar · encantar', en: 'gustar · encantar', q: [
    ['Me ___ el cine.', ['gusta', 'gustan', 'gusto', 'gustas'], 0, '단수 명사 → gusta', 'Singular noun: gusta'],
    ['Me ___ los conciertos.', ['gusta', 'gustan', 'gusto', 'gustamos'], 1, '복수 명사 → gustan', 'Plural noun: gustan'],
    ['A Juan ___ gusta bailar.', ['me', 'te', 'le', 'les'], 2, 'él → le', 'él → le'],
    ['A mis padres ___ gusta el jazz.', ['le', 'nos', 'os', 'les'], 3, 'ellos → les', 'ellos → les'],
    ['A nosotros ___ encanta bailar.', ['nos', 'os', 'les', 'se'], 0, 'nosotros → nos', 'nosotros → nos'],
    ['¿A ti ___ gusta el flamenco?', ['me', 'te', 'le', 'se'], 1, 'a ti → te', 'a ti → te']
  ] },
  { u: 5, key: 'poses', ko: '소유사 mi · tu · su', en: 'Possessives mi · tu · su', q: [
    ['___ madre se llama Ana. (yo)', ['Mi', 'Mis', 'Tu', 'Su'], 0, 'yo + 단수 → mi', 'yo + singular: mi'],
    ['___ hermanos son altos. (yo)', ['Mi', 'Mis', 'Tus', 'Sus'], 1, 'yo + 복수 → mis', 'yo + plural: mis'],
    ['¿Cómo es ___ padre? (tú)', ['mi', 'tus', 'tu', 'su'], 2, 'tú + 단수 → tu', 'tú + singular: tu'],
    ['Sara vive con ___ padres. (ella)', ['su', 'mis', 'tus', 'sus'], 3, 'padres가 복수라서 sus', 'padres is plural: sus'],
    ['Luis habla con ___ novia. (él)', ['su', 'sus', 'tu', 'mi'], 0, 'él + 단수 → su', 'él + singular: su'],
    ['___ abuelas son muy simpáticas. (tú)', ['Tu', 'Tus', 'Su', 'Mi'], 1, 'tú + 복수 → tus', 'tú + plural: tus']
  ] },
  { u: 5, key: 'tambien', ko: 'también · tampoco', en: 'también · tampoco', q: [
    ['— Me gusta el jazz. — A mí ___. 👍', ['también', 'tampoco', 'sí', 'no'], 0, '긍정에 같은 의견 → también', 'Agreeing with a positive: también'],
    ['— No me gusta el tenis. — A mí ___. 👎', ['también', 'tampoco', 'sí', 'no'], 1, '부정에 같은 의견 → tampoco', 'Agreeing with a negative: tampoco'],
    ['— Me encanta el rock. — A mí ___. 👎', ['también', 'tampoco', 'sí', 'no'], 3, '긍정에 다른 의견 → a mí no', 'Disagreeing with a positive: a mí no'],
    ['— No me gusta bailar. — A mí ___. 👍', ['también', 'tampoco', 'sí', 'no'], 2, '부정에 다른 의견 → a mí sí', 'Disagreeing with a negative: a mí sí'],
    ['— Soy estudiante. — Yo ___. 👍', ['también', 'tampoco', 'ni', 'nada'], 0, '나도 → yo también', 'Me too: yo también'],
    ['No me gusta el fútbol ___ el tenis.', ['y', 'ni', 'también', 'pero'], 1, 'y + no = ni', 'y + no = ni']
  ] },
  { u: 5, key: 'tildes', ko: '구별 악센트 tu / tú …', en: 'Accents that change meaning (tu / tú …)', q: [
    ['A ___ me gusta.', ['mi', 'mí', 'me', 'yo'], 1, '"나에게"는 mí, "나의"는 mi', 'mí = me, mi = my'],
    ['___ madre es alta. (your)', ['Tu', 'Tú', 'Te', 'Ti'], 0, '"너의"는 tu', 'tu = your'],
    ['¿Y ___? ¿Cómo te llamas?', ['te', 'tú', 'tu', 'ti'], 1, '"너"는 tú, "너의"는 tu', 'tú = you, tu = your'],
    ['___ es de Bélgica. (he)', ['Él', 'El', 'Le', 'Lo'], 0, '"그"는 él, 관사는 el', 'él = he, el = the'],
    ['¿___ eres? — Soy alegre.', ['Como', 'Que', 'Qué', 'Cómo'], 3, '질문할 때는 cómo', 'Questions use cómo'],
    ['¿___ quieres?', ['Que', 'Como', 'Qué', 'Quien'], 2, '질문할 때는 qué', 'Questions use qué']
  ] },

  /* ---------- 6과 ---------- */
  { u: 6, key: 'stem', ko: '불규칙 현재 동사', en: 'Irregular present verbs', q: [
    ['Yo ___ al trabajo a las seis. (volver)', ['vuelvo', 'volvo', 'vuelve', 'volvemos'], 0, 'o → ue: vuelvo', 'o → ue: vuelvo'],
    ['La clase ___ a las nueve. (empezar)', ['empeza', 'empieza', 'empiezo', 'empiezan'], 1, 'e → ie: empieza', 'e → ie: empieza'],
    ['Nosotros ___ ocho horas. (dormir)', ['duermimos', 'duermen', 'dormimos', 'dormís'], 2, 'nosotros는 안 바뀜', 'No stem change for nosotros'],
    ['Tú ___ tarde. (acostarse)', ['te acostas', 'se acuesta', 'me acuesto', 'te acuestas'], 3, 'tú: te + acuestas', 'tú: te + acuestas'],
    ['Yo ___ a las siete. (salir)', ['salgo', 'salo', 'sale', 'sales'], 0, 'yo만 g: salgo', 'yo adds g: salgo'],
    ['Él ___ por la mañana. (vestirse)', ['se veste', 'se viste', 'se vistes', 'te vistes'], 1, 'e → i: se viste', 'e → i: se viste']
  ] },
  { u: 6, key: 'reflex', ko: '재귀 동사 me · te · se', en: 'Pronominal verbs me · te · se', q: [
    ['Yo ___ levanto a las siete.', ['me', 'te', 'se', 'nos'], 0, 'yo → me', 'yo → me'],
    ['Tú ___ duchas por la mañana.', ['me', 'te', 'se', 'nos'], 1, 'tú → te', 'tú → te'],
    ['Ella ___ viste por la mañana.', ['me', 'te', 'se', 'nos'], 2, 'ella → se', 'ella → se'],
    ['Nosotros ___ acostamos tarde.', ['me', 'te', 'se', 'nos'], 3, 'nosotros → nos', 'nosotros → nos'],
    ['Ellos ___ levantan a las siete.', ['me', 'os', 'se', 'nos'], 2, 'ellos → se', 'ellos → se'],
    ['Yo quiero ___ a las diez.', ['acostarme', 'acostarse', 'me acuesto', 'acostarte'], 0, '주어가 yo라서 acostarme', 'The subject is yo: acostarme']
  ] },
  { u: 6, key: 'hora', ko: '시간 말하기', en: 'Telling the time', q: [
    ['1:00 → ___ en punto.', ['La una', 'Las una', 'El uno', 'Las uno'], 0, '1시만 단수: la una', 'Only one o\'clock is singular: la una'],
    ['2:10 → Las dos ___ diez.', ['menos', 'y', 'e', 'con'], 1, '지난 분은 y', 'Minutes past: y'],
    ['4:15 → Las cuatro y ___.', ['media', 'quince menos', 'cuarto', 'medio'], 2, '15분 → cuarto', 'Quarter past: y cuarto'],
    ['6:30 → Las seis y ___.', ['cuarto', 'medio', 'mitad', 'media'], 3, '30분 → media', 'Half past: y media'],
    ['9:45 → Las diez menos ___.', ['cuarto', 'media', 'cuarenta', 'quince y'], 0, '15분 전 → menos cuarto', 'Quarter to: menos cuarto'],
    ['¿___ qué hora llega Ana al trabajo?', ['De', 'A', 'En', 'Por'], 1, '"몇 시에" → a qué hora', '"At what time": a qué hora']
  ] },

  /* ---------- 7과 ---------- */
  { u: 7, key: 'poner', ko: 'poner · traer', en: 'poner · traer', q: [
    ['Yo ___ la mesa. (poner)', ['pono', 'pongo', 'pone', 'pones'], 1, 'yo → pongo', 'yo → pongo'],
    ['¿Me ___ el agua, por favor? (traer, usted)', ['trae', 'traes', 'traigo', 'traen'], 0, 'usted → trae', 'usted → trae'],
    ['Yo ___ el helado. (traer)', ['trao', 'trayo', 'traigo', 'trae'], 2, 'yo → traigo', 'yo → traigo'],
    ['Nosotros ___ los platos. (poner)', ['ponen', 'ponéis', 'pongamos', 'ponemos'], 3, 'nosotros → ponemos', 'nosotros → ponemos'],
    ['¿Qué le ___? (poner, yo)', ['pongo', 'pone', 'pongas', 'pono'], 0, '웨이터가 "무엇을 드릴까요?"', 'A waiter asking "What can I get you?"'],
    ['Ellos ___ refrescos. (traer)', ['trae', 'traen', 'traéis', 'traigo'], 1, 'ellos → traen', 'ellos → traen']
  ] },
  { u: 7, key: 'directo', ko: '목적어 대명사 lo · la · los · las', en: 'Object pronouns lo · la · los · las', q: [
    ['¿El café? ___ quiero con leche.', ['Lo', 'La', 'Los', 'Las'], 0, 'el café → lo', 'el café → lo'],
    ['¿La lechuga? ___ compro en el mercado.', ['Lo', 'La', 'Los', 'Las'], 1, 'la lechuga → la', 'la lechuga → la'],
    ['¿Los garbanzos? ___ hago con tomate.', ['Lo', 'La', 'Los', 'Las'], 2, 'los garbanzos → los', 'los garbanzos → los'],
    ['¿Las patatas? ___ como fritas.', ['Lo', 'La', 'Los', 'Las'], 3, 'las patatas → las', 'las patatas → las'],
    ['¿El salmón? ___ hago al vapor.', ['Lo', 'La', 'Los', 'Las'], 0, 'el salmón → lo', 'el salmón → lo'],
    ['¿La ternera? ___ hago a la plancha.', ['Lo', 'La', 'Los', 'Las'], 1, 'la ternera → la', 'la ternera → la']
  ] },
  { u: 7, key: 'decon', ko: '음식 표현 de · con · a', en: 'Food phrases with de · con · a', q: [
    ['Quiero un café ___ leche.', ['de', 'con', 'a', 'en'], 1, '우유를 넣은 → con leche', 'With milk: con leche'],
    ['Un helado ___ naranja.', ['de', 'con', 'a', 'en'], 0, '주재료 → de', 'Main ingredient: de'],
    ['Pollo ___ horno.', ['al', 'con', 'de la', 'en la'], 0, '오븐 구이 → al horno', 'Oven-baked: al horno'],
    ['Salmón ___ la plancha.', ['en', 'de', 'a', 'con'], 2, '철판 구이 → a la plancha', 'On the griddle: a la plancha'],
    ['El pollo viene ___ patatas.', ['de', 'a', 'al', 'con'], 3, '곁들여 나오는 것 → con', 'Side dishes: con'],
    ['Un plato ___ jamón.', ['de', 'a', 'en', 'al'], 0, '담긴 음식 → de', 'What is on it: de']
  ] },

  /* ---------- 8과 ---------- */
  { u: 8, key: 'cuant', ko: '수량 표현 algún · ningún …', en: 'Quantifiers algún · ningún …', q: [
    ['En mi barrio no hay ___ parque.', ['ningún', 'ninguna', 'algún', 'alguna'], 0, '남성 명사 앞 → ningún', 'Before a masculine noun: ningún'],
    ['No hay ___ farmacia.', ['ningún', 'ninguna', 'algunos', 'algún'], 1, 'farmacia는 여성 → ninguna', 'farmacia is feminine: ninguna'],
    ['¿Hay ___ gimnasio por aquí?', ['ninguno', 'alguna', 'algún', 'alguno'], 2, '남성 명사 앞 → algún', 'Before a masculine noun: algún'],
    ['¿Hay ___ farmacia cerca?', ['algún', 'ningún', 'algunos', 'alguna'], 3, 'farmacia는 여성 → alguna', 'farmacia is feminine: alguna'],
    ['Hay ___ basura. (too much trash)', ['demasiada', 'demasiado', 'demasiados', 'demasiadas'], 0, 'basura는 여성 단수 → demasiada', 'basura is feminine singular: demasiada'],
    ['— ¿Hay algún cine? — No, no hay ___.', ['ningún', 'ninguno', 'alguno', 'nada'], 1, '명사를 빼면 ningún → ninguno', 'Without the noun: ninguno'],
    ['Hay ___ bares. (a lot)', ['mucho', 'mucha', 'muchos', 'muchas'], 2, 'bares는 남성 복수 → muchos', 'bares is masculine plural: muchos']
  ] },
  { u: 8, key: 'lugar', ko: '위치 · 길 안내', en: 'Location and directions', q: [
    ['El banco está ___ lado del cine.', ['al', 'a la', 'en', 'el'], 0, '~옆에 → al lado de', 'Next to: al lado de'],
    ['La farmacia está a la ___. (left)', ['derecha', 'izquierda', 'recto', 'esquina'], 1, '왼쪽 → izquierda', 'Left: izquierda'],
    ['El hotel está muy lejos ___ aquí.', ['a', 'en', 'de', 'al'], 2, 'lejos de = ~에서 먼', 'Far from: lejos de'],
    ['La tienda está en la ___. (corner)', ['final', 'lado', 'recto', 'esquina'], 3, '모퉁이 → esquina', 'Corner: esquina'],
    ['Sigue todo ___.', ['recto', 'derecha', 'lejos', 'final'], 0, '쭉 직진 → todo recto', 'Straight on: todo recto'],
    ['La universidad está ___ la derecha.', ['en', 'a', 'de', 'al'], 1, '오른쪽에 → a la derecha', 'On the right: a la derecha'],
    ['Lo que más me gusta de mi barrio ___ los parques.', ['es', 'son', 'está', 'hay'], 1, '뒤가 복수 명사 → son', 'A plural noun follows: son']
  ] },

  /* ---------- 9과 ---------- */
  { u: 9, key: 'perfecto', ko: '현재완료 (he, has, ha …)', en: 'Present perfect (he, has, ha …)', q: [
    ['Yo ___ viajado por España.', ['he', 'has', 'ha', 'hemos'], 0, 'yo → he', 'yo → he'],
    ['¿Tú ___ estado en México?', ['he', 'has', 'ha', 'habéis'], 1, 'tú → has', 'tú → has'],
    ['Ella ___ vivido en Londres.', ['he', 'has', 'ha', 'han'], 2, 'ella → ha', 'ella → ha'],
    ['Nosotros ___ comido pollo.', ['han', 'habéis', 'ha', 'hemos'], 3, 'nosotros → hemos', 'nosotros → hemos'],
    ['Marcos se ___ casado tres veces.', ['ha', 'he', 'han', 'has'], 0, '대명사는 haber 앞에', 'The pronoun goes before haber'],
    ['Nunca ___ he levantado a las cinco.', ['se', 'me', 'te', 'nos'], 1, 'yo → me + he', 'yo → me + he'],
    ['___ he estado en Japón. (never)', ['Nada', 'Nunca', 'Ningún', 'Nadie'], 1, '한 번도 → nunca', 'Never: nunca']
  ] },
  { u: 9, key: 'participio', ko: '과거분사', en: 'Past participles', q: [
    ['He ___ la cama. (hacer)', ['hacido', 'hecho', 'hacho', 'haciendo'], 1, '불규칙: hecho', 'Irregular: hecho'],
    ['Has ___ un mensaje. (escribir)', ['escrito', 'escribido', 'escrido', 'escribado'], 0, '불규칙: escrito', 'Irregular: escrito'],
    ['Ha ___ la tienda. (abrir)', ['abrido', 'abrito', 'abierto', 'abriendo'], 2, '불규칙: abierto', 'Irregular: abierto'],
    ['Hemos ___ tarde. (volver)', ['volvido', 'vuelvido', 'volto', 'vuelto'], 3, '불규칙: vuelto', 'Irregular: vuelto'],
    ['He ___ mucho. (viajar)', ['viajado', 'viajido', 'viaje', 'viajando'], 0, '-ar → -ado', '-ar → -ado'],
    ['¿Has ___ calamares? (comer)', ['comado', 'comido', 'comiendo', 'como'], 1, '-er / -ir → -ido', '-er / -ir → -ido'],
    ['Han ___ mi nombre. (decir)', ['decido', 'dijo', 'dicho', 'deciado'], 2, '불규칙: dicho', 'Irregular: dicho']
  ] },
  { u: 9, key: 'saber', ko: 'saber · poder', en: 'saber · poder', q: [
    ['___ tocar la guitarra; aprendí en la escuela.', ['Sé', 'Puedo', 'Sabo', 'Sabe'], 0, '배워서 할 줄 앎 → saber (yo: sé)', 'A learned skill: saber (yo: sé)'],
    ['No ___ leer, no llevo las gafas.', ['sé', 'puedo', 'sabo', 'puede'], 1, '상황 때문에 못 함 → poder', 'Prevented by circumstances: poder'],
    ['Mi madre ___ hablar ruso.', ['puedo', 'sabes', 'sabe', 'saben'], 2, '배운 능력 → sabe', 'A learned skill: sabe'],
    ['Ahora no ___ hablar, estoy en clase.', ['sé', 'sabo', 'podo', 'puedo'], 3, '지금 상황 → puedo', 'The situation right now: puedo'],
    ['Yo no ___ cocinar; nunca he aprendido.', ['sé', 'sabo', 'puedo', 'sabe'], 0, '배운 적 없음 → no sé', 'Never learned: no sé'],
    ['Nosotros no ___ salir hoy.', ['podemos', 'puedemos', 'sabemos', 'pueden'], 0, 'nosotros → podemos', 'nosotros → podemos']
  ] }
];
