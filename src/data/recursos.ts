export interface YoutubeClass {
  id: string;
  title: string;
  description: string;
  youtubeId: string;
  url: string;
}

export interface SlideResource {
  id: string;
  title: string;
  topics: string[];
  fileUrl: string;
}

export interface BookResource {
  title: string;
  author: string;
  type: "Libro gratuito" | "Libro de referencia" | "Guía interactiva";
  description: string;
  url: string;
}

export const YOUTUBE_CLASSES: YoutubeClass[] = [
  {
    id: "clase-1-intro",
    title: "Clase 1: Introducción a la Programación Competitiva",
    description:
      "Qué es la programación competitiva, cómo funciona el ICPC, beneficios para entrevistas e internships y plataformas que usamos en CABUAP.",
    youtubeId: "T-JxMbqz-QQ",
    url: "https://youtu.be/T-JxMbqz-QQ",
  },
  {
    id: "subir-problemas-evaluador",
    title: "¿Cómo subir problemas al evaluador?",
    description:
      "Guía práctica para hacer tus primeros envíos en jueces automáticos y entender cómo evalúan tu solución.",
    youtubeId: "G9Wq7QG_glQ",
    url: "https://youtu.be/G9Wq7QG_glQ",
  },
  {
    id: "instalar-cpp-windows",
    title: "Configurar C/C++ en Windows",
    description:
      "Paso a paso para instalar el compilador y dejar listo tu entorno de C/C++ en Windows para empezar a practicar.",
    youtubeId: "1R86bc1qMaI",
    url: "https://youtu.be/1R86bc1qMaI",
  },
  {
    id: "complejidad-huronos",
    title: "Análisis de complejidad y HuronOS",
    description:
      "Introducción a notación Big-O, estimación de tiempo de ejecución y primeros pasos con el entorno HuronOS.",
    youtubeId: "hhMQ3dzoir0",
    url: "https://youtu.be/hhMQ3dzoir0",
  },
];

export const SLIDES_RESOURCES: SlideResource[] = [
  {
    id: "slides-intro-general",
    title: "Introducción a la Programación Competitiva (General)",
    topics: [
      "¿Qué es el ICPC?",
      "Lenguajes",
      "Evaluadores y banderas",
      "Temario y bibliografía",
    ],
    fileUrl: "/diapositivas/Introducción1_organized.pdf",
  },
  {
    id: "slides-clase-1",
    title: "Clase 1: Introducción a la Programación Competitiva",
    topics: [
      "Propósito e internships",
      "Torneos CABUAP",
      "Plataformas",
      "Ruta de aprendizaje",
    ],
    fileUrl: "/diapositivas/Clase 1.pdf",
  },
  {
    id: "slides-clase-2",
    title: "Clase 2: Introducción a C++",
    topics: [
      "Tipos de datos y overflow",
      "Fast I/O",
      "Operadores y bits",
      "Condicionales y loops",
    ],
    fileUrl: "/diapositivas/Clase 2.pdf",
  },
  {
    id: "slides-stl-vectores",
    title: "STL: Documentación y Vectores",
    topics: [
      "cplusplus / cppreference",
      "<vector>",
      "Constructores y métodos",
      "push_back, size, iteradores",
    ],
    fileUrl: "/diapositivas/1_Documentacion_Y_Vectores.pdf",
  },
  {
    id: "slides-stl-stack",
    title: "Estructuras STL: Stack",
    topics: ["LIFO", "<stack>", "push, pop, top", "Simulación con vector"],
    fileUrl: "/diapositivas/2_Stack.pdf",
  },
  {
    id: "slides-stl-queue",
    title: "Estructuras STL: Queue y Priority Queue",
    topics: ["FIFO", "<queue>", "<priority_queue>", "Complejidad O(log N)"],
    fileUrl: "/diapositivas/3_Queue.pdf",
  },
  {
    id: "slides-stl-map-set",
    title: "STL: Mapas, Set y Range-Based For",
    topics: [
      "<map> y <unordered_map>",
      "<set>",
      "count, insert, erase",
      "Range-based for loop",
    ],
    fileUrl: "/diapositivas/Mapas_Ordenamientos_Y_2_Punteros.pdf",
  },
];

