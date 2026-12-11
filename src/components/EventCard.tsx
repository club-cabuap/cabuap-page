"use client";

import { CalendarPlus, Clock, Download, ExternalLink, MapPin } from "lucide-react";
import {
  formatEventDateRangeEs,
  formatEventTimeRange,
  type ClubEvent,
} from "@/types/eventos";
import { buildGoogleCalendarUrl, downloadIcsFile } from "@/lib/calendar";

interface EventCardProps {
  event: ClubEvent;
}

export function EventCard({ event }: EventCardProps) {
  const googleUrl = buildGoogleCalendarUrl(event);
  const dateLabel = formatEventDateRangeEs(event.date, event.endDate);
  const timeLabel = formatEventTimeRange(event.startTime, event.endTime);

  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition hover:shadow-md">
      <div className="grid md:grid-cols-12">
        {/* Miniatura o portada dinámica del evento */}
        <div className="relative flex min-h-60 flex-col justify-between bg-gradient-to-br from-[#0B1B3B] via-[#152D5E] to-[#1f3b78] p-5 text-white md:col-span-4">
          {event.thumbnail ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={event.thumbnail}
                alt={event.title}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#0B1B3B]/90 via-[#0B1B3B]/35 to-[#0B1B3B]/45"
                aria-hidden="true"
              />
            </>
          ) : (
            <div className="bg-tech-grid absolute inset-0 opacity-45" aria-hidden="true" />
          )}

          <div className="relative flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {event.types.map((t) => (
                <span
                  key={t}
                  className="rounded-md bg-[#F5A623] px-2.5 py-1 text-xs font-bold text-[#0B1B3B]"
                >
                  {t}
                </span>
              ))}
            </div>
            <span className="rounded-md bg-white/15 px-2.5 py-1 text-xs font-semibold backdrop-blur-xs">
              {event.modality}
            </span>
          </div>

          <div className="relative mt-6">
            <p className="font-mono text-xs uppercase tracking-wider text-amber-200">
              {dateLabel}
            </p>
            <p className="mt-1 text-sm font-semibold text-white">{timeLabel}</p>
          </div>
        </div>

        {/* Contenido + botones */}
        <div className="flex flex-col justify-between p-6 md:col-span-8">
          <div>
            <h2 className="text-xl font-extrabold text-[#0B1B3B] sm:text-2xl">
              {event.title}
            </h2>

            <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-slate-600">
              {event.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 shrink-0 text-[#F5A623]" />
                {dateLabel} · {timeLabel}
              </span>
              <span className="inline-flex items-start gap-1.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C61E24]" />
                <span>{event.location}</span>
              </span>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5">
            {event.registrationUrl && (
              <a
                href={event.registrationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#F5A623] px-4 py-2.5 text-xs font-bold text-[#0B1B3B] shadow-xs transition hover:bg-[#e59716]"
              >
                {event.registrationLabel ?? "Registrarse"}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}

            <a
              href={googleUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0B1B3B] px-4 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-[#152D5E]"
            >
              <CalendarPlus className="h-4 w-4 text-[#F5A623]" />
              Agregar a Google Calendar
            </a>

            <button
              type="button"
              onClick={() => downloadIcsFile(event)}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-[#0B1B3B] transition hover:border-[#0B1B3B] hover:bg-slate-50"
            >
              <Download className="h-4 w-4" />
              Descargar .ics (Apple / Outlook)
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
