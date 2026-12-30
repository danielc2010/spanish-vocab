/* 문법 문제 문장 속 "아직 안 배운 단어"의 작은 뜻풀이. 단어(소문자): [한국어, 영어, 표시할 말(생략 가능)].
   그 과까지의 단어장에 이미 있는 단어는 app.js가 알아서 뺍니다. 정답을 알려 주는 말은 넣지 않기. */
window.GLOSS = {
  // 사람 · 가족 · 모습
  alemania: ['독일', 'Germany', 'Alemania'], 'bélgica': ['벨기에', 'Belgium', 'Bélgica'], londres: ['런던', 'London', 'Londres'], 'japón': ['일본', 'Japan', 'Japón'],
  madre: ['어머니', 'mother'], padre: ['아버지', 'father'], padres: ['부모님', 'parents'], abuelos: ['조부모님', 'grandparents'], hermano: ['남자 형제', 'brother'], hermanos: ['형제', 'brothers / siblings'],
  hijos: ['자녀', 'children'], prima: ['사촌(여)', 'cousin'], primas: ['사촌(여)들', 'cousins'], vecinos: ['이웃', 'neighbors'], 'señor': ['아저씨', 'man'], jefa: ['상사(여)', 'boss'],
  chica: ['여자아이', 'girl'], 'niño': ['어린이', 'child'], amigo: ['친구', 'friend'], dentista: ['치과 의사', 'dentist'],
  'simpática': ['상냥한', 'nice'], divertido: ['재미있는', 'fun'], interesantes: ['흥미로운', 'interesting'], pelo: ['머리카락', 'hair'], corto: ['짧은', 'short'], ojos: ['눈', 'eyes'], verdes: ['초록색의', 'green'], barba: ['턱수염', 'beard'],
  // 옷 · 물건 · 음식
  camiseta: ['티셔츠', 't-shirt'], camisetas: ['티셔츠들', 't-shirts'], vestido: ['원피스', 'dress'], zapatos: ['신발', 'shoes'], botas: ['부츠', 'boots'], abrigo: ['코트', 'coat'], falda: ['치마', 'skirt'], vaqueros: ['청바지', 'jeans'],
  mano: ['손', 'hand'], clima: ['기후', 'climate'], foto: ['사진', 'photo'], manzana: ['사과', 'apple'], fruta: ['과일', 'fruit'], casa: ['집', 'house / home'], trabajo: ['일, 직장 / 일하다(나)', 'work / I work'],
  'café': ['커피', 'coffee'], carta: ['메뉴판', 'menu'], postre: ['후식', 'dessert'], bebida: ['음료', 'drink'], bebidas: ['음료', 'drinks'], cereales: ['시리얼', 'cereal'], pescado: ['생선', 'fish'], carne: ['고기', 'meat'],
  zumo: ['주스', 'juice'], ensalada: ['샐러드', 'salad'], bocadillo: ['샌드위치', 'sandwich'], miel: ['꿀', 'honey'], tortilla: ['토르티야(오믈렛)', 'omelette'], tostadas: ['토스트', 'toast'],
  ventana: ['창문', 'window'], ventanas: ['창문들', 'windows'], puerta: ['문', 'door'], coche: ['자동차', 'car'], 'avión': ['비행기', 'plane'], llaves: ['열쇠', 'keys'], luz: ['빛, 채광', 'light'], balcones: ['발코니', 'balconies'],
  mueble: ['가구', 'piece of furniture'], muebles: ['가구', 'furniture'], tele: ['TV', 'TV'], gato: ['고양이', 'cat'], perro: ['개', 'dog'], protector: ['자외선 차단제', 'sunscreen', 'protector solar'],
  // 장소 · 시간
  ciudad: ['도시', 'city'], centro: ['중심, 시내', 'center'], calle: ['거리', 'street'], plaza: ['광장', 'square'], colegio: ['학교', 'school'], 'cafetería': ['카페', 'café'], sitio: ['장소', 'place'], mundo: ['세계', 'world'], 'países': ['나라들', 'countries'], lado: ['옆', 'side'],
  'aquí': ['여기', 'here'], 'ahí': ['거기', 'there'], 'allí': ['저기', 'there'], cerca: ['가까이', 'nearby'], lejos: ['멀리', 'far'],
  clase: ['수업', 'class'], hora: ['시간, 시', 'time / hour'], horas: ['시간', 'hours'], minutos: ['분', 'minutes'], punto: ['정각', 'on the dot', 'en punto'], 'día': ['하루, 날', 'day'], 'año': ['해, 년', 'year'], 'años': ['년, 살', 'years'], agosto: ['8월', 'August'],
  hoy: ['오늘', 'today'], ayer: ['어제', 'yesterday'], ahora: ['지금', 'now'], antes: ['전에', 'before'], temprano: ['일찍', 'early'], pasado: ['지난', 'last'],
  fiesta: ['파티', 'party'], 'reunión': ['회의', 'meeting'], carrera: ['대학 과정', 'degree'], deberes: ['숙제', 'homework'], llamada: ['전화 (한 통)', 'call'], momento: ['잠깐', 'moment'], cosa: ['일, 것', 'thing'], verdad: ['진실', 'truth'], 'acción': ['액션', 'action'], verbos: ['동사', 'verbs'], habitantes: ['주민, 인구', 'inhabitants'], millones: ['백만', 'millions'],
  // 꾸밈말
  muy: ['아주', 'very'], mucho: ['많이, 많은', 'a lot'], muchas: ['많은', 'many'], bien: ['잘', 'well'], 'rápido': ['빨리', 'fast'], juntos: ['함께', 'together'], todo: ['모두, 쭉', 'all'], 'algún': ['어떤', 'any'], menos: ['덜, ~전(시간)', 'less / to (time)'], gente: ['사람들', 'people'],
  grande: ['큰', 'big'], grandes: ['큰', 'big'], largos: ['긴', 'long'], famoso: ['유명한', 'famous'], bonitos: ['예쁜', 'pretty'], caros: ['비싼', 'expensive'], mala: ['나쁜', 'bad'], 'buenísimo': ['아주 좋은', 'really good'], primer: ['첫', 'first'], casado: ['결혼한', 'married'], lista: ['준비된', 'ready'],
  'cuánto': ['얼마', 'how much'], 'dónde': ['어디', 'where'], 'quién': ['누구', 'who'], cuando: ['~할 때', 'when'],
  // 동사 (문장에 나온 모양의 뜻)
  tienes: ['너는 가지고 있다 (나이: 너는 ~살)', 'you have (age: you are)'], tengo: ['나는 가지고 있다', 'I have'], 'tenía': ['가지고 있었다', 'had'],
  comer: ['먹다', 'to eat'], como: ['나는 먹는다 / ~처럼, ~로', 'I eat / like, as'], vivir: ['살다', 'to live'], vive: ['산다', 'lives'], 'viví': ['나는 살았다', 'I lived'], 'vivía': ['살았었다', 'used to live'], habla: ['말한다', 'speaks'], hablo: ['나는 말한다', 'I speak'],
  estudio: ['나는 공부한다', 'I study'], estudias: ['너는 공부한다', 'you study'], estudiar: ['공부하다', 'to study'], estudiando: ['공부하는 중', 'studying'],
  viajar: ['여행하다', 'to travel'], viaja: ['여행한다', 'travels'], viajado: ['여행했다 (과거분사)', 'traveled'], quiero: ['나는 원한다', 'I want'], quieres: ['너는 원한다', 'you want'], querer: ['원하다', 'to want'],
  son: ['~이다 (그들)', 'are'], soy: ['나는 ~이다', 'I am'], eres: ['너는 ~이다', 'you are'], estoy: ['나는 (~에) 있다', 'I am'], estaba: ['~있었다, ~하고 있었다', 'was'], 'había': ['~이 있었다', 'there was'], 'hacía': ['(날씨가) ~했다', 'it was (weather)'],
  gusta: ['~이 좋다', 'is pleasing (I like)'], encanta: ['아주 좋다', 'is loved (I love)'], cuesta: ['값이 ~이다 / 힘들다', 'costs / is hard'],
  volver: ['돌아가다', 'to return'], empezar: ['시작하다', 'to start'], 'empecé': ['나는 시작했다', 'I started'], dormir: ['자다', 'to sleep'], durmiendo: ['자는 중', 'sleeping'],
  levanto: ['(me levanto) 나는 일어난다', 'I get up', 'me levanto'], duchas: ['(te duchas) 너는 샤워한다', 'you shower', 'te duchas'], ducho: ['(me ducho) 나는 샤워한다', 'I shower', 'me ducho'], duchando: ['샤워하는 중', 'showering'],
  viste: ['(se viste) 옷을 입는다', 'gets dressed', 'se viste'], acostamos: ['(nos acostamos) 우리는 잠자리에 든다', 'we go to bed', 'nos acostamos'], despiertan: ['(se despiertan) 잠에서 깬다', 'they wake up', 'se despiertan'],
  llega: ['도착한다', 'arrives'], viene: ['온다, 함께 나온다', 'comes'], sigue: ['계속 가세요', 'keep going'], poner: ['놓다, (상을) 차리다', 'to put / set'], ponerse: ['바르다, 입다', 'to put on'], traer: ['가져오다', 'to bring'], 'traído': ['가져왔다 (과거분사)', 'brought'],
  tomo: ['나는 마신다/먹는다', 'I have (drink / eat)'], solo: ['블랙(커피), 혼자', 'black (coffee) / alone'], compro: ['나는 산다', 'I buy'], cocino: ['나는 요리한다', 'I cook'], cocinar: ['요리하다', 'to cook'], hago: ['나는 만든다/한다', 'I make / do'], usted: ['당신 (존댓말)', 'you (formal)'],
  estado: ['있었다, 가 봤다 (과거분사)', 'been'], vivido: ['살았다 (과거분사)', 'lived'], comido: ['먹었다 (과거분사)', 'eaten'], 'bañado': ['목욕·수영했다', 'bathed / swum'], 'aprendí': ['나는 배웠다', 'I learned'], aprendido: ['배웠다 (과거분사)', 'learned'],
  abrir: ['열다', 'to open'], decir: ['말하다', 'to say'], llevo: ['나는 착용하고 있다', 'I am wearing'], llevan: ['착용한다', 'wear'], venir: ['오다', 'to come'], conozco: ['나는 (~를) 안다', 'I know (someone)'], juego: ['나는 (운동을) 한다', 'I play'], sale: ['외출한다', 'goes out'],
  'terminé': ['나는 끝냈다', 'I finished'], terminado: ['끝냈다 (과거분사)', 'finished'], 'trabajé': ['나는 일했다', 'I worked'], 'nací': ['나는 태어났다', 'I was born'], fui: ['나는 갔다', 'I went'], fuimos: ['우리는 갔다', 'we went'], voy: ['나는 간다', 'I go'], vamos: ['우리는 간다 / 가자', "we go / let's go"],
  puede: ['~할 수 있다', 'can'], puedo: ['나는 ~할 수 있다', 'I can'], leyendo: ['읽는 중', 'reading'], decorando: ['꾸미는 중', 'decorating'], dejarme: ['내가 ~하게 해 주다', 'to let me'], importa: ['(¿Te importa si…?) ~해도 괜찮아?', 'do you mind (if)?'],
  visitado: ['방문했다 (과거분사)', 'visited'], 'visité': ['나는 방문했다', 'I visited'], salido: ['나갔다 (과거분사)', 'left / gone out'], puse: ['나는 넣었다', 'I put'], guardado: ['넣어 두었다', 'put away'], probado: ['맛봤다, 해 봤다', 'tried'], dejado: ['두고 왔다', 'left (behind)'],
  duele: ['아프다', 'hurts'], duelen: ['아프다 (복수)', 'hurt'], beber: ['마시다', 'to drink'], caminar: ['걷다', 'to walk'], mirar: ['보다', 'to watch'], 'jugábamos': ['우리는 놀곤 했다', 'we used to play'], 'llamó': ['전화했다', 'called'], 'pasó': ['(일이) 일어났다', 'happened'], 'sonó': ['울렸다', 'rang'], cenamos: ['우리는 저녁을 먹었다', 'we had dinner'],
  // 추가 문제의 단어
  divertidos: ['재미있는', 'fun'], 'clásica': ['클래식의', 'classical'], muchos: ['많은', 'many'], jersey: ['스웨터', 'sweater'], gafas: ['안경', 'glasses'], agua: ['물', 'water'], dinero: ['돈', 'money'], gas: ['탄산', 'sparkling', 'con gas'], sopa: ['수프', 'soup'], verduras: ['채소', 'vegetables'], oliva: ['올리브', 'olive'], cena: ['저녁 식사', 'dinner'],
  farmacia: ['약국', 'pharmacy'], parques: ['공원', 'parks'], 'país': ['나라', 'country'], largo: ['긴', 'long'], bonitas: ['예쁜', 'pretty'], preciosas: ['아주 예쁜', 'beautiful'], ancha: ['넓은', 'wide'], caro: ['비싼', 'expensive'], bueno: ['좋은', 'good'], 'pequeño': ['어린, 작은', 'small / young'], enfermo: ['아픈', 'sick'], derecha: ['오른쪽', 'right'],
  personas: ['사람들', 'people'], primos: ['사촌들', 'cousins'], perros: ['개들', 'dogs'], coches: ['자동차들', 'cars'], domingos: ['일요일마다', 'Sundays'], anoche: ['어젯밤', 'last night'], septiembre: ['9월', 'September'], mayo: ['5월', 'May'], 'cumpleaños': ['생일', 'birthday'], principio: ['처음에', 'at first', 'al principio'],
  trabajar: ['일하다', 'to work'], trabajado: ['일했다 (과거분사)', 'worked'], necesito: ['나는 필요하다', 'I need'], viven: ['산다', 'they live'], cuestan: ['값이 ~이다', 'cost'], acostáis: ['(os acostáis) 너희는 잠자리에 든다', 'you go to bed', 'os acostáis'], levanta: ['(se levanta) 일어난다', 'gets up', 'se levanta'],
  visto: ['봤다 (과거분사)', 'seen'], nadar: ['수영하다', 'to swim'], entender: ['이해하다', 'to understand'], 'entendía': ['이해하고 있었다', 'understood (was understanding)'], 'entendí': ['나는 이해했다', 'I understood'], veo: ['나는 본다', 'I see'], ves: ['너는 본다', 'you see'],
  apagar: ['끄다', 'to turn off'], sacar: ['(사진을) 찍다', 'to take (photos)'], fue: ['~였다 / 갔다', 'was / went'], lleva: ['입고 있다', 'wears'], usar: ['쓰다', 'to use'], romper: ['깨다', 'to break'], pensamos: ['우리는 ~할 생각이다', 'we plan'], comprado: ['샀다 (과거분사)', 'bought'],
  fumaba: ['담배를 피우곤 했다', 'used to smoke'], fuma: ['담배를 피운다', 'smokes'], 'salí': ['나는 나갔다', 'I left'], llover: ['비가 오다', 'to rain'], cocinaba: ['요리하고 있었다', 'was cooking'], 'ponía': ['(상을) 차리고 있었다', 'was setting'],
  // more2.js 문제의 단어
  "amigas": ["친구(여)들","friends"], "ustedes": ["당신들","you (plural)"], "vosotras": ["너희(여)","you (plural)"], "hermanas": ["자매","sisters"], "canción": ["노래","song"], "ejercicio": ["연습 문제","exercise"], "amiga": ["친구(여)","friend"], "queremos": ["우리는 원한다","we want"],
  "trabajan": ["일한다","they work"], "servicios": ["화장실","restrooms"], "metro": ["지하철","subway"], "practicas": ["너는 (운동을) 한다","you practice"], "chaquetas": ["재킷들","jackets"], "chaqueta": ["재킷","jacket"], "bolso": ["핸드백","handbag"], "faldas": ["치마들","skirts"],
  "prefieres": ["너는 더 좋아한다","you prefer"], "gatos": ["고양이들","cats"], "hablas": ["너는 말한다","you speak"], "bebo": ["나는 마신다","I drink"], "sin": ["~없이","without"], "azúcar": ["설탕","sugar"], "ruido": ["소음","noise"], "gira": ["도세요","turn"],
  "levantado": ["(se … levantado) 일어났다 (과거분사)","gotten up"], "ido": ["갔다 (과거분사)","gone"], "accidente": ["사고","accident"], "aprendimos": ["우리는 배웠다","we learned"], "piscina": ["수영장","pool"], "cuenta": ["계산서","bill"], "pronunciar": ["발음하다","to pronounce"], "tiempos": ["시제","tenses","tiempos verbales"],
  "mejorar": ["나아지다","to improve"], "largas": ["긴","long"], "enero": ["1월","January"], "tiempo": ["시간","time"], "toco": ["나는 연주한다","I play (an instrument)"], "era": ["~였다","was"], "tarjeta": ["카드","card"], "estuve": ["나는 있었다","I was"],
  "conocí": ["나는 (처음) 만났다","I met"], "vimos": ["(nos vimos) 우리는 만났다","we saw each other","nos vimos"], "casó": ["(se casó) 결혼했다","got married","se casó"], "tuvo": ["가졌다","had"], "hija": ["딸","daughter"], "flores": ["꽃","flowers"], "nuevos": ["새로운","new"], "primo": ["사촌","cousin"],
  "canta": ["노래한다","sings"], "vecino": ["이웃","neighbor"], "alfombra": ["카펫","rug"], "dormitorio": ["침실","bedroom"], "jardín": ["정원","garden"], "viendo": ["보는 중","watching"], "jugando": ["노는 중","playing"], "cerrar": ["닫다","to close"],
  "importaría": ["(¿Te importaría…?) ~해 줄래요?","would you mind…?"], "cubrir": ["덮다","to cover"], "oír": ["듣다","to hear"], "hecho": ["했다 (과거분사)","done"], "compra": ["장보기","shopping"], "trozos": ["조각","pieces"], "espaguetis": ["스파게티","spaghetti"], "algodón": ["면(솜)","cotton"],
  "cómics": ["만화책","comics"], "dibujos": ["만화 영화","cartoons","dibujos animados"], "comía": ["먹곤 했다","used to eat"], "vives": ["너는 산다","you live"], "sigo": ["나는 계속 (거기) 있다","I'm still (there)"], "mismo": ["같은","same"], "acosté": ["(me acosté) 나는 잠자리에 들었다","I went to bed","me acosté"], "mientras": ["~하는 동안","while"],
  "cenábamos": ["우리는 저녁을 먹고 있었다","we were having dinner"], "perdí": ["나는 놓쳤다","I missed"], "llegué": ["나는 도착했다","I arrived"], "sabes": ["너는 안다","you know"], "relajé": ["(me relajé) 나는 긴장이 풀렸다","I relaxed","me relajé"]
};
