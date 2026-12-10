"use client";

import { useEffect, useMemo, useState } from "react";
import { CheckCircle2, Circle, ExternalLink, RotateCcw, Search } from "lucide-react";
import {
  PROBLEMSET,
  type Difficulty,
  type Platform,
} from "@/data/recursos";

const STORAGE_KEY = "cabuap_solved_problems_v1";

function difficultyBadge(diff: Difficulty) {
  switch (diff) {
    case "Inicial":
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    case "Básico":
      return "bg-sky-50 text-sky-700 border-sky-200";
    case "Intermedio":
      return "bg-amber-50 text-amber-800 border-amber-200";
    case "Avanzado":
      return "bg-rose-50 text-rose-700 border-rose-200";
  }
}

export function ProblemsetTable() {
  const [solvedIds, setSolvedIds] = useState<string[]>([]);
  const [search, setSearch] = useState("");
  const [topicFilter, setTopicFilter] = useState("Todos");
  const [platformFilter, setPlatformFilter] = useState<Platform | "Todas">("Todas");
  const [difficultyFilter, setDifficultyFilter] = useState<Difficulty | "Todas">("Todas");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setSolvedIds(parsed);
        }
      }
    } catch {
      // Ignora errores de almacenamiento privado
    }
  }, []);

  const toggleSolved = (id: string) => {
    setSolvedIds((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignora errores de almacenamiento privado
      }
      return next;
    });
  };

  const resetProgress = () => {
    setSolvedIds([]);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // noop
    }
  };

  const topics = useMemo(
    () => ["Todos", ...Array.from(new Set(PROBLEMSET.map((p) => p.tema)))],
    []
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return PROBLEMSET.filter((item) => {
      const matchTopic = topicFilter === "Todos" || item.tema === topicFilter;
      const matchPlatform =
        platformFilter === "Todas" || item.plataforma === platformFilter;
      const matchDiff =
        difficultyFilter === "Todas" || item.dificultad === difficultyFilter;
      const matchQuery =
        !q ||
        item.nombre.toLowerCase().includes(q) ||
        item.tema.toLowerCase().includes(q) ||
        (item.notas?.toLowerCase().includes(q) ?? false);
      return matchTopic && matchPlatform && matchDiff && matchQuery;
    });
  }, [search, topicFilter, platformFilter, difficultyFilter]);

  const solvedCount = solvedIds.filter((id) =>
    PROBLEMSET.some((p) => p.id === id)
  ).length;
  const progressPercent = Math.round((solvedCount / PROBLEMSET.length) * 100);

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
      {/* Encabezado + Barra de progreso */}
      <div className="border-b border-slate-200 bg-slate-50/70 p-5">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-lg font-bold text-[#0B1B3B]">
              Problemset CABUAP (lista interactiva)
            </h3>
            <p className="mt-0.5 text-xs text-slate-600">
              Marca tus problemas resueltos — tu progreso se guarda automáticamente en
              este navegador.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="font-mono text-xs font-bold text-[#0B1B3B]">
                {solvedCount} / {PROBLEMSET.length} resueltos ({progressPercent}%)
              </p>
              <div className="mt-1.5 h-2 w-40 overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
            {solvedCount > 0 && (
              <button
                type="button"
                onClick={resetProgress}
                title="Reiniciar progreso local"
                className="rounded-lg border border-slate-200 bg-white p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Filtros */}
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar problema o nota..."
              className="w-full rounded-xl border border-slate-200 bg-white py-2 pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B1B3B] focus:outline-none"
            />
          </div>

          <select
            value={topicFilter}
            onChange={(e) => setTopicFilter(e.target.value)}
            aria-label="Filtrar por tema"
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-[#0B1B3B] focus:outline-none"
          >
            {topics.map((t) => (
              <option key={t} value={t}>
                Tema: {t}
              </option>
            ))}
          </select>

          <select
            value={platformFilter}
            onChange={(e) => setPlatformFilter(e.target.value as Platform | "Todas")}
            aria-label="Filtrar por plataforma"
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-[#0B1B3B] focus:outline-none"
          >
            <option value="Todas">Plataforma: Todas</option>
            <option value="CSES">CSES</option>
            <option value="Codeforces">Codeforces</option>
            <option value="omegaUp">omegaUp</option>
            <option value="LeetCode">LeetCode</option>
          </select>

          <select
            value={difficultyFilter}
            onChange={(e) =>
              setDifficultyFilter(e.target.value as Difficulty | "Todas")
            }
            aria-label="Filtrar por dificultad"
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-[#0B1B3B] focus:outline-none"
          >
            <option value="Todas">Dificultad: Todas</option>
            <option value="Inicial">Inicial</option>
            <option value="Básico">Básico</option>
            <option value="Intermedio">Intermedio</option>
            <option value="Avanzado">Avanzado</option>
          </select>
        </div>
      </div>

      {/* Tabla estilo hoja de cálculo limpia */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[700px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-500">
              <th className="w-12 px-4 py-3 text-center">Estado</th>
              <th className="px-4 py-3">Problema</th>
              <th className="px-4 py-3">Tema</th>
              <th className="px-4 py-3">Plataforma</th>
              <th className="px-4 py-3">Nivel</th>
              <th className="px-4 py-3 text-right">Enlace</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-slate-500">
                  No hay problemas que coincidan con esos filtros.
                </td>
              </tr>
            ) : (
              filtered.map((item) => {
                const isSolved = solvedIds.includes(item.id);
                return (
                  <tr
                    key={item.id}
                    className={`transition hover:bg-slate-50 ${
                      isSolved ? "bg-emerald-50/40" : "bg-white"
                    }`}
                  >
                    <td className="px-4 py-3.5 text-center">
                      <button
                        type="button"
                        onClick={() => toggleSolved(item.id)}
                        aria-label={
                          isSolved
                            ? `Marcar ${item.nombre} como pendiente`
                            : `Marcar ${item.nombre} como resuelto`
                        }
                        className="inline-flex items-center justify-center text-slate-400 transition hover:scale-110"
                      >
                        {isSolved ? (
                          <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                        ) : (
                          <Circle className="h-5 w-5 hover:text-[#0B1B3B]" />
                        )}
                      </button>
                    </td>
                    <td className="px-4 py-3.5">
                      <p
                        className={`font-semibold ${
                          isSolved ? "text-slate-500 line-through" : "text-[#0B1B3B]"
                        }`}
                      >
                        {item.nombre}
                      </p>
                      {item.notas && (
                        <p className="mt-0.5 text-xs text-slate-500">{item.notas}</p>
                      )}
                    </td>
                    <td className="px-4 py-3.5 text-xs font-medium text-slate-700">
                      {item.tema}
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs font-semibold text-slate-700">
                        {item.plataforma}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-block rounded-full border px-2.5 py-0.5 text-xs font-semibold ${difficultyBadge(item.dificultad)}`}
                      >
                        {item.dificultad}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg bg-[#0B1B3B] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#152D5E]"
                      >
                        Resolver
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
