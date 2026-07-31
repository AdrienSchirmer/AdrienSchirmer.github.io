import { ref, computed } from 'vue'

const LANG_KEY = 'portfolio-lang'

const translations = {
  en: {
    htmlLang: 'en',
    title: 'Adrien Schirmer | Software Engineer',
    description: 'Portfolio of Adrien Schirmer Molina: full-stack web developer, DAW graduate.',
    navHome: 'Home',
    navProjects: 'Projects',
    navExperience: 'Experience',
    navEducation: 'Education',
    langLabel: 'English',
    langFlag: 'US',
    langSwitch: 'Switch language to Spanish',
    summary: 'Full-stack web developer fresh out of <strong>DAW</strong>, with a passion for <strong>clean code</strong> and big ambitions — <strong>Computer Engineering</strong> is next.',
    location: 'Girona, Spain',
    comingSoon: 'COMING SOON',
    resumeBtn: 'Download Resume',
    contactBtn: 'Get in Touch',
    photoFallback: 'ADD PHOTO',
    statExp: 'Years of web development experience',
    statProjects: 'Projects successfully delivered',
    statUsers: 'Technologies & frameworks mastered',
    projectsTitle: 'Projects',
    projectsSubtitle: "A selection of things I've built.",
    projFeatured: 'Featured',
    projFirstProject: 'First project',
    projFirstMvc: 'First MVC project',
    projReparaaraDesc: 'Sustainable marketplace promoting circular economy. Users can offer or request repair services for broken items, building a community around sustainability.',
    projFarmaciasolerDesc: 'Corporate website for a real pharmacy in Figueres. Designed to modernize the customer experience and strengthen the connection between the pharmacy and its clients.',
    projDeckoryDesc: 'Trading card collection tracker. Users can catalogue the cards they own from any collection, add friends, and manage their decks.',
    projCendrapassDesc: 'Academic project simulating a ticketing and news hub for a football club, using U.E. Figueres as the fictional club. Built to practice ticket purchase flows and news management.',
    projBingoDesc: 'Interactive web-based bingo game with session management, custom card generation in bulk, and live game statistics.',
    expTitle: 'Experience',
    expInternship: 'Internship',
    expGeniusXPeriod: 'Oct. 2025 – Apr. 2026',
    expGeniusXRole: 'Software Developer',
    expGeniusXPoints: [
      'Developed automation workflows with N8N',
      'Managed client imports into databases',
      'Implemented a REST API module integrated into PerfexCRM & CodeIgniter',
    ],
    expEinaPeriod: 'Oct. 2023 – Apr. 2024',
    expEinaRole: 'IT Support & Developer',
    expEinaPoints: [
      'Provided technical support to employees, resolving software and hardware issues',
      'Designed and deployed a virtual machine solution rolled out across all company workstations to run legacy OS-specific applications',
    ],
    expVumaPeriod: 'Summer 2023',
    expVumaRole: 'Mobile Repair Technician',
    expVumaPoints: [
      'Mobile device diagnostics and hardware repair',
    ],
    eduTitle: 'Education',
    eduGrade: 'Grade',
    eduPeriod1: 'Sept. 2024 – May. 2026',
    eduPeriod2: 'Sept. 2022 – May. 2024',
    eduDegree1: 'Higher Degree, Web Application Development',
    eduDegree2: 'Mid Degree, Computer Systems and Networks',
    langTitle: 'Languages',
    langNative: 'Native',
    langC1: 'C1 — Advanced',
  },
  es: {
    htmlLang: 'es',
    title: 'Adrien Schirmer | Ingeniero de Software',
    description: 'Portfolio de Adrien Schirmer Molina: desarrollador web full stack, graduado en DAW.',
    navHome: 'Inicio',
    navProjects: 'Proyectos',
    navExperience: 'Experiencia',
    navEducation: 'Educación',
    langLabel: 'Español',
    langFlag: 'ES',
    langSwitch: 'Cambiar idioma a inglés',
    summary: 'Desarrollador web full stack recién graduado en <strong>DAW</strong>, con pasión por el <strong>código limpio</strong> y grandes ambiciones — <strong>Ingeniería Informática</strong> es el siguiente paso.',
    location: 'Girona, España',
    comingSoon: 'PRÓXIMAMENTE',
    resumeBtn: 'Descargar CV',
    contactBtn: 'Contactar',
    photoFallback: 'AÑADIR FOTO',
    statExp: 'Años de experiencia en desarrollo web',
    statProjects: 'Proyectos entregados con éxito',
    statUsers: 'Tecnologías y frameworks dominados',
    projectsTitle: 'Proyectos',
    projectsSubtitle: 'Una selección de lo que he construido.',
    projFeatured: 'Destacado',
    projFirstProject: 'Primer proyecto',
    projFirstMvc: 'Primer proyecto MVC',
    projReparaaraDesc: 'Marketplace sostenible que fomenta la economía circular. Los usuarios pueden ofrecer o solicitar servicios de reparación para objetos dañados, construyendo comunidad.',
    projFarmaciasolerDesc: 'Página web corporativa para una farmacia real en Figueres. Diseñada para modernizar la experiencia del cliente y reforzar la conexión con la farmacia.',
    projDeckoryDesc: 'Gestor de colecciones de cartas coleccionables. Los usuarios pueden catalogar sus cartas, añadir amigos y gestionar sus mazos.',
    projCendrapassDesc: 'Proyecto académico que simula una plataforma de entradas y noticias para un club de fútbol, usando el U.E. Figueres como club ficticio. Creado para practicar flujos de compra de entradas y gestión de noticias.',
    projBingoDesc: 'Juego de bingo online interactivo con gestión de sesiones, generación masiva de cartones personalizados y estadísticas de partidas en tiempo real.',
    expTitle: 'Experiencia',
    expInternship: 'Prácticas',
    expGeniusXPeriod: 'Oct. 2025 – Abr. 2026',
    expGeniusXRole: 'Desarrollador de Software Web',
    expGeniusXPoints: [
      'Desarrollo de flujos de automatización con N8N',
      'Importaciones de clientes a bases de datos',
      'Implementación de un módulo REST API integrado en PerfexCRM & CodeIgniter',
    ],
    expEinaPeriod: 'Oct. 2023 – Abr. 2024',
    expEinaRole: 'Soporte IT & Desarrollador',
    expEinaPoints: [
      'Soporte técnico a empleados, resolución de incidencias de software y hardware',
      'Diseño e implantación de una máquina virtual desplegada en todos los equipos para ejecutar aplicaciones legacy de otros sistemas operativos',
    ],
    expVumaPeriod: 'Verano 2023',
    expVumaRole: 'Técnico de Reparación de Móviles',
    expVumaPoints: [
      'Diagnóstico y reparación de hardware en dispositivos móviles',
    ],
    eduTitle: 'Educación',
    eduGrade: 'Nota',
    eduPeriod1: 'Sept. 2024 – May. 2026',
    eduPeriod2: 'Sept. 2022 – May. 2024',
    eduDegree1: 'Ciclo Formativo de Grado Superior, Desarrollo de Aplicaciones Web',
    eduDegree2: 'Ciclo Formativo de Grado Medio, Sistemas microinformáticos y redes',
    langTitle: 'Idiomas',
    langNative: 'Nativo',
    langC1: 'C1 — Avanzado',
  },
}

const getSystemLang = () => {
  const lang = navigator.language?.toLowerCase() ?? ''
  return lang.startsWith('es') || lang.startsWith('ca') ? 'es' : 'en'
}

const getInitialLang = () => {
  try {
    const stored = localStorage.getItem(LANG_KEY)
    if (stored === 'en' || stored === 'es') return stored
  } catch {}
  return getSystemLang()
}

const lang = ref(getInitialLang())

export function useI18n() {
  const t = computed(() => translations[lang.value])

  function toggleLang() {
    lang.value = lang.value === 'en' ? 'es' : 'en'
    try { localStorage.setItem(LANG_KEY, lang.value) } catch {}
    document.documentElement.setAttribute('lang', lang.value)
    document.title = t.value.title
  }

  return { lang, t, toggleLang }
}
