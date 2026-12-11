export const EVENT_TYPES = [
  "Concurso",
  "Sesión",
  "Taller",
  "Comunidad",
] as const;

export type EventType = (typeof EVENT_TYPES)[number];

export const EVENT_MODALITIES = [
  "Presencial",
  "En línea",
  "Híbrido",
] as const;

export type EventModality = (typeof EVENT_MODALITIES)[number];

export interface ClubEvent {
  id: string;
  /** Uno o más tipos de evento (lista cerrada) */
  types: EventType[];
  /** Modalidad: Presencial, En línea o Híbrido */
  modality: EventModality;
  /** Nombre del evento */
  title: string;
  /** Ubicación física o plataforma en línea */
  location: string;
  /** Fecha de inicio en formato ISO "YYYY-MM-DD" */
  date: string;
  /** Fecha de término opcional en formato ISO "YYYY-MM-DD" (para eventos de varios días) */
  endDate?: string;
  /** Hora de inicio en formato 24h "HH:MM" (hora Puebla) */
  startTime: string;
  /** Hora de término opcional en formato 24h "HH:MM" (hora Puebla) */
  endTime?: string;
  /** Descripción del evento (admite saltos de línea) */
  description: string;
  /** Miniatura opcional en /public/images/eventos/ o URL https:// */
  thumbnail?: string;
  /** Enlace opcional de registro (ej. Google Forms) */
  registrationUrl?: string;
  /** Texto opcional del botón de registro (por defecto "Registrarse") */
  registrationLabel?: string;
}

const MONTHS_ES = [
  "enero",
  "febrero",
  "marzo",
  "abril",
  "mayo",
  "junio",
  "julio",
  "agosto",
  "septiembre",
  "octubre",
  "noviembre",
  "diciembre",
] as const;

const WEEKDAYS_ES = [
  "Domingo",
  "Lunes",
  "Martes",
  "Miércoles",
  "Jueves",
  "Viernes",
  "Sábado",
] as const;

/**
 * Formatea una fecha "YYYY-MM-DD" en español legible (ej. "Viernes 4 de diciembre de 2026").
 */
export function formatEventDateEs(isoDate: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!match) return isoDate;
  const year = Number(match[1]);
  const monthIndex = Number(match[2]) - 1;
  const day = Number(match[3]);
  const month = MONTHS_ES[monthIndex];
  if (!month) return isoDate;

  const weekdayIndex = new Date(Date.UTC(year, monthIndex, day)).getUTCDay();
  const weekday = WEEKDAYS_ES[weekdayIndex];
  return `${weekday} ${day} de ${month} de ${year}`;
}

export function formatEventDateRangeEs(date: string, endDate?: string): string {
  if (!endDate || endDate === date) {
    return formatEventDateEs(date);
  }
  return `${formatEventDateEs(date)} – ${formatEventDateEs(endDate)}`;
}

export function formatEventTimeRange(startTime: string, endTime?: string): string {
  if (!endTime) {
    return `${startTime} hrs (Hora Puebla)`;
  }
  return `${startTime} – ${endTime} hrs (Hora Puebla)`;
}

/**
 * Construye los timestamps ISO-8601 con zona horaria de Puebla (-06:00).
 * Si no se especifica endTime, asume una duración de 1 hora para los calendarios.
 */
export function toEventIsoRange(
  event: Pick<ClubEvent, "date" | "endDate" | "startTime" | "endTime">
): {
  startIso: string;
  endIso: string;
} {
  const startIso = `${event.date}T${event.startTime}:00-06:00`;
  const effectiveEndDate = event.endDate ?? event.date;

  if (event.endTime) {
    return {
      startIso,
      endIso: `${effectiveEndDate}T${event.endTime}:00-06:00`,
    };
  }

  const startMs = new Date(startIso).getTime();
  const fallbackEnd = new Date(startMs + 60 * 60 * 1000).toISOString();
  return {
    startIso,
    endIso: fallbackEnd,
  };
}
