// media field structure (all fields optional):
// media: {
//   desktop: { type: 'image', src: 'media/project.jpg' },
//   desktop: { type: 'video', src: 'media/project.mp4' },
//   mobile:  { type: 'image', src: 'media/project-mobile.jpg' },
//   mobile:  { type: 'video', src: 'media/project-mobile.mp4' },
// }
// If only desktop is defined it shows on all sizes.
// If mobile is also defined it replaces desktop below 560px.
//
// Grid rules:
// - two wide items never share a row
// - a row with a wide item holds at most 2 real items (wide + 1 normal, or wide alone)

export const PROJECTS = [
  // Row 1: 1 + empty(1) + wide(2) = 4
  {
    id: 'festivales',
    title: 'Descubre tu festival', titleEn: 'Discover your festival',
    desc: 'Experiencia interactiva que permite a los usuarios descubrir el festival de música que mejor encaja con sus gustos mediante un cuestionario personalizado y una narrativa visual.',
    descEn: 'Interactive recommendation experience that helps users discover the music festival that best matches their preferences through a personalised questionnaire and visual storytelling.',
    cat: ['datos', 'anim'],
    year: '2026',
    tech: ['JavaScript'],
    url: 'https://lab.elmundo.es/festivales-musica-verano-2026/',
    media: { desktop: { type: 'video', src: 'festivales.mp4' } },
  },

  { id: 'e01', empty: true },

  {
    id: 'donde-estudiar',
    title: 'Dónde estudiar fuera de casa', titleEn: 'Where to study away from home',
    desc: 'Herramienta interactiva que ayuda a los estudiantes a encontrar el lugar ideal donde estudiar fuera de casa mediante recomendaciones personalizadas.',
    descEn: 'Interactive tool designed to help students find the ideal place to study outside home through personalised recommendations.',
    cat: ['datos', 'anim'],
    year: '2026', wide: true,
    tech: ['JavaScript', 'Python', 'Scraping'],
    url: 'https://lab.elmundo.es/test-estudiar-fuera-de-casa-2026/',
    media: { desktop: { type: 'image', src: 'donde-estudiar.png' } },
  },

  // Row 2: wide(2) + 1 + empty(1) = 4
  {
    id: 'como-elegir-carrera',
    title: 'Cómo elegir carrera: grados con mayor empleabilidad y sueldo en 2026', titleEn: 'How to choose a degree: highest employability and salary in 2026',
    desc: 'Análisis interactivo basado en datos que explora los grados universitarios según empleabilidad y salarios en España, combinando extracción, procesamiento y visualización de datos.',
    descEn: 'Interactive data analysis exploring university degrees according to employment rates and salaries in Spain. The project combines data extraction, processing and interactive visualisation.',
    cat: ['datos', 'info'],
    year: '2026', wide: true,
    tech: ['JavaScript', 'Python', 'Scraping', 'D3.js'],
    url: 'https://www.elmundo.es/espana/2026/06/02/69fcd1b4e4d4d8b85d8b4595.html',
    media: { desktop: { type: 'image', src: 'como-elegir-carrera.png' } },
  },

  {
    id: 'inmigracion',
    title: 'El mapa de la inmigración en España', titleEn: 'The map of immigration in Spain',
    desc: 'Mapa interactivo que analiza la evolución y distribución de la inmigración en España mediante datos geográficos y demográficos.',
    descEn: 'Interactive map exploring immigration patterns in Spain through geographic and demographic data.',
    cat: ['datos', 'mapas'],
    year: '2026',
    tech: ['JavaScript', 'CARTO', 'Python'],
    url: 'https://www.elmundo.es/espana/2026/02/26/6998cacae85ece1c4c8b456e.html',
    media: { desktop: { type: 'image', src: 'inmigracion.png' } },
  },

  { id: 'e02', empty: true },

  // Row 3: 1 + wide(2) + empty(1) = 4
  { id: 'e03', empty: true },
  {
    id: 'trump',
    title: 'Trump avisó, pero no todos le creyeron', titleEn: 'Trump warned, but not everyone believed him',
    desc: 'Especial interactivo que analiza cómo se anunciaron decisiones políticas mediante discursos, declaraciones oficiales y comunicaciones públicas.',
    descEn: 'Interactive visual story analysing how political decisions were announced through speeches, statements and official communications.',
    cat: ['anim'],
    year: '2025',
    tech: ['JavaScript', 'SVG'],
    url: 'https://www.elconfidencial.com/mundo/2025-12-30/administracion-trump_4273470/',
    media: { desktop: { type: 'video', src: 'trump.mp4' } },
  },

  {
    id: 'isotretinoina',
    title: 'Isotretinoína: experiencias de querer terminar con el acné', titleEn: 'Isotretinoin: experiences of wanting to end acne',
    desc: 'Proyecto interactivo de periodismo sanitario que combina testimonios y datos para explorar el impacto psicológico del acné severo y su tratamiento.',
    descEn: 'Interactive health journalism project combining personal stories and data to explore the psychological impact of severe acne treatment.',
    cat: ['info', 'anim'],
    year: '2025', wide: true,
    tech: ['JavaScript', 'SVG'],
    url: 'https://www.elconfidencial.com/salud/2025-10-24/acne-isotretinoina-intentos-suicidio_4224316/',
    media: { desktop: { type: 'image', src: 'isotretinoina.png' } },
  },


  // Row 4: wide(2) + 1 + empty(1) = 4
  {
    id: 'monte',
    title: '¿De quién es todo el monte que ha ardido?', titleEn: 'Who owns all the forest that has burned?',
    desc: 'Investigación interactiva sobre la propiedad forestal y la gestión del suelo público afectado por incendios.',
    descEn: 'Interactive investigation exploring forest ownership and public land management in wildfire-affected areas.',
    cat: ['anim'],
    year: '2025', wide: true,
    tech: ['JavaScript'],
    url: 'https://www.elconfidencial.com/espana/2025-08-24/incendios-espana-suelo-montes-publicos-gestion_4195141/',
    media: { desktop: { type: 'image', src: 'monte.png' } },
  },

  {
    id: 'merluza',
    title: 'Misión merluza', titleEn: 'Mission hake',
    desc: 'Investigación ambiental interactiva que recorre doce puertos españoles para analizar la sobreexplotación de la merluza.',
    descEn: 'Interactive environmental investigation travelling through twelve Spanish ports to explore hake overexploitation.',
    cat: ['anim'],
    year: '2025',
    tech: ['JavaScript'],
    url: 'https://www.elconfidencial.com/espana/2025-06-23/merluza-pescado-sobreexplotado-mediterraneo_4155182/',
    media: { desktop: { type: 'video', src: 'merluza.mp4' } },
  },

  { id: 'e04', empty: true },

  // Row 5: 1 + 1 + empty(1) + empty(1) = 4
  {
    id: 'alcalde',
    title: 'Tu alcalde a examen', titleEn: 'Your mayor under scrutiny',
    desc: 'Aplicación interactiva que permite consultar la evolución de cada municipio desde las últimas elecciones mediante datos personalizados.',
    descEn: 'Interactive application allowing users to explore how their municipality has evolved since the last elections through personalised data.',
    cat: ['info'],
    year: '2025',
    tech: ['JavaScript'],
    url: 'https://www.elconfidencial.com/espana/2025-06-07/tu-alcalde-a-examen-asi-le-ha-ido-a-tu-municipio-desde-las-elecciones_4141009/',
    media: { desktop: { type: 'image', src: 'alcalde.png' } },
  },

  {
    id: 'percepcion',
    title: '¿A quién va a creer usted? Cómo el partido altera la percepción de la economía', titleEn: 'Who are you going to believe? How party affects economic perception',
    desc: 'Visualización interactiva que muestra cómo la identidad política condiciona la percepción ciudadana de la economía.',
    descEn: 'Interactive data visualization exploring how political identity influences people\'s perception of economic reality.',
    cat: ['info', 'anim'],
    year: '2025',
    tech: ['JavaScript', 'D3.js'],
    url: 'https://www.elconfidencial.com/economia/2025-11-02/el-partido-al-que-votas-altera-percepcion-economia-cbtrgrf_4230039/',
    media: { desktop: { type: 'image', src: 'percepcion.png' } },
  },

  { id: 'e05', empty: true },
  { id: 'e06', empty: true },
   { id: 'e06', empty: true },

  // Row 6: wide(2) + empty(1) + empty(1) = 4
  {
    id: 'mapa-desconexion',
    title: 'El mapa de la desconexión municipal', titleEn: 'The map of municipal disconnection',
    desc: 'Análisis interactivo que muestra las desigualdades territoriales y digitales entre municipios españoles mediante visualización de datos.',
    descEn: 'Interactive analysis showing digital and territorial inequalities between Spanish municipalities through data visualization.',
    cat: ['mapas'],
    year: '2025', wide: true,
    awards: ['IV Premio Ainhoa Camino de Periodismo Rural'],
    tech: ['JavaScript', 'D3.js'],
    url: 'https://www.elconfidencial.com/espana/2025-05-28/mapa-desconexion-municipio_4136091/',
    media: { desktop: { type: 'image', src: 'mapa-desconexion.png' } },
  },

  { id: 'e07', empty: true },

  // Row 7: wide(2) + empty(1) + empty(1) = 4
  {
    id: 'castellana',
    title: 'Los palacios desaparecidos de la Castellana', titleEn: 'The vanished palaces of La Castellana',
    desc: 'Reconstrucción histórica interactiva que explica la desaparición de los grandes palacios de la Castellana mediante narrativa visual.',
    descEn: 'Interactive historical reconstruction exploring the disappearance of Madrid\'s iconic palaces through visual storytelling.',
    cat: ['info', 'anim'],
    year: '2025', wide: true,
    tech: ['JavaScript'],
    url: 'https://www.elconfidencial.com/inmobiliario/2025-04-23/palacios-paseo-castellana-especulacion-desidia-ruina-desaparicion-cbtrgrf_4112837/',
    media: { desktop: { type: 'image', src: 'especulacion.png' } },
  },

  { id: 'e09', empty: true },
  { id: 'e10', empty: true },
  { id: 'e11', empty: true },

  // Row 8: wide(2) + empty(1) + empty(1) = 4
  {
    id: 'coste-misil',
    title: 'El verdadero coste de un misil', titleEn: 'The true cost of a missile',
    desc: 'Especial interactivo galardonado que explica el impacto de las armas modernas sobre el cuerpo humano mediante gráficos científicos.',
    descEn: 'Award-winning interactive visual explanation showing the impact of modern weapons on the human body through scientific graphics.',
    cat: ['3d'],
    year: '2025', wide: true,
    awards: ['Accésit VI Premio Vicente Verdú de Periodismo e Innovación'],
    tech: ['JavaScript'],
    url: 'https://www.elconfidencial.com/mundo/2025-02-24/el-verdadero-coste-de-un-misil-cbtrgrf_4069561/',
    media: { desktop: { type: 'image', src: 'destrozan.jpeg' } },
  },

  
  { id: 'e12', empty: true },

  // Row 9: wide(2) + 1 + empty(1) = 4
  {
    id: 'attention',
    title: 'El pequeño teatro de tu cerebro', titleEn: 'The little theatre of your brain',
    desc: 'Experiencia interactiva educativa que explica cómo funciona la atención humana mediante narrativa visual y animaciones.',
    descEn: 'Interactive educational experience explaining how attention works through visual storytelling and animation.',
    cat: ['anim'],
    year: '2024', 
    tech: ['JavaScript', 'SVG'],
    url: 'https://www.elconfidencial.com/comunicacion/2024-12-17/teatro-cerebro-attention-hub_4007526/',
    media: { desktop: { type: 'image', src: 'attention.jpg' } },
  },

  {
    id: 'embalses',
    title: 'Así están los embalses en España', titleEn: 'The state of Spain\'s reservoirs',
    desc: 'Panel interactivo que muestra el estado de los embalses españoles mediante datos actualizados y gráficos dinámicos.',
    descEn: 'Interactive dashboard tracking Spain\'s reservoir levels through updated datasets and dynamic charts.',
    cat: ['info', 'mapas'],
    year: '2024',
    tech: ['JavaScript', 'D3.js'],
    url: 'https://www.elconfidencial.com/espana/2024-10-23/estado-embalses-espana-cbtrgrf_3958203/',
    media: { desktop: { type: 'image', src: 'embalses.png' } },
  },

  { id: 'e13', empty: true },

  // Row 10: wide(2) + empty(1) + empty(1) = 4
  {
    id: 'fiiap',
    title: 'Lo que la FIIAPP esconde', titleEn: 'What FIIAPP hides',
    desc: 'Proyecto interactivo de investigación sobre el control migratorio español y los programas de cooperación internacional.',
    descEn: 'Investigative interactive project analysing Spain\'s migration control system and international cooperation programmes.',
    cat: ['info'],
    year: '2024', wide: true,
    awards: ['Premio África Mundi · Mejor especial'],
    tech: ['JavaScript'],
    url: 'https://www.elconfidencial.com/mundo/2024-10-09/que-esconde-fiiapp-control-migratorio-espanol_3973767/',
    media: { desktop: { type: 'image', src: 'fiiap.png' } },
  },


  // Row 11: wide(2) + empty(1) + empty(1) = 4
  {
    id: 'europa-muros',
    title: 'La Europa de los muros', titleEn: 'A Europe of walls',
    desc: 'Investigación interactiva sobre la evolución de las barreras migratorias en Europa.',
    descEn: 'Interactive investigation exploring the evolution of migration barriers across Europe.',
    cat: ['info', 'anim'],
    year: '2023', 
    tech: ['JavaScript', 'SVG'],
    url: 'https://www.elconfidencial.com/mundo/2023-11-29/europa-muros-migratorios_3783210/',
    media: { desktop: { type: 'video', src: 'europa-muros.mp4' } },
  },

  { id: 'e16', empty: true },
  { id: 'e17', empty: true },

  // Row 12: wide(2) + empty(1) + empty(1) = 4
  {
    id: 'numeros-uno',
    title: 'Cómo han cambiado los números 1 en España desde 1980', titleEn: 'How number-one hits have changed in Spain since 1980',
    desc: 'Exploración interactiva de la evolución de los números uno musicales en España mediante datos históricos y visualización creativa.',
    descEn: 'Interactive exploration of the evolution of music hits in Spain through historical data and creative visualisation.',
    cat: ['info', 'anim'],
    year: '2023', wide: true,
    awards: ['III Premio Amanecer · Mejor Artículo'],
    tech: ['JavaScript', 'D3.js', 'P5.js'],
    url: 'https://www.elconfidencial.com/cultura/2023-11-21/numeros-uno-espana-desde-1980-hasta-actualidad_3774320/',
    media: { desktop: { type: 'video', src: 'numeros-uno.mp4' } },
  },

  { id: 'e18', empty: true },

  // Row 13: wide(2) + empty(1) + empty(1) = 4
  {
    id: 'fcas',
    title: 'Entendiendo el FCAS', titleEn: 'Understanding FCAS',
    desc: 'Especial interactivo que explica el futuro sistema europeo de combate aéreo, los enjambres de drones y la guerra conectada.',
    descEn: 'Interactive explainer about Europe\'s future combat aircraft system, drone swarms and connected warfare technologies.',
    cat: ['info'],
    year: '2023', wide: true,
    tech: ['JavaScript', 'SVG'],
    url: 'https://www.elconfidencial.com/tecnologia/2023-09-07/fcas-supercaza-enjambre-drones-nube-combate_3729940/',
    media: { desktop: { type: 'video', src: 'fcas.mp4' } },
  },

  { id: 'e20', empty: true },
  { id: 'e21', empty: true },

  // Row 14: wide(2) + empty(1) + empty(1) = 4
  {
    id: 'tanque',
    title: 'Cómo reventar un tanque', titleEn: 'How to blow up a tank',
    desc: 'Explicación visual interactiva en 3D sobre la tecnología de los carros de combate y los conflictos modernos.',
    descEn: 'Interactive 3D visual explanation exploring tank warfare technology and modern military conflicts.',
    cat: ['3d'],
    year: '2023', wide: true,
    tech: ['JavaScript', 'Three.js'],
    url: 'https://www.elconfidencial.com/tecnologia/2023-02-24/como-reventar-tanque-manual-entender-duelo-carros-combate_3580939/',
    media: { desktop: { type: 'video', src: '3d-tanques.mp4' } },
  },

  { id: 'e22', empty: true },

]
