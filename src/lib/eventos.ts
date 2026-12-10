import { CLUB_EVENTS } from "@/data/eventos";
import {
  EVENT_MODALITIES,
  EVENT_TYPES,
  type ClubEvent,
} from "@/types/eventos";

const ALLOWED_TYPES = new Set<string>(EVENT_TYPES);
const ALLOWED_MODALITIES = new Set<string>(EVENT_MODALITIES);
const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const TIME_24H_RE = /^([01]\d|2[0-3]):[0-5]\d$/;
const ALLOWED_THUMBNAIL_EXT_RE = /\.(webp|jpe?g|png|avif)$/i;

function validateEvent(event: ClubEvent): ClubEvent {
  if (!event.id.trim()) {
    throw new Error("[Eventos] Cada evento debe tener un 'id' no vacío.");
  }
  if (!Array.isArray(event.types) || event.types.length === 0) {
    throw new Error(
      `[Eventos] "${event.id}" debe incluir al menos un tipo en "types".`
    );
  }
  for (const type of event.types) {
    if (!ALLOWED_TYPES.has(type)) {
      throw new Error(
        `[Eventos] Tipo inválido "${type}" en "${event.id}". Permitidos: ${EVENT_TYPES.join(", ")}.`
      );
    }
  }
  if (!ALLOWED_MODALITIES.has(event.modality)) {
    throw new Error(
      `[Eventos] Modalidad inválida "${event.modality}" en "${event.id}". Permitidas: ${EVENT_MODALITIES.join(", ")}.`
    );
  }
  if (!event.title.trim() || !event.location.trim() || !event.description.trim()) {
    throw new Error(
      `[Eventos] "${event.id}" debe tener title, location y description no vacíos.`
    );
  }
  if (!ISO_DATE_RE.test(event.date)) {
    throw new Error(
      `[Eventos] "date" en "${event.id}" debe tener formato ISO "YYYY-MM-DD".`
    );
  }
  if (event.endDate !== undefined) {
    if (!ISO_DATE_RE.test(event.endDate)) {
      throw new Error(
        `[Eventos] "endDate" en "${event.id}" debe tener formato ISO "YYYY-MM-DD".`
      );
    }
    if (event.endDate < event.date) {
      throw new Error(
        `[Eventos] "endDate" (${event.endDate}) no puede ser anterior a "date" (${event.date}) en "${event.id}".`
      );
    }
  }
  if (!TIME_24H_RE.test(event.startTime)) {
    throw new Error(
      `[Eventos] "startTime" en "${event.id}" debe tener formato 24h "HH:MM".`
    );
  }
  if (event.endTime !== undefined) {
    if (!TIME_24H_RE.test(event.endTime)) {
      throw new Error(
        `[Eventos] "endTime" en "${event.id}" debe tener formato 24h "HH:MM".`
      );
    }
    const isSameDay = !event.endDate || event.endDate === event.date;
    if (isSameDay && event.endTime <= event.startTime) {
      throw new Error(
        `[Eventos] "endTime" (${event.endTime}) debe ser posterior a "startTime" (${event.startTime}) en "${event.id}".`
      );
    }
  }
  if (event.thumbnail) {
    const trimmed = event.thumbnail.trim();
    const isLocal = trimmed.startsWith("/images/eventos/");
    const isHttps = trimmed.startsWith("https://");
    if (!isLocal && !isHttps) {
      throw new Error(
        `[Eventos] "thumbnail" en "${event.id}" debe iniciar con "/images/eventos/" o "https://".`
      );
    }
    if (isLocal && !ALLOWED_THUMBNAIL_EXT_RE.test(trimmed)) {
      throw new Error(
        `[Eventos] "thumbnail" local en "${event.id}" debe ser .webp, .jpg, .jpeg, .png o .avif.`
      );
    }
  }
  if (event.registrationUrl && !event.registrationUrl.trim().startsWith("https://")) {
    throw new Error(
      `[Eventos] "registrationUrl" en "${event.id}" debe ser una URL https:// válida.`
    );
  }

  return event;
}

/**
 * Devuelve todos los eventos validados, ordenados de la fecha más reciente a la más antigua.
 */
export function getAllEvents(): ClubEvent[] {
  return CLUB_EVENTS.map(validateEvent).sort((a, b) => {
    const dateDiff = b.date.localeCompare(a.date);
    if (dateDiff !== 0) return dateDiff;
    return b.startTime.localeCompare(a.startTime);
  });
}

export function getNextEvent(): ClubEvent | undefined {
  return getAllEvents()[0];
}
