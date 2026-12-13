import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import {
  BOLETIN_TAGS,
  type BoletinPost,
  type BoletinPostSummary,
  type BoletinTag,
} from "@/types/boletin";

const BOLETIN_DIR = path.join(process.cwd(), "content", "boletin");
const ALLOWED_TAGS = new Set<string>(BOLETIN_TAGS);
const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const ALLOWED_THUMBNAIL_EXT_RE = /\.(webp|jpe?g|png|avif)$/i;

function parseTags(rawTags: unknown, fileName: string): BoletinTag[] {
  if (!Array.isArray(rawTags) || rawTags.length === 0) {
    throw new Error(
      `[Boletín] "${fileName}" debe definir al menos una etiqueta válida en frontmatter (tags).`
    );
  }

  const validated: BoletinTag[] = [];
  for (const tag of rawTags) {
    if (typeof tag !== "string" || !ALLOWED_TAGS.has(tag)) {
      throw new Error(
        `[Boletín] Etiqueta inválida "${String(tag)}" en "${fileName}". Etiquetas permitidas: ${BOLETIN_TAGS.join(", ")}.`
      );
    }
    if (!validated.includes(tag as BoletinTag)) {
      validated.push(tag as BoletinTag);
    }
  }
  return validated;
}

function parseThumbnail(rawThumbnail: unknown, fileName: string): string | undefined {
  if (rawThumbnail === undefined || rawThumbnail === null || rawThumbnail === "") {
    return undefined;
  }
  if (typeof rawThumbnail !== "string") {
    throw new Error(`[Boletín] "thumbnail" en "${fileName}" debe ser un string.`);
  }
  const trimmed = rawThumbnail.trim();
  const isLocalPath = trimmed.startsWith("/images/boletin/");
  const isRemoteHttps = trimmed.startsWith("https://");

  if (!isLocalPath && !isRemoteHttps) {
    throw new Error(
      `[Boletín] "thumbnail" en "${fileName}" debe iniciar con "/images/boletin/" o "https://".`
    );
  }
  if (isLocalPath && !ALLOWED_THUMBNAIL_EXT_RE.test(trimmed)) {
    throw new Error(
      `[Boletín] "thumbnail" local en "${fileName}" debe ser .webp, .jpg, .jpeg, .png o .avif.`
    );
  }
  return trimmed;
}

function parseAudioUrl(rawAudio: unknown, fileName: string): string | undefined {
  if (rawAudio === undefined || rawAudio === null || rawAudio === "") {
    return undefined;
  }
  if (typeof rawAudio !== "string") {
    throw new Error(`[Boletín] "audioUrl" en "${fileName}" debe ser un string.`);
  }
  const trimmed = rawAudio.trim();
  if (!trimmed.startsWith("https://") && !trimmed.startsWith("/audio/")) {
    throw new Error(
      `[Boletín] "audioUrl" en "${fileName}" debe iniciar con "https://" o "/audio/".`
    );
  }
  return trimmed;
}

function parseMarkdownFile(fileName: string): BoletinPost {
  const fullPath = path.join(BOLETIN_DIR, fileName);
  const raw = fs.readFileSync(fullPath, "utf-8");
  const { data, content } = matter(raw);

  const slug = fileName.replace(/\.md$/i, "");

  if (typeof data.title !== "string" || !data.title.trim()) {
    throw new Error(`[Boletín] Falta "title" válido en "${fileName}".`);
  }
  if (typeof data.date !== "string" || !ISO_DATE_RE.test(data.date.trim())) {
    throw new Error(
      `[Boletín] "date" en "${fileName}" debe tener formato ISO "YYYY-MM-DD".`
    );
  }
  if (typeof data.excerpt !== "string" || !data.excerpt.trim()) {
    throw new Error(`[Boletín] Falta "excerpt" válido en "${fileName}".`);
  }

  const tags = parseTags(data.tags, fileName);
  const thumbnail = parseThumbnail(data.thumbnail, fileName);
  const audioUrl = parseAudioUrl(data.audioUrl, fileName);
  if (data.cover !== undefined) {
    if (
      typeof data.cover !== "string" ||
      !/^\/images\/[^\s]+\.(webp|jpe?g|png|avif)$/i.test(data.cover.trim())
    ) {
      throw new Error(
        `[Boletín] "cover" en "${fileName}" debe ser una ruta local en /images/ (.webp, .jpg, .png o .avif).`
      );
    }
  }
  const cover = typeof data.cover === "string" ? data.cover.trim() : undefined;
  const audioTitle =
    typeof data.audioTitle === "string" && data.audioTitle.trim()
      ? data.audioTitle.trim()
      : undefined;
  const author =
    typeof data.author === "string" && data.author.trim()
      ? data.author.trim()
      : undefined;

  return {
    slug,
    title: data.title.trim(),
    date: data.date.trim(),
    ...(author ? { author } : {}),
    excerpt: data.excerpt.trim(),
    tags,
    ...(thumbnail ? { thumbnail } : {}),
    ...(cover ? { cover } : {}),
    ...(audioUrl ? { audioUrl } : {}),
    ...(audioTitle ? { audioTitle } : {}),
    content: content.trim(),
  };
}

/**
 * Lee y valida todas las entradas Markdown en content/boletin/,
 * ordenadas automáticamente de la fecha más reciente a la más antigua.
 * Ignora archivos que comienzan con "_" (como _TEMPLATE.md).
 */
export function getAllBoletinPosts(): BoletinPost[] {
  if (!fs.existsSync(BOLETIN_DIR)) {
    return [];
  }

  const files = fs
    .readdirSync(BOLETIN_DIR)
    .filter((file) => file.endsWith(".md") && !file.startsWith("_"));

  return files
    .map(parseMarkdownFile)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getAllBoletinSummaries(): BoletinPostSummary[] {
  return getAllBoletinPosts().map(({ content: _content, ...summary }) => summary);
}

export function getLatestBoletinPosts(limit = 3): BoletinPostSummary[] {
  return getAllBoletinSummaries().slice(0, limit);
}

export function getBoletinPostBySlug(slug: string): BoletinPost | undefined {
  return getAllBoletinPosts().find((post) => post.slug === slug);
}
