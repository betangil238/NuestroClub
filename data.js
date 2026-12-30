// Catálogo completo, reglas y sistema de puntos ֏
// Todos los precios, condiciones y textos son fácilmente editables aquí.

const CATALOG_ITEMS = [
  // ================= EXPERIENCIAS (15) =================
  {
    id: 'cine-estrellas',
    category: 'experiencias',
    categoryLabel: 'Experiencias · Él',
    emoji: '🎬',
    title: 'Cine bajo las estrellas',
    price: 20,
    shortDesc: 'Noche de película con proyector, cobijas, pasabocas y bebidas. Tú eliges la película.',
    fullDesc: 'Una noche de cine pensada solo para los dos: proyector listo, cobijas cálidas, tus pasabocas favoritos y bebidas para acompañar. Tú tienes el control total del catálogo y eliges la película (o maratón) que quieras ver.',
    conditions: ['Reservar con 2 días de anticipación.'],
    schedule: 'A convenir según disponibilidad',
    leadTime: '2 días antes',
    leadTimeDays: 2,
    tags: ['Romántico', 'En casa', 'Plan nocturno']
  },
  {
    id: 'cita-misteriosa',
    category: 'experiencias',
    categoryLabel: 'Experiencias · Él',
    emoji: '🔮',
    title: 'Cita misteriosa',
    price: 45,
    shortDesc: 'Solo conocerás la hora, cómo debes vestirte y qué debes llevar. El resto será una sorpresa.',
    fullDesc: 'Déjate llevar sin saber el destino. Recibirás únicamente tres pistas: la hora exacta, el código de vestimenta y si necesitas llevar algo especial. Todo lo demás —el lugar, el plan y las sorpresas— lo irás descubriendo en el camino.',
    conditions: [
      'Reservar con 5 días de anticipación.',
      'Acordar presupuesto previamente.'
    ],
    schedule: 'A convenir según disponibilidad',
    leadTime: '5 días antes',
    leadTimeDays: 5,
    tags: ['Sorpresa', 'Salida', 'Especial']
  },
  {
    id: 'artistas-por-un-dia',
    category: 'experiencias',
    categoryLabel: 'Experiencias · Él',
    emoji: '🎨',
    title: 'Artistas por un día',
    price: 25,
    shortDesc: 'Una tarde para pintar, hacer cerámica o elaborar algo juntos.',
    fullDesc: 'Sacamos el lado creativo y pasamos una tarde distinta pintando, moldeando cerámica o haciendo alguna manualidad juntos. No importa el talento, importa la risa y quedarse con un recuerdo hecho por nuestras propias manos.',
    conditions: ['Reservar con 3 días de anticipación.'],
    schedule: 'Tarde a convenir',
    leadTime: '3 días antes',
    leadTimeDays: 3,
    tags: ['Creativo', 'En pareja', 'Recuerdo']
  },
  {
    id: 'sesion-fotografica',
    category: 'experiencias',
    categoryLabel: 'Experiencias · Él',
    emoji: '📸',
    title: 'Sesión fotográfica',
    price: 30,
    shortDesc: 'Una sesión de fotos personalizada, en la naturaleza, la ciudad o un lugar especial, con fotografías editadas.',
    fullDesc: 'Una sesión de fotos hecha a tu estilo o en pareja: puede ser en la naturaleza, un rincón bonito de la ciudad o un lugar significativo para los dos. Incluye selección y edición cuidada de las mejores fotografías.',
    conditions: ['Reservar con 3 días de anticipación.'],
    schedule: 'Horario ideal según luz natural',
    leadTime: '3 días antes',
    leadTimeDays: 3,
    tags: ['Creativo', 'Exterior', 'Recuerdo']
  },
  {
    id: 'picnic-romantico',
    category: 'experiencias',
    categoryLabel: 'Experiencias · Él',
    emoji: '🧺',
    title: 'Picnic romántico',
    price: 30,
    shortDesc: 'Una canasta con preparaciones caseras, frutas, bebidas y algo dulce en un lugar agradable.',
    fullDesc: 'Extendemos el mantel en un lugar tranquilo y agradable con una canasta llena de preparaciones caseras, frutas frescas, bebidas ricas y ese toque dulce perfecto para tardear sin afán.',
    conditions: [
      'Sujeto al clima.',
      'Reservar con 3 días de anticipación.'
    ],
    schedule: 'Día a convenir (buen clima)',
    leadTime: '3 días antes',
    leadTimeDays: 3,
    tags: ['Romántico', 'Exterior', 'Gastronomía']
  },
  {
    id: 'serenata-privada',
    category: 'experiencias',
    categoryLabel: 'Experiencias · Él',
    emoji: '🎹',
    title: 'Serenata privada',
    price: 40,
    shortDesc: 'Prepararé una interpretación musical especialmente para ti.',
    fullDesc: 'Un momento íntimo y único: prepararé una interpretación musical pensada especialmente para ti, con el ensayo y el cariño que merece la canción que elijas o que inspire la ocasión.',
    conditions: ['Canción y plazo acordados según su dificultad.'],
    schedule: 'A convenir según ensayo',
    leadTime: 'Según dificultad',
    leadTimeDays: 7,
    tags: ['Romántico', 'Música', 'Especial']
  },
  {
    id: 'laboratorio-helados',
    category: 'experiencias',
    categoryLabel: 'Experiencias · Él',
    emoji: '🍦',
    title: 'Laboratorio de helados',
    price: 25,
    shortDesc: 'Creamos un helado artesanal del sabor que quieras experimentar.',
    fullDesc: 'Convertimos la cocina en un laboratorio dulce: elegimos una combinación de sabores (clásica o totalmente loca) y preparamos desde cero un helado artesanal a nuestro gusto.',
    conditions: ['Reservar con una semana de anticipación.'],
    schedule: 'A convenir',
    leadTime: '1 semana antes',
    leadTimeDays: 7,
    tags: ['Gastronomía', 'Creativo', 'En casa']
  },
  {
    id: 'cocineros-por-un-dia',
    category: 'experiencias',
    categoryLabel: 'Experiencias · Él',
    emoji: '🍝',
    title: 'Cocineros por un día',
    price: 20,
    shortDesc: 'Elegimos una receta desconocida y aprendemos juntos a prepararla desde cero.',
    fullDesc: 'Escogemos un plato que ninguno haya cocinado antes, conseguimos los ingredientes y nos retamos a prepararlo juntos desde cero entre música, risas y sabor.',
    conditions: ['Reservar con 3 días de anticipación.'],
    schedule: 'A convenir',
    leadTime: '3 días antes',
    leadTimeDays: 3,
    tags: ['Gastronomía', 'En casa', 'En pareja']
  },
  {
    id: 'amanecer-juntos',
    category: 'experiencias',
    categoryLabel: 'Experiencias · Él',
    emoji: '🌄',
    title: 'Amanecer juntos',
    price: 25,
    shortDesc: 'Salimos a contemplar el amanecer, acompañados de café y desayuno.',
    fullDesc: 'Madrugamos con una buena razón: buscar un buen mirador o lugar tranquilo para ver salir el sol juntos, con café caliente y un desayuno delicioso listo para disfrutar la mañana.',
    conditions: [
      'Solo fin de semana.',
      'Sujeto al clima.'
    ],
    schedule: 'Fines de semana al amanecer',
    leadTime: 'Fin de semana',
    leadTimeDays: 2,
    tags: ['Romántico', 'Exterior', 'Mañana']
  },
  {
    id: 'carta-personalizada',
    category: 'experiencias',
    categoryLabel: 'Experiencias · Él',
    emoji: '💌',
    title: 'Carta personalizada',
    price: 15,
    shortDesc: 'Una carta escrita a mano en la que te contaré cosas que admiro de ti, recuerdos o pensamientos.',
    fullDesc: 'Sin pantallas ni mensajes rápidos: una carta escrita de puño y letra donde te contaré todo lo que admiro de ti, recuerdos favoritos que guardo o pensamientos sinceros para que la conserves siempre.',
    conditions: ['Plazo máximo de entrega de 7 días.'],
    schedule: 'Entrega en máximo 7 días',
    leadTime: 'Hasta 7 días',
    leadTimeDays: 7,
    tags: ['Romántico', 'Detalle', 'Recuerdo']
  },
  {
    id: 'turistas-ciudad',
    category: 'experiencias',
    categoryLabel: 'Experiencias · Él',
    emoji: '🗺️',
    title: 'Turistas en nuestra ciudad',
    price: 30,
    shortDesc: 'Visitaremos un lugar cultural o turístico de Medellín que ninguno conozca.',
    fullDesc: 'Como si estuviéramos de viaje sin salir de casa: elegimos un museo, mirador, barrio o rincón cultural de Medellín que ninguno haya visitado antes y salimos a explorarlo juntos.',
    conditions: ['Acordar presupuesto y disponibilidad.'],
    schedule: 'A convenir',
    leadTime: 'Según acuerdo',
    leadTimeDays: 3,
    tags: ['Salida', 'Cultura', 'Medellín']
  },
  {
    id: 'noche-desafios',
    category: 'experiencias',
    categoryLabel: 'Experiencias · Él',
    emoji: '🏆',
    title: 'Noche de desafíos',
    price: 10,
    shortDesc: 'Competencias de juegos de mesa, acertijos, cocina o habilidades, con premios simbólicos para el ganador.',
    fullDesc: 'Una velada llena de competencia sana: armamos un torneo con juegos de mesa, acertijos, miniretos culinarios o pruebas de habilidad, con premios simbólicos para quien se lleve la victoria.',
    conditions: ['Reservar con un día de anticipación.'],
    schedule: 'Noche a convenir',
    leadTime: '1 día antes',
    leadTimeDays: 1,
    tags: ['Juegos', 'Divertido', 'En casa']
  },
  {
    id: 'planta-juntos',
    category: 'experiencias',
    categoryLabel: 'Experiencias · Él',
    emoji: '🪴',
    title: 'Algo que crezca con nosotros',
    price: 20,
    shortDesc: 'Elegiremos una planta y prepararemos juntos una maceta especial.',
    fullDesc: 'Vamos por una planta que nos guste, personalizamos o decoramos su maceta juntos y le damos un lugar especial en casa para cuidarla y verla crecer al mismo tiempo que nosotros.',
    conditions: ['Reservar con 2 días de anticipación.'],
    schedule: 'A convenir',
    leadTime: '2 días antes',
    leadTimeDays: 2,
    tags: ['Creativo', 'En casa', 'Recuerdo']
  },
  {
    id: 'regalo-misterioso',
    category: 'experiencias',
    categoryLabel: 'Experiencias · Él',
    emoji: '🎁',
    title: 'Regalo misterioso',
    price: 30,
    shortDesc: 'Un pequeño detalle escogido por mí, inspirado en algo que hayas mencionado anteriormente.',
    fullDesc: 'La prueba de que sí presto atención: un detalle elegido especialmente para ti, inspirado en algún comentario, antojo o idea que hayas soltado hace un tiempo.',
    conditions: ['Presupuesto máximo previamente acordado.'],
    schedule: 'Entrega a convenir',
    leadTime: 'Según presupuesto',
    leadTimeDays: 3,
    tags: ['Sorpresa', 'Detalle', 'Especial']
  },
  {
    id: 'escapada-finde',
    category: 'experiencias',
    categoryLabel: 'Experiencias · Él',
    emoji: '🧭',
    title: 'Escapada de fin de semana',
    price: 150,
    shortDesc: 'Planificaremos una experiencia fuera de la ciudad, incluyendo actividades y alojamiento.',
    fullDesc: 'El premio mayor de la tienda: desconectamos de la rutina con una escapada de fin de semana fuera de la ciudad, planificando juntos el destino, alojamiento y actividades inolvidables.',
    conditions: [
      'Reservar con 3 semanas de anticipación.',
      'Presupuesto acordado por ambos.'
    ],
    schedule: 'Fin de semana completo',
    leadTime: '3 semanas antes',
    leadTimeDays: 21,
    tags: ['Viaje', 'Premio mayor', 'Especial'],
    featured: true
  },

  // ================= SERVICIOS ESPECIALES (8) =================
  {
    id: 'cena-exclusiva',
    category: 'servicios',
    categoryLabel: 'Servicios · Él',
    emoji: '✨',
    title: 'Cena Exclusiva en Casa',
    price: 30,
    shortDesc: 'Una noche común convertida en una experiencia inolvidable. Tú eliges el plato y yo lo preparo con todo el detalle.',
    fullDesc: 'Déjame convertir una noche común en una experiencia inolvidable. Tú eliges el plato que deseas disfrutar, y yo me encargo de prepararlo con todo el cuidado y cariño que mereces. Desde la selección de ingredientes hasta el último detalle en la mesa, cada momento estará diseñado para que solo te preocupes por disfrutar. ¿Quien dijo que con la comida no se juega?\n\nUna cena hecha a tu medida, porque no hay mejor manera de demostrar amor que a través de un plato preparado con el corazón. ❤️✨',
    howItWorks: [
      '1️⃣ Elige tu plato favorito – Puede ser un clásico que amas o un antojo especial.',
      '2️⃣ Yo lo preparo para ti – Con ingredientes frescos y todo el detalle de un restaurante exclusivo.',
      '3️⃣ Disfrutamos juntos – Un ambiente acogedor, buena música y la mejor compañía.'
    ],
    conditions: [
      '1️⃣ En la casa solo podemos estar los dos.',
      '2️⃣ Servicio debe ser reservado con 1 semana y media de anticipación, con el fin de capacitar al chef de ser necesario y adquirir los mejores ingredientes.'
    ],
    schedule: '7:00 pm – 10:00 pm · Viernes a Domingo',
    leadTime: '1 semana y media',
    leadTimeDays: 10,
    tags: ['Gastronomía', 'En casa', 'Romántico']
  },
  {
    id: 'masaje-relajante',
    category: 'servicios',
    categoryLabel: 'Servicios · Él',
    emoji: '🌿',
    title: 'Masaje Relajante de Cuerpo Completo',
    price: 30,
    shortDesc: 'Un momento de paz y desconexión total durante 30 minutos para aliviar cada tensión y estrés acumulado.',
    fullDesc: 'Déjame regalarte un momento de paz y desconexión total. A través de un masaje de cuerpo completo, literalmente completo! durante 30 minutos aliviaré cada tensión y estrés acumulado, permitiéndote sumergirte en una experiencia de relajación profunda.\n\nPorque te mereces este respiro, porque quiero verte descansar… y porque no hay mejor manera de consentirte. 💖✨',
    howItWorks: [
      '1️⃣ Tú solo relájate – Preparo un ambiente cálido y acogedor para que te sientas completamente cómoda.',
      '2️⃣ Masaje a tu medida – Desde movimientos suaves y relajantes hasta técnicas más profundas según lo que necesites.',
      '3️⃣ Un momento solo para ti – Con aromas, música y todo lo necesario para que te olvides del mundo por un rato.'
    ],
    conditions: [
      '1️⃣ En la casa solo podemos estar los dos.',
      '2️⃣ Servicio debe ser reservado con 2 días de anticipación.'
    ],
    schedule: '7:00 pm – 9:00 pm · Domingo a Domingo',
    leadTime: '2 días antes',
    leadTimeDays: 2,
    tags: ['Relajación', 'En casa', 'Consentir']
  },
  {
    id: 'desayuno-cama',
    category: 'servicios',
    categoryLabel: 'Servicios · Él',
    emoji: '🌸',
    title: 'Desayuno en la Cama',
    price: 15,
    shortDesc: 'Desayuno personalizado servido en bandeja con flores, nota especial y tus favoritos sin moverte de la cama.',
    fullDesc: 'Comienza el día de la manera más especial. Te prepararé un delicioso desayuno en la cama, con todo lo que te gusta, para que puedas disfrutar de un despertar relajado y lleno de sabor.\n\nEs la forma más dulce de empezar el día, ¡y lo mejor es que es todo para ti! 💖✨',
    howItWorks: [
      '1️⃣ Selección de tus favoritos – Desayuno personalizado con tus platos preferidos: croissants, jugos frescos, frutas, café o té, y algo dulce si lo deseas.',
      '2️⃣ Te lo llevo a la cama – Todo perfectamente presentado en una bandeja, con un toque de amor: flores, una pequeña nota o algo especial para ti.',
      '3️⃣ Comodidad y tranquilidad – Tú solo relájate mientras disfrutas de un delicioso desayuno sin tener que moverte de la cama.'
    ],
    conditions: [
      '1️⃣ Debemos haber pasado la noche juntos.',
      '2️⃣ Servicio debe ser reservado con 1 día de anticipación.'
    ],
    schedule: '6:00 am – 8:00 am · Domingo a Domingo',
    leadTime: '1 día antes',
    leadTimeDays: 1,
    tags: ['Mañana', 'En casa', 'Consentir']
  },
  {
    id: 'cata-vinos-cervezas',
    category: 'servicios',
    categoryLabel: 'Servicios · Él',
    emoji: '🍷',
    title: 'Cata de Vinos o Cervezas en Casa',
    price: 50,
    shortDesc: 'Experiencia sensorial con selección personalizada de vinos o cervezas artesanales y maridaje gourmet.',
    fullDesc: 'Transforma una noche común en una experiencia sensorial única con una cata personalizada de vinos o cervezas. Te guiaré a través de una selección especial, permitiéndote descubrir nuevos sabores mientras disfrutas de una velada íntima y elegante.\n\nEs la manera ideal de disfrutar de una noche de descubrimiento y relajación, sin salir de casa, pero sintiéndote como en un lugar exclusivo. 🍷✨',
    howItWorks: [
      '1️⃣ Selección personalizada – Elegiré una variedad de vinos o cervezas artesanales, cada uno con su propio perfil de sabor y características. Si prefieres uno de los dos, lo ajusto a tus gustos.',
      '2️⃣ Maridaje perfecto – Te acompañaré con recomendaciones de pequeños bocados gourmet (quesos, vegetales, panes, frutos secos o tapas) que complementarán cada bebida y elevarán la experiencia.',
      '3️⃣ Cata guiada – Juntos exploraremos los aromas, colores y sabores de cada vino o cerveza, creando un momento de aprendizaje y disfrute.',
      '4️⃣ Ambiente acogedor – Todo preparado en un ambiente relajado, con luces suaves, música tranquila y una atmósfera diseñada para disfrutar cada sorbo.'
    ],
    conditions: [
      '1️⃣ Debemos estar solos.',
      '2️⃣ Servicio debe ser reservado con 1 semana de anticipación para acordar horario.',
      '⚠️ Excluido del Free Pass.'
    ],
    schedule: 'Cualquier hora sin interferir con trabajo o cursos',
    leadTime: '1 semana antes',
    leadTimeDays: 7,
    excludeFreePass: true,
    tags: ['Gastronomía', 'En casa', 'Especial']
  },
  {
    id: 'paseo-sorpresa',
    category: 'servicios',
    categoryLabel: 'Servicios · Él',
    emoji: '🌟',
    title: 'Paseo Sorpresa',
    price: 70,
    shortDesc: 'Un paseo diseñado solo para ti a un rincón tranquilo de la ciudad o un lugar escondido en la naturaleza.',
    fullDesc: 'Déjame sorprenderte con una experiencia única: un paseo diseñado solo para ti. Te guiaré a un destino especial, ya sea un rincón tranquilo en la ciudad o un lugar escondido en la naturaleza, pensado para disfrutar juntos de un día fuera de lo común.\n\nUn paseo pensado para desconectar del día a día, compartir risas y crear recuerdos que durarán mucho tiempo. Todo, en un entorno mágico y especial, solo para nosotros. 🌿💖',
    howItWorks: [
      '1️⃣ Planificación secreta – Yo me encargaré de toda la planificación: elegir el lugar, el transporte (si es necesario) y los detalles que harán del paseo una experiencia inolvidable.',
      '2️⃣ Elige el tipo de paseo – Comer, divertirte, despejarte de la ciudad y conectar con la naturaleza, conocer un lugar cultural.',
      '3️⃣ Sorpresa y descubrimiento – Tú solo prepárate para disfrutar de un día sin preocupaciones, donde te sorprenderé en cada paso con pequeños detalles y momentos especiales.',
      '4️⃣ Comodidad y disfrute – Tendrás todo lo necesario para que el paseo sea cómodo y placentero: agua, bocados deliciosos, música ambiental y todo lo que haga falta para que solo te concentres en disfrutar.'
    ],
    conditions: ['1️⃣ Servicio debe ser reservado con 1 semana de anticipación.'],
    schedule: 'Semana: 6:00 pm – 10:00 pm · Sáb y Dom: 5:00 am – 10:00 pm',
    leadTime: '1 semana antes',
    leadTimeDays: 7,
    tags: ['Sorpresa', 'Salida', 'Especial'],
    featured: true
  },
  {
    id: 'clases-baile',
    category: 'servicios',
    categoryLabel: 'Servicios · Él',
    emoji: '💃',
    title: 'Clases de Baile Personalizadas',
    price: 5,
    shortDesc: '1 hora privada adaptada a tus gustos y nivel: salsa, bachata, porro, merengue o tropical.',
    fullDesc: '¡Es hora de mover el cuerpo y disfrutar de la música! Te ofrezco clases privadas de baile adaptadas a tus gustos y nivel, donde aprenderás nuevos pasos durante 1 hora, mejorarás tu coordinación y, sobre todo, disfrutarás de cada momento. Ya sea que quieras aprender un ritmo sensual, divertido o energético, este espacio es solo para ti.\n\n¡Que la música te guíe y tus pies sigan el ritmo! Aprende a bailar de manera divertida, sin presiones, y disfruta de la energía que el baile trae a tu vida. 💃✨',
    howItWorks: [
      '1️⃣ Elección del estilo de baile – Elige el ritmo que más te guste: salsa, bachata, porro, merengue o tropical.',
      '2️⃣ Clases a tu ritmo – Ya seas principiante o tengas algo de experiencia, las clases se adaptan a tu nivel y ritmo, siempre enfocados en que disfrutes cada paso.',
      '3️⃣ Aprendizaje divertido y sin presión – No importa si te equivocas o eres un experto, el objetivo es aprender de manera divertida y relajada, sin preocupaciones.',
      '4️⃣ Música, ambiente y energía – Con una atmósfera agradable y música vibrante, cada clase será una experiencia de disfrute y conexión, perfecta para relajarte y mejorar tu confianza al bailar.'
    ],
    conditions: [
      '1️⃣ Servicio solicitado con 2 horas de anticipación.',
      '⚠️ Excluido del Free Pass.'
    ],
    schedule: 'Semana: 6:00 pm – 10:00 pm · Sáb y Dom: 5:00 am – 10:00 pm',
    leadTime: '2 horas antes',
    leadTimeDays: 0.1,
    excludeFreePass: true,
    tags: ['Música', 'Divertido', 'Accesible']
  },
  {
    id: 'acompanamiento-diligencias',
    category: 'servicios',
    categoryLabel: 'Servicios · Él',
    emoji: '🚗',
    title: 'Acompañamiento a Diligencias y Escolta',
    price: 5,
    shortDesc: 'Acompañamiento confiable en trámites, bancos o notarías, más servicio de escolta personalizada.',
    fullDesc: 'Ofrezco un servicio exclusivo y confiable de acompañamiento para que puedas realizar tus diligencias y trámites con total comodidad y seguridad. Ya sea que necesites ayuda en la gestión de documentos, visitas a instituciones o simplemente una presencia confiable, yo estaré allí para facilitar todo el proceso. Además, si lo deseas, puedo brindarte el servicio de escolta personal para garantizar tu seguridad en cualquier desplazamiento.\n\nUn servicio pensado para brindarte comodidad, seguridad y tranquilidad, asegurando que puedas enfocarte en lo que realmente importa mientras yo me encargo del resto. 🌟',
    howItWorks: [
      '1️⃣ Acompañamiento a tus diligencias – Te acompañaré durante el proceso de cualquier trámite, ya sea en oficinas gubernamentales, entidades bancarias, notarías o cualquier otro lugar.',
      '2️⃣ Asistencia en trámites – Si necesitas realizar trámites complejos o largos, estaré contigo en todo momento para hacer que el proceso sea más ágil y menos estresante.',
      '3️⃣ Escolta Personalizada – Si lo necesitas, te ofreceré un servicio de escolta para garantizar tu seguridad durante el desplazamiento, asegurándome de que llegues a tu destino sin preocupaciones.',
      '4️⃣ Confianza y tranquilidad – Mi compromiso es que te sientas segura y respaldada en todo momento, y que cada diligencia se realice de manera eficiente y sin complicaciones.'
    ],
    conditions: ['1️⃣ Servicio solicitado con 1 día de anticipación.'],
    schedule: 'Semana: 6:00 pm – 10:00 pm · Sáb y Dom: 5:00 am – 10:00 pm',
    leadTime: '1 día antes',
    leadTimeDays: 1,
    tags: ['Práctico', 'Apoyo', 'Accesible']
  },
  {
    id: 'jueguito-rol',
    category: 'servicios',
    categoryLabel: 'Servicios · Él',
    emoji: '🤫',
    title: 'Jueguito de rol',
    price: 35,
    shortDesc: 'Experiencia diseñada para salir de la rutina y subir la temperatura con un escenario preparado y detalles.',
    fullDesc: 'Esta experiencia es diseñada para salir de la rutina y subir la temperatura con un jueguito provocador 🤭',
    howItWorks: [
      '• Elección de un juego de rol.',
      '• Un escenario preparado y con detalles que brinden realismo a la experiencia.',
      '• Innovación y cositas picantes que no hace falta contar.'
    ],
    conditions: [
      'Este servicio debe ser pedido con 1 semana de anticipación.',
      'Puede ser reservado máximo una vez por mes (porque necesito creatividad chiqui).',
      'Debemos estar solos en casa así que una vez solicitado, se buscará la fecha y el lugar más propicio para hacerlo.',
      'Días antes te diré el juego de rol elegido para que puedas meterte en el papel tú también.',
      'Tienes derecho a opinar o sugerir un cambio de rol porque esto es una democracia no un régimen totalitario 🫰'
    ],
    schedule: 'Lun–Vie: 7:00 pm – 10:00 pm · Sáb y Dom: 4:00 pm – 11:00 pm',
    leadTime: '1 semana antes',
    leadTimeDays: 7,
    tags: ['Íntimo', 'En casa', 'Mensual']
  },

  // ================= PREMIOS DE ELLA (4) =================
  {
    id: 'ella-santa-elena',
    category: 'ella',
    categoryLabel: 'Premios de ella',
    emoji: '⛰️',
    title: 'Subidita a Santa Elena a algún restaurante',
    price: null,
    priceLabel: 'Precio por definir',
    shortDesc: 'Plan para subir a Santa Elena y compartir en un restaurante con buen ambiente, comida rica y aire fresco.',
    fullDesc: 'Una escapada cerquita de la ciudad: subimos a Santa Elena sin afán, escogemos un restaurante bonito y disfrutamos una comida especial rodeados de naturaleza.',
    conditions: [
      'Precio en ֏ pendiente por acordar entre ambos.',
      'Presupuesto y restaurante acordados previamente.'
    ],
    schedule: 'A convenir según disponibilidad',
    leadTime: 'Por acordar',
    leadTimeDays: 2,
    tags: ['De ella', 'Salida', 'Gastronomía', 'Santa Elena']
  },
  {
    id: 'ella-vueltica-oriente',
    category: 'ella',
    categoryLabel: 'Premios de ella',
    emoji: '🛣️',
    title: 'Vueltica por Oriente',
    price: null,
    priceLabel: 'Precio por definir',
    shortDesc: 'Paseo relajado por el Oriente antioqueño para cambiar de aire, parar donde nos provoque y disfrutar juntos.',
    fullDesc: 'Un recorrido sin prisa por los pueblos o miradores del Oriente antioqueño: buena música en el camino, paradas improvisadas por café o algo rico y tiempo de calidad lejos de la rutina.',
    conditions: [
      'Precio en ֏ pendiente por acordar entre ambos.',
      'Acordar ruta, horario y presupuesto previamente.'
    ],
    schedule: 'Fin de semana o día libre a convenir',
    leadTime: 'Por acordar',
    leadTimeDays: 3,
    tags: ['De ella', 'Paseo', 'Oriente']
  },
  {
    id: 'ella-gastronomia-autor',
    category: 'ella',
    categoryLabel: 'Premios de ella',
    emoji: '🍽️',
    title: 'Experiencia gastronómica de autor',
    price: null,
    priceLabel: 'Precio por definir',
    shortDesc: 'Una cita especial en un restaurante de cocina de autor para descubrir sabores y platos creativos.',
    fullDesc: 'Nos arreglamos y nos regalamos una experiencia gastronómica de autor en un restaurante distinto: probar propuestas creativas, maridajes y disfrutar de una velada inolvidable.',
    conditions: [
      'Precio en ֏ pendiente por acordar entre ambos.',
      'Reservar restaurante y acordar presupuesto previamente.'
    ],
    schedule: 'Según reserva del restaurante',
    leadTime: 'Por acordar',
    leadTimeDays: 5,
    tags: ['De ella', 'Gastronomía', 'Especial']
  },
  {
    id: 'ella-jugar-billar',
    category: 'ella',
    categoryLabel: 'Premios de ella',
    emoji: '🎱',
    title: 'Ir a jugar billar',
    price: null,
    priceLabel: 'Precio por definir',
    shortDesc: 'Un plan divertido y relajado para ir a jugar billar, retarnos entre risas y pasar un buen rato.',
    fullDesc: 'Tarde o noche distinta entre tacos, carambolas y competencia sana: vamos a jugar billar, nos acompañamos con algo de tomar y disfrutamos un plan sencillo pero buenísimo.',
    conditions: [
      'Precio en ֏ pendiente por acordar entre ambos.',
      'Sujeto a disponibilidad de horario.'
    ],
    schedule: 'A convenir',
    leadTime: 'Por acordar',
    leadTimeDays: 1,
    tags: ['De ella', 'Juegos', 'Salida']
  },

  // ================= PASES ESPECIALES Y COMODINES (6) =================
  {
    id: 'free-pass',
    category: 'pases',
    categoryLabel: 'Pases y Comodines',
    emoji: '🩵',
    title: 'Free Pass',
    price: null,
    priceLabel: 'Precio original',
    shortDesc: 'Elige un servicio de tu propia tienda e invierte los roles: esta vez seré yo quien te lo brinde.',
    fullDesc: 'Este pase te permite elegir un servicio de tu propia tienda e invertir los roles: esta vez seré yo quien te lo brinde. Ideal para disfrutar en primera fila de lo que normalmente tú preparas.',
    conditions: [
      'Se conserva el precio y las condiciones originales.',
      'Excluye cata de vinos y clases de baile.',
      'Sujeto a disponibilidad de ambos.'
    ],
    schedule: 'Según el servicio elegido',
    leadTime: 'Según el servicio',
    leadTimeDays: 0,
    passType: 'free-pass',
    tags: ['Comodín', 'Roles invertidos']
  },
  {
    id: 'reverse-card',
    category: 'pases',
    categoryLabel: 'Pases y Comodines',
    emoji: '🔄',
    title: 'Reverse Card',
    price: 10,
    priceLabel: '֏10 + servicio',
    shortDesc: 'Transforma un servicio individual de cualquiera de las tiendas en una actividad que realizaremos juntos.',
    fullDesc: '¿Por qué disfrutarlo solo uno si pueden ser los dos? Esta carta convierte cualquier servicio individual de cualquiera de las tiendas en una experiencia compartida.',
    conditions: [
      'Se paga adicionalmente el precio del servicio elegido (֏10 + valor del servicio).',
      'Ambos debemos estar de acuerdo.'
    ],
    schedule: 'Según el servicio elegido',
    leadTime: 'Según el servicio',
    leadTimeDays: 0,
    passType: 'reverse-card',
    tags: ['Comodín', 'En pareja']
  },
  {
    id: 'golden-ticket',
    category: 'pases',
    categoryLabel: 'Pases y Comodines',
    emoji: '🌟',
    title: 'Golden Ticket',
    price: 60,
    shortDesc: 'Puedes solicitar una experiencia que todavía no exista en la tienda.',
    fullDesc: 'El comodín de la imaginación: te abre la puerta a pedir cualquier experiencia personalizada que aún no esté en el catálogo, hecha a medida de un deseo especial.',
    conditions: [
      'Debe ser viable y respetar los límites de ambos.',
      'Debe ajustarse a un presupuesto acordado.',
      'Máximo uno al mes.'
    ],
    schedule: 'A convenir según la idea',
    leadTime: 'Por acordar',
    leadTimeDays: 7,
    passType: 'golden-ticket',
    tags: ['Comodín', 'Personalizado', 'Mensual'],
    featured: true
  },
  {
    id: 'mystery-box',
    category: 'pases',
    categoryLabel: 'Pases y Comodines',
    emoji: '🎲',
    title: 'Mystery Box',
    price: 15,
    shortDesc: 'Recibirás aleatoriamente un premio de una selección de servicios entre ֏15 y ֏30, sin saber cuál te tocará.',
    fullDesc: '¡Gira la caja misteriosa! Te tocará al azar un premio del catálogo cuyo valor esté entre ֏15 y ֏30. Una ganga emocionante si te gusta la sorpresa.',
    conditions: [
      'Los premios disponibles tienen un valor entre ֏15 y ֏30.',
      'Se permite cambiar una vez el resultado (1 re-intento).'
    ],
    schedule: 'Según el premio obtenido',
    leadTime: 'Según el premio',
    leadTimeDays: 0,
    passType: 'mystery-box',
    tags: ['Comodín', 'Sorpresa', 'Juego']
  },
  {
    id: 'tu-decides',
    category: 'pases',
    categoryLabel: 'Pases y Comodines',
    emoji: '👑',
    title: 'Tú decides',
    price: 25,
    shortDesc: 'Durante una salida de máximo cuatro horas, tú eliges las actividades, la música, el lugar y el plan.',
    fullDesc: 'Por cuatro horas tienes la corona: tú defines a dónde vamos, qué música suena, qué comemos y qué actividades hacemos. Sin discusiones, solo disfrutar tu plan ideal.',
    conditions: [
      'Salida de máximo 4 horas.',
      'Sujeto a disponibilidad y presupuesto acordado.',
      'Decisiones compatibles con los límites de ambos.'
    ],
    schedule: 'Bloque de hasta 4 horas',
    leadTime: 'Por acordar',
    leadTimeDays: 1,
    passType: 'tu-decides',
    tags: ['Comodín', 'Salida', 'Control total']
  },
  {
    id: 'team-pass',
    category: 'pases',
    categoryLabel: 'Pases y Comodines',
    emoji: '🤝',
    title: 'Team Pass',
    price: null,
    priceLabel: 'Variable (dividido)',
    shortDesc: 'Podemos unir nuestros puntos para reclamar una experiencia que disfrutemos juntos.',
    fullDesc: '¿Hay un premio grande que los dos quieren? Con el Team Pass juntamos los ֏ de ambas billeteras y lo canjeamos en equipo, eligiendo cuánto aporta cada uno.',
    conditions: [
      'Ambos deben aceptar el servicio.',
      'Ambos deben acordar la cantidad de puntos que aportará cada uno.'
    ],
    schedule: 'Según la experiencia elegida',
    leadTime: 'Según la experiencia',
    leadTimeDays: 0,
    passType: 'team-pass',
    tags: ['Comodín', 'Cooperativo', 'En pareja']
  }
];

