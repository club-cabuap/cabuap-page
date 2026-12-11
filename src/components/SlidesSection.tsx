"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Search,
  X,
} from "lucide-react";
import type { SlideResource } from "@/data/recursos";

interface SlidesSectionProps {
  slides: SlideResource[];
}

export function SlidesSection({ slides }: SlidesSectionProps) {
  const [activeSlide, setActiveSlide] = useState<SlideResource | null>(null);
  const [query, setQuery] = useState("");
  const trackRef = useRef<HTMLDivElement | null>(null);

  const filteredSlides = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return slides;
    return slides.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.topics.some((t) => t.toLowerCase().includes(q))
    );
  }, [slides, query]);

  useEffect(() => {
    if (!activeSlide) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveSlide(null);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [activeSlide]);

  const scrollTrack = (direction: "prev" | "next") => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(300, Math.round(el.clientWidth * 0.8));
    el.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  return (
    <>
      {/* Barra de búsqueda + controles de carrusel */}
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-sm">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar diapositiva o tema (ej. stack, vector)..."
            className="w-full rounded-xl border border-slate-200 bg-white py-2 pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B1B3B] focus:outline-none"
          />
        </div>

        <div className="flex items-center justify-between gap-3 sm:justify-end">
          <span className="font-mono text-xs text-slate-500">
            {filteredSlides.length}{" "}
            {filteredSlides.length === 1 ? "presentación" : "presentaciones"}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => scrollTrack("prev")}
              aria-label="Diapositivas anteriores"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#0B1B3B] transition hover:border-[#0B1B3B] hover:bg-slate-50"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack("next")}
              aria-label="Siguientes diapositivas"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#0B1B3B] transition hover:border-[#0B1B3B] hover:bg-slate-50"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {filteredSlides.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
          No hay diapositivas que coincidan con &ldquo;{query}&rdquo;.
        </div>
      ) : (
        <div
          ref={trackRef}
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-3 scroll-smooth"
        >
          {filteredSlides.map((slide) => {
            const encodedUrl = encodeURI(slide.fileUrl);
            return (
              <div
                key={slide.id}
                className="flex w-[85%] shrink-0 snap-start flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-[#0B1B3B]/35 hover:shadow-sm sm:w-[48%] lg:w-[32%]"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0B1B3B]/8 px-2.5 py-0.5 text-xs font-semibold text-[#0B1B3B]">
                    <FileText className="h-3 w-3 text-[#C61E24]" />
                    PDF
                  </span>
                  <h3 className="mt-3 text-base font-bold text-[#0B1B3B]">
                    {slide.title}
                  </h3>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {slide.topics.map((topic) => (
                      <li
                        key={topic}
                        className="rounded-lg bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700"
                      >
                        {topic}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={() => setActiveSlide(slide)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#0B1B3B] px-3 py-2 text-xs font-bold text-white transition hover:bg-[#152D5E]"
                  >
                    <Eye className="h-3.5 w-3.5 text-[#F5A623]" />
                    Previsualizar
                  </button>
                  <a
                    href={encodedUrl}
                    download
                    aria-label={`Descargar ${slide.title}`}
                    title="Descargar PDF"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-[#0B1B3B] transition hover:border-[#0B1B3B] hover:bg-slate-50"
                  >
                    <Download className="h-3.5 w-3.5" />
                    PDF
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal previsualizador de PDF */}
      {activeSlide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-3 backdrop-blur-xs sm:p-6"
          onClick={() => setActiveSlide(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="slide-preview-title"
        >
          <div
            className="flex h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-slate-700 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-[#0B1B3B] px-4 py-3 text-white sm:px-5">
              <div className="min-w-0 flex-1">
                <h3
                  id="slide-preview-title"
                  className="truncate text-sm font-bold sm:text-base"
                >
                  {activeSlide.title}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={encodeURI(activeSlide.fileUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-white/20"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Abrir aparte</span>
                </a>
                <a
                  href={encodeURI(activeSlide.fileUrl)}
                  download
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#F5A623] px-3 py-1.5 text-xs font-bold text-[#0B1B3B] transition hover:bg-[#e59716]"
                >
                  <Download className="h-3.5 w-3.5" />
                  Descargar
                </a>
                <button
                  type="button"
                  onClick={() => setActiveSlide(null)}
                  aria-label="Cerrar previsualizador"
                  className="rounded-lg p-1.5 text-slate-300 transition hover:bg-white/10 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="relative flex-1 bg-slate-100">
              <iframe
                src={`${encodeURI(activeSlide.fileUrl)}#view=FitH`}
                title={`Previsualización de ${activeSlide.title}`}
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
