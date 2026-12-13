import type { Metadata } from "next";
import "../globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Calendar } from "lucide-react";
import { EventCard } from "@/components/EventCard";
import { getAllEvents } from "@/lib/eventos";

export const metadata: Metadata = {
  title: "Eventos",
  description:
    "Calendario de concursos, sesiones y talleres de CABUAP con integración directa a Google Calendar y descarga de archivo .ics.",
};

export default function EventosPage() {
  const events = getAllEvents();

  return (
    <>
      <Navbar current="eventos" />
      <main id="top" className="pt-[72px]">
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
        {events.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-600">
            No hay eventos programados por el momento. Mantente atento a nuestras
            redes y al Boletín CABUAP.
          </div>
        ) : (
          <div className="space-y-6">
            {events.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </section>
    </div>
      </main>
      <Footer />
    </>
  );
}
