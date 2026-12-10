"use client";

import { Fragment, useEffect, useMemo, useState } from "react";
import {
  CheckCircle2,
  Circle,
  ExternalLink,
  Info,
  RotateCcw,
  Search,
} from "lucide-react";
import {
  OFFICIAL_PROBLEMSET,
  OFFICIAL_PROBLEMSET_SHEET_URL,
  type JudgePlatform,
  type ProblemItem,
} from "@/data/problemset";

const STORAGE_KEY = "cabuap_solved_problems_v2";

type StatusFilter = "Todos" | "Pendientes" | "Resueltos";

function platformBadge(platform: JudgePlatform) {
  switch (platform) {
    case "Codeforces":
      return "bg-sky-50 text-sky-800 border-sky-200";
    case "omegaUp":
      return "bg-indigo-50 text-indigo-800 border-indigo-200";
    case "CSES":
      return "bg-slate-100 text-slate-800 border-slate-300";
    case "LeetCode":
      return "bg-amber-50 text-amber-800 border-amber-200";
    case "HackerRank":
      return "bg-emerald-50 text-emerald-800 border-emerald-200";
    case "Aizu":
      return "bg-purple-50 text-purple-800 border-purple-200";
    case "SPOJ":
      return "bg-rose-50 text-rose-800 border-rose-200";
  }
}