export const BIBLIOGRAPHY: BookResource[] = [
  {
    title: "Competitive Programmer's Handbook",
    author: "Antti Laaksonen",
    type: "Libro gratuito",
    description:
      "Referencia principal recomendada por el club. Cubre desde complejidad y STL hasta grafos, programación dinámica y teoría de números.",
    url: "https://cses.fi/book/book.pdf",
  },
  {
    title: "The Ultimate Topic List (YouKn0wWho Academy)",
    author: "Shahjalal Shohag",
    type: "Guía interactiva",
    description:
      "Mapa completo de temas de programación competitiva ordenado por dificultad, con artículos y problemas curados.",
    url: "https://youkn0wwho.academy/topic-list",
  },
  {
    title: "USACO Guide",
    author: "Competitive Programming Initiative",
    type: "Guía interactiva",
    description:
      "Módulos gratuitos y estructurados (Bronze, Silver, Gold, Platinum) con explicaciones claras y problemas clasificados.",
    url: "https://usaco.guide/",
  },
  {
    title: "Guide to Competitive Programming",
    author: "Antti Laaksonen (Springer)",
    type: "Libro de referencia",
    description:
      "Versión extendida y formal del handbook con ejercicios adicionales y explicaciones más profundas.",
    url: "https://link.springer.com/book/10.1007/978-3-030-39357-1",
  },
  {
    title: "Introduction to Algorithms (CLRS)",
    author: "Cormen, Leiserson, Rivest & Stein",
    type: "Libro de referencia",
    description:
      "Clásico universitario para fundamentación matemática y demostración formal de algoritmos (disponible en biblioteca).",
    url: "https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/",
  },
];

export interface CompetitionHighlight {
  title: string;
  tag: string;
  description: string;
  url?: string;
  linkLabel?: string;
}

export const COMPETITIONS_ECOSYSTEM: CompetitionHighlight[] = [
  {
    title: "Codeforces (Rating Elo y Divisiones)",
    tag: "Ranking · Div. 1–4",
    description:
      "Es la plataforma de concursos semanales más activa del mundo. Te clasifica mediante un sistema de rating tipo Elo y rangos (Newbie, Pupil, Specialist, Expert, etc.) ampliamente usado como referencia de nivel en scoreboards, comunidades y procesos selectivos (por ejemplo, en el PES —proceso de selección de México para la IOI— el rating de Codeforces se ha llegado a tomar como parámetro).",
    url: "https://codeforces.com/contests",
    linkLabel: "Ver próximos concursos en Codeforces",
  },
  {
    title: "Red de Programación Competitiva (RPC)",
    tag: "Formato ICPC · BOCA",
    description:
      "Comunidad que impulsa habilidades algorítmicas junto con valores de respeto, tolerancia, honestidad y trabajo en equipo. Organizan concursos periódicos con formato muy parecido al del ICPC sobre la plataforma BOCA —la misma usada habitualmente en el ICPC y en la sede BUAP—, siendo un entrenamiento clave para equipos universitarios.",
    url: "https://www.facebook.com/RedProgramacionCompetitiva",
    linkLabel: "Seguir a RPC en Facebook",
  },
  {
    title: "Olimpiadas preuniversitarias (OMI / IOI)",
    tag: "Ecosistema · Referencia",
    description:
      "La Olimpiada Mexicana de Informática (OMI) y la International Olympiad in Informatics (IOI) están dirigidas a nivel preparatoria, pero tienen enorme repercusión en el ecosistema. Sus problemas —muchos disponibles en omegaUp— son un recurso excelente para entrenar lógica y algoritmos en cualquier etapa.",
    url: "https://www.olimpiadadeinformatica.org.mx/",
    linkLabel: "Conocer la OMI",
  },
];

export const PLATFORMS = [
  {
    name: "Codeforces",
    description: "Concursos semanales (Div. 1–4), rating y archivo enorme de problemas.",
    url: "https://codeforces.com/",
  },
  {
    name: "CSES Problem Set",
    description: "Colección curada de problemas clásicos para dominar cada algoritmo.",
    url: "https://cses.fi/problemset/",
  },
  {
    name: "AtCoder",
    description: "Concursos semanales muy bien diseñados (ABC, ARC, AGC) ideales para mejorar lógica y matemáticas.",
    url: "https://atcoder.jp/",
  },
  {
    name: "CodeChef",
    description: "Competencias regulares (Starters) y rutas guiadas de práctica por nivel.",
    url: "https://www.codechef.com/",
  },
  {
    name: "omegaUp",
    description: "Plataforma en español ideal para empezar y practicar estilo OMI/ICPC.",
    url: "https://omegaup.com/",
  },
  {
    name: "LeetCode",
    description: "Enfocada en entrevistas técnicas de software engineering e internships.",
    url: "https://leetcode.com/",
  },
] as const;
