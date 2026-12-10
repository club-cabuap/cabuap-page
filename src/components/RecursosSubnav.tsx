"use client";

import { useEffect, useState } from "react";

const SECTIONS = [
  { id: "problemset", label: "Problemset" },
  { id: "clases", label: "Videos" },
  { id: "diapositivas", label: "Diapositivas" },
  { id: "bibliografia", label: "Bibliografía" },
  { id: "plataformas", label: "Plataformas" },
  { id: "competencias", label: "Competencias" },
] as const;

export function RecursosSubnav() {
  const [activeId, setActiveId] = useState<string>("problemset");

  useEffect(() => {
    const elements = SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0 }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="sticky top-[65px] z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center gap-2 overflow-x-auto px-4 py-2.5 sm:px-6">
        <span className="hidden shrink-0 font-mono text-[11px] font-bold uppercase tracking-wider text-slate-400 sm:inline">
          Ir a:
        </span>
        <nav className="flex items-center gap-1.5" aria-label="Secciones de recursos">
          {SECTIONS.map((sec) => {
            const active = activeId === sec.id;
            return (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                onClick={() => setActiveId(sec.id)}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "bg-[#0B1B3B] text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {sec.label}
              </a>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