// Explicación de la moneda simbólica ֏
const CURRENCY_INFO = {
  symbol: '֏',
  name: 'Puntos de Juego (֏)',
  tagline: 'Una moneda simbólica creada solo para nosotros dos: convierte planes cotidianos, retos y complicidad en experiencias inolvidables.',
  pillars: [
    {
      emoji: '💛',
      title: '¿Qué es un ֏?',
      text: 'Cada ֏ es un punto simbólico sin valor monetario real. No compra cosas materiales ni reemplaza detalles espontáneos: es la moneda de nuestro juego para premiar la creatividad, los retos cumplidos y el tiempo de calidad.'
    },
    {
      emoji: '⚖️',
      title: '¿Cómo se considera ganado?',
      text: 'Un punto solo entra a la billetera cuando la actividad se completa según su criterio y ambos lo confirman. Nadie puede auto-asignarse puntos si la misión, reto o regla no se cerró de acuerdo con lo pactado.'
    },
    {
      emoji: '✨',
      title: 'Equidad y buen juego',
      text: 'Los premios nunca son una obligación rígida: siempre respetan disponibilidad, límites y acuerdos previos. Si algo no se puede hacer en la fecha acordada, se reprograma o se devuelven los ֏ íntegros.'
    },
    {
      emoji: '🎁',
      title: 'Bonos y temporadas',
      text: 'En cumpleaños, aniversarios o fechas especiales podemos activar bonificaciones o retos dobles. También podemos lanzar servicios temporales y promociones por tiempo limitado.'
    }
  ],
  guideRanges: [
    { range: '֏5 – ֏15', label: 'Detalles y rápidos', example: 'Baile, diligencias, noche de desafíos, desayuno en cama, carta' },
    { range: '֏20 – ֏35', label: 'Experiencias clásicas', example: 'Cine, cocina, cena en casa, masaje, picnic, sesión de fotos, rol' },
    { range: '֏40 – ֏70', label: 'Planes memorables', example: 'Serenata, cita misteriosa, cata, Golden Ticket, paseo sorpresa' },
    { range: '֏150', label: 'Gran objetivo', example: 'Escapada de fin de semana (¡ideal para Team Pass!)' }
  ]
};

