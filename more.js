/* 기말 추가 문제. final1.js, final2.js의 같은 주제 뒤에 붙습니다. (문법 추가 문제는 more2.js)
   한 줄에 한 문제:  문장 | 답 | 설명ko | 설명en   (설명이 하나면 두 언어에 같이 씀)
   객관식:    답 자리에 '정답 / 오답 / 오답 / 오답'. 정답을 맨 앞에 쓰면 자리는 알아서 섞임
   직접 입력: 답 자리에 '정답' 또는 '정답 ; 다른 정답'
   그 과까지 배운 단어만 쓰기 (Spanish 2는 Spanish 1 단어를 모두 배웠다고 봄). 오답 보기도 마찬가지
   새 문제는 줄 끝에만 추가하기: 맞힌 문제를 순서로 기억하므로 중간에 넣으면 기록이 밀림 */
window.QLINES = text => text.trim().split('\n').map((line, n) => {
  const [ask, answer, ko, en = ko] = line.split(' | ').map(x => x.trim());
  if (!answer.includes(' / ')) return [ask, answer.split(' ; ').join('|'), ko, en];
  const [right, ...options] = answer.split(' / ');
  const at = (n * 7 + ask.length) % (options.length + 1);
  options.splice(at, 0, right);
  return [ask, options, at, ko, en];
});
(function () {
  /* ================= 문법: quiz 뒤에 붙음 ================= */
  const quiz = {
    /* ---------- Spanish 1 · 2과 ---------- */
    'g2-prep': `
Nosotros vamos ___ museo. | al / a / a la / de | a + el = al
Quiero ir ___ una exposición. | a / al / a la / de | una 앞에서는 a만 | Before una, use just a
Yo voy ___ compras. | de / a / al / con | ir de compras
Marta sale ___ sus amigas. | con / de / al / a la | 사람과 함께 → con | With people: con
Mi amigo juega ___ videojuegos. | a / al / de / a la | jugar a videojuegos
Juan juega ___ fútbol con Ana. | al / a la / de / a | jugar a + el fútbol = al
Quiero aprender ___ tocar la guitarra. | a / al / de / en | aprender a + 동사 원형 | aprender a + infinitive
Nosotros vamos ___ excursión. | de / al / con / a la | ir de excursión
Mis amigos salen ___ bailar. | a / de / al / con | salir a + 동사 원형 | salir a + infinitive
Quiero visitar ___ mis amigos. | a / al / de / en | 사람을 방문할 때 → visitar a | Visiting people: visitar a
Quiero ir ___ playa. (to the) | a la | la playa → a la
Esta noche voy ___ concierto. (to a) | a un | un concierto → a un
Practico español ___ hispanohablantes. | con / de / al / a la | 사람과 함께 → con | With people: con`,
    'g2-art': `
___ revista (a) | una | la revista → una revista
___ periódico (the) | el | periódico는 남성 | periódico is masculine
___ libros (some) | unos | 남성 복수 → unos | Masculine plural: unos
___ ciudades (the) | las | la ciudad → las ciudades
___ pijama (the) | el | 예외: el pijama | Exception: el pijama
___ sofá (a) | un | 예외: el sofá → un sofá | Exception: el sofá → un sofá
___ manos (the) | las | 예외: la mano → las manos | Exception: la mano → las manos
___ motos (some) | unas | 예외: la moto → unas motos | Exception: la moto → unas motos
___ pueblos (the) | los | 남성 복수 → los | Masculine plural: los
___ exposición (an) | una | -ción으로 끝나면 여성 | Words ending in -ción are feminine
___ curso (a) | un | 남성 단수 → un | Masculine singular: un
¿Qué palabra es femenina? | foto / idioma / clima / sistema | la foto. 나머지는 -a로 끝나도 남성 | la foto. The others are masculine even though they end in -a
¿Qué palabra es masculina? | sofá / mano / moto / serie | el sofá. 나머지는 여성 | el sofá. The others are feminine`,
    'g2-verbs': `
Yo ___ la radio en español. (escuchar) | escucho | yo → -o
Tú ___ español con nativos. (hablar) | hablas | tú, -ar → -as
Nosotros ___ fotos en el museo. (hacer) | hacemos | nosotros, -er → -emos
Mis amigos ___ un curso de teatro. (hacer) | hacen | ellos, -er → -en
Vosotros ___ tres idiomas. (hablar) | habláis | vosotros, -ar → -áis
Yo no ___ el texto. (leer) | leo | yo → -o
Ellas ___ salir de noche. (querer) | quieren | ellas → quieren (e → ie)
¿Vosotras ___ ir al teatro? (querer) | queréis | vosotras는 어간이 안 바뀜 | No stem change with vosotras
Usted ___ un mensaje. (escribir) | escribe | usted → -e
Carlos y yo ___ español. (aprender) | aprendemos | Carlos y yo = nosotros
Tú ___ el periódico. (leer) | lees | tú, -er → -es
Yo ___ un diario. (escribir) | escribo | yo → -o
Marta quiere ___ una película. | ver / ve / ves / veo | querer 뒤에는 동사 원형 | Use the infinitive after querer
Nosotros ___ visitar Perú. | queremos / quieremos / quieren / quiere | nosotros는 어간이 안 바뀜 | No stem change with nosotros`,
    'g2-why': `
Estudio español ___ mis amigos. | por / porque / por qué / que | 이유 + 명사 → por | Reason + noun: por
Quiero ir a Italia ___ aprender italiano. | para / porque / por qué / que | 목적 + 동사 원형 → para | Purpose + infinitive: para
Veo series en español ___ quiero aprender. | porque / para / por / por qué | 활용한 동사 앞 → porque | Before a conjugated verb: porque
Leo el periódico ___ practicar el español. | para / porque / por qué / que | 목적 + 동사 원형 → para | Purpose + infinitive: para
¿___ quieres ir a México? — Porque quiero hablar español. | Por qué / Porque / Para / Por | 질문은 두 단어: por qué | The question is two words: por qué
— ¿Por qué estudias ruso? — ___ quiero vivir en Rusia. | Porque / Por qué / Para / Por | 대답은 한 단어: porque | The answer is one word: porque
Hago un intercambio ___ hablar con nativos. | para / porque / por qué / que | 목적 + 동사 원형 → para | Purpose + infinitive: para
Quiero visitar Barcelona ___ el arte. | por / porque / por qué / que | 이유 + 명사 → por | Reason + noun: por
Estudio chino ___ quiero vivir en China. | porque / por / para / por qué | 활용한 동사 앞 → porque | Before a conjugated verb: porque
Quiero vivir en Sevilla ___ la música. | por / porque / por qué / que | 이유 + 명사 → por | Reason + noun: por
Escucho pódcast ___ aprender español. (in order to) | para | 목적 + 동사 원형 → para | Purpose + infinitive: para
No salgo ___ tengo que estudiar. (because) | porque | 활용한 동사 앞 → porque | Before a conjugated verb: porque`,

    /* ---------- Spanish 1 · 3과 ---------- */
    'g3-be': `
En la ciudad ___ un museo. | hay / está / es / son | un museo: 존재 → hay | un museo exists: hay
Las playas ___ en el sur. | están / son / hay / está | 복수의 위치 → están | Plural location: están
¿Dónde ___ la cordillera? | está / hay / es / están | 위치 → está | Location: está
Cuba ___ una isla. | es / está / hay / son | 무엇인지 → es | What it is: es
En el bosque ___ tres lagos. | hay / están / son / es | 숫자 + 명사: 존재 → hay | A number of things exist: hay
Los ríos ___ fríos. | son / están / hay / es | 복수의 특징 → son | Plural description: son
La capital ___ en el norte de la isla. | está / es / hay / son | 위치 → está | Location: está
El español ___ la lengua oficial. | es / está / hay / son | 무엇인지 → es | What it is: es
En la isla no ___ desiertos. | hay / están / son / está | 존재하지 않음 → no hay | They don't exist: no hay
La isla ___ tropical. | es / está / hay / son | 특징 → es | What it is like: es
¿Vosotros ___ en la montaña? (estar) | estáis | vosotros → estáis
Tú ___ en el sur. (estar) | estás | tú → estás
En la isla ___. | hay un volcán / hay el volcán / está un volcán / hay los volcanes | hay 뒤에는 el, la, los, las가 오지 않음 | el, la, los, las never follow hay`,
    'g3-muy': `
La montaña es ___ alta. | muy / mucho / mucha / muchas | 형용사 앞 → muy | Before an adjective: muy
En invierno nieva ___. | mucho / muy / mucha / muchos | 동사 뒤 → mucho | After a verb: mucho
En Brasil hay ___ selvas. | muchas / muchos / mucha / muy | 여성 복수 → muchas | Feminine plural: muchas
El clima es ___ húmedo. | muy / mucho / muchos / mucha | 형용사 앞 → muy | Before an adjective: muy
En invierno hace ___ frío. | mucho / muy / mucha / muchos | hace 뒤의 frío는 명사 → mucho | After hace, frío is a noun: mucho
En el norte hay ___ ríos. | muchos / muchas / mucho / muy | 남성 복수 → muchos | Masculine plural: muchos
En esta ciudad hay ___ vida nocturna. | mucha / mucho / muchas / muy | vida는 여성 단수 → mucha | vida is feminine singular: mucha
Los lagos son ___ fríos. | muy / muchos / mucho / muchas | 형용사 앞 → muy (안 바뀜) | Before an adjective: muy (never changes)
Mis amigos estudian ___. | mucho / muy / muchos / muchas | 동사 뒤 → mucho | After a verb: mucho
En la costa hay ___ nubes. (many) | muchas | nubes는 여성 복수 | nubes is feminine plural
En la costa hace ___ viento. (a lot of) | mucho | viento는 남성 단수 | viento is masculine singular
El desierto es ___ seco. (very) | muy | 형용사 앞 → muy | Before an adjective: muy`,
    'g3-sup': `
Es ___ del sur. (the warmest city) | la ciudad más cálida | la + ciudad + más + cálida
Es ___ de África. (the driest desert) | el desierto más seco | el + desierto + más + seco
Son ___ de la costa. (the coldest beaches) | las playas más frías | 여성 복수 → las … frías | Feminine plural: las … frías
Es ___ de Europa. (the coldest mountain) | la montaña más fría | la + montaña + más + fría
Son ___ del este. (the driest forests) | los bosques más secos | 남성 복수 → los … secos | Masculine plural: los … secos
Es el lago más frío ___ norte. | del / de / en el / de la | de + el norte = del
Son las islas más tropicales ___ Pacífico. | del / de / en / de la | de + el Pacífico = del
Es ___ volcán más turístico de Chile. | el / la / los / las | volcán은 남성 단수 | volcán is masculine singular
Es la costa ___ seca de América. | más / muy / mucho / mucha | 최상급 → más | Superlative: más
the most important product in Chile = ___ | el producto más importante de Chile / el más producto importante de Chile / el producto más importante en Chile / el producto muy importante de Chile | 관사 + 명사 + más + 형용사 + de | article + noun + más + adjective + de
Son los pueblos más históricos ___ la península. | de / del / en / a | 최상급 뒤에는 de | Use de after a superlative
Son ___ cataratas más turísticas de América. | las / los / la / el | 여성 복수 → las | Feminine plural: las`,
    'g3-ask': `
¿___ es la moneda de Japón? — El yen. | Cuál / Qué / Cómo / Dónde | 하나를 고르는 답 → cuál | One answer: cuál
¿___ lenguas hablas? — Inglés y coreano. | Qué / Cuál / Cómo / Dónde | qué + 명사 | qué + noun
¿___ está Bolivia? — En América del Sur. | Dónde / Qué / Cuál / Cómo | 장소 → dónde | Location: dónde
¿___ pueblos hay en la isla? — Diez. | Cuántos / Cuántas / Cuáles / Cuánto | pueblos: 남성 복수 → cuántos | pueblos, masculine plural: cuántos
¿___ montañas hay en la isla? — Dos. | Cuántas / Cuántos / Cuál / Cómo | montañas는 여성 → cuántas | montañas is feminine: cuántas
¿___ son las playas? — Son muy cálidas. | Cómo / Cuáles / Qué / Cuántas | 어떤지 → cómo | Description: cómo
¿___ son las lenguas oficiales de Paraguay? — El español y el guaraní. | Cuáles / Cuál / Qué / Cómo | 답이 여럿 → cuáles | Several answers: cuáles
¿___ es un volcán? — Es una montaña. | Qué / Cuál / Cómo / Dónde | 정의 → qué | Definition: qué
¿___ es la capital de Chile? — Santiago. | Cuál / Qué / Cómo / Cuáles | 하나를 고르는 답 → cuál | One answer: cuál
¿___ islas hay? — Siete. | cuántas | islas는 여성 복수 → cuántas | islas is feminine plural: cuántas
¿___ está el océano Índico? — Al este de África. | dónde | 장소 → dónde | Location: dónde
¿___ es el clima de tu ciudad? — Es templado. | cómo | 어떤지 → cómo | Description: cómo`,

    /* ---------- Spanish 1 · 4과 ---------- */
    'g4-price': `
¿Cuánto ___ las botas? (costar) | cuestan | 복수 → cuestan | Plural: cuestan
¿Cuánto ___ esta chaqueta? (costar) | cuesta | 단수 → cuesta | Singular: cuesta
110 € = ___ euros | ciento diez | 101~199는 ciento | 101 to 199 use ciento
200 faldas = ___ faldas | doscientas | faldas는 여성 → doscientas | faldas is feminine: doscientas
375 € = ___ euros | trescientos setenta y cinco | 십과 일 사이에 y | Put y between tens and units
468 € = ___ euros | cuatrocientos sesenta y ocho | 십과 일 사이에 y | Put y between tens and units
500 camisetas = ___ camisetas | quinientas | camisetas는 여성 → quinientas | camisetas is feminine: quinientas
832 € = ___ euros | ochocientos treinta y dos | 십과 일 사이에 y | Put y between tens and units
990 € = ___ euros | novecientos noventa | 불규칙: novecientos | Irregular: novecientos
1 250 € = ___ euros | mil doscientos cincuenta | mil 앞에 un을 쓰지 않음 | No un before mil
2 000 € = ___ euros | dos mil | mil은 복수형이 없음 | mil has no plural here
700 € = ___ euros | setecientos / sietecientos / setenta / sietecientas | 불규칙: setecientos | Irregular: setecientos
100 000 € = ___ mil euros | cien / ciento / un cien / cientos | mil 앞에서도 cien | Before mil, use cien`,
    'g4-color': `
una camisa ___ (white) | blanca | 여성 단수 → blanca | Feminine singular: blanca
unos vaqueros ___ (blue) | azules | 자음 + es → azules | Consonant + es: azules
unas botas ___ (brown) | marrones | 복수에는 악센트가 없음 | The plural has no accent
un gorro ___ (green) | verde | 단수 → verde | Singular: verde
unas gafas ___ (black) | negras | 여성 복수 → negras | Feminine plural: negras
una falda ___ (pink) | rosa | rosa는 성에 따라 안 바뀜 | rosa does not change for gender
unos bolsos ___ (red) | rojos | 남성 복수 → rojos | Masculine plural: rojos
the yellow skirt = ___ | la falda amarilla | 명사 뒤에 색 | The color goes after the noun
the white shoes = ___ | los zapatos blancos | 남성 복수 → blancos | Masculine plural: blancos
the gray coat = ___ | el abrigo gris | 명사 뒤에 색 | The color goes after the noun
unos cinturones ___ | grises / gris / grisos / grisas | 자음 + es → grises | Consonant + es: grises
una pulsera ___ | amarilla / amarillo / amarillas / amarillos | 여성 단수 → amarilla | Feminine singular: amarilla
the red T-shirt = ___ | la camiseta roja / la roja camiseta / la camiseta rojo / el camiseta roja | 명사 + 색, 성을 맞춤 | Noun + color, matching gender`,
    'g4-this': `
___ botas son elegantes. | Estas / Estos / Esta / Esto | 여성 복수 → estas | Feminine plural: estas
___ cinturón es barato. | Este / Esta / Esto / Estos | 남성 단수 → este | Masculine singular: este
___ zapatos son modernos. | Estos / Estas / Este / Esto | 남성 복수 → estos | Masculine plural: estos
Yo prefiero ___ pulsera. | esta / este / esto / estas | 여성 단수 → esta | Feminine singular: esta
¿Cuánto cuesta ___ bolso? | este / esto / esta / estos | 남성 단수 → este | Masculine singular: este
¿Cuánto cuestan ___ pantalones? | estos / estas / este / esto | 남성 복수 → estos | Masculine plural: estos
¿La camisa? Prefiero ___. | esta / este / esto / estas | camisa는 여성 단수 → esta | camisa is feminine singular: esta
___ sandalias son blancas. (these) | estas | 여성 복수 → estas | Feminine plural: estas
Prefiero ___ bufanda. (this) | esta | 여성 단수 → esta | Feminine singular: esta
¿El jersey? Prefiero ___. (this one) | este | 남성 단수 → este | Masculine singular: este
¿Los vaqueros? Prefiero ___. (these) | estos | 남성 복수 → estos | Masculine plural: estos
¿Qué es ___? (this, unknown thing) | esto | 모르는 것 → esto | Something unknown: esto`,
    'g4-pick': `
¿___ color prefieres? — El verde. | Qué / Cuáles / Cómo / Cuánto | 명사 앞 → qué | Before a noun: qué
¿___ zapatillas prefieres? — Las blancas. | Qué / Cuál / Cuánto / Cómo | 명사 앞 → qué | Before a noun: qué
Tengo dos abrigos. ¿___ prefieres? — El gris. | Cuál / Qué / Cuáles / Cuánto | 하나 고르기 → cuál | Choosing one: cuál
Hay muchas gafas. ¿___ prefieres? — Las negras y las azules. | Cuáles / Cuál / Qué / Cuántas | 여럿 고르기 → cuáles | Choosing several: cuáles
¿Qué camiseta quieres? — ___ de manga corta. | La / El / Las / Los | la camiseta → la de manga corta
¿Qué vaqueros prefieres? — ___ negros. | Los / Las / El / Lo | los vaqueros → los negros
Prefiero el vestido azul. → Prefiero ___. | el azul | 관사 + 색 | Article + color
Prefiero la falda verde. → Prefiero ___. | la verde | 관사 + 색 | Article + color
Prefiero los zapatos clásicos. → Prefiero ___. | los clásicos | 관사 + 형용사 | Article + adjective
Prefiero la camiseta de rayas. → Prefiero ___. | la de rayas | 관사 + de + 특징 | Article + de + feature
Prefiero las camisas de manga larga. → Prefiero ___. | las de manga larga | 관사 + de + 특징 | Article + de + feature
Prefiero el jersey de cuadros. → Prefiero ___. | el de cuadros | 관사 + de + 특징 | Article + de + feature`,
    'g4-verbs': `
Tú ___ que comprar un abrigo. (tener) | tienes | tú → tienes
Nosotros ___ que estudiar. (tener) | tenemos | nosotros → tenemos
Ellos ___ que ir al mercado. (tener) | tienen | ellos → tienen
Yo ___ las botas marrones. (preferir) | prefiero | yo → prefiero
Mis amigos ___ viajar en verano. (preferir) | prefieren | ellos → prefieren
¿Vosotros ___ el azul? (preferir) | preferís | vosotros는 어간이 안 바뀜 | No stem change with vosotros
Yo ___ a un hotel. (ir) | voy | yo → voy
Tú ___ a la playa. (ir) | vas | tú → vas
Vosotros ___ al gimnasio. (ir) | vais | vosotros → vais
Marta ___ de viaje. (ir) | va | ella → va
Tengo que ___ a la universidad. | ir / voy / va / vas | tener que + 동사 원형 | tener que + infinitive
Tienes ___ comprar un gorro. | que / de / a / para | tener que + 동사 원형 | tener que + infinitive
Nosotros vamos ___ gimnasio. | al / a la / de / a | el gimnasio: a + el = al
Vamos ___ tienda de zapatos. | a una / al / de / a un | tienda는 여성 → a una | tienda is feminine: a una`,
    'g4-shop': `
— ___ — Quería una falda. | ¿Qué desea? / ¿Algo más? / ¿Cuánto cuesta? / Aquí tiene. | 점원의 첫 질문 → ¿Qué desea? | The clerk's first question: ¿Qué desea?
— ___ — Cuarenta euros. | ¿Cuánto cuesta? / ¿Qué desea? / ¿Algo más? / ¿De qué color es? | 가격 묻기 → ¿Cuánto cuesta? | Asking the price: ¿Cuánto cuesta?
— Me llevo el gorro. — ___ — No, gracias. | ¿Algo más? / Aquí tiene. / ¿Cuánto cuesta? / Es muy caro. | 더 필요한 것 → ¿Algo más? | Anything else: ¿Algo más?
Buenos días. ___ un cinturón negro. | Quería / Quieres / Llevas / Cuesta | 공손한 부탁 → Quería | Polite request: Quería
Es muy informal. ¿Tiene algo más ___? | elegante / informal / feo / barata | informal의 반대 → elegante | The opposite of informal: elegante
¿De qué color ___ la bufanda? — Es gris. | es / son / está / hay | 단수 → es | Singular: es
En invierno mi profesora ___ bufanda. | lleva / llevas / llevo / llevan | ella → lleva
I'm wearing jeans. = ___ | Llevo vaqueros. / Me llevo unos vaqueros. / Quería unos vaqueros. / ¿Tiene vaqueros? | 입고 있다 → llevar | To wear: llevar
Yo ___ unas zapatillas blancas. (llevar) | llevo | yo → llevo
Nosotros ___ camisetas azules. (llevar) | llevamos | nosotros → llevamos
¿Tú ___ gafas? (llevar) | llevas | tú → llevas
¿Vosotros ___ abrigo? (llevar) | lleváis | vosotros → lleváis
Es bonita y barata. ___ esta falda. (I'll take) | me llevo | 사기로 정할 때 → Me llevo | Deciding to buy: Me llevo`,

    /* ---------- Spanish 2 · 2과 ---------- */
    'b2-pret': `
Yo ___ en Busan. (nacer) | nací | yo, -er → -í
Nosotros ___ un verano en Londres. (pasar) | pasamos | nosotros, -ar → -amos
Mis padres ___ de ciudad en 2019. (cambiar) | cambiaron | ellos, -ar → -aron
El actor ___ un premio. (recibir) | recibió | él, -ir → -ió
Vosotros ___ una canción. (escribir) | escribisteis | vosotros, -ir → -isteis
¿Tú ___ a mucha gente en el concierto? (conocer) | conociste | tú, -er → -iste
Ella ___ en casa todo el día. (estar) | estuvo | estar → estuv-
¿Tú ___ en Perú el verano pasado? (estar) | estuviste | estar → estuv-
Ellos ___ a Cuba en enero. (ir) | fueron | ir → fueron
Mi abuelo ___ director de cine. (ser) | fue | ser → fue
El lunes yo ___ al tenis. (jugar) | jugué | -gar → -gué
Yo ___ trabajo en 2020. (buscar) | busqué | -car → -qué
Ayer Ana ___ su trabajo. | dejó / deja / dejé / dejaron | ella, -ar → -ó
¿___ en Argentina? — Sí, estuve en 2022. | Has estado / Estuvo / Estás / Fuiste | 경험을 물을 때 → ¿Has estado…? | Ask about experience with ¿Has estado…?`,
    'b2-fue': `
Mis amigos ___ en la playa todo el día. | estuvieron / fueron / hicieron / tuvieron | 장소에 있었음 → estuvieron | Being in a place: estuvieron
Buñuel ___ un director español. | fue / estuvo / tuvo / hizo | 누구였는지 → ser → fue | Who he was: ser → fue
El lunes nosotros ___ al teatro. | fuimos / estuvimos / fueron / hicimos | 목적지 → ir → fuimos | A destination: ir → fuimos
La semana pasada Luis ___ en Sevilla. | estuvo / fue / hizo / hubo | 장소 → estar → estuvo | Location: estar → estuvo
¿Cuándo ___ tú a Roma? | fuiste / estuviste / fue / fuisteis | tú + ir → fuiste
En 2018 empecé ___ estudiar música. | a / de / en / por | empezar a + 동사 원형 | empezar a + infinitive
María empezó ___ en un banco. | a trabajar / trabajar / de trabajar / trabaja | empezar a + 동사 원형 | empezar a + infinitive
Mis amigos ___ a Madrid en tren. (ir) | fueron | ir → fueron
Ella ___ la primera presidenta. (ser) | fue | ser → fue
Yo ___ en casa toda la tarde. (estar) | estuve | estar → estuve
A las once Pablo ___ del concierto. (left) | se fue | 떠나다 → irse → se fue | To leave: irse → se fue
La película era aburrida y nosotros ___ del cine. (left) | nos fuimos | irse → nos fuimos`,
    'b2-irr': `
Anoche yo ___ la cama. (hacer) | hice | hacer → hic-
Nosotros ___ en autobús. (venir) | vinimos | venir → vin-
Ellos no ___ dormir. (poder) | pudieron | poder → pud-
La actriz ___ un premio en 2012. (obtener) | obtuvo | obtener → obtuv-
¿Vosotros ___ los nombres? (decir) | dijisteis | decir → dij-
Tú ___ mucho éxito. (tener) | tuviste | tener → tuv-
Mi madre ___ los platos en la mesa. (poner) | puso | poner → pus-
Ellos ___ mi nombre ayer. (saber) | supieron | saber → sup-
Los chicos no ___ salir. (querer) | quisieron | querer → quis-
Ayer ___ dos conciertos. | hubo / hubieron / hay / fueron | 복수여도 hubo | Always hubo, even with a plural
¿Qué ___ tú ayer? | hiciste / hizo / hice / haciste | tú → hiciste
Mis padres me ___ que no. | dijeron / dijieron / decieron / dicieron | dijeron (i 없음) | dijeron (no i)
Pablo ___ a mi casa el domingo. | vino / venió / vine / vinió | él → vino (악센트 없음) | él → vino (no accent)`,
    'b2-when': `
Mi abuelo murió ___ cinco años. (ago) | hace | …전에 → hace + 시간 | …ago: hace + time
El verano ___ fuimos a Cuba. (last) | pasado | verano는 남성 → pasado | verano is masculine: pasado
Las dos semanas ___ estuve en México. (last) | pasadas | 여성 복수 → pasadas | Feminine plural: pasadas
Nací ___ 12 de julio. | el / en / a / hace | 날짜 앞 → el | Before a date: el
Nos mudamos ___ marzo. | en / el / a / hace | 달 앞 → en | Before a month: en
Se casaron ___ primavera. | en / el / hace / a | 계절 앞 → en | Before a season: en
La película se estrenó ___ viernes. | el / en / a / hace | 요일 앞 → el | Before a day: el
Dejé el trabajo ___ un mes. | hace / desde / durante / el | …전에 → hace | …ago: hace
Me mudé en mayo y al mes ___ encontré trabajo. (next) | siguiente | 그다음 → siguiente | Next: siguiente
Se conocieron en 2010. Un año más ___ se casaron. (later) | tarde | …뒤에 → más tarde | …later: más tarde
Ganó una medalla ___ 2016. | en / el / hace / a | 해 앞 → en | Before a year: en
La película salió en 2001. Dos años ___ ganó un premio. | después / hace / siguiente / pasado | …뒤에 → después | …later: después`,
    'b2-long': `
Estuvieron casados ___ veinte años, pero se divorciaron. | durante / desde / hasta / desde hace | 끝난 기간 → durante | Finished period: durante
Vive en Madrid ___ 2019. | desde / desde hace / hace / durante | 시작점 → desde | Starting point: desde
Toco la guitarra ___ mucho tiempo. (for … now) | desde hace | 지금까지의 기간 → desde hace | Time up to now: desde hace
Somos amigos ___ la escuela. | desde / desde hace / hace / durante | 시작점 → desde | Starting point: desde
Te esperé ___ las once. (until) | hasta | 끝점 → hasta | End point: hasta
El curso fue de enero ___ junio. | a / en / desde / por | de … a …
Estudió en Boston ___ 2010 a 2014. | de / durante / hace / hasta | de … a …
Vivió en París desde 1990 ___ 1995. | hasta / hace / durante / desde | desde … hasta …
Se casaron ___ diez años. | hace / desde / hasta / desde hace | 10년 전에 결혼함 → hace | They married ten years ago: hace
¿___ cuándo estudias español? — Desde septiembre. | Desde / Hasta / Durante / Hace | 시작점을 물음 → desde cuándo | Asking the starting point: desde cuándo
No bailo ___ tres años. | desde hace / desde / hasta / de | 지금까지의 기간 → desde hace | Time up to now: desde hace
Trabajé en el cine ___ diez años. Ahora soy profesor. (for) | durante | 끝난 기간 → durante | Finished period: durante`,

    /* ---------- Spanish 2 · 3과 ---------- */
    'b3-desc': `
Mi hermana ___ los ojos claros. | tiene / es / está / mide | 눈 → tiene | Eyes: tiene
Mi padre ___ gafas. | lleva / es / está / pesa | 안경 → lleva | Glasses: lleva
Luis ___ 80 kilos. | pesa / mide / tiene / es | 몸무게 → pesa | Weight: pesa
Mi hermana ___ casada. | está / tiene / lleva / mide | 결혼 여부 → está | Marital status: está
¿Cuánto ___ tú? — 1,75 m. | mides / pesas / llevas / eres | 키 → medir | Height: medir
Ana y Eva ___ pelirrojas. | son / tienen / llevan / miden | 특징 → son | What they are like: son
Mis hermanos son ___. (moreno) | morenos | 남성 복수 → morenos | Masculine plural: morenos
Mi amiga está ___. (soltero) | soltera | 여성 단수 → soltera | Feminine singular: soltera
Mi madre tiene el pelo ___. (corto) | corto | el pelo에 맞춤 → corto | It matches el pelo: corto
Pedro tiene los ojos ___. (oscuro) | oscuros | 복수 → oscuros | Plural: oscuros
Mis abuelas son ___. (bajo) | bajas | 여성 복수 → bajas | Feminine plural: bajas
Mi abuelo tiene la barba ___. (largo) | larga | la barba에 맞춤 → larga | It matches la barba: larga`,
    'b3-dem': `
¿Quién es ___ mujer de ahí? | esa | ahí + 여성 단수 → esa | ahí + feminine singular: esa
___ chicas de aquí son mis hermanas. | estas | aquí + 여성 복수 → estas | aquí + feminine plural: estas
___ chico de allí es mi hermano. | aquel | allí + 남성 단수 → aquel | allí + masculine singular: aquel
¿Quiénes son ___ hombres de ahí? | esos | ahí + 남성 복수 → esos | ahí + masculine plural: esos
___ chicos de aquí son mis hijos. | estos | aquí + 남성 복수 → estos | aquí + masculine plural: estos
___ mujer de allí es mi madre. | aquella | allí + 여성 단수 → aquella | allí + feminine singular: aquella
___ mujeres de ahí son actrices. | esas | ahí + 여성 복수 → esas | ahí + feminine plural: esas
___ hombres de allí son mis profesores. | aquellos | allí + 남성 복수 → aquellos | allí + masculine plural: aquellos
¿Quién es ___ de aquí? — Es mi hija. | esta / este / esa / aquella | aquí + 여성 단수 → esta | aquí + feminine singular: esta
¿Quién es ___ de ahí? — Es mi marido. | ese / esa / este / aquel | ahí + 남성 단수 → ese | ahí + masculine singular: ese
¿Quiénes son ___ de allí? — Son mis hijas. | aquellas / aquellos / esas / estas | allí + 여성 복수 → aquellas | allí + feminine plural: aquellas
¿Qué palabra va con «allí»? | aquel / este / ese / esto | allí → aquel`,
    'b3-who': `
El ___ bigote es mi padre. | del / de / que / de la | de + el bigote = del
La ___ lleva el vestido rojo es Ana. | que / de / del / de la | 동사 앞 → que | Before a verb: que
Los ___ la camisa azul son mis amigos. | de / del / que / de los | 명사 앞 → de | Before a noun: de
Las ___ cantan son mis hermanas. | que / de / del / de las | 동사 앞 → que | Before a verb: que
¿Quién es tu hermano? — ___ está al lado de Eva. | El que / El de / El / La que | 남성 단수 + 동사 → el que | Masculine singular + verb: el que
¿Quiénes son tus hermanas? — ___ las gafas de sol. | Las de / Las que / Los de / Las | 여성 복수 + 명사 → las de | Feminine plural + noun: las de
¿Quién es tu profesora? — ___ del vestido negro. | La / El / Las / La que | la profesora → la del vestido negro
the bald one (a man) = ___ | el calvo | 관사 + 형용사 | Article + adjective
the red-haired one (a woman) = ___ | la pelirroja | 관사 + 형용사 | Article + adjective
the dark-haired ones (women) = ___ | las morenas | 여성 복수 → las morenas | Feminine plural: las morenas
the one with the glasses (a woman) = ___ | la de las gafas | la + de + las gafas
the one who is singing (a man) = ___ | el que canta ; el que está cantando | el que + 동사 | el que + verb`,
    'b3-poss': `
Es un amigo ___. (of mine) | mío | 남성 단수 → mío | Masculine singular: mío
Son unas compañeras ___. (of mine) | mías | 여성 복수 → mías | Feminine plural: mías
Es una amiga ___. (of yours, tú) | tuya | 여성 단수 → tuya | Feminine singular: tuya
Son unos compañeros ___. (of yours, tú) | tuyos | 남성 복수 → tuyos | Masculine plural: tuyos
Son unos amigos ___. (of his) | suyos | 남성 복수 → suyos | Masculine plural: suyos
Es una profesora ___. (of ours) | nuestra | 여성 단수 → nuestra | Feminine singular: nuestra
Son unas amigas ___. (of yours, vosotros) | vuestras | 여성 복수 → vuestras | Feminine plural: vuestras
Es un compañero ___. (of theirs) | suyo | 남성 단수 → suyo | Masculine singular: suyo
Son ___ abuelos. | mis / míos / mías / mi | 명사 앞, 복수 → mis | Before a plural noun: mis
Marta dice: «Es un amigo ___». | mío / mía / mi / míos | 주인이 아니라 amigo에 맞춤 | Match amigo, not the owner
Es nuestra amiga. = Es una amiga ___. | nuestra / nuestro / nuestras / nosotras | amiga에 맞춤 → nuestra | It matches amiga: nuestra
¿Es ___ hermana? | tu / tuya / tuyo / tus | 명사 앞 → tu | Before the noun: tu`,
    'b3-alike': `
Tú ___ a tu madre. (parecerse) | te pareces | tú → te pareces
Mi hermano ___ a mi abuelo. (parecerse) | se parece | él → se parece
Vosotros ___ mucho. (parecerse) | os parecéis | vosotros → os parecéis
Ellas ___ mucho. (parecerse) | se parecen | ellas → se parecen
Yo ___ mal con mi compañero. (llevarse) | me llevo | yo → me llevo
Nosotros ___ muy bien. (llevarse) | nos llevamos | nosotros → nos llevamos
Elena ___ bien con sus padres. (llevarse) | se lleva | ella → se lleva
Me llevo bien ___ mis abuelos. | con / a / en / de | llevarse bien con
Mi madre y yo nos parecemos ___ los ojos. | en / a / con / como | 특징 앞 → en | Before a feature: en
¿___ quién te pareces? — A mi abuela. | A / Con / En / De | parecerse a + 사람 | parecerse a + person
Mi hermano y yo tenemos el ___ pelo. (same) | mismo | pelo는 남성 → mismo | pelo is masculine: mismo
Las hermanas tienen la cara ___. (similar) | parecida | cara는 여성 → parecida | cara is feminine: parecida
Soy ___ mi padre: alto y moreno. | como / que / parecido / igual | ~같다 → ser como | To be like: ser como`,
    'b3-caer': `
Tu hermano me ___ muy bien. (caer) | cae | 한 명 → cae | One person: cae
Sus amigos nos ___ mal. (caer) | caen | 여럿 → caen | Several people: caen
¿Cómo te ___ la nueva profesora? (caer) | cae | 한 명 → cae | One person: cae
¿Qué te ___ mis amigos? (parecer) | parecen | 여럿 → parecen | Several people: parecen
El profesor nos ___ muy serio. (parecer) | parece | 한 명 → parece | One person: parece
A mí ___ cae bien Elena. | me / te / se / le | a mí → me
A ti ___ caen mal mis amigos. | te / me / tú / se | a ti → te
A vosotros ___ cae bien Lucas. | os / nos / les / se | a vosotros → os
A Juan ___ caen fatal los músicos. | le / les / se / lo | a Juan → le
A mis padres ___ parece simpática mi novia. | les / le / los / se | a mis padres → les
I don't like Pablo. (as a person) = ___ | Pablo me cae mal / Me parezco a Pablo / Pablo me lleva mal / Yo caigo mal a Pablo | 내 의견 → me cae mal | My opinion: me cae mal
I look like Pablo. = ___ | Me parezco a Pablo / Me parece Pablo / Pablo me cae bien / Me llevo a Pablo | 닮다 → parecerse a | To look like: parecerse a`,

    /* ---------- Spanish 2 · 4과 ---------- */
    'b4-where': `
El cojín está ___ la silla. (behind) | detrás de | behind → detrás de | behind: detrás de
La mesa está ___ la estantería. (in front of) | delante de | in front of → delante de | in front of: delante de
La lámpara está ___ sofá. (to the right of) | a la derecha del | a la derecha de + el = del
La silla está ___ la cama. (to the left of) | a la izquierda de | to the left of → a la izquierda de | to the left of: a la izquierda de
Las sillas están ___ la mesa. (around) | alrededor de | around → alrededor de | around: alrededor de
La caja está ___ sofá. (under) | debajo del | debajo de + el = debajo del
Los cojines están ___ sofá. (on top of) | encima del | encima de + el = encima del
La mesa está ___ salón. (in the middle of) | en el centro del | en el centro de + el = del
La mesilla está ___ la cama y el armario. (between) | entre | 둘 사이 → entre … y … | Between two things: entre … y …
La ducha está detrás ___ bañera. | de la / del / de / a la | la bañera → de la
La nevera está delante ___ horno. | del / de la / de / al | de + el horno = del
¿Está encima de la cama? — No, está ___. | debajo / debajo de / debajo del / encima de | 뒤에 명사가 없으면 de도 뺌 | With no noun after it, drop de too
Las cajas están ___ la mesa y la silla. | entre / encima / alrededor / debajo | 둘 사이 → entre … y … | Between two things: entre … y …`,
    'b4-like': `
Me ___ esta cocina. (encantar) | encanta | 하나 → encanta | One thing: encanta
¿Te ___ las terrazas? (gustar) | gustan | 여럿 → gustan | Several things: gustan
A mis padres les ___ el chalé. (gustar) | gusta | 하나 → gusta | One thing: gusta
Nos ___ las casas luminosas. (encantar) | encantan | 여럿 → encantan | Several things: encantan
A mí no me ___ hacer la cama. (gustar) | gusta | 동사 원형 → gusta | Infinitive: gusta
¿Tú ___ el campo o la ciudad? (preferir) | prefieres | tú → prefieres
Nosotros ___ un piso en el centro. (preferir) | preferimos | nosotros는 어간이 안 바뀜 | No stem change with nosotros
Ella ___ la cama de hierro. (preferir) | prefiere | ella → prefiere
A Sara ___ encantan los espejos. | le / les / se / la | a Sara → le
A mis abuelos ___ gusta vivir en la costa. | les / le / se / los | a mis abuelos → les
Me ___ cocinar y leer en casa. | gusta / gustan / gusto / gustas | 동사 원형이 여럿이어도 gusta | Always gusta with infinitives
¿Vosotros ___ un ático o un estudio? | preferís / prefierís / preferéis / prefieren | vosotros → preferís`,
    'b4-mine': `
Mi sofá es azul. ¿Y ___? (yours, tú) | el tuyo | sofá는 남성 → el tuyo | sofá is masculine: el tuyo
Tus sillas son de madera. ___ son de plástico. (mine) | las mías | 여성 복수 → las mías | Feminine plural: las mías
Mi cocina es pequeña. ___ es grande. (yours, vosotros) | la vuestra | cocina는 여성 → la vuestra | cocina is feminine: la vuestra
Vuestro piso es caro. ___ es barato. (ours) | el nuestro | piso는 남성 → el nuestro | piso is masculine: el nuestro
Mis compañeros son tranquilos. ¿Y ___? (yours, tú) | los tuyos | 남성 복수 → los tuyos | Masculine plural: los tuyos
Nuestras habitaciones son grandes. ___ son pequeñas. (theirs) | las suyas | 여성 복수 → las suyas | Feminine plural: las suyas
Tu lámpara es de metal y ___ es de papel. (mine) | la mía | lámpara는 여성 → la mía | lámpara is feminine: la mía
Nuestro garaje es grande. ___ es pequeño. (his) | el suyo | garaje는 남성 → el suyo | garaje is masculine: el suyo
Mi casa tiene piscina, pero ___ no. | la de Luis / el de Luis / la Luis / las de Luis | casa는 여성 단수 → la de Luis | casa is feminine singular: la de Luis
Tus sillones son modernos y ___ son antiguos. | los míos / las mías / el mío / míos | 남성 복수 → los míos | Masculine plural: los míos
Esta terraza es más grande que ___. | la nuestra / el nuestro / nuestra / las nuestras | terraza는 여성 단수 → la nuestra | terraza is feminine singular: la nuestra
Mis cojines son de tela y ___ son de piel. | los de Eva / las de Eva / el de Eva / los Eva | 남성 복수 → los de Eva | Masculine plural: los de Eva`,
    'b4-more': `
Tu piso es ___ luminoso que el mío. (less) | menos | less → menos | less: menos
Aquí hay ___ gente que en el campo. (more) | más | more → más | more: más
Este barrio es ___ que el otro. (better) | mejor | better → mejor | better: mejor
Estas sillas son ___ que esas. (better) | mejores | 복수 → mejores | Plural: mejores
Este piso es ___ que el otro. (worse) | peor | worse → peor | worse: peor
Leo tiene dos baños y yo, uno. Leo tiene ___ baños que yo. | más | 2 > 1 → más | 2 > 1: más
Yo tengo tres sillas y tú, seis. Yo tengo ___ sillas que tú. | menos | 3 < 6 → menos | 3 < 6: menos
Ana duerme nueve horas y yo, siete. Yo duermo ___ Ana. | menos que / más que / menos de / tanto como | 7 < 9 → menos que | 7 < 9: menos que
Las casas son más caras ___ los pisos. | que / como / de / tan | más … que
Este sofá es ___ que el mío. | mejor / más bueno / más mejor / bueno | más bueno가 아니라 mejor | mejor, not más bueno
El ático cuesta 900 € y el estudio, 500 €. El estudio es ___ que el ático. | más barato / más caro / menos barato / igual de caro | 500 < 900 → más barato | 500 < 900: más barato
Mi habitación es menos ruidosa ___ la tuya. | que / como / de / tan | menos … que`,
    'b4-same': `
Mi casa es ___ grande como la tuya. | tan | 형용사 앞 → tan | Before an adjective: tan
Tengo ___ sillas como tú. | tantas | 여성 복수 → tantas | Feminine plural: tantas
Tu piso tiene ___ espacio como el mío. | tanto | espacio는 남성 단수 → tanto | espacio is masculine singular: tanto
Ella tiene ___ cojines como yo. | tantos | 남성 복수 → tantos | Masculine plural: tantos
En mi casa hay ___ habitaciones como en la tuya. | tantas | 여성 복수 → tantas | Feminine plural: tantas
Mi sofá es igual de bonito ___ el tuyo. | que / como / de / tan | igual de + 형용사 + que | igual de + adjective + que
Tu barrio es tan ruidoso ___ el mío. | como / que / de / igual | tan … como
Juan cocina ___ como yo. | tanto / tan / tantos / igual de | 동사 뒤 → tanto (안 바뀜) | After a verb: tanto (never changes)
Esta mesa es ___ de larga que la otra. | igual / tan / más / tanto | igual de + 형용사 + que | igual de + adjective + que
La cocina tiene ___ luz como el salón. | tanta / tanto / tan / tantas | luz는 여성 단수 → tanta | luz is feminine singular: tanta
Los dos pisos cuestan 800 €. Uno es ___ caro como el otro. | tan / tanto / más / igual | 형용사 앞 → tan | Before an adjective: tan
Mi piso no tiene ___ habitaciones como el tuyo. | tantas / tantos / tan / más | 여성 복수 → tantas | Feminine plural: tantas`
  };

  /* ================= 단어: 문장 속에서 쓰기 (use). 단어 문제 뒤에 붙음. 객관식만 ================= */
  const use = {
    'w2-culture': `
En Alemania hablan ___. | alemán / francés / ruso / árabe | Alemania = 독일 | Alemania = Germany
En Egipto hablan ___. | árabe / italiano / ruso / alemán | Egipto = 이집트 | Egipto = Egypt
Veo muchas películas. Quiero ir al ___. | cine / idioma / inglés / ruso | película = 영화 | película = movie
Leo muchos libros. Quiero estudiar ___. | literatura / comida / naturaleza / música | la literatura = 문학 | la literatura = literature
Quiero ir de excursión y ver la ___. | naturaleza / literatura / música / comida | la naturaleza = 자연 | la naturaleza = nature
El cocinero hace la ___. | comida / historia / arte / música | la comida = 음식 | la comida = food
Madrid y Barcelona son ___. | ciudades / pueblos / idiomas / lenguas | la ciudad = 도시 | la ciudad = city`,
    'w2-free': `
Quiero ___ a cenar con mi familia. | salir / ver / hacer / jugar | salir a cenar
Quiero ___ una película con mis amigos. | ver / escuchar / jugar / salir | ver una película
Quiero ___ música. | escuchar / ver / jugar / salir | escuchar música
Quiero ___ fotos de la ciudad. | hacer / jugar / salir / escuchar | hacer fotos
Quiero ___ al tenis. | jugar / hacer / ver / visitar | jugar al tenis
Quiero ir a muchas tiendas. Quiero ir de ___. | compras / excursión / noche / teatro | ir de compras
Quiero ver arte. Voy a un ___. | museo / fútbol / videojuego / pódcast | ir a un museo
Quiero ___ lugares históricos. | visitar / escuchar / jugar / salir | visitar lugares históricos`,
    'w2-class': `
Quiero ___ ejercicios de gramática. | hacer / hablar / escuchar / visitar | hacer ejercicios
Quiero ___ un libro. | leer / hablar / jugar / tocar | leer un libro
Quiero ___ con nativos. | hablar / leer / visitar / hacer | hablar con nativos
Quiero ___ la pronunciación. | practicar / leer / visitar / tocar | practicar la pronunciación
Quiero ___ páginas web en español. | visitar / hablar / tocar / jugar | visitar páginas web
Quiero aprender a ___ la guitarra. | tocar / jugar / hacer / hablar | 악기는 tocar | For instruments: tocar
Quiero escribir un ___. | mensaje / idioma / intercambio / nativo | escribir un mensaje`,
    'w3-geo': `
El Amazonas es un ___. | río / lago / desierto / volcán | el río = 강 | el río = river
El Sahara es un ___. | desierto / bosque / lago / río | el desierto = 사막 | el desierto = desert
Cuba es una ___. | isla / cordillera / selva / catarata | la isla = 섬 | la isla = island
Los Andes son una ___. | cordillera / catarata / isla / costa | la cordillera = 산맥 | la cordillera = mountain range
El peso es la ___ de México. | moneda / población / capital / costa | la moneda = 화폐 | la moneda = currency
Quito es la ___ de Ecuador. | capital / moneda / selva / península | la capital = 수도 | la capital = capital city
El Titicaca es un ___. | lago / volcán / desierto / bosque | el lago = 호수 | el lago = lake
España y Portugal están en una ___. | península / catarata / selva / moneda | la península = 반도 | la península = peninsula
En este restaurante hay un ___ de Perú. | plato típico / lugar de interés turístico / clima / volcán | el plato típico = 전통 음식 | el plato típico = typical dish`,
    'w3-map': `
España está en ___. | Europa / Asia / África / Oceanía | Europa = 유럽 | Europa = Europe
Corea está en ___. | Asia / Europa / América / África | Asia = 아시아 | Asia = Asia
Australia está en ___. | Oceanía / África / Europa / América | Oceanía = 오세아니아 | Oceanía = Oceania
El océano ___ está al oeste de Europa. | Atlántico / Pacífico / Índico / Asia | el Atlántico = 대서양 | el Atlántico = Atlantic Ocean
Hawái está en el océano ___. | Pacífico / Atlántico / Índico / Europa | el Pacífico = 태평양 | el Pacífico = Pacific Ocean
Italia está al ___ de España. | este / oeste / norte / sur | el este = 동쪽 | el este = east
África está al ___ de Europa. | sur / este / oeste / noreste | el sur = 남쪽 | el sur = south
norte + oeste = ___. | noroeste / noreste / suroeste / sureste | norte + oeste = noroeste`,
    'w3-weather': `
No veo el sol. ___ nublado. | Está / Hace / Hay / Es | Está nublado
En la costa ___ viento. | hace / está / es / son | Hace viento
¿Vamos a la playa? En la costa ___ sol. | hace / está / es / llueve | Hace sol
En el norte ___ nubes. | hay / hace / está / es | Hay nubes
Nieva y hace mucho frío. Es ___. | invierno / verano / otoño / primavera | el invierno = 겨울 | el invierno = winter
Hace mucho calor y quiero ir a la playa. Es ___. | verano / invierno / otoño / primavera | el verano = 여름 | el verano = summer
En el desierto no llueve. El clima es ___. | árido / tropical / húmedo / templado | árido = 건조한 | árido = arid
En la selva llueve mucho y hace calor. El clima es ___. | tropical / árido / seco / frío | tropical = 열대의 | tropical = tropical
La primavera, el verano, ___ y el invierno. | el otoño / la primavera / el invierno / el norte | el otoño = 가을 | el otoño = fall`,
    'w4-clothes': `
Hace mucho frío. Necesito un ___. | abrigo / vestido / cinturón / bolso | el abrigo = 코트 | el abrigo = coat
Hace mucho sol. Necesito unas ___. | gafas de sol / botas / bufandas / faldas | las gafas de sol = 선글라스 | las gafas de sol = sunglasses
Las botas y las sandalias son ___. | zapatos / vaqueros / gorros / bolsos | los zapatos = 신발 | los zapatos = shoes
Hace mucho frío. Llevo una bufanda y un ___. | gorro / cinturón / bolso / vestido | el gorro = 털모자 | el gorro = knit hat
Para ir a la playa llevo unas ___. | sandalias / botas / chaquetas / bufandas | las sandalias = 샌들 | las sandalias = sandals
Llevo el móvil y un libro en el ___. | bolso / gorro / jersey / cinturón | el bolso = 핸드백 | el bolso = handbag
Para ir al gimnasio llevo ___. | zapatillas deportivas / sandalias / pulseras / bufandas | zapatillas deportivas = 운동화 | zapatillas deportivas = sneakers`,
    'w4-desc': `
La camiseta cuesta 900 €. Es muy ___. | cara / barata / informal / fea | caro/a = 비싼 | caro/a = expensive
El gorro cuesta 5 €. Es muy ___. | barato / caro / largo / clásico | barato/a = 싼 | barato/a = cheap
En verano llevo camisetas de manga ___. | corta / larga / rayas / cuadros | de manga corta = 반소매 | de manga corta = short-sleeved
En invierno nieva y la montaña es ___. | blanca / negra / roja / verde | blanco/a = 흰색의 | blanco/a = white
El jersey no es bonito. Es ___. | feo / barato / moderno / práctico | feo/a = 못생긴 | feo/a = ugly
El vestido no es clásico. Es ___. | moderno / caro / elegante / feo | moderno/a = 현대적인 | moderno/a = modern
Para ir al teatro quiero un vestido ___. | elegante / informal / feo / de tirantes | elegante = 우아한 | elegante = elegant`,
    'w4-num': `
99 + 1 = ___ | cien / ciento / mil / noventa | 딱 100은 cien | Exactly 100: cien
100 + 2 = ___ | ciento dos / cien dos / doscientos / ciento doce | 101~199는 ciento | 101 to 199 use ciento
250 + 250 = ___ | quinientos / cincocientos / cuatrocientos / cinco mil | 불규칙: quinientos | Irregular: quinientos
500 + 200 = ___ | setecientos / quinientos / novecientos / seiscientos | 700
800 + 100 = ___ | novecientos / nuevecientos / ochocientos / noventa | 불규칙: novecientos | Irregular: novecientos
100 × 4 = ___ | cuatrocientos / cuatro mil / cuarenta / catorce | 400
10 000 × 2 = ___ | veinte mil / dos mil / doscientos mil / doce mil | 20 000
1 000 × 1 000 = ___ | un millón / mil millones / cien mil / diez mil | 1 000 000`,
    'b2-life': `
A los 65 años dejó de trabajar: se ___. | jubiló / casó / enamoró / mudó | jubilarse = 은퇴하다 | jubilarse = to retire
Cambiamos de casa: nos ___ a Sevilla. | mudamos / jubilamos / divorciamos / enamoramos | mudarse = 이사하다 | mudarse = to move
Ana y Leo ya no viven juntos. Se ___. | separaron / casaron / enamoraron / jubilaron | separarse = 헤어지다 | separarse = to separate
No me gusta mi oficina. Quiero ___. | cambiar de trabajo / encontrar pareja / tener hijos / casarme | cambiar de trabajo = 이직하다 | cambiar de trabajo = to change jobs
Mi hija ___ en el hospital en 2018. | nació / se jubiló / se casó / se divorció | nacer = 태어나다 | nacer = to be born
Eva y Juan son padres: tienen dos ___. | hijos / premios / campos / veranos | tener hijos = 아이를 낳다 | tener hijos = to have children
En la universidad hice muchos ___. | amigos / veranos / países / trabajo | hacer amigos = 친구를 사귀다 | hacer amigos = to make friends`,
    'b2-wins': `
La campeona ___ una medalla. | obtuvo / fue / se convirtió / nació | obtener una medalla
Argentina ganó el ___ de fútbol en 2022. | Mundial / espacio / éxito / campeón | ganar el Mundial
Yuri Gagarin fue el primero en ir al ___. | espacio / Mundial / premio / éxito | el espacio = 우주 | el espacio = space
La película tuvo mucho ___. | éxito / medalla / campeón / elecciones | tener éxito
Marta se ___ en campeona. | convirtió / ganó / fue / obtuvo | convertirse en
El presidente ganó las ___. | elecciones / éxitos / presidentas / directoras | ganar las elecciones
Gabriela Mistral recibió el ___ Nobel. | premio / Mundial / éxito / campeón | recibir un premio`,
    'b2-film': `
La persona que dirige una película es el ___. | director / actor / guionista / argumento | el director = 감독 | el director = director
La persona que escribe la historia de una película es el ___. | guionista / actor / productor / documental | el guionista = 각본가 | el guionista = screenwriter
No es un largometraje: es un ___. | cortometraje / largometraje / argumento / productor | corto = 짧은 | corto = short
La película está ___ en una novela. | basada / estrenada / protagonizada / filmada | basada en = ~을 바탕으로 한 | basada en = based on
Vi un ___ sobre la naturaleza de África. | documental / guionista / argumento / productor | el documental = 다큐멘터리 | el documental = documentary
Penélope Cruz es ___. | actriz / actor / cortometraje / argumento | la actriz = 여자 배우 | la actriz = actress
La película se ___ en los cines en mayo. | estrenó / actuó / basó / ganó | estrenar = 개봉하다 | estrenar = to release
La historia que cuenta una película es el ___. | argumento / director / estreno / premio | el argumento = 줄거리 | el argumento = plot`,
    'b3-looks': `
Mi abuelo no tiene pelo: es ___. | calvo / rubio / castaño / pelirrojo | calvo/a = 대머리인 | calvo/a = bald
Tiene el pelo rojo: es ___. | pelirroja / rubia / morena / castaña | pelirrojo/a = 빨간 머리의 | pelirrojo/a = red-haired
Mide 1,55 m: no es muy alto, es ___. | bajo / calvo / rubio / guapo | bajo/a = 키가 작은 | bajo/a = short
Hace mucho deporte: es muy ___. | atlética / calva / castaña / fea | atlético/a = 운동을 잘하는 | atlético/a = athletic
Su pelo no es liso, es ___. | rizado / calvo / claro / delgado | rizado = 곱슬곱슬한 | rizado = curly
Antes era moreno y ahora es rubio: lleva el pelo ___. | teñido / largo / liso / corto | teñido = 염색한 | teñido = dyed
Lleva ___ porque no ve bien. | gafas / barba / bigote / perilla | las gafas = 안경 | las gafas = glasses`,
    'b3-love': `
Sofía no tiene pareja. Está ___. | soltera / casada / novia / seria | estar soltero/a = 미혼이다 | estar soltero/a = to be single
El marido de Carmen murió. Carmen está ___. | viuda / soltera / divorciada / casada | estar viudo/a = 사별했다 | estar viudo/a = to be widowed
Mi madre es la ___ de mi padre. | mujer / marido / esposo / novio | la mujer = 아내 | la mujer = wife
Ana y Luis se casaron ayer. Ahora están ___. | casados / solteros / separados / viudos | estar casado/a = 결혼했다 | estar casado/a = to be married
Marcos sale ___ Lucía. | con / a / de / en | salir con alguien
Quiero ___ a alguien interesante. | conocer / salir / estar / ser | conocer a alguien
Eva y Raúl ya no son marido y mujer. Están ___. | divorciados / casados / solteras / novios | estar divorciado/a = 이혼했다 | estar divorciado/a = to be divorced`,
    'b4-home': `
Desde la terraza veo el mar. Es un piso con ___. | vistas / garaje / calefacción / ascensor | con vistas = 전망이 있는 | con vistas = with a view
Vivo en un ático. Para ir a mi piso voy en ___. | ascensor / calefacción / piscina / terraza | el ascensor = 엘리베이터 | el ascensor = elevator
En verano hace calor y uso el ___. | aire acondicionado / ascensor / chalé / ático | el aire acondicionado = 에어컨 | el aire acondicionado = air conditioning
En invierno hace mucho frío en mi casa porque no hay ___. | calefacción / piscina / terraza / vistas | la calefacción = 난방 | la calefacción = heating
El salón tiene mucha luz: es muy ___. | luminoso / ruidoso / pequeño / amueblado | luminoso/a = 환한 | luminoso/a = bright
Hay muchos coches en la calle: es muy ___. | ruidosa / tranquila / luminosa / amueblada | ruidoso/a = 시끄러운 | ruidoso/a = noisy
El piso tiene cama, mesa, sofá y sillas: está ___. | amueblado / situado / tranquilo / ruidoso | amueblado/a = 가구가 있는 | amueblado/a = furnished
La terraza da ___ parque. | al / a la / del / en | dar a + el = al
En verano hace calor y vamos a la ___. | piscina / calefacción / nevera / vivienda | la piscina = 수영장 | la piscina = pool`,
    'b4-rooms': `
Duermo en la ___. | cama / nevera / silla / ducha | la cama = 침대 | la cama = bed
La leche está en la ___. | nevera / lavadora / cama / ducha | la nevera = 냉장고 | la nevera = fridge
Lavo las camisas en la ___. | lavadora / nevera / estantería / cuna | la lavadora = 세탁기 | la lavadora = washing machine
Mi hijo de dos meses duerme en la ___. | cuna / lámpara / nevera / lavadora | la cuna = 아기 침대 | la cuna = crib
El coche está en el ___. | garaje / horno / baño / espejo | el garaje = 차고 | el garaje = garage
Los libros están en la ___. | estantería / ducha / bañera / nevera | la estantería = 책장 | la estantería = bookcase
Me miro en el ___. | espejo / horno / sofá / despacho | el espejo = 거울 | el espejo = mirror
En casa trabajo en el ___. | despacho / váter / horno / espejo | el despacho = 서재 | el despacho = study
Hago el pan en el ___. | horno / sofá / espejo / coche | el horno = 오븐 | el horno = oven`,
    'b4-made': `
El espejo es de ___. | cristal / papel / cartón / tela | el cristal = 유리 | el cristal = glass
Los libros son de ___. | papel / piedra / hierro / cristal | el papel = 종이 | el papel = paper
La caja de los zapatos es de ___. | cartón / mármol / cristal / piel | el cartón = 판지 | el cartón = cardboard
La camiseta es de ___. | tela / madera / piedra / metal | la tela = 천 | la tela = fabric
Estos bolígrafos son de ___. | plástico / tela / cartón / piel | el plástico = 플라스틱 | el plástico = plastic
¿___ es la mesa? — De madera. | De qué / Qué / Quién / Dónde | 재료를 물을 때 → ¿De qué…? | Asking the material: ¿De qué…?
El armario es ___ madera. | de / en / con / a | ser de + 재료 | ser de + material`
  };

  /* ================= 동사 변화 추가 ================= */
  const verbs1 = { // yo, tú, él, nosotros, vosotros, ellos
    comprar: ['to buy', 'compro', 'compras', 'compra', 'compramos', 'compráis', 'compran'],
    aprender: ['to learn', 'aprendo', 'aprendes', 'aprende', 'aprendemos', 'aprendéis', 'aprenden'],
    salir: ['to go out', 'salgo', 'sales', 'sale', 'salimos', 'salís', 'salen'],
    ver: ['to see, watch', 'veo', 'ves', 've', 'vemos', 'veis', 'ven']
  };
  const verbs2 = { // yo, tú, él, nosotros, vosotros, ellos (단순 과거)
    ganar: ['to win', 'gané', 'ganaste', 'ganó', 'ganamos', 'ganasteis', 'ganaron'],
    conocer: ['to meet', 'conocí', 'conociste', 'conoció', 'conocimos', 'conocisteis', 'conocieron'],
    obtener: ['to get, obtain', 'obtuve', 'obtuviste', 'obtuvo', 'obtuvimos', 'obtuvisteis', 'obtuvieron'],
    componer: ['to compose', 'compuse', 'compusiste', 'compuso', 'compusimos', 'compusisteis', 'compusieron']
  };
  if (window.FINAL) Object.assign(window.FINAL.verbs, verbs1);
  if (window.FINAL2) Object.assign(window.FINAL2.verbs, verbs2);

  [window.FINAL, window.FINAL2].filter(Boolean).forEach(f => f.units.forEach(u => u.parts.forEach(p => {
    if (quiz[p.id]) p.quiz = p.quiz.concat(window.QLINES(quiz[p.id]));
    if (use[p.id]) p.use = window.QLINES(use[p.id]);
  })));
})();
