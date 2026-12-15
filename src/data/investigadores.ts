// ============================================================
//  DATOS DEL CATÁLOGO — edita este archivo para actualizarlo.
//  Fuentes: página "Estudiantes RENACYT" del portal FINESI y el
//  perfil CTI Vitae de cada investigador (información autorreportada).
//
//  Campos:
//   estado      → 'Egresado' | 'Egresada' | 'Estudiante'
//   nivel       → nivel RENACYT ('VII', 'VI', …). Déjalo vacío si aún no lo sabes.
//   resumen     → 1 o 2 frases sobre la persona
//   formacion   → grado o título más alto
//   actual      → cargo actual (opcional)
//   laboratorio → laboratorio o grupo de investigación (opcional)
//   ingreso     → año de ingreso a la universidad (opcional)
//   idiomas     → lista de idiomas
//   cifras      → producción registrada en CTI Vitae
//   destacados  → hasta 3 obras para mostrar
//   distinciones→ premios, becas y reconocimientos (vacío = no se muestra)
//   foto        → archivo dentro de public/fotos (vacío = iniciales)
//  El enlace de CTI Vitae se genera a partir del código RENACYT.
// ============================================================

export type Nivel = 'I' | 'II' | 'III' | 'IV' | 'V' | 'VI' | 'VII'
export type Grupo = 'egresados' | 'estudiantes'

export interface Obra {
  titulo: string
  tipo: string
}

export interface Investigador {
  id: string
  nombres: string
  apellidos: string
  grupo: Grupo
  estado: string
  nivel?: Nivel
  codigo: string
  resumen?: string
  formacion?: string
  actual?: string
  laboratorio?: string
  ingreso?: number
  idiomas?: string[]
  cifras?: { software?: number; capitulos?: number; articulos?: number }
  destacados?: Obra[]
  distinciones?: string[]
  area?: string
  foto?: string
  orcid?: string
  scholar?: string
  linkedin?: string
}

export const ORDEN_NIVELES: Nivel[] = ['VII', 'VI', 'V', 'IV', 'III', 'II', 'I']

export const COLOR_NIVEL: Record<Nivel, string> = {
  VII: '#1679c9',
  VI: '#d71920',
  V: '#1a9e5c',
  IV: '#c99400',
  III: '#7a45e0',
  II: '#0f9488',
  I: '#1b2333',
}
const COLOR_SIN_NIVEL = '#4a5876'

