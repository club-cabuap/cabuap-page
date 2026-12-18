import fs from "node:fs";
import path from "node:path";

/*
 * Ancho y alto de una imagen de /public, leídos de su cabecera al compilar
 * (PNG, JPEG o WebP). Sirve para no estirar una foto más allá de su tamaño real:
 * la página decide con esto si la muestra recortada (cover) o completa (contain).
 * Devuelve null si la ruta no es local o el formato no se reconoce.
 */
export function imageSize(publicPath: string): { width: number; height: number } | null {
  if (!publicPath.startsWith("/")) return null;
  let buf: Buffer;
  try {
    buf = fs.readFileSync(path.join(process.cwd(), "public", publicPath));
  } catch {
    return null;
  }

  // PNG: IHDR justo después de la firma
  if (buf.length >= 24 && buf.readUInt32BE(0) === 0x89504e47) {
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  }

  // WebP: RIFF....WEBP y un bloque VP8, VP8L o VP8X
  if (
    buf.length >= 30 &&
    buf.toString("ascii", 0, 4) === "RIFF" &&
    buf.toString("ascii", 8, 12) === "WEBP"
  ) {
    const chunk = buf.toString("ascii", 12, 16);
    if (chunk === "VP8 ") {
      return { width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff };
    }
    if (chunk === "VP8L") {
      const b = buf.readUInt32LE(21);
      return { width: (b & 0x3fff) + 1, height: ((b >> 14) & 0x3fff) + 1 };
    }
    if (chunk === "VP8X") {
      return { width: buf.readUIntLE(24, 3) + 1, height: buf.readUIntLE(27, 3) + 1 };
    }
    return null;
  }

  // JPEG: recorre los marcadores hasta un SOFn
  if (buf.length >= 4 && buf[0] === 0xff && buf[1] === 0xd8) {
    let i = 2;
    while (i + 9 < buf.length) {
      if (buf[i] !== 0xff) return null;
      const marker = buf[i + 1];
      const len = buf.readUInt16BE(i + 2);
      if (
        marker >= 0xc0 &&
        marker <= 0xcf &&
        marker !== 0xc4 &&
        marker !== 0xc8 &&
        marker !== 0xcc
      ) {
        return { width: buf.readUInt16BE(i + 7), height: buf.readUInt16BE(i + 5) };
      }
      i += 2 + len;
    }
  }
  return null;
}

/* width y height para un <img>: reservan su proporción antes de que cargue la imagen */
export function sizeAttrs(publicPath: string): { width?: number; height?: number } {
  const size = imageSize(publicPath);
  return size ? { width: size.width, height: size.height } : {};
}

/* Un marco de foto mide hasta 724 px de ancho (tablet, apilado). Una foto de menos de 560 px se
   vería estirada más de 1,3 veces: la página la muestra completa (contain) o elige otra. */
export const isNarrowPhoto = (src: string) => (imageSize(src)?.width ?? Infinity) < 560;

/*
 * srcSet de una foto de /public con sus copias reducidas al lado (foto.w640.webp, foto.w288.webp),
 * más la original con su ancho. Así un teléfono descarga la copia de 640 px y no la de 1440.
 * Sin copias devuelve solo width y height.
 */
export function responsiveAttrs(
  publicPath: string,
  sizes: string,
): { src: string; srcSet?: string; sizes?: string; width?: number; height?: number } {
  const base = sizeAttrs(publicPath);
  const m = publicPath.match(/^(.*)\.(webp|jpe?g|png)$/);
  if (!m || !base.width) return { src: publicPath, ...base };
  const dir = path.join(process.cwd(), "public", path.dirname(publicPath));
  const stem = path.basename(m[1]);
  let files: string[] = [];
  try {
    files = fs.readdirSync(dir);
  } catch {
    return { src: publicPath, ...base };
  }
  const variants = files
    .map((f) =>
      f.match(new RegExp(`^${stem.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\.w(\\d+)\\.webp$`)),
    )
    .filter((v): v is RegExpMatchArray => v !== null)
    .map((v) => ({ url: `${path.posix.dirname(publicPath)}/${v[0]}`, w: Number(v[1]) }))
    .filter((v) => v.w < base.width!)
    .sort((a, b) => a.w - b.w);
  if (variants.length === 0) return { src: publicPath, ...base };
  const srcSet = [...variants.map((v) => `${v.url} ${v.w}w`), `${publicPath} ${base.width}w`].join(
    ", ",
  );
  return { src: publicPath, srcSet, sizes, ...base };
}
