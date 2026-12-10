export type Difficulty = "Inicial" | "Básico" | "Intermedio" | "Avanzado";
export type Platform = "Codeforces" | "CSES" | "omegaUp" | "LeetCode";

export interface ProblemItem {
  id: string;
  tema: string;
  nombre: string;
  plataforma: Platform;
  dificultad: Difficulty;
  url: string;
  notas?: string;
}

export interface YoutubeClass {
  id: string;
  title: string;
  description: string;
  youtubeId?: string;
  url?: string;
  duration: string;
  status: "Disponible" | "Próximamente";
}

export interface SlideResource {
  id: string;
  title: string;
  topics: string[];
  /** Coloca tus PDFs en /public/slides/ y actualiza esta ruta */
  fileUrl?: string;
  status: "Listo para enlazar" | "Disponible";
}

export interface BookResource {
  title: string;
  author: string;
  type: "Libro gratuito" | "Libro de referencia" | "Guía interactiva";
  description: string;
  url: string;
}

/**
 * Problemset estructurado listo para alimentarse desde tu Excel / CSV.
 * Puedes exportar tu hoja de cálculo a JSON con estas mismas columnas
 * (id, tema, nombre, plataforma, dificultad, url, notas) y reemplazar este arreglo.
 */
export const PROBLEMSET: ProblemItem[] = [
  {
    id: "prob-01",
    tema: "Entrada / Salida",
    nombre: "A + B (Envío de soluciones)",
    plataforma: "omegaUp",
    dificultad: "Inicial",
    url: "https://omegaup.com/arena/problem/A-mas-B/",
    notas: "Primer contacto con jueces automáticos y veredictos (AC, WA, TLE, CE).",
  },
  {
    id: "prob-02",
    tema: "Implementación",
    nombre: "Weird Algorithm",
    plataforma: "CSES",
    dificultad: "Inicial",
    url: "https://cses.fi/problemset/task/1068",
    notas: "Visto en la Clase 1. Cuidado con desbordamiento de int (usa long long).",
  },
  {
    id: "prob-03",
    tema: "Matemáticas básicas",
    nombre: "Missing Number",
    plataforma: "CSES",
    dificultad: "Inicial",
    url: "https://cses.fi/problemset/task/1083",
    notas: "Suma de Gauss o XOR en O(n).",
  },
  {
    id: "prob-04",
    tema: "Implementación",
    nombre: "Watermelon",
    plataforma: "Codeforces",
    dificultad: "Inicial",
    url: "https://codeforces.com/problemset/problem/4/A",
    notas: "Clásico de paridad y casos borde.",
  },
  {
    id: "prob-05",
    tema: "STL y Ordenamientos",
    nombre: "Distinct Numbers",
    plataforma: "CSES",
    dificultad: "Básico",
    url: "https://cses.fi/problemset/task/1621",
    notas: "Ideal para practicar std::sort o std::set en C++.",
  },
  {
    id: "prob-06",
    tema: "Prefix Sums / Kadane",
    nombre: "Maximum Subarray Sum",
    plataforma: "CSES",
    dificultad: "Básico",
    url: "https://cses.fi/problemset/task/1643",
    notas: "Algoritmo de Kadane en O(n).",
  },
  {
    id: "prob-07",
    tema: "Prefix Sums / Queries",
    nombre: "Static Range Sum Queries",
    plataforma: "CSES",
    dificultad: "Básico",
    url: "https://cses.fi/problemset/task/1646",
    notas: "Arreglo de sumas de prefijos para responder consultas en O(1).",
  },
  {
    id: "prob-08",
    tema: "Two Pointers",
    nombre: "Sum of Two Values",
    plataforma: "CSES",
    dificultad: "Básico",
    url: "https://cses.fi/problemset/task/1640",
    notas: "Dos punteros después de ordenar o uso de std::map.",
  },
  {
    id: "prob-09",
    tema: "Binary Search",
    nombre: "Binary Search",
    plataforma: "LeetCode",
    dificultad: "Básico",
    url: "https://leetcode.com/problems/binary-search/",
    notas: "Búsqueda binaria exacta en O(log n).",
  },
  {
    id: "prob-10",
    tema: "Binary Search the Answer",
    nombre: "Factory Machines",
    plataforma: "CSES",
    dificultad: "Intermedio",
    url: "https://cses.fi/problemset/task/1620",
    notas: "Búsqueda binaria sobre la respuesta con función monótona.",
  },
  {
    id: "prob-11",
    tema: "Recursión y Backtracking",
    nombre: "Creating Strings",
    plataforma: "CSES",
    dificultad: "Intermedio",
    url: "https://cses.fi/problemset/task/1622",
    notas: "Generación de permutaciones únicas / backtracking.",
  },
  {
    id: "prob-12",
    tema: "Teoría de Números",
    nombre: "Counting Divisors",
    plataforma: "CSES",
    dificultad: "Intermedio",
    url: "https://cses.fi/problemset/task/1713",
    notas: "Divisibilidad en O(sqrt(N)) o precomputación tipo Criba de Eratóstenes.",
  },
];

export const YOUTUBE_CLASSES: YoutubeClass[] = [
  {
    id: "clase-1",
    title: "Clase 1: Introducción a la Programación Competitiva",
    description:
      "Qué es la programación competitiva, estructura del ICPC, beneficios para entrevistas e internships, jueces automáticos (AC, WA, TLE, CE) y primeros problemas.",
    youtubeId: "T-JxMbqz-QQ",
    url: "https://youtu.be/T-JxMbqz-QQ",
    duration: "Sesión completa",
    status: "Disponible",
  },
  {
    id: "clase-2",
    title: "Introducción a C++ y Estructuras STL",
    description:
      "Lectura/impresión rápida, vectores, mapas, sets, pilas, colas y complejidad temporal.",
    duration: "Próximo periodo",
    status: "Próximamente",
  },
];

export const SLIDES_RESOURCES: SlideResource[] = [
  {
    id: "slides-intro",
    title: "Introducción a la Programación Competitiva (Clase 1)",
    topics: [
      "¿Qué es el ICPC?",
      "Lenguajes (C++, C, Java, Python)",
      "Evaluadores y banderas",
      "Temario y bibliografía",
    ],
    status: "Listo para enlazar",
  },
  {
    id: "slides-temario",
    title: "Temario base del curso CABUAP",
    topics: [
      "STL y ordenamientos",
      "Prefix Sums & Sliding Window",
      "Two Pointers & Binary Search",
      "Euclides y Criba de Eratóstenes",
    ],
    status: "Listo para enlazar",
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
