export type BoletinTag = "Internships" | "Competencias" | "Logros" | "Noticias";

export interface BoletinPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tags: BoletinTag[];
  featured?: boolean;
  /** Ruta opcional a imagen en /public/images/boletin/ */
  coverLabel: string;
  accent: "navy" | "gold" | "red";
  content: string[];
}

export const BOLETIN_TAGS: BoletinTag[] = [
  "Competencias",
  "Logros",
  "Internships",
  "Noticias",
];

export const BOLETIN_POSTS: BoletinPost[] = [
  {
    slug: "buap-regresa-al-icpc-mexico-finals",
    title: "La BUAP regresa a la final nacional del ICPC tras 10 años de ausencia",
    excerpt:
      "Después de competir contra cerca de 500 equipos de todo el país en el Gran Premio de México, equipos de CABUAP lograron clasificar nuevamente al ICPC Mexico Finals.",
    date: "Noviembre 2024",
    readTime: "3 min",
    tags: ["Logros", "Competencias"],
    featured: true,
    coverLabel: "ICPC Mexico Finals",
    accent: "navy",
    content: [
      "La última vez que la Benemérita Universidad Autónoma de Puebla había clasificado a la etapa regional del ICPC fue en 2014. Tras una década de ausencia, el impulso de la comunidad de CABUAP permitió volver a colocar equipos de la universidad en la final nacional.",
      "Durante el ciclo del Gran Premio de México —conformado por tres fechas clasificatorias y una etapa de repechaje— los equipos de la BUAP compitieron frente a cerca de 500 equipos universitarios del país para asegurar un lugar entre los 120 finalistas nacionales.",
      "El ritmo se mantuvo para el ciclo 2025, consolidando la presencia de la BUAP en la competencia de programación universitaria más prestigiosa del mundo.",
    ],
  },
  {
    slug: "proximas-sesiones-cabuap-por-confirmar",
    title: "Próximo periodo de sesiones CABUAP: fechas y salones por confirmar",
    excerpt:
      "Aún no hay horarios de clases confirmados para el nuevo periodo. Mientras tanto, puedes empezar a practicar con nuestra guía de recursos y la primera clase grabada.",
    date: "Aviso vigente",
    readTime: "2 min",
    tags: ["Noticias"],
    coverLabel: "Aviso del Club",
    accent: "gold",
    content: [
      "Actualmente estamos organizando los horarios, modalidad y salones para el próximo periodo de actividades del Club de Algoritmia BUAP.",
      "En cuanto tengamos las fechas confirmadas las publicaremos aquí en el Boletín CABUAP, en la sección de Eventos y en nuestras redes oficiales (Instagram y Facebook).",
      "Si quieres ir adelantando, en la sección de Recursos ya tienes disponible la grabación de nuestra primera clase introductoria, el temario base y la lista inicial de problemas en Codeforces, omegaUp y CSES.",
    ],
  },
  {
    slug: "como-prepararte-para-internships-con-programacion-competitiva",
    title: "¿Qué son los internships y cómo te prepara la programación competitiva?",
    excerpt:
      "Entender algoritmos y estructuras de datos no solo sirve para torneos: es la base de las entrevistas técnicas en empresas de tecnología en México y el extranjero.",
    date: "Guía CABUAP",
    readTime: "4 min",
    tags: ["Internships", "Noticias"],
    coverLabel: "Internships & DSA",
    accent: "navy",
    content: [
      "Un internship es una estancia temporal (generalmente de verano o por unos meses) dirigida a estudiantes universitarios en empresas de ingeniería de software, machine learning o desarrollo móvil.",
      "La mayoría de los procesos de selección incluyen evaluaciones técnicas en plataformas como LeetCode o CodeSignal donde debes resolver problemas de algoritmos y estructuras de datos (DSA) bajo límite de tiempo.",
      "Entrenar en CABUAP te ayuda a construir intuición algorítmica, dominar complejidad temporal y espacial, y rodearte de una comunidad con objetivos similares.",
    ],
  },
  {
    slug: "crecimiento-cabuap-code-rush-2024-2025",
    title: "De 4 a 10 equipos: el crecimiento de la comunidad BUAP en Code Rush",
    excerpt:
      "En solo un año, la delegación de CABUAP en el torneo Code Rush más que duplicó su participación estudiantil.",
    date: "2025",
    readTime: "2 min",
    tags: ["Logros", "Competencias"],
    coverLabel: "Code Rush",
    accent: "red",
    content: [
      "En 2024, tras la fundación del club, CABUAP asistió a Code Rush con sus primeros cuatro equipos universitarios.",
      "Para la edición 2025 la participación creció a alrededor de diez equipos representando a la BUAP, reflejando el interés creciente de estudiantes de distintas generaciones por la programación competitiva.",
      "Eventos como Code Rush son una excelente puerta de entrada para vivir la dinámica de un concurso presencial por equipos antes o durante el ciclo del ICPC.",
    ],
  },
  {
    slug: "sede-oficial-buap-gran-premio-mexico-icpc",
    title: "La Facultad de Ciencias de la Computación como sede oficial del ICPC",
    excerpt:
      "Desde 2024 la BUAP cuenta con sede propia en la FCC para recibir a los equipos universitarios en las fechas del Gran Premio de México.",
    date: "Ciclo ICPC",
    readTime: "2 min",
    tags: ["Competencias", "Noticias"],
    coverLabel: "Sede FCC-BUAP",
    accent: "navy",
    content: [
      "Contar con sede oficial en la Facultad de Ciencias de la Computación (Edificio CCO3) permitió que los equipos de la BUAP compitieran en casa sin depender de cupos limitados en otras universidades.",
      "Además, al registrarse bajo la universidad, estudiantes de distintas facultades y campus de la BUAP pueden formar equipos de tres integrantes para participar en el Gran Premio de México.",
    ],
  },
  {
    slug: "concurso-navideno-interclubes",
    title: "Participación en el Concurso Navideño de Programación Competitiva Interclubes",
    excerpt:
      "Clubes de algoritmia de distintas universidades —incluyendo ESCOM IPN, UAEH, UPAEP, FES Acatlán UNAM y CABUAP— unieron fuerzas en un torneo colaborativo.",
    date: "Diciembre",
    readTime: "2 min",
    tags: ["Competencias", "Noticias"],
    coverLabel: "Interclubes",
    accent: "gold",
    content: [
      "Como parte de la vinculación con otros clubes de algoritmia del país, CABUAP participó junto a comunidades de ESCOM IPN, UAEH, UPAEP y FES Acatlán UNAM en el Concurso Navideño Interclubes.",
      "Además del concurso tipo ICPC de cuatro horas, la convivencia interclubes fortalece el networking entre estudiantes apasionados por los algoritmos en Puebla y la región centro.",
    ],
  },
  {
    slug: "primer-lugar-torneo-fepro-2024",
    title: "Primer lugar en el Torneo de Programación FEPRO 2024",
    excerpt:
      "Integrantes del club destacaron en el podio del Torneo de Programación de la Feria de Proyectos (FEPRO) en la FCC-BUAP.",
    date: "2024",
    readTime: "2 min",
    tags: ["Logros", "Competencias"],
    coverLabel: "FEPRO 2024",
    accent: "red",
    content: [
      "Durante la edición 2024 del Torneo de Programación de FEPRO en la Facultad de Ciencias de la Computación, equipos formados por miembros de CABUAP encabezaron el marcador general.",
      "El torneo reunió a equipos estudiantiles en un formato estilo juez automático, sirviendo como fogueo clave previo a las etapas nacionales.",
    ],
  },
];
