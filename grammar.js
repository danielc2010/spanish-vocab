/* 문법 (베타) — 문제 데이터. [문장, [보기], 정답 번호, 설명(한국어), 설명(영어)] */
window.GRAMMAR = [
  { key: 'art', ko: '관사 un · una · unos · unas', en: 'Articles un · una · unos · unas', q: [
    ['___ camiseta', ['un', 'una', 'unos', 'unas'], 1, 'camiseta는 여성 단수라서 una', 'camiseta is feminine singular: una'],
    ['___ vestido', ['un', 'una', 'unos', 'unas'], 0, 'vestido는 남성 단수라서 un', 'vestido is masculine singular: un'],
    ['___ zapatos', ['un', 'una', 'unos', 'unas'], 2, 'zapatos는 남성 복수라서 unos', 'zapatos is masculine plural: unos'],
    ['___ botas', ['un', 'una', 'unos', 'unas'], 3, 'botas는 여성 복수라서 unas', 'botas is feminine plural: unas'],
    ['___ abrigo', ['un', 'una', 'unos', 'unas'], 0, 'abrigo는 남성 단수라서 un', 'abrigo is masculine singular: un'],
    ['___ falda', ['un', 'una', 'unos', 'unas'], 1, 'falda는 여성 단수라서 una', 'falda is feminine singular: una']
  ] },
  { key: 'adj', ko: '형용사 성·수 일치', en: 'Adjective agreement', q: [
    ['una falda ___', ['rojo', 'roja', 'rojos', 'rojas'], 1, '여성 단수 명사 → roja', 'Feminine singular noun → roja'],
    ['unos zapatos ___', ['negro', 'negra', 'negros', 'negras'], 2, '남성 복수 명사 → negros', 'Masculine plural noun → negros'],
    ['unas botas ___', ['blanco', 'blanca', 'blancos', 'blancas'], 3, '여성 복수 명사 → blancas', 'Feminine plural noun → blancas'],
    ['unos pantalones ___', ['azul', 'azules', 'azulos', 'azulas'], 1, '자음으로 끝나면 복수는 -es → azules', 'Ends in a consonant, so add -es → azules'],
    ['una chica ___', ['alto', 'alta', 'altos', 'altas'], 1, '여성 단수 → alta', 'Feminine singular → alta'],
    ['un jersey ___', ['verde', 'verda', 'verdes', 'verdo'], 0, '-e로 끝나는 형용사는 남녀가 같음', 'Adjectives ending in -e are the same for both genders']
  ] },
  { key: 'ser', ko: 'ser 동사', en: 'The verb ser', q: [
    ['Yo ___ alto.', ['soy', 'eres', 'es', 'son'], 0, 'yo → soy', 'yo → soy'],
    ['Tú ___ muy simpática.', ['soy', 'eres', 'es', 'son'], 1, 'tú → eres', 'tú → eres'],
    ['Mi padre ___ divertido.', ['soy', 'eres', 'es', 'son'], 2, '3인칭 단수 → es', 'Third person singular → es'],
    ['Mis abuelos ___ interesantes.', ['es', 'somos', 'son', 'eres'], 2, '3인칭 복수 → son', 'Third person plural → son'],
    ['Nosotros ___ hermanos.', ['son', 'somos', 'sois', 'soy'], 1, 'nosotros → somos', 'nosotros → somos']
  ] },
  { key: 'tener', ko: 'tener · tener que', en: 'tener · tener que', q: [
    ['Yo ___ el pelo corto.', ['tengo', 'tienes', 'tiene', 'tienen'], 0, 'yo → tengo', 'yo → tengo'],
    ['Ella ___ los ojos verdes.', ['tengo', 'tienes', 'tiene', 'tienen'], 2, 'ella → tiene', 'ella → tiene'],
    ['¿Tú ___ barba?', ['tengo', 'tienes', 'tiene', 'tenemos'], 1, 'tú → tienes', 'tú → tienes'],
    ['Tengo que ___.', ['estudio', 'estudiar', 'estudias', 'estudia'], 1, 'tener que 뒤에는 동사 원형', 'Use the infinitive after tener que'],
    ['Mis padres ___ dos hijos.', ['tiene', 'tenemos', 'tienen', 'tienes'], 2, '3인칭 복수 → tienen', 'Third person plural → tienen']
  ] },
  { key: 'muy', ko: 'muy · mucho', en: 'muy · mucho', q: [
    ['Mi madre es ___ simpática.', ['muy', 'mucho', 'mucha', 'muchas'], 0, '형용사 앞에는 muy', 'Use muy before an adjective'],
    ['Yo como ___.', ['muy', 'mucho', 'mucha', 'muchos'], 1, '동사를 꾸밀 때는 mucho (변하지 않음)', 'After a verb use mucho, which does not change'],
    ['Tengo ___ camisetas.', ['muy', 'mucho', 'muchos', 'muchas'], 3, '여성 복수 명사 앞 → muchas', 'Before a feminine plural noun → muchas'],
    ['Hay ___ zapatos.', ['muy', 'muchos', 'mucha', 'muchas'], 1, '남성 복수 명사 앞 → muchos', 'Before a masculine plural noun → muchos'],
    ['Hay ___ gente.', ['muy', 'mucho', 'mucha', 'muchas'], 2, 'gente는 여성 단수 → mucha', 'gente is feminine singular → mucha'],
    ['Los vaqueros son ___ caros.', ['muy', 'mucho', 'muchos', 'muchas'], 0, '형용사 앞에는 복수여도 muy', 'Before an adjective it stays muy, even in the plural']
  ] },
  { key: 'ar', ko: '규칙 동사 -ar (hablar)', en: 'Regular -ar verbs (hablar)', q: [
    ['Yo ___ español. (hablar)', ['hablo', 'hablas', 'habla', 'hablan'], 0, 'yo → -o', 'yo → -o'],
    ['Tú ___ inglés. (hablar)', ['hablo', 'hablas', 'habla', 'habláis'], 1, 'tú → -as', 'tú → -as'],
    ['Ella ___ mucho. (hablar)', ['hablo', 'hablas', 'habla', 'hablan'], 2, 'él / ella / usted → -a', 'él / ella / usted → -a'],
    ['Nosotros ___ español. (hablar)', ['hablan', 'habláis', 'hablamos', 'hablas'], 2, 'nosotros → -amos', 'nosotros → -amos'],
    ['Vosotros ___ muy bien. (hablar)', ['hablamos', 'habláis', 'hablan', 'hablas'], 1, 'vosotros → -áis', 'vosotros → -áis'],
    ['Ellos ___ francés. (hablar)', ['habla', 'hablamos', 'habláis', 'hablan'], 3, 'ellos / ellas / ustedes → -an', 'ellos / ellas / ustedes → -an']
  ] },
  { key: 'er', ko: '규칙 동사 -er (comer)', en: 'Regular -er verbs (comer)', q: [
    ['Yo ___ una manzana. (comer)', ['como', 'comes', 'come', 'comen'], 0, 'yo → -o', 'yo → -o'],
    ['Tú ___ mucho. (comer)', ['como', 'comes', 'come', 'coméis'], 1, 'tú → -es', 'tú → -es'],
    ['Mi hermano ___ pizza. (comer)', ['como', 'comes', 'come', 'comen'], 2, 'él / ella / usted → -e', 'él / ella / usted → -e'],
    ['Nosotros ___ a las dos. (comer)', ['comen', 'coméis', 'comemos', 'comes'], 2, 'nosotros → -emos', 'nosotros → -emos'],
    ['Vosotros ___ en casa. (comer)', ['comemos', 'coméis', 'comen', 'comes'], 1, 'vosotros → -éis', 'vosotros → -éis'],
    ['Ellas ___ fruta. (comer)', ['come', 'comemos', 'coméis', 'comen'], 3, 'ellos / ellas / ustedes → -en', 'ellos / ellas / ustedes → -en']
  ] },
  { key: 'ir', ko: '규칙 동사 -ir (vivir)', en: 'Regular -ir verbs (vivir)', q: [
    ['Yo ___ en Corea. (vivir)', ['vivo', 'vives', 'vive', 'viven'], 0, 'yo → -o', 'yo → -o'],
    ['Tú ___ aquí. (vivir)', ['vivo', 'vives', 'vive', 'vivís'], 1, 'tú → -es', 'tú → -es'],
    ['Él ___ con sus abuelos. (vivir)', ['vivo', 'vives', 'vive', 'viven'], 2, 'él / ella / usted → -e', 'él / ella / usted → -e'],
    ['Nosotros ___ en Madrid. (vivir)', ['viven', 'vivís', 'vivimos', 'vives'], 2, 'nosotros → -imos', 'nosotros → -imos'],
    ['Vosotros ___ cerca. (vivir)', ['vivimos', 'vivís', 'viven', 'vives'], 1, 'vosotros → -ís', 'vosotros → -ís'],
    ['Mis padres ___ allí. (vivir)', ['vive', 'vivimos', 'vivís', 'viven'], 3, 'ellos / ellas / ustedes → -en', 'ellos / ellas / ustedes → -en']
  ] }
];
