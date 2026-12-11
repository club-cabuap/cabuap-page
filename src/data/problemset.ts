export type JudgePlatform =
  | "Codeforces"
  | "omegaUp"
  | "CSES"
  | "LeetCode"
  | "HackerRank"
  | "Aizu"
  | "SPOJ";

export interface ProblemItem {
  id: string;
  tema: string;
  nombre: string;
  plataforma: JudgePlatform;
  url: string;
  /** Nota o tip opcional mostrado en el ícono de información (hover) */
  nota?: string;
  /** Enlace opcional dentro de la nota (ej. submit especial o tutorial) */
  notaUrl?: string;
  notaLinkLabel?: string;
}

export const OFFICIAL_PROBLEMSET_SHEET_URL =
  "https://docs.google.com/spreadsheets/d/10UNvzKguj66lZx9QGBJDdScvMhiRPLLiMHTtYmUcM-g/edit?usp=sharing";

/**
 * Problemset oficial de CABUAP importado estáticamente desde
 * Problemset(2) CABUAP.xlsx (Google Sheets oficial del club).
 */
export const OFFICIAL_PROBLEMSET: ProblemItem[] = [
  // Semana 1: Introducción a la programación competitiva
  {
    id: "s1-01",
    tema: "Semana 1: Introducción a la programación competitiva",
    nombre: "A+B",
    plataforma: "omegaUp",
    url: "https://omegaup.com/arena/problem/A-mas-B/",
    nota: "¿Cómo subir problemas a un evaluador? Tutorial para familiarizarte con envíos y veredictos.",
    notaUrl: "https://youtu.be/G9Wq7QG_glQ",
    notaLinkLabel: "Ver video tutorial",
  },
  {
    id: "s1-02",
    tema: "Semana 1: Introducción a la programación competitiva",
    nombre: "Watermelon",
    plataforma: "Codeforces",
    url: "https://codeforces.com/problemset/problem/4/A",
  },
  {
    id: "s1-03",
    tema: "Semana 1: Introducción a la programación competitiva",
    nombre: "Calculating Function",
    plataforma: "Codeforces",
    url: "https://codeforces.com/problemset/problem/486/A",
  },
  {
    id: "s1-04",
    tema: "Semana 1: Introducción a la programación competitiva",
    nombre: "Weird Algorithm",
    plataforma: "CSES",
    url: "https://cses.fi/problemset/task/1068",
  },
  {
    id: "s1-05",
    tema: "Semana 1: Introducción a la programación competitiva",
    nombre: "Domino Piling",
    plataforma: "Codeforces",
    url: "https://codeforces.com/problemset/problem/50/A",
  },
  {
    id: "s1-06",
    tema: "Semana 1: Introducción a la programación competitiva",
    nombre: "Way Too Long Words",
    plataforma: "Codeforces",
    url: "https://codeforces.com/problemset/problem/71/A",
  },
  {
    id: "s1-07",
    tema: "Semana 1: Introducción a la programación competitiva",
    nombre: "Missing Number",
    plataforma: "CSES",
    url: "https://cses.fi/problemset/task/1083",
  },

  // Práctica Vector
  {
    id: "vec-01",
    tema: "Práctica Vector",
    nombre: "Vector",
    plataforma: "Aizu",
    url: "https://judge.u-aizu.ac.jp/onlinejudge/description.jsp?id=ITP2_1_A",
  },
  {
    id: "vec-02",
    tema: "Práctica Vector",
    nombre: "Vector Sort",
    plataforma: "HackerRank",
    url: "https://www.hackerrank.com/challenges/vector-sort/problem",
  },
  {
    id: "vec-03",
    tema: "Práctica Vector",
    nombre: "Vector Erase",
    plataforma: "HackerRank",
    url: "https://www.hackerrank.com/challenges/vector-erase/problem",
  },
  {
    id: "vec-04",
    tema: "Práctica Vector",
    nombre: "Vector II",
    plataforma: "Aizu",
    url: "https://judge.u-aizu.ac.jp/onlinejudge/description.jsp?id=ITP2_1_D",
  },
  {
    id: "vec-05",
    tema: "Práctica Vector",
    nombre: "Lower Bound STL",
    plataforma: "HackerRank",
    url: "https://www.hackerrank.com/challenges/cpp-lower-bound/problem",
  },

  // Semana 2: Sumas de Prefijos
  {
    id: "s2-01",
    tema: "Semana 2: Sumas de Prefijos",
    nombre: "Static Range Sum Queries",
    plataforma: "CSES",
    url: "https://cses.fi/problemset/task/1646",
  },
  {
    id: "s2-02",
    tema: "Semana 2: Sumas de Prefijos",
    nombre: "Pivot Array",
    plataforma: "LeetCode",
    url: "https://leetcode.com/problems/find-pivot-index/description/",
  },
  {
    id: "s2-03",
    tema: "Semana 2: Sumas de Prefijos",
    nombre: "Feliz Encuentro (OMI 2022)",
    plataforma: "omegaUp",
    url: "https://omegaup.com/arena/problem/omi-2022-feliz-encuentro",
  },
  {
    id: "s2-04",
    tema: "Semana 2: Sumas de Prefijos",
    nombre: "Jumping Reaction (GPMX 2023)",
    plataforma: "Codeforces",
    url: "https://codeforces.com/gym/104375/problem/J",
  },

  // Semana 3: Problemas Básicos e Introducción a Ordenamientos
  {
    id: "s3-01",
    tema: "Semana 3: Problemas Básicos y Ordenamientos",
    nombre: "La gira de las Épocas",
    plataforma: "omegaUp",
    url: "https://omegaup.com/arena/problem/ofmi-2023-ticketmonster/",
  },
  {
    id: "s3-02",
    tema: "Semana 3: Problemas Básicos y Ordenamientos",
    nombre: "Llegada del General",
    plataforma: "Codeforces",
    url: "https://codeforces.com/contest/144/problem/A",
  },
  {
    id: "s3-03",
    tema: "Semana 3: Problemas Básicos y Ordenamientos",
    nombre: "Distinct Numbers",
    plataforma: "CSES",
    url: "https://cses.fi/problemset/task/1621",
  },
  {
    id: "s3-04",
    tema: "Semana 3: Problemas Básicos y Ordenamientos",
    nombre: "Twins",
    plataforma: "Codeforces",
    url: "https://codeforces.com/problemset/problem/160/A",
  },

  // Semana 4: Sliding Window
  {
    id: "s4a-01",
    tema: "Semana 4: Sliding Window",
    nombre: "Sumas Máximas Consecutivas",
    plataforma: "omegaUp",
    url: "https://omegaup.com/arena/problem/SumasMaximas/",
  },
  {
    id: "s4a-02",
    tema: "Semana 4: Sliding Window",
    nombre: "Fence",
    plataforma: "Codeforces",
    url: "https://codeforces.com/problemset/problem/363/B",
  },
  {
    id: "s4a-03",
    tema: "Semana 4: Sliding Window",
    nombre: "Barrancas del Cobre (OMI 2015)",
    plataforma: "omegaUp",
    url: "https://omegaup.com/arena/problem/OMI2015LENGUAJE1",
  },

  // Semana 4: Búsqueda Binaria
  {
    id: "s4b-01",
    tema: "Semana 4: Búsqueda Binaria",
    nombre: "Binary Search",
    plataforma: "Codeforces",
    url: "https://codeforces.com/edu/course/2/lesson/6/1/practice/contest/283911/problem/A",
  },
  {
    id: "s4b-02",
    tema: "Semana 4: Búsqueda Binaria",
    nombre: "Closest To The Left",
    plataforma: "Codeforces",
    url: "https://codeforces.com/edu/course/2/lesson/6/1/practice/contest/283911/problem/B",
  },
  {
    id: "s4b-03",
    tema: "Semana 4: Búsqueda Binaria",
    nombre: "Closest To The Right",
    plataforma: "Codeforces",
    url: "https://codeforces.com/edu/course/2/lesson/6/1/practice/contest/283911/problem/C",
  },
  {
    id: "s4b-04",
    tema: "Semana 4: Búsqueda Binaria",
    nombre: "Fast Search",
    plataforma: "Codeforces",
    url: "https://codeforces.com/edu/course/2/lesson/6/1/practice/contest/283911/problem/D",
  },
  {
    id: "s4b-05",
    tema: "Semana 4: Búsqueda Binaria",
    nombre: "Worms",
    plataforma: "Codeforces",
    url: "https://codeforces.com/problemset/problem/474/B",
  },
  {
    id: "s4b-06",
    tema: "Semana 4: Búsqueda Binaria",
    nombre: "Interesting Drink",
    plataforma: "Codeforces",
    url: "https://codeforces.com/problemset/problem/706/B/",
  },
  {
    id: "s4b-07",
    tema: "Semana 4: Búsqueda Binaria",
    nombre: "Fulanito",
    plataforma: "omegaUp",
    url: "https://omegaup.com/arena/problem/Fulanito/",
  },
  {
    id: "s4b-08",
    tema: "Semana 4: Búsqueda Binaria",
    nombre: "Escoltas",
    plataforma: "omegaUp",
    url: "https://omegaup.com/arena/problem/Escolta/",
  },

  // Semana 5: Mapa y Set
  {
    id: "s5-01",
    tema: "Semana 5: Mapa y Set",
    nombre: "Check Anagram",
    plataforma: "LeetCode",
    url: "https://leetcode.com/problems/valid-anagram/description/",
  },
  {
    id: "s5-02",
    tema: "Semana 5: Mapa y Set",
    nombre: "Grouping Anagrams",
    plataforma: "LeetCode",
    url: "https://leetcode.com/problems/group-anagrams/description/",
  },
  {
    id: "s5-03",
    tema: "Semana 5: Mapa y Set",
    nombre: "Shuffle Hashing",
    plataforma: "Codeforces",
    url: "https://codeforces.com/problemset/problem/1278/A",
  },
  {
    id: "s5-04",
    tema: "Semana 5: Mapa y Set",
    nombre: "Two Sum",
    plataforma: "LeetCode",
    url: "https://leetcode.com/problems/two-sum/",
  },
  {
    id: "s5-05",
    tema: "Semana 5: Mapa y Set",
    nombre: "Glifos (IOI 2006)",
    plataforma: "omegaUp",
    url: "https://omegaup.com/arena/problem/Glifos/",
    nota: "Estaba menos difícil de lo que creía.",
  },

  // Semana 6: Bitshifts y Bitmasking
  {
    id: "s6-01",
    tema: "Semana 6: Bitshifts y Bitmasking",
    nombre: "Bitwise Operation",
    plataforma: "HackerRank",
    url: "https://www.hackerrank.com/challenges/bitwise-operators-in-c/problem",
  },
  {
    id: "s6-02",
    tema: "Semana 6: Bitshifts y Bitmasking",
    nombre: "Flipping Bits",
    plataforma: "HackerRank",
    url: "https://www.hackerrank.com/challenges/flipping-bits/problem",
  },
  {
    id: "s6-03",
    tema: "Semana 6: Bitshifts y Bitmasking",
    nombre: "Raising Bacteria",
    plataforma: "Codeforces",
    url: "https://codeforces.com/problemset/problem/579/A",
  },
  {
    id: "s6-04",
    tema: "Semana 6: Bitshifts y Bitmasking",
    nombre: "Counter Game",
    plataforma: "HackerRank",
    url: "https://www.hackerrank.com/challenges/counter-game/problem",
  },
  {
    id: "s6-05",
    tema: "Semana 6: Bitshifts y Bitmasking",
    nombre: "Sansa and XOR",
    plataforma: "HackerRank",
    url: "https://www.hackerrank.com/challenges/sansa-and-xor/problem",
  },

  // Binary Search The Answer
  {
    id: "bsta-01",
    tema: "Binary Search The Answer",
    nombre: "Eko",
    plataforma: "SPOJ",
    url: "https://www.spoj.com/problems/EKO/",
  },
  {
    id: "bsta-02",
    tema: "Binary Search The Answer",
    nombre: "Trajineras",
    plataforma: "omegaUp",
    url: "https://omegaup.com/arena/problem/Trajineras/",
  },
  {
    id: "bsta-03",
    tema: "Binary Search The Answer",
    nombre: "Hamburger",
    plataforma: "Codeforces",
    url: "https://codeforces.com/problemset/problem/371/C",
  },
  {
    id: "bsta-04",
    tema: "Binary Search The Answer",
    nombre: "Cajas (OMI 2020)",
    plataforma: "omegaUp",
    url: "https://omegaup.com/arena/problem/OMI-2020-Cajas",
  },
  {
    id: "bsta-05",
    tema: "Binary Search The Answer",
    nombre: "Maximum Median",
    plataforma: "Codeforces",
    url: "https://codeforces.com/problemset/problem/1201/C",
  },

  // Semana 6 BONUS: Problema del Día
  {
    id: "bonus-01",
    tema: "Bonus: Problema del Día",
    nombre: "Paseo de la Reforma (OMI 2018)",
    plataforma: "omegaUp",
    url: "https://omegaup.com/arena/problem/OMI2018-Reforma",
  },
  {
    id: "bonus-02",
    tema: "Bonus: Problema del Día",
    nombre: "Counting Triangles (GPMX)",
    plataforma: "Codeforces",
    url: "https://codeforces.com/gym/102890/problem/C",
    nota: "Para subir tu solución de Counting Triangles debes entrar al enlace de submit del Gym y seleccionar el problema.",
    notaUrl: "https://codeforces.com/gym/102890/submit",
    notaLinkLabel: "Ir a submit en Codeforces",
  },
  {
    id: "bonus-03",
    tema: "Bonus: Problema del Día",
    nombre: "Aliases",
    plataforma: "Codeforces",
    url: "https://codeforces.com/gym/104375/problem/A",
  },
  {
    id: "bonus-04",
    tema: "Bonus: Problema del Día",
    nombre: "Distance",
    plataforma: "Codeforces",
    url: "https://codeforces.com/contest/1612/problem/A",
  },
  {
    id: "bonus-05",
    tema: "Bonus: Problema del Día",
    nombre: "Robot Program",
    plataforma: "Codeforces",
    url: "https://codeforces.com/contest/1452/problem/A",
  },

  // Trucos Iterando Mapas y Sets
  {
    id: "ms-01",
    tema: "Trucos Iterando Mapas y Sets",
    nombre: "Dynamic Collection",
    plataforma: "Codeforces",
    url: "https://codeforces.com/gym/104375/problem/D",
  },
  {
    id: "ms-02",
    tema: "Trucos Iterando Mapas y Sets",
    nombre: "Correcting School Enrollment Errors",
    plataforma: "Codeforces",
    url: "https://codeforces.com/gym/103940/problem/C",
  },

  // Range Updates / Operación Offline
  {
    id: "ru-01",
    tema: "Range Updates / Operación Offline",
    nombre: "Karen and Coffee",
    plataforma: "Codeforces",
    url: "https://codeforces.com/problemset/problem/816/B",
  },
  {
    id: "ru-02",
    tema: "Range Updates / Operación Offline",
    nombre: "Feria Nacional de San Marcos",
    plataforma: "omegaUp",
    url: "https://omegaup.com/arena/problem/Feria-de-San-Marcos/",
  },

  // Teoría de Números 1: Módulos 1
  {
    id: "nt1-01",
    tema: "Teoría de Números 1: Módulos",
    nombre: "Counting Triangles (GPMX 2020)",
    plataforma: "Codeforces",
    url: "https://codeforces.com/gym/102890/problem/C",
    nota: "Para subir tu solución de Counting Triangles debes entrar al enlace de submit del Gym y seleccionar el problema.",
    notaUrl: "https://codeforces.com/gym/102890/submit",
    notaLinkLabel: "Ir a submit en Codeforces",
  },
  {
    id: "nt1-02",
    tema: "Teoría de Números 1: Módulos",
    nombre: "Marconacci (OMI 2021)",
    plataforma: "omegaUp",
    url: "https://omegaup.com/arena/problem/omi-2021-marconacci/",
  },
  {
    id: "nt1-03",
    tema: "Teoría de Números 1: Módulos",
    nombre: "Jumping Reaction (GPMX 2023)",
    plataforma: "Codeforces",
    url: "https://codeforces.com/gym/104375/problem/J",
  },

  // Teoría de Números 2: Primos, factorización, LCM y GCD
  {
    id: "nt2-01",
    tema: "Teoría de Números 2: Primos, LCM y GCD",
    nombre: "MCD de N números",
    plataforma: "omegaUp",
    url: "https://omegaup.com/arena/problem/MCD-de-N-numeros/",
  },
  {
    id: "nt2-02",
    tema: "Teoría de Números 2: Primos, LCM y GCD",
    nombre: "Let's Count Factors (GPMX 2020)",
    plataforma: "Codeforces",
    url: "https://codeforces.com/gym/102966/problem/L",
  },
  {
    id: "nt2-03",
    tema: "Teoría de Números 2: Primos, LCM y GCD",
    nombre: "Primo Perdido (OMI 2020)",
    plataforma: "omegaUp",
    url: "https://omegaup.com/arena/problem/OMI-2020-Primo",
  },

  // Teoría de Números 3: Exponenciación binaria e inversos
  {
    id: "nt3-01",
    tema: "Teoría de Números 3: Exponenciación e Inversos",
    nombre: "Exponentiation",
    plataforma: "CSES",
    url: "https://cses.fi/problemset/task/1095",
  },
  {
    id: "nt3-02",
    tema: "Teoría de Números 3: Exponenciación e Inversos",
    nombre: "Binomial Coefficients",
    plataforma: "CSES",
    url: "https://cses.fi/problemset/task/1079",
  },
  {
    id: "nt3-03",
    tema: "Teoría de Números 3: Exponenciación e Inversos",
    nombre: "Bogo Sort Probability",
    plataforma: "Codeforces",
    url: "https://codeforces.com/gym/104412/problem/B",
  },

  // Recursión y Backtracking
  {
    id: "rec-01",
    tema: "Recursión y Backtracking",
    nombre: "Assiut Sheet — Recursión",
    plataforma: "Codeforces",
    url: "https://codeforces.com/group/MWSDmqGsZm/contest/223339",
    nota: "Problemas variados para familiarizarse con recursión.",
  },
  {
    id: "rec-02",
    tema: "Recursión y Backtracking",
    nombre: "Letter Combinations of a Phone Number",
    plataforma: "LeetCode",
    url: "https://leetcode.com/problems/letter-combinations-of-a-phone-number/description/",
  },
  {
    id: "rec-03",
    tema: "Recursión y Backtracking",
    nombre: "Dados de Fer",
    plataforma: "omegaUp",
    url: "https://omegaup.com/arena/problem/Dados-de-Fer/",
  },
  {
    id: "rec-04",
    tema: "Recursión y Backtracking",
    nombre: "N-Queens II",
    plataforma: "LeetCode",
    url: "https://leetcode.com/problems/n-queens-ii/description/",
  },

  // DFS
  {
    id: "dfs-01",
    tema: "DFS",
    nombre: "Counting Rooms",
    plataforma: "CSES",
    url: "https://cses.fi/problemset/task/1192",
  },
  {
    id: "dfs-02",
    tema: "DFS",
    nombre: "DFS Mayor 1",
    plataforma: "omegaUp",
    url: "https://omegaup.com/arena/problem/DFS-mayor-1/",
  },
  {
    id: "dfs-03",
    tema: "DFS",
    nombre: "Labyrinth",
    plataforma: "CSES",
    url: "https://cses.fi/problemset/task/1193",
  },

  // Cadenas
  {
    id: "str-01",
    tema: "Cadenas",
    nombre: "Ohana Cleans Up",
    plataforma: "Codeforces",
    url: "https://codeforces.com/contest/554/problem/B",
  },
];
