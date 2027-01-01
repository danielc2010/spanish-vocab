/* 문법 추가 문제 2. 주제 key → 한 줄에 한 문제 (형식은 more.js와 같음, 객관식만: 정답을 맨 앞에) */
(function () {
  const more = {
    /* ================= Spanish 1 ================= */
    nat: `
Ana y Marta son ___. (Corea) | coreanas / coreanos / coreana / coreano | 여성 복수 → coreanas | Feminine plural: coreanas
John es ___. (Inglaterra) | inglés / inglesa / ingleses / inglesas | 남성 단수 → inglés | Masculine singular: inglés
Marta es ___. (cocinero) | cocinera / cocinero / cocineros / cocineras | 여성 단수 → cocinera | Feminine singular: cocinera
Hans y Peter son ___. (Alemania) | alemanes / alemán / alemanas / alemana | 남성 복수 → alemanes (악센트 없음) | Masculine plural: alemanes (no accent)`,
    ser: `
Ustedes ___ profesores. | son / sois / somos / es | ustedes → son
Ana y yo ___ enfermeras. | somos / son / sois / soy | Ana y yo = nosotras → somos
¿De dónde ___ usted? | es / eres / son / sois | usted → es
¿Vosotras ___ de México? | sois / son / somos / eres | vosotras → sois`,
    tener: `
Usted ___ una mesa y una silla. | tiene / tienes / tengo / tienen | usted → tiene
Ana y yo ___ quince años. | tenemos / tienen / tenéis / tengo | Ana y yo = nosotras → tenemos
Tú tienes ___ trabajar. | que / de / a / para | tener que + 동사 원형 | tener que + infinitive
Ellos tienen que ___ español. | hablar / hablan / habla / hablamos | tener que + 동사 원형 | tener que + infinitive`,
    llamarse: `
¿Cómo ___ usted? | se llama / te llamas / se llaman / me llamo | usted → se llama
Las profesoras ___ Lola y Eva. | se llaman / se llama / nos llamamos / os llamáis | ellas → se llaman
Mi profesor y yo ___ Juan y Leo. | nos llamamos / se llaman / os llamáis / me llamo | mi profesor y yo = nosotros → nos llamamos
¿De ___ eres? — Soy de Corea. | dónde / qué / cómo / cuántos | 출신 → de dónde | Origin: de dónde`,
    defart: `
___ playas | las / la / los / el | playa는 여성, 복수라서 las | playa is feminine, plural: las
___ sistema | el / la / los / las | sistema는 -a로 끝나도 남성 | sistema is masculine even though it ends in -a
___ exposición | la / el / los / las | -ción으로 끝나면 여성 | Words ending in -ción are feminine
___ museos | los / las / el / la | museo는 남성, 복수라서 los | museo is masculine, plural: los`,
    art: `
___ mano | una / un / unos / unas | 예외: mano는 여성 | Exception: mano is feminine
___ libros | unos / unas / un / una | libro는 남성, 복수라서 unos | libro is masculine, plural: unos
___ ciudades | unas / unos / una / un | ciudad는 여성, 복수라서 unas | ciudad is feminine, plural: unas
___ idioma | un / una / unos / unas | 예외: idioma는 남성 | Exception: idioma is masculine`,
    ar: `
Mis amigos ___ un museo. (visitar) | visitan / visita / visitamos / visitáis | ellos → -an
Yo ___ la guitarra. (tocar) | toco / tocas / toca / tocan | yo → -o
Laura y yo ___ español. (estudiar) | estudiamos / estudian / estudiáis / estudio | Laura y yo = nosotros → -amos
Usted ___ con amigos. (bailar) | baila / bailas / bailo / bailan | usted → -a`,
    er: `
¿Tú ___ el periódico? (leer) | lees / lee / leo / leéis | tú → -es
Nosotros ___ inglés. (aprender) | aprendemos / aprenden / aprendéis / aprendes | nosotros → -emos
Usted ___ inglés. (aprender) | aprende / aprendes / aprendo / aprenden | usted → -e
¿Vosotros ___ el periódico? (leer) | leéis / leemos / leen / lees | vosotros → -éis`,
    ir: `
Ellos ___ mensajes. (escribir) | escriben / escribe / escribimos / escribís | ellos → -en
Usted ___ en Madrid. (vivir) | vive / vives / vivo / viven | usted → -e
¿Vosotros ___ mensajes? (escribir) | escribís / escribimos / escriben / escribéis | vosotros → -ís
Yo ___ un correo. (escribir) | escribo / escribe / escribes / escribimos | yo → -o`,
    porpara: `
Estudio alemán ___ mi familia. | por / porque / por qué / que | 이유 + 명사 → por | Reason + noun: por
— ¿Por qué estudias italiano? — ___ quiero vivir en Italia. | Porque / Por qué / Para / Por | 대답은 한 단어: porque | The answer is one word: porque
Voy a Francia ___ practicar el francés. | para / porque / por qué / que | 목적: para + 동사 원형 | Purpose: para + infinitive
¿___ quieres vivir en Perú? — Por la comida. | Por qué / Porque / Para / Por | 질문은 두 단어: por qué | The question is two words: por qué`,
    querer: `
¿Vosotros ___ salir? (querer) | queréis / quieréis / quieren / queremos | vosotros는 e가 안 바뀜 → queréis | No stem change for vosotros: queréis
Nosotros ___ ejercicios de gramática. (hacer) | hacemos / hagamos / hacen / hacéis | nosotros → hacemos
Mi amiga ___ un libro. (querer) | quiere / quieres / quiero / quieren | ella → quiere
Queremos ___ una película. | ver / vemos / ven / veo | querer 뒤에는 동사 원형 | Use the infinitive after querer`,
    muy: `
La selva es ___ húmeda. | muy / mucho / mucha / muchas | 형용사 앞에는 muy | Before an adjective: muy
En verano hace ___ calor. | mucho / muy / mucha / muchos | calor는 남성 명사 → mucho | calor is a masculine noun: mucho
En la ciudad hay ___ tiendas. | muchas / muchos / muy / mucho | 여성 복수 명사 앞 → muchas | Before a feminine plural noun → muchas
Mis compañeros trabajan ___. | mucho / muy / muchos / muchas | 동사 뒤에는 mucho | After a verb use mucho`,
    hayestar: `
En mi clase ___ veinte estudiantes. | hay / están / son / está | 숫자 + 명사가 있다 → hay | A number of things exist: hay
Los libros ___ en la mochila. | están / hay / está / son | 복수의 위치 → están | Plural location: están
¿Dónde ___ los volcanes? | están / hay / está / son | los + 명사의 위치 → están | Location with los: están
En el desierto no ___ lagos. | hay / está / están / es | 존재하지 않음 → no hay | It does not exist: no hay`,
    superl: `
Es ___ playa más turística de la isla. | la / el / las / los | playa는 여성 단수 → la | playa is feminine singular: la
Es la península ___ árida de Asia. | más / muy / mucho / mucha | 최상급 → más | Superlative: más
Es el pueblo más típico ___ la costa. | de / en / a / del | 범위는 de로 나타냄 | Use de for the group or place
Son ___ bosques más húmedos del sur. | los / las / el / la | bosques는 남성 복수 → los | bosques is masculine plural: los`,
    preguntas: `
¿___ es el concierto? — En verano. | Cuándo / Dónde / Cuál / Quién | 때 → cuándo | Time: cuándo
¿___ es Ana? — Es mi profesora. | Quién / Dónde / Cuándo / Cuál | 사람 → quién | Person: quién
¿___ idioma practicas? — Español. | Qué / Cuáles / Cómo / Dónde | qué + 명사 | qué + noun
¿De ___ eres? — De Chile. | dónde / quién / cuándo / cuánto | 출신 → de dónde | Origin: de dónde`,
    adj: `
unas chaquetas ___ | grises / gris / grisas / grisos | 자음 + es → grises | Consonant + es: grises
un bolso ___ | marrón / marrona / marrones / marrono | 남성 단수 → marrón | Masculine singular: marrón
unas faldas ___ | verdes / verdas / verde / verdos | -e로 끝나면 복수는 +s | Ends in -e, so add -s
los vestidos ___ | clásicos / clásicas / clásico / clásica | 남성 복수 → clásicos | Masculine plural: clásicos`,
    dem: `
___ gafas de sol son caras. | Estas / Estos / Esta / Esto | gafas는 여성 복수 → estas | gafas is feminine plural: estas
Yo prefiero ___ bolso. | este / esta / esto / estos | 남성 단수 → este | Masculine singular: este
¿De quién son ___ pantalones? | estos / estas / este / esto | 남성 복수 → estos | Masculine plural: estos
¿Qué chaqueta prefieres? — ___. | Esta / Este / Esto / Estos | chaqueta는 여성 단수 → esta | chaqueta is feminine singular: esta`,
    irpref: `
¿Tú ___ a la universidad? (ir) | vas / va / voy / vais | tú → vas
Usted ___ el rojo, ¿no? (preferir) | prefiere / prefieres / prefiero / prefieren | usted → prefiere
¿Vosotros ___ al mercado? (ir) | vais / van / vamos / vas | vosotros → vais
¿Qué zapatos quieres? — ___ negros. | Los / Las / El / La | los zapatos negros → los negros`,
    gustar: `
¿A vosotros ___ gustan los karaokes? | os / nos / les / te | a vosotros → os
Me ___ leer y escuchar música. | gusta / gustan / gusto / gustas | 동사 원형에는 gusta | With infinitives: gusta
A Ana le ___ las series. | encantan / encanta / encanto / encantas | 복수 명사 → encantan | Plural noun: encantan
A Luis y a Eva ___ gusta el teatro. | les / le / nos / os | 두 사람 → les | Two people: les`,
    poses: `
___ abuelo es de Perú. (nosotros) | Nuestro / Nuestra / Nuestros / Su | 남성 단수 → nuestro | Masculine singular: nuestro
¿Dónde está ___ universidad? (vosotros) | vuestra / vuestro / vuestras / tu | universidad는 여성 단수 → vuestra | universidad is feminine singular: vuestra
Leo y Ana quieren mucho a ___ hijos. (ellos) | sus / su / tus / mis | hijos가 복수라서 sus | hijos is plural: sus
¿Cómo se llama ___ hermana? (usted) | su / sus / tu / mi | usted + 단수 → su | usted + singular: su`,
    tambien: `
— No tengo hermanos. — Yo ___. 👎 | tampoco / también / sí / nada | 부정에 같은 말 → yo tampoco | Me neither: yo tampoco
— Me encanta el teatro. — A mí ___. 👍 | también / tampoco / no / ni | 긍정에 같은 의견 → también | Agreeing with a positive: también
— No me gusta el fútbol. — A mí ___. 👍 | sí / también / tampoco / no | 부정에 다른 의견 → a mí sí | Disagreeing with a negative: a mí sí
— Hablo inglés. — Yo ___. 👎 | no / tampoco / también / ni | 긍정에 다른 말 → yo no | Disagreeing with a positive: yo no`,
    tildes: `
¿___ hablas francés? (you) | Tú / Tu / Te / Ti | "너는"은 tú | tú = you
___ hermano es alto. (my) | Mi / Mí / Me / Yo | "나의"는 mi (악센트 없음) | mi = my (no accent)
___, me gusta mucho. (yes) | Sí / Si / Se / Sé | "네"는 sí, "만약"은 si | sí = yes, si = if
Yo no ___ dónde está. (I know) | sé / se / sí / si | "나는 안다"는 sé | sé = I know`,
    stem: `
Nosotros ___ del trabajo por la tarde. (volver) | volvemos / vuelvemos / vuelven / volvéis | nosotros는 안 바뀜 | No stem change for nosotros
Yo ___ la clase a las ocho. (empezar) | empiezo / empezo / empieza / empiezas | e → ie: empiezo
¿Tú ___ ocho horas? (dormir) | duermes / dormes / duerme / duermo | o → ue: duermes
Yo ___ deporte por la tarde. (hacer) | hago / haco / hace / haces | yo만 특별함 → hago | Irregular yo form: hago`,
    reflex: `
¿A qué hora ___ levantas? | te / se / me / os | tú → te
Usted ___ acuesta pronto. | se / te / me / le | usted → se
Mi hermana y yo ___ duchamos por la noche. | nos / se / os / me | mi hermana y yo = nosotros → nos
¿Quieres ___ por la noche? | ducharte / ducharse / te duchas / ducharme | 주어가 tú라서 ducharte | The subject is tú: ducharte`,
    hora: `
¿Qué hora ___? | es / son / está / hay | 시간 묻기 → ¿Qué hora es? | Asking the time: ¿Qué hora es?
1:30 → Es la una y ___. | media / medio / cuarto / treinta y | 30분 → media | Half past: y media
Como ___ las dos. | a / en / de / por | "몇 시에" → a las … | At a time: a las …
Son las ocho de la ___. (8 a.m.) | mañana / tarde / noche / día | 아침 → de la mañana | Morning: de la mañana`,
    poner: `
Tú ___ los vasos en la mesa. (poner) | pones / pone / pongo / ponen | tú → pones
Nosotros ___ el pan. (traer) | traemos / traen / traéis / traigamos | nosotros → traemos
¿Me ___ un té, por favor? (poner, usted) | pone / pones / pongo / ponen | usted → pone
¿Vosotros ___ el vino? (traer) | traéis / traemos / traen / traes | vosotros → traéis`,
    directo: `
¿Las naranjas? ___ compro en el mercado. | Las / Los / La / Lo | las naranjas → las
¿El té? ___ bebo sin leche. | Lo / La / Los / Las | el té → lo
¿Los tomates? ___ como con sal. | Los / Las / Lo / La | los tomates → los
¿La salsa? ___ quiero sin cebolla. | La / Lo / Las / Los | la salsa → la`,
    decon: `
Un helado ___ limón. | de / con / a / en | 맛, 주재료 → de | Flavor or main ingredient: de
Un té ___ leche: no quiero leche. | sin / con / de / al | 없이 → sin | Without: sin
Patatas ___ vapor. | al / a la / con / de | 찜 → al vapor | Steamed: al vapor
Una salsa ___ tomate. | de / a / en / al | 주재료 → de | Main ingredient: de`,
    cuant: `
En mi barrio hay ___ bares, no muchos. (some) | algunos / algunas / alguno / ningún | bares는 남성 복수 → algunos | bares is masculine plural: algunos
Hay ___ tiendas. (few) | pocas / pocos / poca / poco | tiendas는 여성 복수 → pocas | tiendas is feminine plural: pocas
No hay ___ parques. (enough) | suficientes / suficiente / demasiado / ningún | 복수 → suficientes | Plural: suficientes
Hay ___ aceite. (too much) | demasiado / demasiada / demasiados / demasiadas | aceite는 남성 단수 → demasiado | aceite is masculine singular: demasiado`,
    lugar: `
El cine está al ___ de la calle. (at the end) | final / lado / recto / esquina | 끝에 → al final de | At the end of: al final de
Gira a ___ derecha. | la / el / al / lo | a la derecha
La parada está ___ 50 metros. | a / en / de / al | 거리 → estar a | Distance: estar a
El supermercado está ___ del hotel. (near) | cerca / lejos / lado / recto | 가까이 → cerca de | Near: cerca de`,
    perfecto: `
¿Usted ___ estado en Cuba? | ha / has / he / han | usted → ha
Ana y yo ___ visto el museo. | hemos / han / habéis / he | Ana y yo = nosotros → hemos
Ellos se ___ levantado tarde. | han / ha / hemos / has | ellos → han
¿Cuántas veces ___ ido (tú) a París? | has / ha / he / habéis | tú → has`,
    participio: `
Hemos ___ en Perú. (vivir) | vivido / vivado / viviendo / vivo | -ir → -ido
Ha ___ mucho trabajo. (tener) | tenido / tuvido / tenado / teniendo | -er → -ido
Has ___ el vaso. (romper) | roto / rompido / rompado / rompiendo | 불규칙: roto | Irregular: roto
He ___ a María. (conocer) | conocido / conocado / conociendo / conozco | -er → -ido`,
    saber: `
¿Vosotros ___ conducir? — Sí, aprendimos el año pasado. | sabéis / podéis / saben / sabemos | 배운 능력 → saber | A learned skill: saber
Hoy el supermercado está cerrado; no ___ comprar. | podemos / sabemos / puedemos / sabéis | 상황 때문에 못 함 → poder | Prevented by circumstances: poder
Tu hermano ___ tocar la guitarra muy bien. | sabe / puedo / sé / sabo | él → sabe
¿___ abrir el libro, por favor? (tú) | Puedes / Sabes / Podes / Puedo | 부탁 → ¿Puedes…? | A request: ¿Puedes…?`,

    /* ================= Spanish 2 ================= */
    's2-present': `
Nosotros ___ la cuenta. (pedir) | pedimos / pidemos / piden / pedís | nosotros는 어간이 안 바뀜 | No stem change with nosotros
Yo ___ mi nombre. (decir) | digo / dico / dice / dizo | decir의 yo형은 digo | The yo form of decir is digo
Mis padres ___ al trabajo en metro. (ir) | van / va / vamos / vais | ellos → van
Ella ___ a las nueve. (empezar) | empieza / empeza / empiezo / empiezan | e → ie: empieza`,
    's2-pronominal': `
Yo ___ muy bien aquí. (sentirse) | me siento / me sento / se siente / siento me | e → ie: yo me siento
¿A qué hora ___ tú? (acostarse) | te acuestas / te acostas / se acuesta / acuestas | o → ue: te acuestas
Mis amigos ___ en clase. (aburrirse) | se aburren / se aburre / nos aburrimos / aburren se | ellos → se aburren
Nosotras ___ a las once. (acostarse) | nos acostamos / se acuestan / os acostáis / acostamos nos | nosotras → nos acostamos`,
    's2-costar': `
Les ___ mucho pronunciar la erre. | cuesta / cuestan / costan / cuestas | 동사 원형 앞에는 cuesta | Use cuesta before an infinitive
A nosotros ___ cuestan las reglas de gramática. | nos / os / les / se | a nosotros → nos
Para aprender palabras, ___ muy bien leer mucho. | va / van / vas / voy | 동사 원형에는 va bien | With an infinitive use va bien
A mí me ___ las palabras largas. | cuestan / cuesta / costan / cuesto | 복수 명사는 cuestan | Plural noun → cuestan`,
    's2-desde': `
Tengo este móvil ___ el martes. | desde / desde hace / hace / durante | 시작 시점 → desde | Starting point → desde
Viven en Valencia ___ mucho tiempo. | desde hace / desde / hasta / de | 기간 → desde hace | Length of time → desde hace
¿Desde ___ estudias español? — Desde 2023. | cuándo / cuánto / dónde / cuál | 시작 시점을 물음 → desde cuándo | Asking the starting point: desde cuándo
Toco la guitarra ___ que vivo aquí. | desde / desde hace / hace / hasta | 시작 시점 → desde que | Starting point → desde que`,
    's2-pret-reg': `
Yo ___ un helado. (comer) | comí / comió / como / comiste | yo, -er → -í
Tú ___ con Ana ayer. (hablar) | hablaste / habló / hablasteis / hablas | tú, -ar → -aste
Usted ___ en Roma en 2010. (vivir) | vivió / viví / viviste / vive | usted, -ir → -ió
Ellas ___ un poema. (escribir) | escribieron / escribió / escriben / escribimos | ellas → -ieron`,
    's2-pret-spell': `
Yo ___ trabajo en Madrid. (buscar) | busqué / buscé / buscó / busque | -car: busqué
Yo ___ al hotel a las nueve. (llegar) | llegué / llegé / llegó / llegue | -gar: llegué
Ella ___ un libro en el tren. (leer) | leyó / leió / leí / leyo | 모음 사이의 i → y: leyó | i → y between vowels: leyó
Yo ___ con mi hermana. (almorzar) | almorcé / almorzé / almorzó / almuercé | -zar: almorcé`,
    's2-pret-irr': `
¿Qué ___ vosotros ayer? (hacer) | hicisteis / hicieron / hacisteis / hiciste | vosotros → hicisteis
Mis abuelos ___ a Madrid. (venir) | vinieron / venieron / vino / vinimos | venir → vin-
Tú no me ___ nada. (decir) | dijiste / deciste / dijo / diciste | decir → dij-
La película ___ muy divertida. (ser) | fue / era a / estuvo a / fui | ser → fue`,
    's2-time': `
Estuve en Cuba ___ dos semanas. | durante / hasta / el / desde | ~ 동안 → durante | "for / during" → durante
El mes ___ conocí a Javier. | pasado / pasada / pasados / pasó | mes는 남성 → pasado | mes is masculine → pasado
Nos vimos ___ lunes. | el / en / a / hace | 요일 앞에는 el | Use el with days
Se casó en 2005 y tres años ___ tuvo una hija. | después / hace / pasado / desde | ~ 뒤에 → después | "later" → después`,
    's2-demo': `
___ pulseras de ahí son para ti. | Esas / Esos / Estas / Aquel | 중간 거리 여성 복수 → esas | Middle distance, feminine plural → esas
¿De quién es ___ bolso de allí? | aquel / aquella / este / esos | 멀리 있는 남성 단수 → aquel | Far, masculine singular → aquel
___ zapatos de aquí son caros. | Estos / Estas / Esos / Aquellos | 가까운 남성 복수 → estos | Near, masculine plural → estos
¿Quién es ___ mujer de allí? | aquella / aquel / esta / esas | 멀리 있는 여성 단수 → aquella | Far, feminine singular → aquella`,
    's2-que': `
___ viven aquí son muy simpáticos. | Los que / Las que / Los de / El que | 남성 복수 + 동사 → los que | Masculine plural + verb → los que
La chica rubia es Eva y ___ morena es Sara. | la / el / lo / la de | 관사 + 형용사 | Article + adjective
¿Tu hermano es ___ de la barba? | el / la / los / el que | 남성 단수 + de → el de | Masculine singular + de → el de
___ canta es mi hermana. | La que / La de / El que / Las que | 여성 단수 + 동사 → la que | Feminine singular + verb → la que`,
    's2-relation': `
¿Tú ___ a tu padre o a tu madre? | te pareces / te parece / se parece / pareces | tú → te pareces
Mis padres ___ muy bien. | se llevan / se lleva / les caen / llevan se | ellos → se llevan
A Pedro le ___ mal tus amigos. | caen / cae / caigo / llevan | 복수 → caen | Plural → caen
Me llevo mal ___ mi compañero. | con / a / de / en | llevarse mal con`,
    's2-compare': `
Mi hermano es ___ que yo. (older) | mayor / más mayor de / menor / mejor | 나이가 더 많은 → mayor | older → mayor
Tengo ___ amigos como tú. | tantos / tantas / tan / tanto | 남성 복수 → tantos | Masculine plural → tantos
Este hotel es ___ que el otro. (better) | mejor / más bueno / peor / más mejor | más bueno가 아니라 mejor | mejor, not más bueno
Mi piso es ___ pequeño como el tuyo. | tan / tanto / más / igual | tan … como`,
    's2-place': `
Las sillas están ___ la mesa. (around) | alrededor de / encima de / debajo de / entre | ~ 둘레에 = alrededor de | around = alrededor de
La mesa está en ___ del salón. (the middle) | el centro / el lado / la derecha / el final | ~ 가운데 = en el centro de | in the middle of = en el centro de
El baño está a la derecha ___ salón. | del / de la / de / al | de + el = del
Los zapatos están ___ la cama. (behind) | detrás de / delante de / encima de / entre | ~ 뒤에 = detrás de | behind = detrás de`,
    's2-possessive': `
Mi coche es rojo. ¿Y ___? (usted) | el suyo / la suya / su / los suyos | coche는 남성 단수 → el suyo | coche is masculine singular → el suyo
Tus amigas son divertidas. ___ también. (yo) | Las mías / Los míos / La mía / Mis | amigas는 여성 복수 → las mías | amigas is feminine plural → las mías
Es un amigo ___. (yo) | mío / mi / mía / el mío | 명사 뒤 → mío | After the noun → mío
Vuestro garaje es grande, pero ___ es pequeño. (nosotros) | el nuestro / la nuestra / nuestro / los nuestros | garaje은 남성 → el nuestro | garaje is masculine → el nuestro`,
    's2-gustar2': `
A Lucía no le ___ los pisos antiguos. | gustan / gusta / gusto / gustas | 복수 → gustan | Plural → gustan
Nos ___ vivir cerca del mar. | encanta / encantan / encantamos / encanto | 동사 원형 → encanta | Infinitive → encanta
Mis padres ___ el campo. | prefieren / prefiere / preferen / les prefiere | ellos → prefieren
A Pablo y a mí ___ gusta esta casa. | nos / les / me / le | Pablo y yo = nosotros → nos`,
    's2-gerund': `
vivir → ___ | viviendo / vivendo / vivando / vivido | -ir → -iendo
traer → ___ | trayendo / traiendo / traendo / traído | 모음 뒤에는 -yendo | After a vowel: -yendo
preferir → ___ | prefiriendo / preferiendo / preferando / preferido | e → i: prefiriendo
jugar → ___ | jugando / juegando / jugiendo / jugado | -ar → -ando, 어간은 안 바뀜 | -ar → -ando, no stem change`,
    's2-estar-ger': `
¿Vosotros ___ viendo una serie? | estáis / sois / están / estamos | vosotros → estáis
Mi madre está ___ un libro. (leer) | leyendo / leiendo / leer / leído | leer → leyendo
Los chicos ___ jugando en el parque. | están / son / está / estáis | ellos → están
Me estoy ___. (vestirse) | vistiendo / vestiendo / vestir / vestido | e → i: vistiendo`,
    's2-request': `
¿___ repetir tu nombre, por favor? (tú) | Puedes / Puedo / Puede / Podes | tú에게 부탁 → ¿Puedes…? | Asking tú: ¿Puedes…?
¿Te importaría ___ más despacio? | hablar / hablas / hablando / hablo | importaría + 동사 원형 | importaría + infinitive
¿Me ___ un bolígrafo? (tú) | dejas / dejo / dejar / deja usted | 빌려 달라고 할 때 → ¿Me dejas…? | Asking to borrow: ¿Me dejas…?
— ¿Puedo abrir el armario? — Sí, ___. | claro / es que / perdona que / lo siento | 허락할 때 → claro | Giving permission: claro`,
    's2-perfect': `
Esta mañana Ana ___ ido al médico. | ha / has / han / he | ella → ha
¿Ustedes ___ visitado Málaga? | han / habéis / ha / has | ustedes → han
Yo nunca he ___ calamares. | comido / comer / comiendo / comí | haber + 과거분사 | haber + participle
Mis amigos se ___ ido ya. | han / ha / hemos / habéis | ellos → han`,
    's2-participle': `
morir → ___ | muerto / morido / murido / muriendo | morir → muerto
traer → ___ | traído / traydo / traito / trayendo | traer → traído
leer → ___ | leído / leyido / leyendo / leado | leer → leído
ir → ___ | ido / iendo / yendo / vado | ir → ido`,
    's2-ya': `
¿Has hecho la compra? — No, ___ no. | todavía / ya / nunca ya / antes | 아직 → todavía no | Not yet → todavía no
Mañana ___ a visitar el Prado. (nosotros) | vamos / pensamos / van / fuimos | ir a + 원형 | ir a + infinitive
La comida me ha ___ muy buena. | parecido / parecida / pareciendo / parece | haber + 과거분사 | haber + participle
¿Qué ___ hacer este verano? (tú) | piensas / pensas / piensa / piensas de | pensar + 원형 | pensar + infinitive`,
    's2-se': `
La cebolla se ___ con el cuchillo. | corta / cortan / cortar / corto | 단수 → se corta | Singular → se corta
Los garbanzos se ___ en agua con sal. | cuecen / cuece / cocen / cocer | 복수 → se cuecen | Plural → se cuecen
Para hacer este plato hay ___ batir los huevos. | que / de / a / para | hay que + 원형 | hay que + infinitive
En este restaurante se ___ muy bien. | come / comen / comer / comemos | 일반적인 사람들 → se come | People in general → se come`,
    's2-do': `
¿Has visto a Marta? — No, no ___ he visto. | la / lo / las / le | a Marta → la
¿Las llaves? ___ tengo yo. | Las / Los / La / Les | las llaves → las
Este vino es muy bueno. Tienes que ___. | comprarlo / comprarla / lo comprar / comprarlos | el vino → lo, 원형 뒤에 붙임 | el vino → lo, attached to the infinitive
¿Compras el pan todos los días? — Sí, ___ compro aquí. | lo / la / los / le | el pan → lo`,
    's2-soler': `
¿Vosotros ___ ir a la playa? | soléis / sueléis / suelen / solemos | vosotros → soléis
Los domingos suelo ___ con mi familia. | comer / como / comiendo / comido | soler + 동사 원형 | soler + infinitive
El hotel es barato y, ___, está en el centro. (besides) | además / pero / ni / porque de | 덧붙일 때 → además | Adding a point: además
Mi padre ___ leer por la noche. | suele / sole / suelo / suelen | él → suele`,
    's2-doler': `
A Ana y a Luis ___ duele la garganta. | les / le / nos / se | 두 사람 → les | Two people → les
¿Qué te ___? — La espalda. | duele / dueles / dole / duelo | 단수 → duele | Singular → duele
Me ___ los ojos. | duelen / duele / dolen / duelo | 복수 → duelen | Plural → duelen
¿A vosotros ___ duelen los pies? | os / nos / les / se | a vosotros → os`,
    's2-serestar': `
La leche ___ fría. | está / es / son / están | 지금 상태 → estar | A temporary state → estar
Mi profesora ___ muy inteligente. | es / está / son / eres | 성격, 특징 → ser | Character → ser
Mis hermanos ___ nerviosos hoy. | están / son / está / es | 오늘의 상태 → estar | Today's state → estar
Esta caja ___ de cartón. | es / está / son / están | 재료 → ser de | Material → ser de`,
    's2-imperative': `
(tú) ___ la mesa. (poner) | Pon / Pone / Ponga / Pones | poner → pon
(tú) ___ más arroz. (comer) | Come / Coma / Comes / Comed | tú 명령형 = 현재형에서 -s 빼기 | tú command = present without -s
(usted) ___ ocho horas. (dormir) | Duerma / Duerme / Dorma / Dormid | usted: -ir → -a, o → ue
(vosotros) ___ despacio. (hablar) | Hablad / Hablan / Habla / Habláis | vosotros: 원형의 r → d | vosotros: replace the final r with d`,
    's2-imperfect': `
Mi abuela ___ muy bien. (cocinar) | cocinaba / cocinía / cocinó a / cocinaban | -ar → -aba
De niños, vosotros ___ en la calle. (jugar) | jugabais / jugaban / jugabas / jugíais | vosotros → -abais
Antes yo ___ muchos poemas. (leer) | leía / leaba / leí a / leías | -er → -ía
En aquella época la gente ___ más cartas. (escribir) | escribía / escribaba / escribían / escribiste | gente는 단수 → -ía | gente is singular → -ía`,
    's2-imperfect-irr': `
Antes las calles ___ más tranquilas. | eran / era / serían a / fueran | ser: eran
Mis padres ___ al cine todos los sábados. | iban / ían / iba / vayan | ir: iban
De niño yo ___ muchas series. (ver) | veía / vía / veaba / veías | ver: veía
¿Vosotros ___ amigos en la escuela? | erais / eráis / seíais / eran | ser: erais (악센트 없음) | ser: erais (no accent)`,
    's2-yano': `
Antes comía jamón, pero ___ como jamón: soy vegetariana. | ya no / todavía / ya / aún | 더 이상 아님 → ya no | No longer → ya no
¿___ vives en Lima? — Sí, sigo allí. | Todavía / Ya no / Antes / Entonces | 계속됨 → todavía | Still → todavía
___ casi toda la gente tiene móvil. | Actualmente / En aquella época / De niño / Antes | 현재 → actualmente | Present time → actualmente
___ yo tenía el pelo largo; ahora lo llevo corto. | Antes / Ahora / Hoy en día / Actualmente | 과거 → antes | Past time → antes`,
    's2-pret-stem': `
Usted ___ el vino. (preferir) | prefirió / preferió / prefierió / preferí | 3인칭에서 e → i | Third person: e → i
Nosotros ___ un helado. (pedir) | pedimos / pidimos / pidieron / pidemos | nosotros형은 안 바뀜 | No change in the nosotros form
Mis abuelos ___ el mismo año. (morir) | murieron / morieron / muerieron / murió | 3인칭 복수 o → u: murieron | Third person plural o → u: murieron
Ellos ___ otro café. (pedir) | pidieron / pedieron / pidió / piden a | 3인칭 복수 e → i: pidieron | Third person plural e → i: pidieron`,
    's2-pret-pret': `
La casa ___ muy grande y tenía piscina. | era / fui / es / ha sido | 묘사 → 불완료과거 | Description → imperfect
Anoche ___ una película y me acosté. | vi / veía / veo / ver | 이어진 사건 → 단순과거 | A sequence of events → preterite
Mientras cenábamos, ___ el teléfono. | sonó / sonaba a / suena / sonar | 갑자기 일어난 사건 → 단순과거 | An event that interrupts → preterite
No fui a clase porque ___ enfermo. | estaba / estoy / estar / estuviste | 이유, 상황 → 불완료과거 | Circumstances → imperfect`,
    's2-story': `
Perdí el tren y, ___, llegué tarde. (that's why) | por eso / mientras / de repente / al principio | 그래서 = por eso | that's why = por eso
___, en 1999, fui a París con mi hermano. (once) | Una vez / Mientras / De repente / Por eso | 한번은 = una vez | once = una vez
¿Sabes qué me ___ ayer? | pasó / pasaba a / pasa / pasé | 일어난 일 → ¿Sabes qué me pasó? | Starting a story: ¿Sabes qué me pasó?
___ estaba nervioso, pero luego me relajé. (at first) | Al principio / Al final / De repente / Por eso | 처음에는 = al principio | at first = al principio`
  };
  (window.GRAMMAR || []).forEach(t => { if (more[t.key]) t.q = t.q.concat(window.QLINES(more[t.key])); });
})();
