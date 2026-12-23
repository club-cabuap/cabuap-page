export const BOLETIN_TAGS = [
  "Internships",
  "Competencias",
  "Logros",
  "Noticias",
  "Encuentros",
] as const;

export type BoletinTag = (typeof BOLETIN_TAGS)[number];

export interface BoletinPost {
  slug: string;
  title: string;
  /** Fecha ISO "YYYY-MM-DD" para ordenar automáticamente de más reciente a más antigua */
  date: string;
  /** Autor de la nota (opcional) */
  author?: string;
  excerpt: string;
  tags: BoletinTag[];
  /** Ruta en /public/images/boletin/ o URL remota (opcional) */
  thumbnail?: string;
  /** Foto grande opcional para el carrusel del inicio, en /public/images/ (si la miniatura es chica) */
  cover?: string;
  /** Enlace opcional a audio (https:// o /audio/) */
  audioUrl?: string;
  /** Título opcional mostrado en el reproductor de audio */
  audioTitle?: string;
  /** Cuerpo extendido en Markdown */
  content: string;
}

export type BoletinPostSummary = Omit<BoletinPost, "content">;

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

/**
 * Formatea una fecha ISO "YYYY-MM-DD" en español legible (ej. "8 de noviembre de 2024")
 * sin depender de la zona horaria del servidor o navegador.
 */
export function formatBoletinDate(isoDate: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!match) return isoDate;
  const year = Number(match[1]);
  const monthIndex = Number(match[2]) - 1;
  const day = Number(match[3]);
  const month = MONTHS_ES[monthIndex];
  if (!month) return isoDate;
  return `${day} de ${month} de ${year}`;
}