export function ProblemsetTable() {
  const [solvedIds, setSolvedIds] = useState<string[]>([]);
  const [search, setSearch] = useState("");
  const [topicFilter, setTopicFilter] = useState("Todos");
  const [platformFilter, setPlatformFilter] = useState<JudgePlatform | "Todas">(
    "Todas"
  );
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("Todos");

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
        // noop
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
    () => [
      "Todos",
      ...Array.from(new Set(OFFICIAL_PROBLEMSET.map((p) => p.tema))),
    ],
    []
  );

  const platforms = useMemo(
    () =>
      Array.from(
        new Set(OFFICIAL_PROBLEMSET.map((p) => p.plataforma))
      ) as JudgePlatform[],
    []
  );

  const groupedProblems = useMemo(() => {
    const q = search.trim().toLowerCase();
    const filtered = OFFICIAL_PROBLEMSET.filter((item) => {
      const isSolved = solvedIds.includes(item.id);
      const matchTopic = topicFilter === "Todos" || item.tema === topicFilter;
      const matchPlatform =
        platformFilter === "Todas" || item.plataforma === platformFilter;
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

    const groups: { tema: string; items: ProblemItem[] }[] = [];
    const byTema = new Map<string, ProblemItem[]>();
    for (const item of filtered) {
      let list = byTema.get(item.tema);
      if (!list) {
        list = [];
        byTema.set(item.tema, list);
        groups.push({ tema: item.tema, items: list });
      }
      list.push(item);
    }
    return groups;
  }, [search, topicFilter, platformFilter, statusFilter, solvedIds]);

  const solvedCount = solvedIds.filter((id) =>
    OFFICIAL_PROBLEMSET.some((p) => p.id === id)
  ).length;
  const progressPercent = Math.round(
    (solvedCount / OFFICIAL_PROBLEMSET.length) * 100
  );

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
      {/* Encabezado + Progreso + Link a Google Sheets */}
      <div className="border-b border-slate-200 bg-slate-50/70 p-5">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="text-lg font-bold text-[#0B1B3B]">
                Problemset Oficial CABUAP
              </h3>
              <a
                href={OFFICIAL_PROBLEMSET_SHEET_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 transition hover:border-[#0B1B3B] hover:text-[#0B1B3B]"
              >
                Ver hoja en Google Sheets
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            <p className="mt-1 text-xs text-slate-600">
              {OFFICIAL_PROBLEMSET.length} problemas agrupados por semana y tema.
              Marca los que resuelvas — tu avance se guarda en este navegador.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="font-mono text-xs font-bold text-[#0B1B3B]">
                {solvedCount} / {OFFICIAL_PROBLEMSET.length} resueltos (
                {progressPercent}%)
              </p>
              <div className="mt-1.5 h-2 w-44 overflow-hidden rounded-full bg-slate-200">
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
              placeholder="Buscar problema o tema..."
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
                {t === "Todos" ? "Tema: Todos" : t}
              </option>
            ))}
          </select>

          <select
            value={platformFilter}
            onChange={(e) =>
              setPlatformFilter(e.target.value as JudgePlatform | "Todas")
            }
            aria-label="Filtrar por plataforma"
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-[#0B1B3B] focus:outline-none"
          >
            <option value="Todas">Plataforma: Todas</option>
            {platforms.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
            aria-label="Filtrar por estado"
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-[#0B1B3B] focus:outline-none"
          >
            <option value="Todos">Estado: Todos</option>
            <option value="Pendientes">Pendientes</option>
            <option value="Resueltos">Resueltos</option>
          </select>
        </div>
      </div>

      {/* Tabla agrupada por Semana / Tema al estilo de la hoja oficial */}
      <div className="max-h-[680px] overflow-auto">
        <table className="w-full min-w-[560px] border-collapse text-left text-sm">
          <thead className="sticky top-0 z-20 border-b border-slate-200 bg-slate-100 text-xs font-bold uppercase tracking-wider text-slate-600">
            <tr>
              <th className="w-14 px-4 py-3 text-center">Hecho</th>
              <th className="px-4 py-3">Problema</th>
              <th className="w-36 px-4 py-3">Plataforma</th>
              <th className="w-32 px-4 py-3 text-right">Enlace</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {groupedProblems.length === 0 ? (
              <tr>
                <td
                  colSpan={4}
                  className="px-4 py-10 text-center text-slate-500"
                >
                  No hay problemas que coincidan con esos filtros.
                </td>
              </tr>
            ) : (
              groupedProblems.map((group) => {
                const groupSolved = group.items.filter((item) =>
                  solvedIds.includes(item.id)
                ).length;

                return (
                  <Fragment key={group.tema}>
                    {/* Subtítulo-tabla por Semana / Tema con paleta CABUAP */}
                    <tr className="border-y border-[#0B1B3B]/15 bg-[#0B1B3B]/[0.06]">
                      <td colSpan={4} className="p-0">
                        <div className="flex items-center justify-between gap-3 border-l-4 border-[#F5A623] px-4 py-2.5">
                          <span className="text-xs font-extrabold tracking-wide text-[#0B1B3B] sm:text-sm">
                            {group.tema}
                          </span>
                          <span className="shrink-0 rounded-full bg-[#0B1B3B]/10 px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#0B1B3B]">
                            {groupSolved}/{group.items.length}
                          </span>
                        </div>
                      </td>
                    </tr>

                    {group.items.map((item) => {
                      const isSolved = solvedIds.includes(item.id);
                      return (
                        <tr
                          key={item.id}
                          className={`transition hover:bg-slate-50 ${
                            isSolved ? "bg-emerald-50/40" : "bg-white"
                          }`}
                        >
                          <td className="px-4 py-3 text-center">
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

                          <td className="px-4 py-3 font-semibold">
                            <div className="flex items-center gap-2">
                              <span
                                className={
                                  isSolved
                                    ? "text-slate-500 line-through"
                                    : "text-[#0B1B3B]"
                                }
                              >
                                {item.nombre}
                              </span>

                              {item.nota && (
                                <span className="group/info relative inline-flex items-center">
                                  <button
                                    type="button"
                                    aria-label={`Nota sobre ${item.nombre}: ${item.nota}`}
                                    className="inline-flex h-5 w-5 items-center justify-center rounded-full text-slate-400 transition hover:bg-[#0B1B3B]/10 hover:text-[#0B1B3B] focus:bg-[#0B1B3B]/10 focus:text-[#0B1B3B] focus:outline-none"
                                  >
                                    <Info className="h-3.5 w-3.5" />
                                  </button>
                                  <span
                                    role="tooltip"
                                    className="invisible absolute bottom-full left-1/2 z-30 pb-2 w-64 -translate-x-1/2 opacity-0 transition-all duration-150 group-hover/info:visible group-hover/info:opacity-100 group-focus-within/info:visible group-focus-within/info:opacity-100"
                                  >
                                    <span className="block rounded-xl bg-[#0B1B3B] px-3 py-2.5 text-xs font-normal leading-relaxed text-slate-100 shadow-lg">
                                      {item.nota}
                                      {item.notaUrl && (
                                        <a
                                          href={item.notaUrl}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="mt-2 inline-flex items-center gap-1 font-semibold text-[#F5A623] underline underline-offset-2 hover:text-amber-300"
                                        >
                                          {item.notaLinkLabel ?? "Abrir enlace"}
                                          <ExternalLink className="h-3 w-3" />
                                        </a>
                                      )}
                                    </span>
                                  </span>
                                </span>
                              )}
                            </div>
                          </td>

                          <td className="px-4 py-3">
                            <span
                              className={`inline-block rounded-full border px-2.5 py-0.5 font-mono text-xs font-semibold ${platformBadge(item.plataforma)}`}
                            >
                              {item.plataforma}
                            </span>
                          </td>

                          <td className="px-4 py-3 text-right">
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
                    })}
                  </Fragment>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