// 12 actividades para ganar puntos con definición exacta de cuándo cuentan
const EARNING_ACTIVITIES = [
  {
    id: 'earn-mesa',
    emoji: '♟️',
    title: 'Ganar un juego de mesa',
    points: 3,
    both: false,
    shortWhat: 'Victoria limpia en una partida completa de cualquier juego de mesa, cartas o estrategia.',
    criteria: 'Se considera ganado al terminar la partida oficial bajo las reglas acordadas (no cuentan rondas de prueba ni partidas interrumpidas). Si hay empate, no se suman puntos o se juega desempate.',
    example: 'Ejemplo: Ganar una partida de Catan, Uno, ajedrez o parqués pactada como válida para puntos.'
  },
  {
    id: 'earn-conocimientos',
    emoji: '🧠',
    title: 'Acertar un reto de conocimientos sobre el otro',
    points: 2,
    both: false,
    shortWhat: 'Responder correctamente una pregunta o trivia sobre gustos, recuerdos o detalles de tu pareja.',
    criteria: 'Se considera ganado cuando la otra persona valida la respuesta como correcta en un reto formal (por ejemplo, una ronda acordada de 1 a 3 preguntas). No aplica por preguntas improvisadas cada cinco minutos.',
    example: 'Ejemplo: Adivinar el plato que pediría en cierto restaurante, la fecha de un recuerdo o su canción favorita.'
  },
  {
    id: 'earn-semanal',
    emoji: '📅',
    title: 'Completar un desafío semanal',
    points: 5,
    both: false,
    shortWhat: 'Cumplir el reto creativo, personal o de pareja pactado al inicio de la semana.',
    criteria: 'Se considera ganado si se cumple al 100% dentro del plazo de 7 días acordado y hay evidencia o confirmación mutua (foto, registro o visto bueno de la pareja).',
    example: 'Ejemplo: Cocinar algo nuevo, leer un capítulo juntos, desconectarse del celular una noche o cumplir una meta semanal.'
  },
  {
    id: 'earn-habilidad',
    emoji: '🎓',
    title: 'Aprender juntos una habilidad nueva',
    points: 10,
    both: true,
    shortWhat: 'Explorar y practicar juntos una actividad o habilidad que ninguno dominaba.',
    criteria: 'Se considera ganado para AMBOS (+10 c/u) cuando terminan el proceso mínimo acordado (por ejemplo, una clase, taller o varias sesiones) y pueden demostrar el resultado básico.',
    example: 'Ejemplo: Aprender a preparar sushi, bailar una canción completa de salsa, tocar unos acordes o hacer origami.'
  },
  {
    id: 'earn-mision-secreta',
    emoji: '🕵️',
    title: 'Completar una misión secreta',
    points: 5,
    both: false,
    shortWhat: 'Ejecutar una pequeña sorpresa o misión encubierta previamente definida sin ser descubierto antes de tiempo.',
    criteria: 'Se considera ganado cuando se revela la misión cumplida y se confirma que respetó el objetivo y las reglas acordadas (y sin arruinar el factor sorpresa).',
    example: 'Ejemplo: Dejar una nota escondida donde la encuentre cierto día, preparar su snack favorito de la nada o lograr una foto específica.'
  },
  {
    id: 'earn-culinario',
    emoji: '👨‍🍳',
    title: 'Ganar un reto culinario',
    points: 5,
    both: false,
    shortWhat: 'Competir preparando un plato, bebida o postre y llevarse la mejor calificación.',
    criteria: 'Se considera ganado cuando ambos terminan su preparación dentro del tiempo pactado y se define el ganador según criterios claros (sabor, presentación y creatividad) o voto neutral si aplica.',
    example: 'Ejemplo: Duelo de mejores tacos, mejor cóctel sin alcohol o postre en 30 minutos.'
  },
  {
    id: 'earn-deportivo',
    emoji: '🏃',
    title: 'Completar un reto deportivo conjunto',
    points: 5,
    both: true,
    shortWhat: 'Lograr juntos una meta física o de movimiento adaptada al ritmo de los dos.',
    criteria: 'Se considera ganado para AMBOS (+5 c/u) cuando ambos completan el reto acordado de principio a fin, sin abandonar antes de la meta definida.',
    example: 'Ejemplo: Caminata ecológica completa, rodar 10 km en bici, subir un cerro o terminar una rutina juntos.'
  },
  {
    id: 'earn-escape',
    emoji: '🔐',
    title: 'Resolver juntos un escape room',
    points: 10,
    both: true,
    shortWhat: 'Escapar o resolver un misterio completo en equipo (presencial, de mesa o digital).',
    criteria: 'Se considera ganado para AMBOS (+10 c/u) únicamente si logran resolver el escape room dentro del tiempo límite oficial sin rendirse.',
    example: 'Ejemplo: Completar una sala de escape en Medellín o un juego de misterio en casa.'
  },
  {
    id: 'earn-fotografico',
    emoji: '📷',
    title: 'Ganar un desafío fotográfico',
    points: 5,
    both: false,
    shortWhat: 'Tomar la mejor foto cumpliendo una temática, encuadre o reto creativo definido.',
    criteria: 'Se considera ganado al entregar las fotos dentro del tiempo acordado y elegir la ganadora por votación mutua o de un amigo/familiar neutral.',
    example: 'Ejemplo: Mejor foto de atardecer, reflejos en la ciudad o retrato espontáneo con el celular.'
  },
  {
    id: 'earn-mensual',
    emoji: '🏅',
    title: 'Completar un reto mensual importante',
    points: 20,
    both: false,
    shortWhat: 'Cumplir un objetivo grande y sostenido durante todo un mes calendario.',
    criteria: 'Se considera ganado al finalizar el mes habiendo cumplido el criterio exacto pactado el día 1 (por ejemplo, constancia mínima del 80–100% o lograr un hito concreto) con verificación de ambos.',
    example: 'Ejemplo: Completar un mes de hábito saludable, terminar un proyecto creativo o ahorrar para una meta acordada.'
  },
  {
    id: 'earn-iniciativa',
    emoji: '💡',
    title: 'Tomar la iniciativa en planes juntos',
    points: 2,
    both: false,
    shortWhat: 'Proponer, organizar o sacar adelante un plan para compartir en pareja sin esperar a que el otro lo haga.',
    criteria: 'Se considera ganado cuando propones una idea concreta (actividad, día u horario) y ambos acuerdan realizarla o se concreta efectivamente. No aplica para preguntas vagas como "¿qué hacemos hoy?".',
    example: 'Ejemplo: Proponer y coordinar una salida a comer, armar una noche de película o planear una escapada de domingo.'
  },
  {
    id: 'earn-detalle-mano',
    emoji: '💌',
    title: 'Detalle hecho a mano (en democracia)',
    points: 5,
    both: false,
    shortWhat: 'Sorprender con un detalle no planeado hecho a mano (una carta, manualidad o gesto significativo no necesariamente comprado).',
    criteria: 'Sujeto a votación democrática entre ambos. Contrapropuesta activa: +5 ֏ únicamente por detalles hechos a mano o con esfuerzo personal (frente a la idea inicial de +3 ֏ por detalles no planeados), para no convertir los ֏ en una forma de "comprar puntos".',
    example: 'Ejemplo: Escribir una carta a mano, hacer una ilustración, preparar algo artesanal o crear un gesto único sin comprarlo.'
  }
];

