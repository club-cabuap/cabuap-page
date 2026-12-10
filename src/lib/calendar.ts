export interface CalendarEventInput {
  id: string;
  title: string;
  description: string;
  location: string;
  /** Formato ISO con zona horaria, ej. "2026-08-29T10:00:00-06:00" */
  startIso: string;
  /** Formato ISO con zona horaria, ej. "2026-08-29T15:00:00-06:00" */
  endIso: string;
}

function toUtcCompact(iso: string): string {
  const date = new Date(iso);
  return date
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}Z$/, "Z");
}

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/\r?\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

/**
 * Genera el enlace directo para agregar un evento a Google Calendar.
 */
export function buildGoogleCalendarUrl(event: CalendarEventInput): string {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: event.title,
    dates: `${toUtcCompact(event.startIso)}/${toUtcCompact(event.endIso)}`,
    details: event.description,
    location: event.location,
    ctz: "America/Mexico_City",
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

/**
 * Construye el contenido de un archivo .ics (RFC 5545) compatible con
 * Google Calendar, Apple Calendar, Outlook y Thunderbird.
 */
export function buildIcsContent(event: CalendarEventInput): string {
  const nowStamp = toUtcCompact(new Date().toISOString());
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//CABUAP//Club de Algoritmia BUAP//ES",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${event.id}@cabuap.buap.mx`,
    `DTSTAMP:${nowStamp}`,
    `DTSTART:${toUtcCompact(event.startIso)}`,
    `DTEND:${toUtcCompact(event.endIso)}`,
    `SUMMARY:${escapeIcsText(event.title)}`,
    `DESCRIPTION:${escapeIcsText(event.description)}`,
    `LOCATION:${escapeIcsText(event.location)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ];

  return lines.join("\r\n");
}

/**
 * Dispara la descarga directa del archivo .ics en el navegador.
 */
export function downloadIcsFile(event: CalendarEventInput): void {
  const ics = buildIcsContent(event);
  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `${event.id}.ics`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