export const investigadores: Investigador[] = [
  /* ===================== EGRESADOS ===================== */
  {
    id: 'hancco', apellidos: 'Hancco Quispe', nombres: 'Juan Kenyhy', grupo: 'egresados', estado: 'Egresado',
    nivel: 'VI', codigo: 'P0316334', orcid: 'https://orcid.org/0000-0002-2125-0530', foto: 'HANCCO-QUISPE-JUAN-KANYHY.jpg',
    resumen: 'Aplica ciencia de datos y aprendizaje automático para resolver problemas complejos.',
    formacion: 'Bachiller en Ciencias Estadísticas e Informática', actual: 'Desarrollador de software · UNA Puno',
    laboratorio: 'Laboratorio ODIN', ingreso: 2019, idiomas: ['Español', 'Quechua', 'Portugués'],
    area: 'Ciencia de datos y machine learning', cifras: { software: 24, capitulos: 8 },
    destacados: [
      { titulo: 'DxColorrectal: diagnóstico digital de histopatología colorrectal con machine learning', tipo: 'Software · INDECOPI' },
      { titulo: 'PeruSeism: observatorio dinámico de sismos en el Perú', tipo: 'Software · INDECOPI' },
      { titulo: 'Predicción de interacciones de proteínas con machine learning', tipo: 'Capítulo de libro · 2023' },
    ],
  },
  {
    id: 'ticona', apellidos: 'Ticona Salluca', nombres: 'Hugo', grupo: 'egresados', estado: 'Egresado',
    nivel: 'VI', codigo: 'P0320181', orcid: 'https://orcid.org/0000-0002-3800-8433', foto: 'TICONA-SALLUCA-HUGO.jpg',
    resumen: 'Coordinador del Laboratorio ODIN, representante estudiantil ante el Consejo de Facultad (2022–2024) y ayudante de cátedra.',
    formacion: 'Bachiller en Ciencias Estadísticas e Informática', laboratorio: 'Laboratorio ODIN', ingreso: 2019,
    idiomas: ['Español', 'Aimara', 'Inglés', 'Portugués'], area: 'Ingeniería de sistemas y comunicaciones',
    distinciones: [
      'Ganador del concurso de póster científico 2023 (UNA Puno) con un modelo de IA para preservar el quechua y el aimara',
      'Becario PRONABEC: Beca de Continuidad 2021 y 2023',
      'Reconocido por la UNA Puno como estudiante investigador RENACYT',
    ],
  },
  {
    id: 'borda', apellidos: 'Borda Colque', nombres: 'Jordan Piero', grupo: 'egresados', estado: 'Egresado',
    nivel: 'III', codigo: 'P0316336', orcid: 'https://orcid.org/0000-0001-8488-1658', foto: 'BORDA-COLQUE-JORDAN-PIERO.jpg',
    resumen: 'Se especializa en inteligencia artificial: aprendizaje automático, aprendizaje profundo y sistemas de recomendación.',
    formacion: 'Bachiller en Ciencias Estadísticas e Informática', laboratorio: 'Laboratorio ODIN',
    idiomas: ['Español', 'Inglés', 'Portugués'], area: 'Inteligencia artificial y bioinformática',
    cifras: { software: 87, capitulos: 12 },
    distinciones: ['Reconocido por la UNA Puno como estudiante investigador RENACYT calificado por CONCYTEC'],
    destacados: [
      { titulo: 'GenoManhattan: software para estudios de asociación a nivel genómico (GWAS)', tipo: 'Software · INDECOPI' },
      { titulo: 'ParkinSense: módulo predictivo para el diagnóstico de Parkinson', tipo: 'Software · INDECOPI' },
      { titulo: 'Predicción de interacciones de proteínas con machine learning', tipo: 'Capítulo de libro · 2023' },
    ],
  },
  {
    id: 'aguilar', apellidos: 'Aguilar Ramirez', nombres: 'Johan Denis', grupo: 'egresados', estado: 'Egresado',
    nivel: 'VI', codigo: 'P0315783',
    resumen: 'Desarrollador de software enfocado en inteligencia artificial y aplicaciones web interactivas, con experiencia en análisis de datos, diagnóstico médico y simulaciones científicas.',
    formacion: 'Bachiller en Ciencias Estadísticas e Informática', actual: 'Estudiante de Ingeniería de Sistemas',
  },
  {
    id: 'mamani', apellidos: 'Mamani Chambi', nombres: 'Yefer Anderssón', grupo: 'egresados', estado: 'Egresado',
    nivel: 'VI', codigo: 'P0316597', orcid: 'https://orcid.org/0009-0004-9133-1506',
    resumen: 'Experiencia en investigación, desarrollo de software, análisis de datos y organización de eventos académicos.',
    formacion: 'Ingeniero Estadístico e Informático', actual: 'Desarrollador de la plataforma de investigación · UNA Puno',
    idiomas: ['Español', 'Portugués'], cifras: { software: 22, capitulos: 3 },
    destacados: [
      { titulo: 'ThoraxAI: análisis de radiografías de tórax con inteligencia artificial', tipo: 'Software · INDECOPI' },
      { titulo: 'ReflectView: medidor de refracción solar terrestre hacia el sensor Landsat', tipo: 'Software · INDECOPI' },
      { titulo: 'Análisis de la radiación solar mediante imágenes satelitales', tipo: 'Capítulo de libro · 2023' },
    ],
  },
  {
    id: 'nina', apellidos: 'Nina Palacios', nombres: 'Mary Luz', grupo: 'egresados', estado: 'Egresada',
    nivel: 'VII', codigo: 'P0365460', orcid: 'https://orcid.org/0009-0008-1773-5894', foto: 'NINA-PALACIOS-MARY-LUZ.jpg',
    scholar: 'https://scholar.google.com/citations?user=WJOiSfoAAAAJ&hl=es',
    resumen: 'Investigadora del IICC y del Laboratorio ODIN, del que fue coordinadora; exrepresentante estudiantil ante el Consejo de Facultad (2022–2024).',
    formacion: 'Bachiller en Ciencias Estadísticas e Informática', laboratorio: 'Laboratorio ODIN',
    idiomas: ['Español', 'Aimara', 'Inglés', 'Portugués'], cifras: { software: 18, capitulos: 1 },
    distinciones: [
      'Ganadora del III Concurso Nacional de Ensayos de CONCYTEC “1000 palabras sobre el futuro del Perú”',
      '1.er puesto, Concurso de Póster Científico 2023 (Conflictos Sociales), UNA Puno',
      'Diploma de Honor por primer puesto en varios semestres, FINESI',
      'Becaria PRONABEC y PMESUT',
    ],
    destacados: [
      { titulo: 'AkapachaEngine', tipo: 'Software · INDECOPI' },
      { titulo: 'CirroSense', tipo: 'Software · INDECOPI' },
      { titulo: 'Interconexión global: nuevas perspectivas para el progreso humano y el desarrollo sostenible', tipo: 'Capítulo de libro · 2025' },
    ],
  },
  {
    id: 'chambi', apellidos: 'Chambi Quecara', nombres: 'Valerio Palacios', grupo: 'egresados', estado: 'Egresado',
    nivel: 'VII', codigo: 'P0416728', orcid: 'https://orcid.org/0000-0002-4319-1228', foto: 'CHAMBI-QUECARA-VALERIO-PALACIOS.jpg',
    resumen: 'Trabaja en TIC, análisis de datos y estadística avanzada con Power BI, SPSS y R.',
    formacion: 'Maestro en Informática, mención Gerencia de TI y Comunicaciones', actual: 'Docente · Universidad Nacional José María Arguedas',
    cifras: { software: 8, capitulos: 3 },
    destacados: [
      { titulo: 'Detección temprana de Parkinson con PLN y machine learning a partir de redes sociales', tipo: 'Capítulo de libro · 2023' },
      { titulo: 'AkapachaEngine: aplicaciones geoespaciales interactivas', tipo: 'Software · INDECOPI' },
      { titulo: 'StructuBridgeX: simulación de estructuras de puentes', tipo: 'Software · INDECOPI' },
    ],
  },
  {
    id: 'cornejo', apellidos: 'Cornejo Pinto', nombres: 'Andrés Ladislao', grupo: 'egresados', estado: 'Egresado',
    nivel: 'VII', codigo: 'P0316339', orcid: 'https://orcid.org/0009-0007-2094-6521', foto: 'CORNEJO-PINTO-ANDRES-LADISLAO.jpg',
    resumen: 'Miembro del Laboratorio ODIN y estudiante de maestría en Informática, con experiencia en análisis de datos y desarrollo de software.',
    formacion: 'Ingeniero Estadístico e Informático', actual: 'Desarrollador de software · Blackqubit S.A.C.',
    laboratorio: 'Laboratorio ODIN', idiomas: ['Español', 'Aimara', 'Inglés', 'Portugués'],
    cifras: { software: 9, capitulos: 3 },
    distinciones: ['Ganador del Póster Científico 2023-I, UNA Puno', 'Becario PRONABEC: Beca Permanencia 2020'],
    destacados: [
      { titulo: 'HeartGenKi: detección temprana y predicción de ataques cardíacos', tipo: 'Software · INDECOPI' },
      { titulo: 'Identificación de demencia mediante resonancia magnética', tipo: 'Capítulo de libro · 2023' },
    ],
  },
  {
    id: 'ccoyto', apellidos: 'Ccoyto Pachapuma', nombres: 'René Rolando', grupo: 'egresados', estado: 'Egresado',
    nivel: 'VII', codigo: 'P0376761', orcid: 'https://orcid.org/0009-0005-0671-7234', foto: 'CCOYTO-PACHAPUMA-RENE-ROLANDO.jpg',
    linkedin: 'https://www.linkedin.com/in/rene-rolando-ccoyto-pachapuma-7b94472a2/',
    resumen: 'Desarrolla software; miembro del Laboratorio ODIN y de un instituto de inteligencia computacional y ciencia de datos.',
    laboratorio: 'Laboratorio ODIN', ingreso: 2021, cifras: { software: 11 },
    destacados: [
      { titulo: 'ExSampleNumeric: tamaño de muestra para diseños experimentales', tipo: 'Software · INDECOPI' },
      { titulo: 'Globos Matemágicos: juego matemático para niños', tipo: 'Software · INDECOPI' },
      { titulo: 'VenImagen: extracción de imágenes desde PDF', tipo: 'Software · INDECOPI' },
    ],
  },
  {
    id: 'machaca', apellidos: 'Machaca Chambilla', nombres: 'Noé Ulises', grupo: 'egresados', estado: 'Egresado',
    nivel: 'VII', codigo: 'P0419090', orcid: 'https://orcid.org/0009-0006-4109-5992', foto: 'MACHACA-CHAMBILLA-NOE-ULISES.jpg',
    linkedin: 'https://www.linkedin.com/in/noe-u-machaca/',
    resumen: 'Desarrollador de software interesado en la investigación aplicada y la tecnología; miembro del Laboratorio ODIN.',
    laboratorio: 'Laboratorio ODIN', ingreso: 2021, cifras: { software: 10 },
    destacados: [
      { titulo: 'Kusillunaka-IA', tipo: 'Software · INDECOPI' },
      { titulo: 'CirroSense', tipo: 'Software · INDECOPI' },
      { titulo: 'DeforestAppPerú', tipo: 'Software · INDECOPI' },
    ],
  },
  {
    id: 'maye', apellidos: 'Maye Mamani', nombres: 'Víctor Raúl', grupo: 'egresados', estado: 'Egresado',
    nivel: 'VII', codigo: 'P0347829', orcid: 'https://orcid.org/0009-0009-6759-0213',
    resumen: 'Desarrollador full-stack (React, TypeScript, Node/Express, bases SQL y NoSQL) con experiencia en equipos ágiles SCRUM.',
    ingreso: 2021, idiomas: ['Español', 'Inglés'], area: 'Ingeniería de sistemas y comunicaciones', cifras: { software: 10 },
    destacados: [
      { titulo: 'ZenTask', tipo: 'Software · INDECOPI' },
      { titulo: 'Res Classification', tipo: 'Software · INDECOPI' },
      { titulo: 'Numeric', tipo: 'Software · INDECOPI' },
    ],
  },
  {
    id: 'tito', apellidos: 'Tito Melo', nombres: 'Emanol Jesús', grupo: 'egresados', estado: 'Egresado',
    nivel: 'VII', codigo: 'P0420481', orcid: 'https://orcid.org/0009-0005-7591-7272', foto: 'TITO-MELO-EMANOL-JESUS.jpg',
    resumen: 'Becario PRONABEC y miembro del Laboratorio ODIN; se especializa en inteligencia artificial y ciencia de datos.',
    actual: 'Analista de datos · UNA Puno', laboratorio: 'Laboratorio ODIN', ingreso: 2021,
    idiomas: ['Español', 'Inglés', 'Portugués'], cifras: { software: 10 },
    distinciones: [
      '2.º puesto, concurso de pósteres en Ciencias de la Ingeniería, UNA Puno (2024)',
      'Miembro del Consejo de Facultad (2024–2026)',
      'Becario PRONABEC: Beca Permanencia 2024',
      'Participante del DATAFEST de la Universidad ESAN (2024 y 2025)',
    ],
    destacados: [
      { titulo: 'ToothCheckIA', tipo: 'Software · INDECOPI' },
      { titulo: 'StaxNexus', tipo: 'Software · INDECOPI' },
    ],
  },

  /* ===================== ESTUDIANTES ===================== */
  {
    id: 'vilca-leidy', apellidos: 'Vilca Choquemamani', nombres: 'Leidy Nayely', grupo: 'estudiantes', estado: 'Estudiante',
    nivel: 'VII', codigo: 'P0391440', orcid: 'https://orcid.org/0009-0004-0629-8992',
    resumen: 'Integrante del Laboratorio ODIN; trabaja en estadística aplicada, análisis de datos, aprendizaje automático y desarrollo de software.',
    laboratorio: 'Laboratorio ODIN', idiomas: ['Español', 'Aimara', 'Inglés'], cifras: { software: 10, capitulos: 1 },
    destacados: [
      { titulo: 'Modelo Naive Bayes para el diagnóstico de anemia en niños menores de cinco años del sur del Perú', tipo: 'Capítulo de libro · 2026' },
      { titulo: 'DeforestAppPerú', tipo: 'Software · INDECOPI' },
      { titulo: 'ToothCheckIA', tipo: 'Software · INDECOPI' },
    ],
  },
  {
    id: 'huaraya', apellidos: 'Huaraya Chipana', nombres: 'Junior Beltrán', grupo: 'estudiantes', estado: 'Estudiante',
    nivel: 'VII', codigo: 'P0494334', orcid: 'https://orcid.org/0009-0002-2494-2003',
    resumen: 'Interesado en ciencia de datos, inteligencia artificial, ingeniería de software y ciberseguridad, con experiencia preprofesional en desarrollo de software.',
    ingreso: 2022, idiomas: ['Español', 'Aimara', 'Inglés'], cifras: { software: 10, capitulos: 1 },
    destacados: [
      { titulo: 'Modelo Naive Bayes para el diagnóstico de anemia en niños menores de cinco años del sur del Perú', tipo: 'Capítulo de libro · 2026' },
      { titulo: 'MarkovSimPro', tipo: 'Software · INDECOPI' },
      { titulo: 'ThermoXSimu', tipo: 'Software · INDECOPI' },
    ],
  },
  {
    id: 'yana', apellidos: 'Yana Yucra', nombres: 'Dina Maribel', grupo: 'estudiantes', estado: 'Estudiante',
    nivel: 'VII', codigo: 'P0444395', orcid: 'https://orcid.org/0009-0003-6218-2735',
    resumen: 'Investiga ciencia de datos e inteligencia artificial aplicadas al riesgo ambiental: machine learning, teledetección, estadística espacial e IoT.',
    laboratorio: 'Laboratorio LACIMA', ingreso: 2022, cifras: { articulos: 3 },
    destacados: [
      { titulo: 'Physics-informed ensemble learning for exoplanet transit detection', tipo: 'Artículo · Journal of Astrophysics and Astronomy · 2026' },
      { titulo: 'AgroYachay: plataforma IoT de código abierto con modelos de lenguaje', tipo: 'Artículo · SoftwareX · 2026' },
      { titulo: 'Enfoques estadísticos y de machine learning para predecir heladas en el Altiplano peruano', tipo: 'Artículo · IJACSA · 2025' },
    ],
  },
  {
    id: 'vilca-richar', apellidos: 'Vilca Solorzano', nombres: 'Richar Andre', grupo: 'estudiantes', estado: 'Estudiante',
    nivel: 'VII', codigo: 'P0414027', orcid: 'https://orcid.org/0009-0003-2385-5263',
    resumen: 'Aplica inteligencia artificial, ciencia de datos y machine learning a los desafíos del altiplano peruano.',
    laboratorio: 'Laboratorio LACIMA', ingreso: 2022, idiomas: ['Español', 'Inglés'],
    area: 'Ciencias de la computación', cifras: { articulos: 4 },
    destacados: [
      { titulo: 'La regresión lineal múltiple supera al machine learning en el pronóstico mensual de temperatura en el Altiplano', tipo: 'Artículo · World Journal of Environmental Biosciences · 2026' },
      { titulo: 'AgroYachay: plataforma IoT de código abierto con modelos de lenguaje', tipo: 'Artículo · SoftwareX · 2026' },
      { titulo: 'Physics-informed ensemble learning for exoplanet transit detection', tipo: 'Artículo · Journal of Astrophysics and Astronomy · 2026' },
    ],
  },
]

