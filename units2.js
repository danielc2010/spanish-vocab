/* 교과서(Aula internacional Plus 2)의 과별 Léxico 쪽 단어. 뜻은 영어.
   key는 한 번 넣은 단어장을 다시 넣지 않으려고 씀 (바꾸지 말 것) */
(function () {
  const unit = (n, lines) => ({ key: 'book2-u' + n, name: 'Spanish 2 Unit ' + n + ' Vocab', text: lines.map(l => l.replace('|', '\t')).join('\n') });

  window.UNITS = (window.UNITS || []).concat([
    unit(1, [
      // EL APRENDIZAJE DE LENGUAS
      'hablar en público|to speak in public', 'hablar con nativos|to talk with native speakers',
      'hablar con fluidez|to speak fluently', 'hablar correctamente|to speak correctly',
      'ver una película en versión original|to watch a movie in its original language',
      'ver series|to watch series', 'ver vídeos|to watch videos', 'leer revistas|to read magazines',
      'leer periódicos|to read newspapers', 'leer novelas|to read novels', 'leer poemas|to read poems',
      'leer en voz alta|to read aloud', 'escribir mensajes|to write messages', 'escribir un diario|to keep a diary',
      'escuchar canciones|to listen to songs', 'escuchar pódcasts|to listen to podcasts',
      'escuchar audiolibros|to listen to audiobooks', 'hacer juegos de rol|to do role plays',
      'hacer ejercicios de gramática|to do grammar exercises', 'hacer exposiciones orales|to give oral presentations',
      'hacer un intercambio|to do a language exchange', 'trabajar solo/a|to work alone', 'trabajar en grupo|to work in a group',
      'conocer otra cultura|to get to know another culture', 'las reglas de gramática|grammar rules',
      'memorizar las palabras|to memorize the words', 'tener un buen nivel|to have a good level',
      'dominar un idioma|to master a language', 'cometer errores|to make mistakes',
      'buscar en el diccionario|to look up in the dictionary', 'buscar información en internet|to search for information online',
      // SENTIMIENTOS Y EMOCIONES
      'sentirse bien|to feel good', 'sentirse mal|to feel bad', 'sentirse fatal|to feel terrible',
      'sentirse frustrado/a|to feel frustrated', 'sentirse ridículo/a|to feel ridiculous', 'sentirse inseguro/a|to feel insecure',
      'sentirse raro/a|to feel weird', 'sentirse libre|to feel free', 'pasarlo bien|to have a good time',
      'pasarlo mal|to have a bad time', 'pasarlo fatal|to have an awful time', 'dar vergüenza|to embarrass',
      'dar miedo|to scare, to be scary'
    ]),

    unit(2, [
      // LOGROS
      'ganar un premio|to win a prize', 'recibir un premio|to receive a prize', 'obtener una medalla|to obtain a medal',
      'ganar una competición|to win a competition', 'ganar el Mundial|to win the World Cup',
      'ganar las elecciones|to win the elections', 'convertirse en presidente/a|to become president',
      'convertirse en campeón/ona|to become champion', 'ser el primero en ir al espacio|to be the first to go into space',
      'tener éxito|to be successful',
      // BIOGRAFÍAS
      'nacer|to be born', 'hacer amigos|to make friends', 'encontrar trabajo|to find a job',
      'empezar a trabajar|to start working', 'ir a vivir con la pareja|to move in with your partner',
      'enamorarse|to fall in love', 'pasar un tiempo en un lugar|to spend some time in a place', 'casarse|to get married',
      'separarse|to separate', 'divorciarse|to get divorced', 'mudarse|to move house',
      'ir a vivir a una ciudad|to go to live in a city', 'tener hijos|to have children', 'cambiar de trabajo|to change jobs',
      'cambiar de país|to move to another country', 'perder el trabajo|to lose your job', 'dejar el trabajo|to quit your job',
      'jubilarse|to retire', 'conocer a gente interesante|to meet interesting people', 'morir|to die',
      // CINE
      'director/a|director', 'productor/a|producer', 'actor / actriz|actor, actress', 'guionista|screenwriter',
      'un largometraje|a feature film', 'un cortometraje|a short film', 'un documental|a documentary',
      'una película biográfica|a biographical movie', 'una película basada en una historia real|a movie based on a true story',
      'una película romántica|a romantic movie', 'una película histórica|a historical movie',
      'una película de miedo|a horror movie', 'una película de aventuras|an adventure movie', 'rodar / filmar|to film, to shoot',
      'dirigir|to direct', 'estrenar|to premiere', 'protagonizar|to star in', 'actuar en|to act in',
      'Cuenta la vida de...|It tells the life of...', 'Es la historia de...|It is the story of...',
      'Es una película sobre...|It is a movie about...',
      // IR / IRSE, EMPEZAR
      'irse|to leave', 'empezar a|to start to'
    ]),

    unit(3, [
      // ASPECTO FÍSICO
      'guapo/a|good-looking', 'feo/a|ugly', 'alto/a|tall', 'bajo/a|short (height)', 'gordo/a|fat', 'delgado/a|thin',
      'atlético/a|athletic', 'rubio/a|blond', 'moreno/a|dark-haired', 'pelirrojo/a|red-haired', 'castaño/a|brown-haired',
      'calvo/a|bald', 'el pelo liso|straight hair', 'el pelo ondulado|wavy hair', 'el pelo rizado|curly hair',
      'el pelo gris|gray hair', 'el pelo largo|long hair', 'el pelo corto|short hair', 'el pelo teñido|dyed hair',
      'el pelo recogido|hair tied up', 'los ojos marrones|brown eyes', 'los ojos verdes|green eyes', 'los ojos azules|blue eyes',
      'los ojos oscuros|dark eyes', 'los ojos claros|light-colored eyes', 'la barba|beard', 'el bigote|mustache',
      'la perilla|goatee', 'las gafas|glasses', 'medir|to measure, to be (a certain height)', 'pesar|to weigh',
      // RELACIONES DE PAREJA
      'estar casado/a|to be married', 'estar soltero/a|to be single', 'estar divorciado/a|to be divorced',
      'estar separado/a|to be separated', 'estar viudo/a|to be widowed', 'tener novio/a|to have a boyfriend or girlfriend',
      'tener pareja|to have a partner', 'el marido / el esposo|husband', 'la mujer / la esposa|wife',
      'conocer a alguien|to meet someone', 'salir con alguien|to go out with someone',
      'tener una relación|to be in a relationship', 'buscar pareja|to look for a partner',
      // PARECIDOS
      'parecerse a|to look like', 'parecido/a|similar', 'la nariz|nose', 'la sonrisa|smile', 'la mirada|look, gaze',
      'llevarse bien|to get along well', 'llevarse mal|to get along badly', 'caer bien|to be liked by someone',
      'caer mal|to be disliked by someone'
    ]),

    unit(4, [
      // TIPOS DE VIVIENDA
      'una casa|a house', 'una casa adosada|a townhouse', 'un chalé|a villa, detached house', 'una cabaña|a cabin',
      'un piso / un apartamento|an apartment, a flat', 'un estudio|a studio apartment', 'un ático|a penthouse',
      // DESCRIBIR VIVIENDAS
      'luminoso/a|bright', 'acogedor/a|cozy', 'grande|big', 'pequeño/a|small', 'ruidoso/a|noisy', 'tranquilo/a|quiet',
      'con vistas|with views', 'la piscina|swimming pool', 'dar a un parque|to face a park', 'dar al mar|to face the sea',
      'estar en la costa|to be on the coast', 'estar en el centro|to be downtown', 'amueblado/a|furnished',
      'bien situado/a|well located', 'el ascensor|elevator', 'la calefacción|heating', 'el aire acondicionado|air conditioning',
      // MATERIALES
      'de cristal|made of glass', 'de tela|made of fabric', 'de metal|made of metal', 'de madera|made of wood',
      'de plástico|made of plastic', 'de piel|made of leather', 'de piedra|made of stone', 'de papel|made of paper',
      'de mármol|made of marble', 'de hierro|made of iron', 'de cartón|made of cardboard',
      // PARTES DE UNA CASA Y MUEBLES
      'el baño|bathroom', 'el despacho|study, home office', 'la habitación|bedroom', 'la terraza|terrace',
      'el salón|living room', 'la cocina|kitchen', 'el garaje|garage', 'la ducha|shower', 'la bañera|bathtub', 'el wáter|toilet',
      'la cuna|crib', 'la cama|bed', 'la mesilla de noche|nightstand', 'el sofá|sofa', 'el sillón|armchair', 'la silla|chair',
      'la mesa|table', 'el armario|wardrobe, closet', 'la estantería|bookshelf', 'el zapatero|shoe rack', 'el espejo|mirror',
      'la lámpara|lamp', 'el cojín|cushion', 'la caja|box', 'la lavadora|washing machine', 'la nevera|refrigerator',
      'el horno|oven'
    ]),

    unit(5, [
      // PEDIR OBJETOS Y ACCIONES
      '¿Me das...?|Will you give me...?', '¿Me pasas...?|Can you pass me...?', 'prestar / dejar|to lend',
      '¿Tienes un bolígrafo?|Do you have a pen?', '¿Me pone un café, por favor?|Could I have a coffee, please?',
      '¿Qué le pongo?|What can I get you?', '¿Te pongo algo más?|Can I get you anything else?', 'Claro, toma.|Sure, here you go.',
      'Sin problema.|No problem.', '¡Enseguida!|Right away!', 'Es que...|It is just that...', 'un cortado|coffee with a dash of milk',
      // PEDIR Y DAR
      'pedir ayuda|to ask for help', 'pedir permiso|to ask for permission', 'pedir un favor|to ask for a favor',
      'pedir dinero|to ask for money', 'pedir disculpas|to apologize', 'pedir información|to ask for information',
      'pedir algo prestado|to ask to borrow something', 'dar las gracias|to say thank you', 'dar un abrazo|to give a hug',
      'dar un beso|to give a kiss', 'dar la mano|to shake hands',
      // SITUACIONES DE CONTACTO SOCIAL
      '¡Cuánto tiempo!|It has been so long!', '¿Qué tal todo?|How is everything?', '¿Cómo va todo?|How is it all going?',
      'Te presento a...|Let me introduce you to... (informal)', 'Le presento a...|Allow me to introduce... (formal)',
      'Un placer.|A pleasure.', 'Mucho gusto.|Nice to meet you.', 'Encantado/a.|Delighted to meet you.', 'Igualmente.|Likewise.',
      'Muchísimas gracias.|Thank you so very much.', 'Te lo agradezco.|I appreciate it.', 'De nada.|You are welcome.',
      'No hay de qué.|Do not mention it.', 'Bueno, pues nada...|Well, anyway...', 'Me tengo que ir.|I have to go.',
      '¡Recuerdos a tu familia!|Give my regards to your family!', '¡Saludos a Pedro!|Say hi to Pedro!',
      '¡Dale un beso de mi parte!|Give them a kiss from me!', '¡Nos vemos pronto!|See you soon!', '¡Cuídate!|Take care!',
      'Nos llamamos.|We will call each other.', 'Hablamos.|We will talk.', 'Hasta la próxima.|Until next time.'
    ]),

    unit(6, [
      // VALORAR EXPERIENCIAS
      'parecer|to seem', 'bonito/a|pretty', 'interesante|interesting', 'increíble|incredible', 'espectacular|spectacular',
      'una maravilla|a wonder', 'un horror|something awful', 'un rollo|a bore', 'pasarlo genial|to have a great time',
      '¡Qué pena!|What a shame!', '¡Qué maravilla!|How wonderful!',
      // DESCRIBIR Y VALORAR LUGARES
      'el ambiente|atmosphere', 'agradable|pleasant', 'frío/a|cold', 'relajado/a|relaxed', 'cálido/a|warm', 'único/a|unique',
      'sencillo/a|simple', 'anticuado/a|old-fashioned', 'clásico/a|classic', 'cuidado/a|well looked after',
      'amable|kind', 'antipático/a|unfriendly', 'eficiente|efficient', 'rápido/a|fast', 'lento/a|slow',
      'económico/a|inexpensive', 'excesivo/a|excessive', 'ajustado/a|competitive (price)',
      // REFERIRSE AL FUTURO
      'esta noche|tonight', 'este fin de semana|this weekend', 'mañana|tomorrow', 'pasado mañana|the day after tomorrow',
      'dentro de un año|a year from now', 'el mes que viene|next month', 'ya|already', 'todavía no|not yet',
      // ACTIVIDADES DE OCIO
      'ir al teatro|to go to the theater', 'ir a conciertos|to go to concerts', 'tocar el violín|to play the violin',
      'hacer fotografías|to take pictures', 'pintar|to paint', 'hacer submarinismo|to go scuba diving',
      'hacer senderismo|to go hiking', 'practicar natación|to do swimming', 'ir en bici|to go by bike',
      'salir a correr|to go running', 'montar a caballo|to go horseback riding', 'jugar al baloncesto|to play basketball',
      'ver un partido|to watch a game', 'participar en una carrera|to take part in a race', 'un maratón|a marathon',
      'jugar a los bolos|to go bowling', 'jugar a las cartas|to play cards', 'ir de copas|to go out for drinks',
      'pasar un rato con amigos|to spend some time with friends', 'comer fuera|to eat out', 'bailar|to dance'
    ]),

    unit(7, [
      // PESOS, MEDIDAS Y ENVASES
      'un kilo de arroz|a kilo of rice', 'medio kilo de azúcar|half a kilo of sugar',
      'un cuarto de kilo de café|a quarter kilo of coffee', 'doscientos gramos de harina|two hundred grams of flour',
      'un litro de aceite|a liter of oil', 'medio litro de agua|half a liter of water', 'un cartón|a carton',
      'una botella|a bottle', 'una caja|a box', 'una bolsa|a bag', 'una lata|a can', 'un paquete|a packet', 'un bote|a jar',
      'una docena|a dozen', 'una bandeja|a tray',
      // UTENSILIOS
      'la sartén|frying pan', 'el bol|bowl', 'la olla / la cazuela|cooking pot', 'el escurridor|colander',
      'la tabla de cortar|cutting board', 'el cucharón|ladle', 'la cuchara de madera|wooden spoon', 'el cuchillo|knife',
      // VERBOS DE COCINA
      'pelar|to peel', 'cortar|to cut', 'lavar|to wash', 'echar|to pour in', 'añadir|to add', 'mezclar|to mix',
      'licuar / triturar|to blend', 'calentar|to heat', 'cocer / hervir|to boil', 'freír|to fry', 'congelar|to freeze',
      'batir|to beat, to whisk', 'asar|to roast', 'servir|to serve',
      // HÁBITOS ALIMENTARIOS
      'vegetariano/a|vegetarian', 'vegano/a|vegan', 'celíaco/a|celiac', 'ser alérgico/a|to be allergic',
      'ser intolerante|to be intolerant', 'el marisco|shellfish', 'la soja|soy', 'los frutos secos|nuts',
      'la lactosa|lactose', 'comer de todo|to eat everything', 'comer sano|to eat healthily', 'perder peso|to lose weight',
      'ganar peso|to gain weight', 'comprar a granel|to buy in bulk', 'seguir una dieta|to follow a diet',
      'los hidratos de carbono|carbohydrates', 'las proteínas|proteins', 'las grasas|fats', 'el hierro|iron',
      'saltarse una comida|to skip a meal', 'los alimentos frescos|fresh food', 'los alimentos procesados|processed food',
      'los alimentos congelados|frozen food'
    ]),

    unit(8, [
      // LAS PARTES DEL CUERPO
      'el pelo|hair', 'la cabeza|head', 'el ojo|eye', 'la cara|face', 'la nariz|nose', 'la boca|mouth', 'el cuello|neck',
      'el hombro|shoulder', 'la espalda|back', 'el pecho|chest', 'el codo|elbow', 'el brazo|arm',
      'el vientre / la barriga|belly', 'la mano|hand', 'la pierna|leg', 'la rodilla|knee', 'el tobillo|ankle', 'el pie|foot',
      // ENFERMEDADES Y SÍNTOMAS
      'tener tos|to have a cough', 'tener fiebre|to have a fever', 'tener náuseas|to feel nauseous', 'la migraña|migraine',
      'el asma|asthma', 'el insomnio|insomnia', 'la gripe|flu', 'la otitis|ear infection', 'la neumonía|pneumonia',
      'tener dolor de cabeza|to have a headache', 'tener dolor de estómago|to have a stomachache',
      'tener dolor de garganta|to have a sore throat', 'tener dolor de muelas|to have a toothache', 'doler|to hurt',
      'enfermo/a|sick', 'resfriado/a|having a cold', 'mareado/a|dizzy', 'pálido/a|pale', 'afónico/a|having lost your voice',
      // BENEFICIOS PARA LA SALUD
      'proteger la piel|to protect the skin', 'hidratar los labios|to moisturize your lips', 'tratar el acné|to treat acne',
      'prevenir enfermedades|to prevent illnesses', 'la caída del cabello|hair loss',
      'fortalecer los músculos|to strengthen your muscles', 'calmar el dolor|to relieve pain', 'el picor|itching',
      'combatir una infección|to fight an infection', 'el estreñimiento|constipation', 'curar una herida|to heal a wound',
      // DAR CONSEJOS
      'lo mejor es|the best thing is', 'va muy bien|it works very well', 'tienes que|you have to', 'deberías|you should',
      'adelgazar|to slim down',
      // ESTADOS DE ÁNIMO
      'enfadado/a|angry', 'sorprendido/a|surprised', 'contento/a|happy', 'triste|sad', 'impaciente|impatient',
      'aburrido/a|bored', 'pensativo/a|thoughtful', 'estresado/a|stressed', 'asustado/a|scared', 'nervioso/a|nervous',
      'cansado/a|tired'
    ]),

    unit(9, [
      // ÉPOCAS Y PERIODOS
      'el siglo|century', 'la década|decade', 'la época|era, period', 'a principios de|at the beginning of',
      'a mediados de|in the middle of', 'a finales de|at the end of', 'en los años veinte|in the twenties',
      'la antigua Roma|ancient Rome', 'el antiguo Egipto|ancient Egypt', 'la época medieval|medieval times',
      'el Imperio romano|the Roman Empire',
      // HISTORIA Y SOCIEDAD
      'el divorcio|divorce', 'la libertad de expresión|freedom of speech', 'los presos políticos|political prisoners',
      'los exiliados|exiles', 'la igualdad de oportunidades|equal opportunities', 'la propiedad|property',
      'la nacionalidad|nationality', 'el salario|salary', 'el ocio|leisure', 'la democracia|democracy',
      'la dictadura|dictatorship', 'la república|republic', 'la monarquía|monarchy', 'aprobar una ley|to pass a law',
      'legalizar un partido político|to legalize a political party', 'acoger a refugiados|to take in refugees',
      'reconocer|to recognize', 'prohibir|to ban, to forbid',
      // HITOS Y EVENTOS
      'la invención|invention', 'la rueda|wheel', 'la imprenta|printing press', 'las vacunas|vaccines',
      'el telescopio|telescope', 'la pólvora|gunpowder', 'el descubrimiento|discovery', 'el fuego|fire',
      'la electricidad|electricity', 'el ADN|DNA', 'la penicilina|penicillin', 'la aparición|emergence',
      'los medios de comunicación|the media',
      // ETAPAS DE LA VIDA
      'un bebé|a baby', 'un niño / una niña|a child', 'un/a adolescente|a teenager', 'un/a joven|a young person',
      'un/a adulto/a|an adult', 'un señor|a gentleman', 'una señora|a lady', 'una persona mayor|an elderly person',
      'la infancia|childhood', 'la adolescencia|adolescence', 'la juventud|youth', 'la madurez|maturity',
      'la vejez|old age', 'ya no|no longer', 'todavía|still'
    ]),

    unit(10, [
      // RECUERDOS Y MOMENTOS VIVIDOS
      'recordar|to remember', 'con todo detalle|in full detail', 'un recuerdo|a memory', 'intenso/a|intense',
      'especial|special', 'emocionante|exciting, moving', 'estupendo/a|great', 'formidable|tremendous',
      'sorprendente|surprising', 'horrible|horrible',
      // ACONTECIMIENTOS HISTÓRICOS
      'una guerra|a war', 'una revolución|a revolution', 'una rebelión|a rebellion', 'un atentado|a terrorist attack',
      'una crisis|a crisis', 'un enfrentamiento|a clash', 'un golpe de Estado|a coup', 'un bombardeo|a bombing',
      'un asesinato|a murder', 'una manifestación|a demonstration, a protest', 'un tsunami|a tsunami',
      'un terremoto|an earthquake', 'un huracán|a hurricane', 'un incendio|a fire', 'una epidemia|an epidemic',
      'una pandemia|a pandemic', 'un accidente|an accident', 'un discurso|a speech', 'un descubrimiento|a discovery',
      'un invento|an invention', 'un viaje|a trip',
      // EMOCIONES
      'llorar|to cry', 'reír|to laugh', 'enfadarse|to get angry', 'emocionarse|to be moved', 'el miedo|fear',
      'la vergüenza|embarrassment', 'los nervios|nerves', 'dar pena|to make someone sad', 'ponerse nervioso/a|to get nervous',
      'ponerse triste|to get sad', 'ponerse contento/a|to become happy', 'ponerse rojo/a|to blush',
      'llorar de alegría|to cry with joy', 'tener un ataque de risa|to have a laughing fit',
      'quedarse en blanco|to go blank', '¡Qué emoción!|How exciting!', '¡Qué vergüenza!|How embarrassing!',
      '¡Qué nervios!|How nerve-racking!', '¡Qué miedo!|How scary!', '¡Qué alegría!|What a joy!'
    ])
  ]);
})();
