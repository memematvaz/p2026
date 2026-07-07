export const I18N = {
  es: {
    sections: [
      { id: 'visual', num: '01', title: 'Periodismo visual', meta: '2018 — actual' },
      { id: 'about', num: '02', title: 'Sobre mí', meta: 'CV / contacto' },
    ],
    landing_foot: {
      left: 'María Mateo · Madrid',
      mid: 'Periodista visual · Front-end · Datos',
      right: '© 2026 — Portfolio en construcción permanente',
    },
    work: {
      crumb_back: 'Inicio',
      filters: [
        { id: 'all', label: 'Todos' },
        { id: 'datos', label: 'Datos' },
        { id: 'mapas', label: 'Mapas' },
        { id: 'info', label: 'Infografía' },
        { id: 'anim', label: 'Animaciones' },
        { id: '3d', label: '3D' },
        { id: 'premios', label: 'Premios' },
      ],
      cell_placeholder: 'Imagen del proyecto',
    },
    about: {
      crumb_back: 'Inicio',
      kicker: 'Sobre mí',
      lede: 'Soy María Mateo',
      lede_sub: 'Periodista visual especializada en desarrollo Front-End.',
      paragraphs: [
        'Front-End Developer con más de cinco años de experiencia profesional, incluyendo más de tres años especializándome en narrativa interactiva y visualización de datos para medios de comunicación españoles de referencia.',
        'Mi formación en Comunicación Audiovisual me permite conectar periodismo, diseño y desarrollo para crear experiencias digitales atractivas.',
        'Me apasionan las interfaces responsive, la animación de UI, la accesibilidad y la búsqueda de nuevas formas de comunicar información a través de la tecnología.',
      ],
      contact_label: 'Contacto',
      cv_label: 'CV / experiencia',
      cv: [
        { years: 'Ene 2026 — hoy', role: 'Front-End Developer', org: 'El Mundo · Madrid' },
        { years: 'Ene 2023 — Dic 2025', role: 'Front-End Developer', org: 'El Confidencial · Madrid' },
        { years: 'Nov 2021 — Dic 2022', role: 'Front-End Developer', org: 'Vass · Madrid' },
        { years: 'Oct 2020 — Oct 2021', role: 'Front-End Developer', org: 'Universidad Camilo José Cela · Madrid' },
        { years: '2020 — 2021', role: 'Bootcamp Front-End', org: 'Adalab' },
        { years: '2010 — 2014', role: 'Comunicación Audiovisual', org: 'Universidad de Sevilla' },
      ],
      socials: [
        { label: 'Email', value: 'memematvaz@gmail.com', href: 'mailto:memematvaz@gmail.com' },
        { label: 'Teléfono', value: '(+34) 680 495 882', href: 'tel:+34680495882' },
        { label: 'LinkedIn', value: 'in/maria-mateo-vazquez', href: 'https://linkedin.com/in/maria-mateo-vazquez' },
        { label: 'GitHub', value: 'github/memematvaz', href: 'https://github.com/memematvaz' },
      ],
    },
  },
  en: {
    sections: [
      { id: 'visual', num: '01', title: 'Visual journalism', meta: '2018 — present' },
      { id: 'about', num: '02', title: 'About', meta: 'CV / contact' },
    ],
    landing_foot: {
      left: 'María Mateo · Madrid',
      mid: 'Visual journalist · Front-end · Data',
      right: '© 2026 — A portfolio in constant rewrite',
    },
    work: {
      crumb_back: 'Home',
      filters: [
        { id: 'all', label: 'All' },
        { id: 'datos', label: 'Data' },
        { id: 'mapas', label: 'Maps' },
        { id: 'info', label: 'Infographics' },
        { id: 'anim', label: 'Animation' },
        { id: '3d', label: '3D' },
        { id: 'premios', label: 'Awards' },
      ],
      cell_placeholder: 'Project image',
    },
    about: {
      crumb_back: 'Home',
      kicker: 'About',
      lede: 'I\'m María Mateo',
      lede_sub: 'Visual Journalist specialising in Front-End development',
      paragraphs: [
        'Front-End Developer with over five years of professional experience, including more than three years specialising in interactive storytelling and data visualisation for leading Spanish news organisations.',
        'My background in Audiovisual Communication allows me to bridge journalism, design, and development to create engaging digital experiences.',
        'I\'m passionate about responsive interfaces, UI animation, accessibility, and finding new ways to communicate information through technology.',
      ],
      contact_label: 'Contact',
      cv_label: 'CV / experience',
      cv: [
        { years: 'Jan 2026 — present', role: 'Front-End Developer', org: 'El Mundo · Madrid' },
        { years: 'Jan 2023 — Dec 2025', role: 'Front-End Developer', org: 'El Confidencial · Madrid' },
        { years: 'Nov 2021 — Dec 2022', role: 'Front-End Developer', org: 'Vass · Madrid' },
        { years: 'Oct 2020 — Oct 2021', role: 'Front-End Developer', org: 'Camilo José Cela University · Madrid' },
        { years: '2020 — 2021', role: 'Front-End Bootcamp', org: 'Adalab' },
        { years: '2010 — 2014', role: 'BA in Audiovisual Communication', org: 'University of Seville' },
      ],
      socials: [
        { label: 'Email', value: 'memematvaz@gmail.com', href: 'mailto:memematvaz@gmail.com' },
        { label: 'Phone', value: '(+34) 680 495 882', href: 'tel:+34680495882' },
        { label: 'LinkedIn', value: 'in/maria-mateo-vazquez', href: 'https://linkedin.com/in/maria-mateo-vazquez' },
        { label: 'GitHub', value: 'github/memematvaz', href: 'https://github.com/memematvaz' },
      ],
    },
  },
}

export function detectLang() {
  try {
    const stored = localStorage.getItem('mm_lang')
    if (stored === 'es' || stored === 'en') return stored
    const nav = (navigator.language || 'es').slice(0, 2).toLowerCase()
    return nav === 'es' ? 'es' : 'en'
  } catch {
    return 'es'
  }
}

export function persistLang(lang) {
  try { localStorage.setItem('mm_lang', lang) } catch { /* ignore */ }
}
