import type { Metadata } from "next";
import { Calendar, Info } from "lucide-react";
import { CLUB_EVENTS } from "@/data/eventos";
import { EventCard } from "@/components/EventCard";

export const metadata: Metadata = {
  title: "Eventos",
  description:
    "Calendario de concursos, sesiones y talleres de CABUAP con integración directa a Google Calendar y descarga de archivo .ics.",
};

export default function EventosPage() {
  return (
    <div>
      {/* Header */}
      <section className="border-b border-slate-200 bg-[#0B1B3B] text-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-[#F5A623]">
            <Calendar className="h-3.5 w-3.5" />
            Agenda CABUAP
          </div>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Eventos y Concursos
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Consulta próximas sesiones, talleres y concursos del club. Puedes guardar
            cualquier evento directamente en tu Google Calendar o descargar el archivo{" "}
            <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-amber-200">
              .ics
            </code>{" "}
            para importarlo en tu calendario favorito.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
        <div className="mb-8 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/80 p-4 text-sm text-amber-950">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
          <div>
            <p className="font-bold">Todavía no hay eventos oficiales agendados.</p>
            <p className="mt-0.5 text-xs text-amber-900/80">
              Los eventos mostrados abajo son de prueba para que verifiques la
              integración con Google Calendar y la descarga de archivos <code>.ics</code>.
              Puedes editarlos o reemplazarlos fácilmente en{" "}
              <code className="rounded bg-amber-100 px-1 py-0.5 font-mono">
                src/data/eventos.ts
              </code>
              .
            </p>
          </div>
        </div>

        <div className="space-y-6">
          {CLUB_EVENTS.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>
    </div>
  );
}
