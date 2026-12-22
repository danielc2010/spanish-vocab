/* 교과서(Aula internacional Plus 1)의 과별 Vocabulario 쪽 단어. 뜻은 영어.
   4과와 5과 단어장은 app.js에 있음. key는 한 번 넣은 단어장을 다시 넣지 않으려고 씀 (바꾸지 말 것) */
(function () {
  const unit = (n, lines) => ({ key: 'book-u' + n, name: 'Spanish 1 Unit ' + n + ' Vocab', text: lines.map(l => l.replace('|', '\t')).join('\n') });

  window.UNITS = [
    // 0과는 Vocabulario 쪽이 따로 없어서 본문(10~13쪽)에서 모음
    unit(0, [
      // 인사
      'Hola|Hello', '¿Qué tal?|How is it going?', '¿Cómo estás?|How are you?', 'Buenos días|Good morning',
      'Buenas tardes|Good afternoon', 'Buenas noches|Good evening, good night',
      '¡Adiós!|Goodbye', 'Chau|Bye', '¡Hasta luego!|See you later', '¡Hasta pronto!|See you soon',
      // 자기소개
      'Me llamo...|My name is...', '¿Cómo te llamas?|What is your name?', '¿Y tú?|And you?',
      // 숫자
      'uno|1', 'dos|2', 'tres|3', 'cuatro|4', 'cinco|5', 'seis|6', 'siete|7', 'ocho|8', 'nueve|9', 'diez|10',
      // 알파벳 이름
      'a|letter A', 'be|letter B', 'ce|letter C', 'de|letter D', 'e|letter E', 'efe|letter F', 'ge|letter G',
      'hache|letter H', 'i|letter I', 'jota|letter J', 'ca|letter K', 'ele|letter L', 'eme|letter M', 'ene|letter N',
      'eñe|letter Ñ', 'o|letter O', 'pe|letter P', 'cu|letter Q', 'erre|letter R', 'ese|letter S', 'te|letter T',
      'u|letter U', 'uve|letter V', 'uve doble|letter W', 'equis|letter X', 'ye|letter Y', 'zeta|letter Z',
      // 교실 물건
      'la silla|chair', 'la mesa|table, desk', 'la pizarra|whiteboard, board', 'el proyector|projector',
      'el libro|book', 'la hoja de papel|sheet of paper', 'la papelera|trash can', 'el bolígrafo|pen',
      'la mochila|backpack', 'la tableta|tablet', 'el ordenador|computer', 'el estuche|pencil case',
      'el cuaderno|notebook',
      // 수업에서 쓰는 말
      '¿Cómo se dice esto en español?|How do you say this in Spanish?', '¿Qué significa "vale"?|What does "vale" mean?',
      '¿Cómo se escribe?|How do you spell it?', '¿Cómo se pronuncia?|How do you pronounce it?',
      '¿Puedes repetir, por favor?|Can you repeat, please?', '¿Puedes hablar más alto, por favor?|Can you speak louder, please?',
      '¿Puedes hablar más despacio, por favor?|Can you speak more slowly, please?',
      'vale|okay', 'gracias|thank you', 'por favor|please', 'lo siento|I am sorry'
    ]),

    unit(1, [
      // SALUDAR Y DESPEDIRSE
      'Buenos días|Good morning', 'Buenas tardes|Good afternoon', 'Buenas noches|Good evening, good night',
      '¡Hola!|Hello', 'Hola, ¿qué tal?|Hi, how is it going?', 'Hola, ¿cómo estás?|Hi, how are you?',
      '¡Adiós!|Goodbye', '¡Hasta luego!|See you later',
      // NÚMEROS
      'cero|0', 'uno|1', 'dos|2', 'tres|3', 'cuatro|4', 'cinco|5', 'seis|6', 'siete|7', 'ocho|8', 'nueve|9',
      'diez|10', 'once|11', 'doce|12', 'trece|13', 'catorce|14', 'quince|15', 'dieciséis|16', 'diecisiete|17',
      'dieciocho|18', 'diecinueve|19', 'veinte|20', 'veintiuno|21', 'veintidós|22', 'veintitrés|23',
      'veinticuatro|24', 'veinticinco|25', 'veintiséis|26', 'veintisiete|27', 'veintiocho|28', 'veintinueve|29',
      'treinta|30', 'treinta y uno|31', 'cuarenta|40', 'cincuenta|50', 'sesenta|60', 'setenta|70',
      'ochenta|80', 'noventa|90', 'cien|100',
      // PROFESIONES
      'científico/a|scientist', 'cocinero/a|cook, chef', 'estudiante|student', 'diseñador/a de moda|fashion designer',
      'periodista|journalist', 'profesor/a|teacher', 'traductor/a|translator', 'enfermero/a|nurse',
      'camarero/a|waiter, waitress', 'secretario/a|secretary', 'deportista|athlete', 'comercial|sales representative',
      // DATOS PERSONALES
      'el nombre|first name', 'el apellido|last name, surname', 'la edad|age', 'el móvil / el celular|cell phone',
      'el correo electrónico|email', 'el número de teléfono|phone number',
      // LUGARES DE TRABAJO
      'una universidad|a university', 'un gimnasio|a gym', 'un laboratorio|a laboratory', 'un hospital|a hospital',
      'un periódico|a newspaper', 'un bar|a bar', 'un restaurante|a restaurant', 'un taller|a workshop',
      'un banco|a bank', 'una empresa|a company', 'un despacho|an office', 'una agencia|an agency',
      'una tienda|a shop, store', 'un supermercado|a supermarket', 'una escuela|a school'
    ]),

    unit(2, [
      // ASPECTOS RELACIONADOS CON LA CULTURA
      'la historia|history', 'la comida|food', 'la música|music', 'la literatura|literature', 'la naturaleza|nature',
      'los pueblos y las ciudades|towns and cities', 'el arte|art', 'el cine|cinema', 'la vida nocturna|nightlife',
      // IDIOMAS
      'el inglés|English', 'el francés|French', 'el alemán|German', 'el chino|Chinese', 'el ruso|Russian',
      'el árabe|Arabic', 'el italiano|Italian', 'el español|Spanish',
      // ACTIVIDADES DE OCIO Y DE LA CLASE DE LENGUA
      'ir a un concierto|to go to a concert', 'ir a un museo|to go to a museum', 'ir a una exposición|to go to an exhibition',
      'ir a la playa|to go to the beach', 'ir al cine|to go to the movies', 'ir al teatro|to go to the theater',
      'ir de compras|to go shopping', 'ir de excursión|to go on an outing',
      'salir a cenar|to go out for dinner', 'salir a bailar|to go out dancing', 'salir de noche|to go out at night',
      'salir con amigos|to go out with friends', 'salir con mis compañeros|to go out with my classmates',
      'hacer un curso de teatro|to take a theater course', 'hacer un intercambio|to do a language exchange',
      'hacer ejercicios de gramática|to do grammar exercises', 'hacer fotos|to take photos',
      'ver la televisión|to watch TV', 'ver una serie|to watch a series', 'ver una película|to watch a movie',
      'escuchar música|to listen to music', 'escuchar la radio|to listen to the radio', 'escuchar un pódcast|to listen to a podcast',
      'leer el periódico|to read the newspaper', 'leer una revista|to read a magazine', 'leer un libro|to read a book',
      'escribir un mensaje|to write a message', 'escribir un texto|to write a text', 'escribir un diario|to write a diary',
      'hablar un idioma|to speak a language', 'hablar español|to speak Spanish',
      'hablar con nativos|to talk with native speakers', 'hablar con hispanohablantes|to talk with Spanish speakers',
      'visitar páginas web|to visit websites', 'visitar lugares históricos|to visit historic places',
      'visitar a la familia|to visit family', 'visitar a los amigos|to visit friends',
      'practicar la pronunciación|to practice pronunciation', 'practicar español|to practice Spanish',
      'jugar a videojuegos|to play video games', 'jugar al fútbol|to play soccer', 'jugar al tenis|to play tennis',
      'aprender un idioma|to learn a language', 'aprender inglés|to learn English',
      'aprender a bailar|to learn to dance', 'aprender a tocar la guitarra|to learn to play the guitar'
    ]),

    unit(3, [
      // EL TIEMPO Y EL CLIMA
      'Hace calor.|It is hot.', 'Hace frío.|It is cold.', 'Hace viento.|It is windy.', 'Está nublado.|It is cloudy.',
      'Hay nubes.|There are clouds.', 'Llueve.|It is raining.', 'Nieva.|It is snowing.',
      'templado|mild', 'tropical|tropical', 'frío|cold', 'árido|arid', 'seco|dry', 'cálido|warm', 'húmedo|humid',
      // DATOS SOBRE PAÍSES
      'la capital|capital city', 'la lengua oficial|official language', 'la moneda|currency', 'la población|population',
      'el clima|climate', 'el producto|product', 'el plato típico|typical dish', 'el lugar de interés turístico|tourist attraction',
      // PUNTOS CARDINALES
      'el norte|north', 'el sur|south', 'el este|east', 'el oeste|west', 'el noreste|northeast', 'el noroeste|northwest',
      'el sureste|southeast', 'el suroeste|southwest',
      // ESTACIONES DEL AÑO
      'el invierno|winter', 'la primavera|spring', 'el verano|summer', 'el otoño|autumn, fall',
      // GEOGRAFÍA
      'el volcán|volcano', 'la montaña|mountain', 'la cordillera|mountain range', 'el desierto|desert', 'el río|river',
      'el lago|lake', 'la selva|jungle, rainforest', 'el bosque|forest', 'la costa|coast', 'la península|peninsula',
      'la isla|island', 'la catarata|waterfall',
      // CONTINENTES Y OCÉANOS
      'Europa|Europe', 'África|Africa', 'América|the Americas', 'Asia|Asia', 'Oceanía|Oceania',
      'el océano Índico|Indian Ocean', 'el océano Atlántico|Atlantic Ocean', 'el océano Pacífico|Pacific Ocean'
    ]),

    unit(6, [
      // LOS DÍAS DE LA SEMANA
      'lunes|Monday', 'martes|Tuesday', 'miércoles|Wednesday', 'jueves|Thursday', 'viernes|Friday',
      'sábado|Saturday', 'domingo|Sunday', 'el fin de semana|the weekend',
      // SITUAR EN EL DÍA
      'por la mañana|in the morning', 'al mediodía|at noon', 'por la tarde|in the afternoon', 'por la noche|at night',
      // ACTIVIDADES DIARIAS
      'levantarse|to get up', 'hacer la cama|to make the bed', 'desayunar|to have breakfast', 'ducharse|to take a shower',
      'lavarse los dientes|to brush your teeth', 'vestirse|to get dressed', 'llegar al trabajo|to get to work',
      'comer / almorzar|to have lunch', 'hacer deporte|to exercise, to play sports', 'salir del trabajo|to leave work',
      'cenar|to have dinner', 'acostarse|to go to bed',
      // EXPRESAR FRECUENCIA
      'siempre|always', 'casi siempre|almost always', 'todos los días|every day', 'todas las tardes|every afternoon',
      'una vez a la semana|once a week', 'dos veces al mes|twice a month', 'normalmente|normally, usually',
      'a menudo|often', 'a veces|sometimes', 'nunca|never', 'casi nunca|almost never'
    ]),

    unit(7, [
      // VERDURAS Y HORTALIZAS
      'la cebolla|onion', 'el tomate|tomato', 'las patatas|potatoes', 'la calabaza|pumpkin, squash', 'el pepino|cucumber',
      'el calabacín|zucchini', 'la remolacha|beet', 'la lechuga|lettuce',
      // BEBIDAS
      'el agua|water', 'el café|coffee', 'el té|tea', 'el vino|wine', 'la cerveza|beer', 'el refresco|soft drink, soda',
      // CARNES Y EMBUTIDOS
      'el pollo|chicken', 'la ternera|veal, beef', 'el cerdo|pork', 'el jamón|ham', 'las salchichas|sausages', 'el chorizo|chorizo',
      // CEREALES Y LEGUMBRES
      'el trigo|wheat', 'el maíz|corn', 'el arroz|rice', 'la harina|flour', 'los garbanzos|chickpeas', 'las lentejas|lentils',
      'las judías / los frijoles|beans', 'el pan|bread',
      // PRODUCTOS LÁCTEOS
      'la leche|milk', 'el yogur|yogurt', 'el helado|ice cream', 'el queso|cheese',
      // FRUTAS
      'la manzana|apple', 'el plátano|banana', 'el limón|lemon', 'la naranja|orange',
      // PESCADOS Y MARISCOS
      'el salmón|salmon', 'el atún|tuna', 'los calamares|squid', 'las gambas|shrimp, prawns',
      // OTROS
      'el aceite|oil', 'la sal|salt', 'los huevos|eggs', 'las salsas|sauces', 'los frutos secos|nuts',
      // MANERAS DE COCINAR
      'crudo/a|raw', 'cocido/a|boiled', 'guisado/a|stewed', 'a la plancha|cooked on a griddle', 'a la parrilla|barbecued, chargrilled',
      'frito/a|fried', 'salteado/a|sautéed', 'al vapor|steamed', 'asado/a|roasted', 'al horno|baked',
      // PONER LA MESA
      'la taza|cup', 'la cucharilla|teaspoon', 'el vaso|drinking glass', 'la copa|wine glass', 'la servilleta|napkin',
      'el tenedor|fork', 'el plato|plate', 'el cuchillo|knife', 'la cuchara|spoon'
    ]),

    unit(8, [
      // DESCRIBIR BARRIOS Y CIUDADES
      'un barrio|a neighborhood', 'una ciudad|a city', 'ruidoso/a|noisy', 'tranquilo/a|quiet, calm', 'moderno/a|modern',
      'histórico/a|historic', 'antiguo/a|old, ancient', 'bonito/a|pretty', 'feo/a|ugly', 'sucio/a|dirty', 'limpio/a|clean',
      'caro/a|expensive', 'barato/a|cheap', 'elegante|elegant', 'con mucho encanto|very charming',
      'las zonas verdes|green areas', 'las calles peatonales|pedestrian streets', 'los servicios|services',
      'la oferta cultural|cultural activities', 'la vida nocturna|nightlife', 'bien comunicado|well connected',
      'mal comunicado|poorly connected',
      // LUGARES, SERVICIOS Y MOBILIARIO URBANO
      'un estadio|a stadium', 'una escuela|a school', 'un museo|a museum', 'un contenedor de basura|a garbage container',
      'un cine|a movie theater', 'un polideportivo|a sports center', 'un cajero automático|an ATM', 'un supermercado|a supermarket',
      'un hotel|a hotel', 'un parque|a park', 'una estación de taxis|a taxi stand', 'una oficina de correos|a post office',
      'una gasolinera|a gas station', 'una farola|a streetlight', 'una estación de metro|a subway station',
      'una parada de autobús|a bus stop', 'un parking|a parking lot', 'una papelera|a trash can', 'una farmacia|a pharmacy',
      'un banco|a bench', 'una estación de tren|a train station', 'un semáforo|a traffic light', 'un restaurante|a restaurant',
      'un monumento histórico|a historic monument', 'un aeropuerto|an airport', 'una tienda|a shop, store',
      'un hospital|a hospital', 'una biblioteca|a library', 'un taller|a repair shop, workshop'
    ]),

    unit(9, [
      // ADJETIVOS DE CARÁCTER
      'puntual|punctual', 'impuntual|unpunctual', 'organizado/a|organized', 'desorganizado/a|disorganized',
      'divertido/a|fun', 'aburrido/a|boring', 'tranquilo/a|calm', 'nervioso/a|nervous', 'responsable|responsible',
      'irresponsable|irresponsible', 'sociable|sociable', 'insociable|unsociable', 'simpático/a|nice, friendly',
      'antipático/a|unfriendly', 'generoso/a|generous', 'egoísta|selfish', 'paciente|patient', 'impaciente|impatient',
      'abierto/a|open, outgoing', 'cerrado/a|reserved', 'limpio/a|clean', 'sucio/a|dirty', 'raro/a|strange', 'normal|normal',
      'inteligente|intelligent', 'creativo/a|creative', 'tímido/a|shy', 'ambicioso/a|ambitious',
      'emprendedor/a|enterprising', 'amable|kind', 'despistado/a|absent-minded', 'aventurero/a|adventurous',
      'un encanto|a lovely person',
      // PROFESIONES
      'policía|police officer', 'músico/a|musician', 'camarero/a|waiter, waitress', 'agricultor/a|farmer',
      'maestro/a|school teacher', 'vendedor/a|salesperson', 'médico/a|doctor', 'recepcionista|receptionist', 'taxista|taxi driver',
      // CAMBIOS EN LA VIDA
      'dejar la ciudad|to leave the city', 'dejar el trabajo|to quit your job', 'echar de menos|to miss',
      'el campo|the countryside', 'cambiar de vida|to change your life', 'cambiar de casa|to move house',
      'cambiar de ciudad|to move to another city', 'trabajar de camarero/a|to work as a waiter',
      'trabajar de fotógrafo/a|to work as a photographer', 'irse a vivir al campo|to move to the countryside',
      'irse a vivir a otro país|to move to another country',
      // HABILIDADES Y CAPACIDADES
      'saber|to know how to', 'poder|to be able to, can', 'conducir|to drive', 'muy bien|very well',
      'bastante bien|quite well', 'bastante mal|quite badly', 'muy mal|very badly', 'fatal|terribly'
    ])
  ];
})();
