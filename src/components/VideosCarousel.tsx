"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import type { YoutubeClass } from "@/data/recursos";

interface VideosCarouselProps {
  videos: YoutubeClass[];
}

export function VideosCarousel({ videos }: VideosCarouselProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);

  const scrollTrack = (direction: "prev" | "next") => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(320, Math.round(el.clientWidth * 0.8));
    el.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  return (
    <div>
      <div className="mb-4 flex items-center justify-between gap-3">
        <a
          href="https://www.youtube.com/@CABUAP"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B1B3B] hover:text-[#C61E24]"
        >
          Ver canal completo @CABUAP
          <ExternalLink className="h-3.5 w-3.5" />
        </a>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => scrollTrack("prev")}
            aria-label="Videos anteriores"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#0B1B3B] transition hover:border-[#0B1B3B] hover:bg-slate-50"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollTrack("next")}
            aria-label="Siguientes videos"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#0B1B3B] transition hover:border-[#0B1B3B] hover:bg-slate-50"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-3 scroll-smooth"
      >
        {videos.map((cls) => (
          <div
            key={cls.id}
            className="flex w-[88%] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs sm:w-[48%] lg:w-[44%]"
          >
            <div className="aspect-video w-full bg-slate-900">
              <iframe
                className="h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${cls.youtubeId}`}
                title={cls.title}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            <div className="flex flex-1 flex-col p-5">
              <h3 className="text-base font-bold text-[#0B1B3B]">{cls.title}</h3>
              <p className="mt-1.5 flex-1 text-sm text-slate-600">
                {cls.description}
              </p>
              <a
                href={cls.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex w-fit items-center gap-1.5 text-xs font-bold text-[#C61E24] hover:underline"
              >
                Abrir en YouTube
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