// 7 penalizaciones exclusivas dentro del juego
const PENALTIES = [
  {
    id: 'pen-apuesta',
    emoji: '🎲',
    title: 'Perder una apuesta voluntaria',
    points: -3,
    shortWhat: 'Aplica únicamente cuando ambos aceptan apostar puntos antes de conocer el resultado.',
    criteria: 'Solo es válida si la apuesta fue explícita y ambos dijeron "acepto" antes de empezar. Nunca se cobra por bromas o suposiciones.'
  },
  {
    id: 'pen-reto-fallado',
    emoji: '⏱️',
    title: 'Fallar un reto aceptado con penalización',
    points: -2,
    shortWhat: 'Cuando se acepta un desafío sabiendo de antemano que tiene penalización si no se logra.',
    criteria: 'La penalización debe haberse pactado antes de iniciar el reto. Si surgió un imprevisto real (salud, trabajo o fuerza mayor), se pausa sin descontar.'
  },
  {
    id: 'pen-trampa',
    emoji: '🃏',
    title: 'Hacer trampa en un juego',
    points: -5,
    shortWhat: 'Alterar deliberadamente reglas, cartas, turnos o resultados en un juego válido por puntos.',
    criteria: 'Aplica cuando la trampa es evidente o admitida y rompe la dinámica justa del juego. Además de −5 ֏, la partida no otorga puntos.'
  },
  {
    id: 'pen-abandonar',
    emoji: '🚪',
    title: 'Abandonar una misión sin justificación',
    points: -2,
    shortWhat: 'Dejar tirada una misión o reto activo sin avisar ni tener una razón válida.',
    criteria: 'No aplica si se avisa con respeto por cansancio, salud o un compromiso real. El juego jamás castiga cuidarse o priorizar la vida real.'
  },
  {
    id: 'pen-regla',
    emoji: '📏',
    title: 'Incumplir una regla de un desafío',
    points: -3,
    shortWhat: 'Romper una condición clara y específica de un desafío en curso.',
    criteria: 'Aplica solo si la regla estaba claramente acordada desde el principio y se incumple durante el reto (ej: mirar el celular en una noche sin pantallas).'
  },
  {
    id: 'pen-acuerdo',
    emoji: '🤝',
    title: 'No cumplir con un acuerdo',
    points: -3,
    shortWhat: 'Incumplir un compromiso o acuerdo previamente pactado entre los dos.',
    criteria: 'Aplica cuando ambos confirmaron claramente un acuerdo y una de las partes no lo cumple sin avisar ni renegociarlo antes. No aplica ante emergencias o fuerza mayor.'
  },
  {
    id: 'pen-tarde',
    emoji: '⏰',
    title: 'Llegar tarde a algo sin avisar',
    points: -3,
    shortWhat: 'Presentarse después de la hora acordada a un plan, cita o compromiso sin dar aviso previo.',
    criteria: 'Aplica cuando hay una hora confirmada, se llega tarde sin enviar mensaje ni llamada avisando antes de la hora pactada. No aplica por emergencias reales.'
  }
];

