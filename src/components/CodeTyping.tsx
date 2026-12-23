"use client";

import { useEffect, useMemo, useState } from "react";

/*
 * Una solución en C++ que se termina de escribir en el último tramo del concurso: las primeras
 * líneas ya están, las del ciclo principal se teclean, el juez la evalúa y responde Accepted, y
 * vuelve a empezar. Tiene botón de pausa (corre más de 5 s) y con «reducir movimiento» se queda
 * quieta, con el código completo. El HTML del servidor trae el código completo.
 */

const CODE = `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n; long long k;
    cin >> n >> k;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    // la ventana más larga con suma <= k
    int best = 0; long long sum = 0;
    for (int l = 0, r = 0; r < n; r++) {
        sum += a[r];
        while (sum > k) sum -= a[l++];
        best = max(best, r - l + 1);
    }
    cout << best << '\\n';
}`;

/* las líneas desde aquí se teclean; las de antes ya están escritas */
const TYPED_FROM = 10;
const CHAR_MS = 38;
const LINE_PAUSE_MS = 260;
const JUDGE_MS = 1300;
const HOLD_MS = 3200;
const CLOCK_START = 12 * 60 + 47;

type Tok = { c?: string; t: string };
const RE =
  /(\/\/.*$)|('(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*")|(#include)|(<[\w/.+]+>)|\b(int|long|for|while|return|auto|using|namespace)\b|\b(vector|cin|cout|max|std)\b|\b(\d+)\b/g;
const CLS = ["com", "str", "pre", "str", "kw", "ty", "num"];

function tokenize(line: string): Tok[] {
  const out: Tok[] = [];
  let last = 0;
  for (const m of line.matchAll(RE)) {
    const i = m.index ?? 0;
    if (i > last) out.push({ t: line.slice(last, i) });
    const g = m.slice(1).findIndex((x) => x !== undefined);
    out.push({ c: CLS[g], t: m[0] });
    last = i + m[0].length;
  }
  if (last < line.length) out.push({ t: line.slice(last) });
  return out;
}

const LINES = CODE.split("\n").map((t) => ({ text: t, toks: tokenize(t) }));
/* dónde empieza cada línea tecleada dentro del texto que se teclea (con un salto entre líneas) */
const OFFSETS: number[] = [];
let acc = 0;
for (let i = TYPED_FROM; i < LINES.length; i++) {
  OFFSETS[i] = acc;
  acc += LINES[i].text.length + 1;
}
const TOTAL = acc - 1;
const TYPED = LINES.slice(TYPED_FROM)
  .map((l) => l.text)
  .join("\n");

/* los tokens de una línea recortados a sus primeros n caracteres */
function cut(toks: Tok[], n: number): Tok[] {
  const out: Tok[] = [];
  let left = n;
  for (const tk of toks) {
    if (left <= 0) break;
    out.push(tk.t.length <= left ? tk : { c: tk.c, t: tk.t.slice(0, left) });
    left -= tk.t.length;
  }
  return out;
}

const clock = (s: number) =>
  `${String(Math.floor(s / 3600)).padStart(2, "0")}:${String(Math.floor((s % 3600) / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

type Phase = "typing" | "judging" | "accepted";

export function CodeTyping() {
  const [pos, setPos] = useState(TOTAL);
  const [phase, setPhase] = useState<Phase>("accepted");
  const [paused, setPaused] = useState(false);
  const [still, setStill] = useState(true);
  const [secs, setSecs] = useState(CLOCK_START);

  /* con JavaScript y sin «reducir movimiento», la animación arranca desde las líneas ya escritas */
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- «reducir movimiento» solo se conoce en el navegador; el HTML estático sale quieto
    setStill(false);
    setPos(0);
    setPhase("typing");
  }, []);

  /* un paso cada vez: una letra, la pausa al final de una línea, el juez, el Accepted y otra vuelta */
  useEffect(() => {
    if (still || paused) return;
    let t: ReturnType<typeof setTimeout>;
    if (phase === "typing") {
      if (pos >= TOTAL) {
        t = setTimeout(() => setPhase("judging"), LINE_PAUSE_MS * 2);
      } else {
        const nextIsBreak = TYPED[pos] === "\n";
        t = setTimeout(() => setPos((p) => p + 1), nextIsBreak ? LINE_PAUSE_MS : CHAR_MS);
      }
    } else if (phase === "judging") {
      t = setTimeout(() => setPhase("accepted"), JUDGE_MS);
    } else {
      t = setTimeout(() => {
        setPos(0);
        setSecs(CLOCK_START);
        setPhase("typing");
      }, HOLD_MS);
    }
    return () => clearTimeout(t);
  }, [pos, phase, paused, still]);

  /* el reloj del concurso baja un segundo cada segundo mientras corre */
  useEffect(() => {
    if (still || paused) return;
    const id = setInterval(() => setSecs((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(id);
  }, [paused, still]);

  /* la línea donde está el cursor */
  const caretLine = useMemo(() => {
    if (phase !== "typing") return -1;
    for (let i = LINES.length - 1; i >= TYPED_FROM; i--) if (pos >= OFFSETS[i]) return i;
    return TYPED_FROM;
  }, [pos, phase]);

  return (
    <figure
      className={`code-typing${paused ? " is-paused" : ""}`}
      aria-label="Una solución en C++ que se termina de escribir y el juez responde Accepted"
    >
      <div className="code-typing__bar">
        <span className="code-typing__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="code-typing__file">solucion.cpp</span>
        <span className="code-typing__clock" aria-hidden="true">
          {clock(secs)}
        </span>
        {!still && (
          <button
            type="button"
            className="code-typing__pause"
            aria-pressed={paused}
            aria-label={
              paused ? "Reanudar la animación del código" : "Pausar la animación del código"
            }
            onClick={() => setPaused((p) => !p)}
          >
            {paused ? (
              <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
                <path d="M5 3.5v9l7-4.5-7-4.5Z" fill="currentColor" />
              </svg>
            ) : (
              <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
                <path d="M5 3.5h2v9H5zM9 3.5h2v9H9z" fill="currentColor" />
              </svg>
            )}
          </button>
        )}
      </div>

      <pre className="code-typing__code" aria-hidden="true">
        {LINES.map((line, i) => {
          const shown = i < TYPED_FROM ? line.toks : cut(line.toks, Math.max(0, pos - OFFSETS[i]));
          const here = i === caretLine;
          return (
            <span className={`code-typing__line${here ? " is-here" : ""}`} key={i}>
              <span className="code-typing__n">{i + 1}</span>
              <span className="code-typing__src">
                {shown.map((tk, j) =>
                  tk.c ? (
                    <span className={`tk-${tk.c}`} key={j}>
                      {tk.t}
                    </span>
                  ) : (
                    tk.t
                  ),
                )}
                {here && <span className="code-typing__caret" />}
              </span>
            </span>
          );
        })}
      </pre>

      <p className={`code-typing__status is-${phase}`} aria-hidden="true">
        {phase === "typing" && "Equipo CABUAP · escribiendo"}
        {phase === "judging" && "Enviado · el juez lo está evaluando"}
        {phase === "accepted" && (
          <>
            <b>Accepted</b> 46 ms · 23 casos
          </>
        )}
      </p>
    </figure>
  );
}
