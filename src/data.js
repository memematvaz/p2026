// media field structure (all fields optional):
// media: {
//   desktop: { type: 'image', src: '/media/project.jpg' },
//   desktop: { type: 'video', src: '/media/project.mp4' },
//   mobile:  { type: 'image', src: '/media/project-mobile.jpg' },
//   mobile:  { type: 'video', src: '/media/project-mobile.mp4' },
// }
// If only desktop is defined it shows on all sizes.
// If mobile is also defined it replaces desktop below 560px.

export const PROJECTS = [
  // Row 1: wide(2) + 1 + empty(1) = 4
  {
    id: 'p02',
    title: 'Cartografías del Mediterráneo', titleEn: 'Mediterranean cartographies',
    desc: 'Rutas migratorias y naufragios desde 2014.', descEn: 'Migration routes and shipwrecks since 2014.',
    cat: ['mapas', 'datos'],
    year: '2023', wide: true,
    awards: ['Malofiej Silver · 2024', 'Premio Lorenzo Natali · 2023'],
    tech: ['QGIS', 'D3.js', 'Mapbox GL'],
    url: 'https://mariamateovazquez.com/proyectos/cartografias-mediterraneo',
    // media: {
    //   desktop: { type: 'video', src: '/media/p02-desktop.mp4' },
    //   mobile:  { type: 'image', src: '/media/p02-mobile.jpg' },
    // },
  },
  {
    id: 'p01',
    title: 'La huella del fuego', titleEn: 'The trace of fire',
    desc: 'Análisis visual de los grandes incendios en España.', descEn: 'A visual analysis of major wildfires in Spain.',
    cat: ['datos'],
    year: '2024',
    tech: ['Observable Plot', 'Python', 'GDAL'],
    url: 'https://mariamateovazquez.com/proyectos/huella-fuego',
    // media: {
    //   desktop: { type: 'image', src: '/media/p01-desktop.jpg' },
    // },
  },
  { id: 'e01', empty: true },

  // Row 2: 1 + empty(1) + 1 + 1 = 4
  {
    id: 'p03',
    title: 'Anatomía de una protesta', titleEn: 'Anatomy of a protest',
    desc: 'Reconstrucción minuto a minuto de una jornada clave.', descEn: 'Minute-by-minute reconstruction of a key day.',
    cat: ['info', 'datos'],
    year: '2023',
    awards: ['SND Award of Excellence · 2023'],
    tech: ['Scrollama', 'D3.js', 'Illustrator'],
    url: 'https://mariamateovazquez.com/proyectos/anatomia-protesta',
  },
  { id: 'e02', empty: true },
  {
    id: 'p04',
    title: 'El último glaciar', titleEn: 'The last glacier',
    desc: 'Animación del retroceso de un glaciar pirenaico.', descEn: 'Animated retreat of a Pyrenean glacier.',
    cat: ['anim', 'datos'],
    year: '2024',
    tech: ['GSAP', 'WebGL', 'Python'],
    url: 'https://mariamateovazquez.com/proyectos/ultimo-glaciar',
  },
  {
    id: 'p05',
    title: 'Reconstrucción 3D · Notre Dame', titleEn: 'Notre Dame · 3D rebuild',
    desc: 'Modelo 3D del incendio y la reconstrucción.', descEn: '3D model of the fire and the rebuild.',
    cat: ['3d', 'info'],
    year: '2022',
    awards: ['Malofiej Gold · 2022', 'Premios Gràffica · 2022'],
    tech: ['Blender', 'Three.js', 'Illustrator'],
    url: 'https://mariamateovazquez.com/proyectos/notre-dame-3d',
  },

  // Row 3: 1 + wide(2) + empty(1) = 4
  {
    id: 'p06',
    title: 'Censo invisible', titleEn: 'Invisible census',
    desc: 'Datos sobre las personas sin hogar en Madrid.', descEn: 'Data on homelessness in Madrid.',
    cat: ['datos'],
    year: '2025',
    tech: ['R', 'Observable Plot', 'Figma'],
    url: 'https://mariamateovazquez.com/proyectos/censo-invisible',
  },
  {
    id: 'p07',
    title: 'Mapa del silencio', titleEn: 'Map of silence',
    desc: 'Niveles de ruido por barrio durante el confinamiento.', descEn: 'Neighborhood noise levels during lockdown.',
    cat: ['mapas'],
    year: '2024', wide: true,
    tech: ['QGIS', 'Mapbox GL', 'Turf.js'],
    url: 'https://mariamateovazquez.com/proyectos/mapa-silencio',
  },
  { id: 'e04', empty: true },

  // Row 4: 1 + 1 + empty(1) + 1 = 4
  {
    id: 'p08',
    title: 'Cómo se construyó', titleEn: 'How it was built',
    desc: 'Visualización paso a paso de una obra civil.', descEn: 'Step-by-step visualization of a civil project.',
    cat: ['info'],
    year: '2023',
    tech: ['Scrollama', 'SVG', 'Illustrator'],
    url: 'https://mariamateovazquez.com/proyectos/como-se-construyo',
  },
  {
    id: 'p09',
    title: 'Pulsos', titleEn: 'Pulses',
    desc: 'Loop animado para una pieza editorial.', descEn: 'Animated loop for an editorial piece.',
    cat: ['anim'],
    year: '2025',
    tech: ['After Effects', 'Lottie'],
    url: 'https://mariamateovazquez.com/proyectos/pulsos',
  },
  { id: 'e05', empty: true },
  {
    id: 'p10',
    title: 'Volúmenes de la guerra', titleEn: 'Volumes of war',
    desc: 'Modelado 3D de zonas de conflicto a partir de imágenes satelitales.', descEn: '3D modeling of conflict zones from satellite imagery.',
    cat: ['3d', 'mapas'],
    year: '2024',
    awards: ['Malofiej Bronze · 2025'],
    tech: ['Blender', 'QGIS', 'Google Earth Engine'],
    url: 'https://mariamateovazquez.com/proyectos/volumenes-guerra',
  },

  // Row 5: wide(2) + 1 + empty(1) = 4
  {
    id: 'p13',
    title: 'Cronología de un accidente', titleEn: 'Timeline of an accident',
    desc: 'Infografía interactiva con testimonios y reconstrucción.', descEn: 'Interactive timeline with testimony and reconstruction.',
    cat: ['info'],
    year: '2022', wide: true,
    tech: ['D3.js', 'Scrollama', 'Audacity'],
    url: 'https://mariamateovazquez.com/proyectos/cronologia-accidente',
  },
  {
    id: 'p11',
    title: 'Datos de un duelo', titleEn: 'Data of a mourning',
    desc: 'Pequeña pieza personal sobre la pérdida.', descEn: 'A small personal piece about loss.',
    cat: ['datos'],
    year: '2026',
    tech: ['Observable Plot', 'CSS'],
    url: 'https://mariamateovazquez.com/proyectos/datos-duelo',
  },
  { id: 'e06', empty: true },

  // Row 6: 1 + 1 + empty(1) + empty(1) = 4
  {
    id: 'p12',
    title: 'Mapa térmico de Madrid', titleEn: 'Madrid heatmap',
    desc: 'La isla de calor urbana, calle a calle.', descEn: 'The urban heat island, street by street.',
    cat: ['mapas', 'datos'],
    year: '2025',
    tech: ['QGIS', 'Python', 'D3.js'],
    url: 'https://mariamateovazquez.com/proyectos/mapa-termico-madrid',
  },
  {
    id: 'p14',
    title: 'Loop', titleEn: 'Loop',
    desc: 'Estudio de animación abstracta.', descEn: 'Abstract animation study.',
    cat: ['anim'],
    year: '2024',
    tech: ['After Effects', 'Cinema 4D'],
    url: 'https://mariamateovazquez.com/proyectos/loop',
  },
  { id: 'e07', empty: true },
  { id: 'e08', empty: true },
]