export const colorDe = (p: Investigador) => (p.nivel ? COLOR_NIVEL[p.nivel] : COLOR_SIN_NIVEL)
export const nombreCompleto = (p: Investigador) => `${p.nombres} ${p.apellidos}`
export const iniciales = (p: Investigador) => `${p.nombres[0]}${p.apellidos[0]}`
export const ctiVitae = (p: Investigador) =>
  `https://ctivitae.concytec.gob.pe/appDirectorioCTI/VerDatosInvestigador.do?id_investigador=${parseInt(p.codigo.slice(1), 10)}`
// ---------- Fotos ----------
// Pon las fotos en src/assets/fotos/ con el nombre de la persona, por ejemplo
// "HANCCO QUISPE JUAN KENYHY.png" o "Juan Kenyhy Hancco Quispe.jpg".
// Se reconocen solas: no importan mayúsculas, tildes, espacios ni guiones.
const fotosEnCarpeta = import.meta.glob('../assets/fotos/*.{png,PNG,jpg,JPG,jpeg,JPEG,webp,WEBP}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>

const normalizar = (s: string) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z]/g, '')

const fotosPorNombre = Object.entries(fotosEnCarpeta).map(([ruta, url]) => ({
  clave: normalizar(ruta.split('/').pop()!.replace(/\.[^.]+$/, '')),
  url,
}))

export function fotoUrl(p: Investigador): string {
  const ap = normalizar(p.apellidos)
  const no = normalizar(p.nombres)
  const primerNombre = normalizar(p.nombres.split(' ')[0])
  const exacta = fotosPorNombre.find((f) => f.clave === ap + no || f.clave === no + ap)
  if (exacta) return exacta.url
  const parecida = fotosPorNombre.find((f) => f.clave.includes(ap) && f.clave.includes(primerNombre))
  if (parecida) return parecida.url
  // respaldo: archivo indicado en el campo "foto" dentro de public/fotos
  return p.foto ? `${import.meta.env.BASE_URL}fotos/${p.foto}` : ''
}

export function enlaces(p: Investigador) {
  return [
    { label: 'CTI Vitae', url: ctiVitae(p) },
    { label: 'ORCID', url: p.orcid },
    { label: 'Google Scholar', url: p.scholar },
    { label: 'LinkedIn', url: p.linkedin },
  ].filter((l): l is { label: string; url: string } => Boolean(l.url))
}
