import { toEventIsoRange, type ClubEvent } from "@/types/eventos";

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

function buildCalendarDetails(event: ClubEvent): string {
  const meta = `Tipo: ${event.types.join(" / ")} · Modalidad: ${event.modality}`;
  const reg = event.registrationUrl ? `\nRegistro: ${event.registrationUrl}` : "";
  return `${event.description}\n\n${meta}${reg}`;
}

/**
 * Genera el enlace directo para agregar un evento a Google Calendar
 * a partir de las propiedades de ClubEvent.
 */
export function buildGoogleCalendarUrl(event: ClubEvent): string {
  const { startIso, endIso } = toEventIsoRange(event);
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: event.title,
    dates: `${toUtcCompact(startIso)}/${toUtcCompact(endIso)}`,
    details: buildCalendarDetails(event),
    location: event.location,
    ctz: "America/Mexico_City",
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

/**
 * Construye el contenido de un archivo .ics (RFC 5545) compatible con
 * Google Calendar, Apple Calendar, Outlook y Thunderbird.
 */
export function buildIcsContent(event: ClubEvent): string {
  const { startIso, endIso } = toEventIsoRange(event);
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
    `DTSTART:${toUtcCompact(startIso)}`,
    `DTEND:${toUtcCompact(endIso)}`,
    `SUMMARY:${escapeIcsText(event.title)}`,
    `DESCRIPTION:${escapeIcsText(buildCalendarDetails(event))}`,
    `LOCATION:${escapeIcsText(event.location)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ];

  return lines.join("\r\n");
}

/**
 * Dispara la descarga directa del archivo .ics en el navegador.
 */
export function downloadIcsFile(event: ClubEvent): void {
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
