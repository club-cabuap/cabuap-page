"use client";

import { useEffect, useState } from "react";
import { toEventIsoRange, type ClubEvent } from "@/types/eventos";
import { buildGoogleCalendarUrl, downloadIcsFile } from "@/lib/calendar";

interface EventActionsProps {
  event: ClubEvent;
  /** Si el evento ya había terminado al compilar la página (la página es estática). */
  pastAtBuild: boolean;
  /** Nota del boletín publicada el mismo día del evento, si existe. */
  note?: { slug: string; title: string };
}

/*
  Las acciones de un evento. Antes de que termine: registrarse, Google Calendar y el .ics.
  Después: la nota del boletín con lo que pasó. La página se genera al compilar, así que el
  estado se vuelve a calcular en el navegador con la hora real.
*/
export function EventActions({ event, pastAtBuild, note }: EventActionsProps) {
  const [past, setPast] = useState(pastAtBuild);

  useEffect(() => {
    const { endIso } = toEventIsoRange(event);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- la hora real solo se conoce en el navegador; la página es de la hora del build
    setPast(Date.now() > new Date(endIso).getTime());
  }, [event]);

  if (past) {
    return note ? (
      <p>
        <a className="link" href={`/boletin/${note.slug}`}>
          Leer la nota del evento en el boletín
        </a>
      </p>
    ) : null;
  }

  return (
    <div className="btn-row">
      {event.registrationUrl && (
        <a
          className="btn btn--primary"
          href={event.registrationUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          {event.registrationLabel ?? "Registrarse"}
        </a>
      )}
      <a
        className="btn btn--secondary"
        href={buildGoogleCalendarUrl(event)}
        target="_blank"
        rel="noopener noreferrer"
      >
        Agregar a Google Calendar
      </a>
      <button type="button" className="btn btn--secondary" onClick={() => downloadIcsFile(event)}>
        Descargar el archivo .ics
      </button>
    </div>
  );
}