// 7 reglas generales de la tienda
const GENERAL_RULES = [
  {
    emoji: '🪙',
    title: 'Sin valor monetario',
    text: 'Los puntos (֏) no tienen valor monetario real ni se intercambian por dinero. Son una excusa divertida para crear recuerdos juntos.'
  },
  {
    emoji: '🤝',
    title: 'Disponibilidad y consentimiento',
    text: 'Todos los premios, servicios y pases requieren disponibilidad y consentimiento entusiasta de ambos.'
  },
  {
    emoji: '↩️',
    title: 'Garantía de reprogramación o reembolso',
    text: 'Si un servicio no se puede prestar en la fecha elegida, se reprograma sin problema o se devuelven el 100% de los ֏.'
  },
  {
    emoji: '🏷️',
    title: 'Servicios temporales y ofertas',
    text: 'Podemos crear premios de temporada (Navidad, vacaciones, Halloween) y ofertas especiales por tiempo limitado.'
  },
  {
    emoji: '🎂',
    title: 'Bonificaciones especiales',
    text: 'Los cumpleaños, aniversarios y fechas especiales pueden incluir bonos de puntos, retos dobles o regalos sorpresa.'
  },
  {
    emoji: '💬',
    title: 'Presupuesto claro en premios costosos',
    text: 'En experiencias que implican gasto económico (como Cita misteriosa, Regalo misterioso, Golden Ticket o Escapada), el presupuesto se acuerda siempre antes de reservar.'
  },
  {
    emoji: '🕊️',
    title: 'Derecho a pausa libre',
    text: 'Cualquiera puede suspender su participación en cualquier momento y sin ninguna penalización. Primero siempre está el bienestar de los dos.'
  }
];

window.APP_DATA = {
  CATALOG_ITEMS,
  CURRENCY_INFO,
  EARNING_ACTIVITIES,
  PENALTIES,
  GENERAL_RULES
};
