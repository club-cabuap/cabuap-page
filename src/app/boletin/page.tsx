import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BoletinFeed } from "@/components/BoletinFeed";
import { getAllBoletinSummaries, getBoletinPostBySlug } from "@/lib/boletin";
import { isNarrowPhoto, responsiveAttrs } from "@/lib/image-size";

export const metadata: Metadata = {
  title: "Boletín CABUAP",
  description:
    "Resultados de concursos, visitas a empresas, internships y noticias del Club de Algoritmia BUAP.",
};

const css = (vars: Record<string, string>) => vars as CSSProperties;

const MONTHS = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
const MONTHS_LONG = [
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
];
/** "2026-11-27" -> "27 nov 2026" */
const shortDate = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
};

export default function BoletinPage() {
  const posts = getAllBoletinSummaries();
  const feedPosts = posts.map((p) => ({
    ...p,
    /* ancho, alto y srcSet de la miniatura, leídos al compilar: el listado es de cliente y no lee archivos */
    thumbnailAttrs: p.thumbnail
      ? responsiveAttrs(
          p.thumbnail,
          "(max-width: 639px) calc(100vw - 48px), (max-width: 1023px) 33vw, 400px",
        )
      : undefined,
  }));
  /* la nota destacada: la más reciente con una foto que llene el marco sin estirarse */
  const featured = posts.find((p) => p.thumbnail && !isNarrowPhoto(p.thumbnail));
  /* el héroe usa otra foto de esa nota (la primera de su texto), para no repetir la miniatura
     que ya sale en el listado; si la nota no trae otra, la miniatura */
  const bodyPhoto = featured
    ? getBoletinPostBySlug(featured.slug)?.content.match(/!\[[^\]]*\]\((\/images\/[^)\s]+)\)/)?.[1]
    : undefined;
  const heroPhoto = bodyPhoto && !isNarrowPhoto(bodyPhoto) ? bodyPhoto : featured?.thumbnail;
  const first = posts[posts.length - 1];
  const since = first
    ? `${MONTHS_LONG[Number(first.date.slice(5, 7)) - 1]} de ${first.date.slice(0, 4)}`
    : "";

  return (
    <>
      <Navbar current="boletin" />
      <main id="top">
        {/* hero--editorial (layout.css): el título es la imagen, con la foto de la nota destacada
            metida en el renglón como píldora; el texto y los botones abajo, bajo una línea. Distinto
            al héroe partido (texto y foto) de las otras páginas, y sin repetir las fotos del listado */}
        <section className="hero hero--editorial bol-hero" data-enter aria-labelledby="hero-h">
          <div className="wrap">
            <div className="hero-text hero__in">
              <h1 id="hero-h">
                Boletín del club
                {featured && heroPhoto && (
                  <>
                    {" "}
                    <span
                      className="ly-pic"
                      style={css({ "--w": "2.1em", "--ly-pos": "50% 40%" })}
                      aria-hidden="true"
                    >
                      <img
                        alt=""
                        {...responsiveAttrs(heroPhoto, "(max-width: 639px) 90px, 320px")}
                        fetchPriority="high"
                        data-source="client"
                        data-subject={featured.title}
                      />
                    </span>
                  </>
                )}
              </h1>
              {/* en un teléfono o una tableta el título solo dejaría la pantalla vacía: ahí la foto
                  de la nota destacada va completa bajo el título, enlazada a la nota (lazy, para que
                  la computadora, que no la muestra, no la descargue) */}
              {featured && heroPhoto && (
                <a
                  className="hero__media bol-hero__photo"
                  href={`/boletin/${featured.slug}`}
                  aria-label={`Leer la nota destacada: ${featured.title}`}
                >
                  <img
                    alt=""
                    {...responsiveAttrs(heroPhoto, "calc(100vw - 48px)")}
                    loading="lazy"
                    style={css({ "--ly-pos": "50% 40%" })}
                  />
                  <span className="ly-float">
                    <span className="ly-float__row">
                      <span className="ly-live">Destacada</span>
                      <span>{shortDate(featured.date)}</span>
                    </span>
                    <span className="ly-float__title">{featured.title}</span>
                  </span>
                </a>
              )}
              <div className="grid hero__foot">
                <p className="hero__lead span-6">
                  Resultados de concursos, visitas a empresas, internships y noticias del Club de
                  Algoritmia BUAP: {posts.length} {posts.length === 1 ? "nota" : "notas"}
                  {since ? ` desde ${since}` : ""}.
                  {featured && (
                    <span className="muted">
                      {" "}
                      Destacada: {featured.title} ({shortDate(featured.date)}).
                    </span>
                  )}
                </p>
                <div className="btn-row span-6">
                  {featured && (
                    <a className="btn btn--primary" href={`/boletin/${featured.slug}`}>
                      Leer la nota destacada
                    </a>
                  )}
                  <a className="btn btn--secondary" href="#notas">
                    Ver todas las notas
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          className="section"
          id="notas"
          aria-labelledby="notas-h"
          style={css({ "--h": posts.length > 3 ? "2" : "1", "--hm": "2" })}
        >
          <div className="wrap stack-6">
            <h2 id="notas-h">Notas del boletín del club</h2>
            <BoletinFeed posts={feedPosts} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
