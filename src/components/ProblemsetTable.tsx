"use client";

import { useEffect, useMemo, useState } from "react";
import {
  OFFICIAL_PROBLEMSET,
  OFFICIAL_PROBLEMSET_SHEET_URL,
  type JudgePlatform,
  type ProblemItem,
} from "@/data/problemset";

/* la misma clave de siempre: el avance que cada quien ya marcó en este navegador se conserva */
const STORAGE_KEY = "cabuap_solved_problems_v2";

type StatusFilter = "Todos" | "Pendientes" | "Resueltos";

/* las iniciales del juez, como en la ventana del problemset de la portada */
const JUDGE_INITIALS: Record<JudgePlatform, string> = {
  Codeforces: "CF",
  omegaUp: "OU",
  CSES: "CS",
  LeetCode: "LC",
  HackerRank: "HR",
  Aizu: "AZ",
  SPOJ: "SP",
};

/*
  El problemset del club: la ventana de la portada, ahora de verdad. Cada problema se marca como
  resuelto (se guarda en este navegador, sin cuenta ni servidor), se filtra por tema, juez y estado,
  y abre su enunciado en el juez. Los grupos siguen el orden de la hoja oficial: semana y tema.
*/
export function ProblemsetTable() {
  const [solvedIds, setSolvedIds] = useState<string[]>([]);
  const [search, setSearch] = useState("");
  const [topicFilter, setTopicFilter] = useState("Todos");
  const [platformFilter, setPlatformFilter] = useState<JudgePlatform | "Todos">("Todos");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("Todos");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage solo existe en el navegador; el HTML estático sale sin avance
        if (Array.isArray(parsed)) setSolvedIds(parsed);
      }
    } catch {
      // almacenamiento privado o lleno: la lista funciona sin guardar
    }
  }, []);

  const save = (next: string[]) => {
    try {
      if (next.length === 0) window.localStorage.removeItem(STORAGE_KEY);
      else window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // sin almacenamiento: el avance dura lo que la pestaña
    }
  };

  const toggleSolved = (id: string) => {
    setSolvedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      save(next);
      return next;
    });
  };

  const resetProgress = () => {
    setSolvedIds([]);
    save([]);
  };

  const topics = useMemo(() => Array.from(new Set(OFFICIAL_PROBLEMSET.map((p) => p.tema))), []);
  const platforms = useMemo(
    () => Array.from(new Set(OFFICIAL_PROBLEMSET.map((p) => p.plataforma))) as JudgePlatform[],
    [],
  );

  const groups = useMemo(() => {
    const q = search.trim().toLowerCase();
    const filtered = OFFICIAL_PROBLEMSET.filter((item) => {
      const isSolved = solvedIds.includes(item.id);
      const matchTopic = topicFilter === "Todos" || item.tema === topicFilter;
      const matchPlatform = platformFilter === "Todos" || item.plataforma === platformFilter;
      const matchStatus =
        statusFilter === "Todos" ||
        (statusFilter === "Resueltos" && isSolved) ||
        (statusFilter === "Pendientes" && !isSolved);
      const matchQuery =
        !q ||
        item.nombre.toLowerCase().includes(q) ||
        item.tema.toLowerCase().includes(q) ||
        item.plataforma.toLowerCase().includes(q) ||
        (item.nota?.toLowerCase().includes(q) ?? false);
      return matchTopic && matchPlatform && matchStatus && matchQuery;
    });

    const list: { tema: string; items: ProblemItem[] }[] = [];
    const byTema = new Map<string, ProblemItem[]>();
    for (const item of filtered) {
      let items = byTema.get(item.tema);
      if (!items) {
        items = [];
        byTema.set(item.tema, items);
        list.push({ tema: item.tema, items });
      }
      items.push(item);
    }
    return list;
  }, [search, topicFilter, platformFilter, statusFilter, solvedIds]);

  const total = OFFICIAL_PROBLEMSET.length;
  const solvedCount = solvedIds.filter((id) => OFFICIAL_PROBLEMSET.some((p) => p.id === id)).length;
  const percent = Math.round((solvedCount / total) * 100);
  const filtering =
    search.trim() !== "" ||
    topicFilter !== "Todos" ||
    platformFilter !== "Todos" ||
    statusFilter !== "Todos";

  return (
    /* .ui: es la interfaz del club (la receta app-frame del kit), no un dibujo */
    <div className="pset ui ui-pset">
      <div className="pset__bar">
        <span className="ui-dots" aria-hidden="true">
          <i></i>
          <i></i>
          <i></i>
        </span>
        <span className="pset__crumb">
          CABUAP <i>/</i> <b>Problemset</b>
        </span>
        <span className="pset__spacer" />
        <span className="pset__progress" aria-live="polite">
          <span className="pset__count">
            {solvedCount} de {total} resueltos
          </span>
          <span className="pset__meter" aria-hidden="true">
            <i style={{ width: `${percent}%` }} />
          </span>
        </span>
        {solvedCount > 0 && (
          <button type="button" className="btn btn--secondary pset__reset" onClick={resetProgress}>
            Reiniciar mi avance
          </button>
        )}
        <a
          className="btn btn--secondary pset__sheet"
          href={OFFICIAL_PROBLEMSET_SHEET_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          Abrir la hoja en Google Sheets
        </a>
      </div>

      <div className="pset__tools">
        <label className="pset__field pset__field--search">
          <span>Buscar un problema</span>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Nombre, tema o juez"
          />
        </label>
        <label className="pset__field">
          <span>Tema</span>
          <select value={topicFilter} onChange={(e) => setTopicFilter(e.target.value)}>
            <option value="Todos">Todos los temas</option>
            {topics.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </label>
        <label className="pset__field">
          <span>Juez</span>
          <select
            value={platformFilter}
            onChange={(e) => setPlatformFilter(e.target.value as JudgePlatform | "Todos")}
          >
            <option value="Todos">Todos los jueces</option>
            {platforms.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </label>
        <label className="pset__field">
          <span>Estado</span>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
          >
            <option value="Todos">Todos</option>
            <option value="Pendientes">Pendientes</option>
            <option value="Resueltos">Resueltos</option>
          </select>
        </label>
      </div>

      <div className="pset__list" tabIndex={0} aria-label="Problemas del problemset">
        {groups.length === 0 ? (
          <div className="pset__empty">
            <p>No hay problemas con esos filtros.</p>
            {filtering && (
              <button
                type="button"
                className="btn btn--secondary"
                onClick={() => {
                  setSearch("");
                  setTopicFilter("Todos");
                  setPlatformFilter("Todos");
                  setStatusFilter("Todos");
                }}
              >
                Quitar los filtros
              </button>
            )}
          </div>
        ) : (
          groups.map((group) => {
            const groupSolved = group.items.filter((item) => solvedIds.includes(item.id)).length;
            return (
              <div className="pset__group" role="group" aria-label={group.tema} key={group.tema}>
                <p className="pset__topic">
                  <span>{group.tema}</span>
                  <span className="pset__tally">
                    {groupSolved}/{group.items.length}
                  </span>
                </p>
                <ul className="pset__rows">
                  {group.items.map((item) => {
                    const isSolved = solvedIds.includes(item.id);
                    return (
                      <li className={`pset__row${isSolved ? " is-done" : ""}`} key={item.id}>
                        <button
                          type="button"
                          className="pset__check"
                          aria-pressed={isSolved}
                          aria-label={`${item.nombre}: ${isSolved ? "resuelto" : "pendiente"}`}
                          onClick={() => toggleSolved(item.id)}
                        >
                          <svg viewBox="0 0 16 16" aria-hidden="true">
                            <path d="m4.2 8.3 2.5 2.5 5.1-5.4" />
                          </svg>
                        </button>
                        <span className="pset__judge" aria-hidden="true">
                          {JUDGE_INITIALS[item.plataforma]}
                        </span>
                        <div className="pset__name">
                          <span className="pset__title">{item.nombre}</span>
                          <span className="pset__meta">
                            {item.plataforma}
                            {isSolved ? " · resuelto" : ""}
                          </span>
                          {item.nota && (
                            <span className="pset__note">
                              {item.nota}{" "}
                              {item.notaUrl && (
                                <a href={item.notaUrl} target="_blank" rel="noopener noreferrer">
                                  {item.notaLinkLabel ?? "Abrir el enlace"}
                                </a>
                              )}
                            </span>
                          )}
                        </div>
                        <a
                          className="btn btn--secondary pset__solve"
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Resolver ${item.nombre} en ${item.plataforma}`}
                        >
                          Resolver
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
