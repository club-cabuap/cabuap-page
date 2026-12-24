/*
  Fragmentos de interfaz del kit (public/assets/ui/<nombre>/fragment.html), pegados y reescritos con
  los datos reales del club. Se generan como HTML porque los scripts del kit leen su estructura exacta
  (los espacios de <pre>, los data-*), y React los inserta sin tocarlos.
*/
import type { ProblemItem } from "@/data/problemset";

export const esc = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const CHECK = '<svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5"/></svg>';

/* Iniciales y tono del avatar de cada juez en la lista */
const JUDGE: Record<string, { initials: string; tone: number }> = {
  Codeforces: { initials: "CF", tone: 4 },
  omegaUp: { initials: "OU", tone: 3 },
  CSES: { initials: "CS", tone: 1 },
  HackerRank: { initials: "HR", tone: 2 },
  LeetCode: { initials: "LC", tone: 5 },
  Aizu: { initials: "AZ", tone: 1 },
  SPOJ: { initials: "SP", tone: 2 },
};

/** Abreviatura del tema: "Semana 1: Introducción…" -> "S1"; "Práctica Vector" -> "Vector" */
const topicKey = (tema: string) => {
  const week = /^Semana (\d+)/.exec(tema);
  if (week) return `S${week[1]}`;
  return tema
    .replace(/^Práctica /, "")
    .split(/[:(]/)[0]
    .trim()
    .split(" ")
    .slice(0, 1)
    .join(" ");
};

/**
 * window: la lista del problemset. Todas las filas se escriben «Pendiente»; el kit deja la primera
 * (A+B) en Accepted y la segunda (Watermelon, el enunciado abierto al lado) seleccionada y «En juez».
 */
export function problemsetWindow(
  problems: ProblemItem[],
  side: { label: string; count: number }[],
) {
  const rows = problems
    .map((p) => {
      const judge = JUDGE[p.plataforma] ?? {
        initials: p.plataforma.slice(0, 2).toUpperCase(),
        tone: 1,
      };
      const status = '<span class="ui-win__st" data-st>Pendiente</span>';
      return `<li class="ui-win__row" data-row><span class="ui-avatar" data-tone="${judge.tone}">${judge.initials}</span><span class="ui-win__who">${esc(p.plataforma)}</span><span class="ui-win__sub">${esc(p.nombre)}</span>${status}<span class="ui-win__age">${esc(topicKey(p.tema))}</span></li>`;
    })
    .join("\n");
  const navIcon =
    '<svg class="ui-icon" viewBox="0 0 16 16"><path d="M3 3.5h10v9H3z"/><path d="M5.5 6.5h5M5.5 9.5h3"/></svg>';
  const items = side
    .map(
      (w, i) =>
        `<span class="ui-win__nav${i === 0 ? " is-on" : ""}">${navIcon}${esc(w.label)}<em>${w.count}</em></span>`,
    )
    .join("");
  return `<div class="ui ui-panel ui-win" data-ui="window" data-open="Pendiente" data-work="En juez" data-done="Accepted">
  <div class="ui-win__bar">
    <span class="ui-dots" aria-hidden="true"><i></i><i></i><i></i></span>
    <span class="ui-win__crumb">CABUAP <i>/</i> <b>Problemset</b></span>
    <span class="ui-spacer"></span>
    <span class="ui-win__search" aria-hidden="true"><svg class="ui-icon" viewBox="0 0 16 16"><circle cx="7" cy="7" r="4.5"/><path d="m10.5 10.5 3 3"/></svg><span class="ui-win__ph">Buscar</span><span class="ui-kbd">/</span></span>
  </div>
  <div class="ui-win__body">
    <nav class="ui-win__side" aria-hidden="true">${items}<span class="ui-win__label">Temas</span><span class="ui-win__nav"><span class="ui-win__hash">#</span>Vector</span><span class="ui-win__nav"><span class="ui-win__hash">#</span>DFS</span><span class="ui-win__nav"><span class="ui-win__hash">#</span>Bitmasks</span></nav>
    <div class="ui-win__main">
      <div class="ui-win__cols" aria-hidden="true"><span>Juez</span><span>Problema</span><span>Estado</span><span>Tema</span></div>
      <ul class="ui-win__rows">
${rows}
      </ul>
    </div>
  </div>
</div>`;
}

/** doc: el enunciado abierto (Watermelon, Codeforces 4A) con las notas del club al margen */
export const WATERMELON_DOC = `<div class="ui ui-doc" data-ui="doc">
  <article class="ui-doc__page">
    <div class="ui-doc__label">Codeforces 4A · 1 segundo · 64 MB</div>
    <div class="ui-doc__title">Watermelon</div>
    <div class="ui-doc__text">Un día de verano, Pete y su amigo Billy compran la sandía más grande que encuentran. La báscula marca w kilos y se van a casa a partirla.</div>
    <div class="ui-doc__text">Los dos son fans de los números pares: quieren dividirla en dos partes que pesen, cada una, un <mark class="ui-doc__mark is-on">número par de kilos</mark>. Las partes no tienen que pesar lo mismo, pero cada una debe pesar <mark class="ui-doc__mark" data-kind="Lectura" data-msg="Una parte de 0 kilos no cuenta: 0 + 8 no es una división." data-where="Relee el enunciado antes de codificar">más de cero</mark>.</div>
    <div class="ui-doc__label">Entrada</div>
    <div class="ui-doc__text">Una sola línea con el entero w, el peso de la sandía, con <mark class="ui-doc__mark" data-kind="Restricción" data-msg="Con w hasta 100 basta revisar la paridad: no hace falta un ciclo." data-where="Complejidad O(1)">1 ≤ w ≤ 100</mark>.</div>
    <div class="ui-doc__label">Salida</div>
    <div class="ui-doc__text">Imprime YES si pueden dividirla así y NO en el caso contrario.</div>
    <div class="ui-doc__label">Ejemplo</div>
    <div class="ui-doc__text">Con la entrada 8 la salida es YES: la sandía se parte en 2 y 6 kilos, o en 4 y 4.</div>
    <div class="ui-doc__label">Notas del club</div>
    <div class="ui-doc__text">Prueba w = 1, w = 2 y w = 100 antes de enviar. Un número impar nunca se divide en dos pares.</div>
    <div class="ui-doc__text">Es el segundo problema de la semana de introducción, después de A+B.</div>
  </article>
  <aside class="ui-doc__note ui-panel is-on" aria-live="polite">
    <div class="ui-doc__kind"><span class="ui-doc__dot"></span><span data-doc-kind>Caso borde</span></div>
    <div class="ui-doc__msg" data-doc-msg>Con w = 2 cada parte pesaría 1 kilo: la respuesta es NO.</div>
    <div class="ui-doc__where" data-doc-where>Prueba también w = 1</div>
  </aside>
</div>`;

/** code: la solución de Watermelon en C++; el resaltado recorre las tres líneas con nota */
export const WATERMELON_CODE = `<div class="ui ui-panel ui-code" data-ui="code">
  <div class="ui-code__tabs">
    <span class="ui-code__tab is-on"><i class="ui-code__lang">C++</i>watermelon.cpp</span>
    <span class="ui-spacer"></span>
    <span class="ui-chip ui-chip--plain ui-code__chip" data-code-chip>Accepted</span>
  </div>
  <pre class="ui-code__pre"><code><span class="ui-code__ln" data-n="1"><span class="k">#include</span> &lt;bits/stdc++.h&gt;</span>
<span class="ui-code__ln" data-n="2"><span class="k">using namespace</span> std;</span>
<span class="ui-code__ln" data-n="3"><span class="k">int</span> <span class="f">main</span>() {</span>
<span class="ui-code__ln" data-n="4" data-note="Entrada y salida rápidas, como en cada problema del club.">  ios::<span class="f">sync_with_stdio</span>(<span class="k">false</span>);</span>
<span class="ui-code__ln" data-n="5">  cin.<span class="f">tie</span>(<span class="k">nullptr</span>);</span>
<span class="ui-code__ln" data-n="6">  <span class="k">int</span> w;</span>
<span class="ui-code__ln" data-n="7">  cin &gt;&gt; w;</span>
<span class="ui-code__ln" data-n="8">  <span class="c">// w par y mayor que 2</span></span>
<span class="ui-code__ln is-mark" data-n="9">  <span class="k">if</span> (w % <span class="n">2</span> == <span class="n">0</span> &amp;&amp; w &gt; <span class="n">2</span>)</span>
<span class="ui-code__ln" data-n="10" data-note="Con w = 8 imprime YES: 8 = 2 + 6.">    cout &lt;&lt; "YES\\n";</span>
<span class="ui-code__ln" data-n="11">  <span class="k">else</span></span>
<span class="ui-code__ln" data-n="12" data-note="Con w = 2 imprime NO: 1 + 1 no son pares.">    cout &lt;&lt; "NO\\n";</span>
<span class="ui-code__ln" data-n="13">  <span class="k">return</span> <span class="n">0</span>;</span>
<span class="ui-code__ln" data-n="14">}</span></code></pre>
  <div class="ui-code__hint" data-code-hint><span class="ui-dot"></span><span data-code-text>Par y mayor que 2: se divide en dos partes pares.</span></div>
</div>`;

/** notify: lo que pasó en los concursos del semestre (boletín del club) */
export const CONTEST_NOTIFY = `<div class="ui ui-notify" data-ui="notify">
  <ul class="ui-notify__list" data-notify-list>
    <li class="ui-note"><span class="ui-note__ico"><svg class="ui-icon" viewBox="0 0 16 16"><path d="M5 2.5h6v3a3 3 0 0 1-6 0z"/><path d="M8 8.5v3M5.5 13.5h5"/></svg></span><span class="ui-note__text"><span class="ui-note__title">Problema de un miembro</span><span class="ui-note__body">4 dic · «La leyenda del Memmit»</span></span></li>
    <li class="ui-note"><span class="ui-note__ico"><svg class="ui-icon" viewBox="0 0 16 16"><path d="m3.5 8.4 2.8 2.8 6.2-6.4"/></svg></span><span class="ui-note__text"><span class="ui-note__title">Podio del interclubes</span><span class="ui-note__body">4 dic · Tres equipos del club</span></span></li>
    <li class="ui-note"><span class="ui-note__ico"><svg class="ui-icon" viewBox="0 0 16 16"><path d="M2.5 13.5h11M4 13.5V7h2.5v6.5M9.5 13.5V4H12v9.5"/></svg></span><span class="ui-note__text"><span class="ui-note__title">3 equipos en ANIEI 2026</span><span class="ui-note__body">29 oct · 15.º Concurso de Programación</span></span></li>
  </ul>
</div>`;

/** chat: una duda de las preguntas frecuentes respondida como en el Discord del club; la respuesta y
    sus fuentes son las de la página (la Semana 1 del problemset y la Clase 2), nada inventado; responde
    el club, con su ícono (no el del asistente del kit, que se lee como un bot) */
export const FAQ_CHAT = `<div class="ui ui-panel ui-chat" data-ui="chat">
  <div class="ui-head">
    <img class="faq-chat__av" src="/images/branding/icono-192.png" alt="" width="20" height="20">
    <div class="ui-title">Discord del club</div>
  </div>
  <div class="ui-chat__body">
    <div class="ui-msg ui-msg--me" data-chat-q>
      <span class="ui-msg__text">¿Puedo entrar al club si nunca he programado?</span>
    </div>
    <div class="ui-msg ui-msg--bot" data-chat-a>
      <img class="ui-msg__av faq-chat__av" src="/images/branding/icono-192.png" alt="" width="22" height="22">
      <span class="ui-msg__col">
        <span class="ui-chat__answer">Sí. La Semana 1 empieza con <b>A+B</b> y la Clase 2 es una introducción a C++.</span>
        <span class="ui-chat__srcs">
          <span class="ui-chat__src"><svg class="ui-icon" viewBox="0 0 16 16"><path d="m3.5 8.4 2.8 2.8 6.2-6.4"/></svg>Problemset, Semana 1</span>
          <span class="ui-chat__src"><svg class="ui-icon" viewBox="0 0 16 16"><path d="M4 2.5h5l3 3v8H4z"/><path d="M9 2.5v3h3"/></svg>Clase 2: C++</span>
        </span>
      </span>
    </div>
    <div class="ui-msg ui-msg--me">
      <span class="ui-msg__text">¡Gracias!</span>
    </div>
  </div>
  <div class="ui-chat__input">
    <span class="ui-chat__ph">Escribe un mensaje</span>
    <span class="ui-chat__send" aria-hidden="true"><svg viewBox="0 0 16 16" width="14" height="14"><path d="M8 13V3.5M3.8 7.5 8 3.3l4.2 4.2" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
  </div>
</div>`;

/** checklist: el temario de las diapositivas del club */
export function syllabusChecklist(topics: string[], done: number) {
  const items = topics
    .map(
      (t, i) =>
        `<li class="ui-check${i < done ? " is-done" : ""}"><span class="ui-check__box">${CHECK}</span><span class="ui-check__label">${esc(t)}</span></li>`,
    )
    .join("\n    ");
  return `<div class="ui ui-panel ui-checks" data-ui="checklist">
  <div class="ui-checks__head">
    <div class="ui-title">Temario de STL</div>
    <span class="ui-spacer"></span>
    <div class="ui-meta" data-checks-count>${done} de ${topics.length}</div>
  </div>
  <div class="ui-checks__bar"><i data-checks-bar style="--k:${(done / topics.length).toFixed(2)}"></i></div>
  <ul class="ui-checks__list">
    ${items}
  </ul>
</div>`;
}

/* ---- calendar: el mes real de un evento (semana de lunes a domingo), su rango de días y hasta tres
   filas fechadas debajo (el evento y las notas del boletín de ese mes) ---- */
const MONTH_NAMES = [
  "Enero",
  "Febrero",
  "Marzo",
  "Abril",
  "Mayo",
  "Junio",
  "Julio",
  "Agosto",
  "Septiembre",
  "Octubre",
  "Noviembre",
  "Diciembre",
];
const MONTH_SHORT = [
  "ene",
  "feb",
  "mar",
  "abr",
  "may",
  "jun",
  "jul",
  "ago",
  "sep",
  "oct",
  "nov",
  "dic",
];

export interface CalendarRow {
  day: number;
  title: string;
  sub: string;
}

/** year y month (1-12) del mes; start y end, días del rango; rows, máximo tres (ordenadas por día). */
export function monthCalendar(opts: {
  year: number;
  month: number;
  start: number;
  end: number;
  mark?: number;
  rows: CalendarRow[];
}): string {
  const { year, month, start, end, mark, rows } = opts;
  const short = MONTH_SHORT[month - 1];
  const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const prevDays = new Date(Date.UTC(year, month - 1, 0)).getUTCDate();
  const lead = (new Date(Date.UTC(year, month - 1, 1)).getUTCDay() + 6) % 7; // lunes = 0

  const cells: string[] = [];
  for (let i = lead; i > 0; i--)
    cells.push(`<span class="ui-cal__d is-out"><b>${prevDays - i + 1}</b></span>`);
  for (let d = 1; d <= daysInMonth; d++) {
    const cls = ["ui-cal__d"];
    if (d === start) cls.push("is-start");
    if (d === end) cls.push("is-end");
    if (d > start && d < end) cls.push("is-in");
    if (mark === d) cls.push("is-mark");
    cells.push(`<span class="${cls.join(" ")}" data-d="${d}"><b>${d}</b></span>`);
  }
  for (let d = 1; cells.length % 7 !== 0; d++)
    cells.push(`<span class="ui-cal__d is-out"><b>${d}</b></span>`);
  const weeks: string[] = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push("      " + cells.slice(i, i + 7).join(""));

  const range = start === end ? `${start} ${short}` : `${start} – ${end} ${short}`;
  const evs = rows
    .slice(0, 3)
    .sort((a, b) => a.day - b.day)
    .map(
      (r) => `    <div class="ui-cal__ev" data-ev="${r.day}">
      <span class="ui-cal__date"><b>${r.day}</b><i>${short}</i></span>
      <span class="ui-cal__evtext"><span class="ui-cal__evtitle">${esc(r.title)}</span><span class="ui-cal__evsub">${esc(r.sub)}</span></span>
    </div>`,
    )
    .join("\n");

  return `<div class="ui ui-panel ui-calendar" data-ui="calendar" data-start="${start}" data-end="${end}" data-month="${short}">
  <div class="ui-cal__head">
    <div class="ui-cal__month">${MONTH_NAMES[month - 1]} <span>${year}</span></div>
    <span class="ui-spacer"></span>
    <span class="ui-chip ui-chip--plain ui-chip--ink" data-cal-range>${range}</span>
    <span class="ui-cal__nav" aria-hidden="true"><svg class="ui-icon" viewBox="0 0 16 16"><path d="M10 4 6 8l4 4"/></svg></span>
    <span class="ui-cal__nav" aria-hidden="true"><svg class="ui-icon" viewBox="0 0 16 16"><path d="m6 4 4 4-4 4"/></svg></span>
  </div>
  <div class="ui-cal__dow" aria-hidden="true"><span>Lu</span><span>Ma</span><span>Mi</span><span>Ju</span><span>Vi</span><span>Sá</span><span>Do</span></div>
  <div class="ui-cal__days">
${weeks.join("\n")}
  </div>
  <div class="ui-cal__events">
${evs}
  </div>
</div>`;
}
