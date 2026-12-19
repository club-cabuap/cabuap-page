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
        <section className="hero hero--split" data-enter aria-labelledby="hero-h">
          <div className="wrap">
            <div className="hero-text grid hero__grid">
              <div className="hero__text span-5">
                <h1 id="hero-h">Boletín del club</h1>
                <p className="hero__lead">
                  Resultados de concursos, visitas a empresas, internships y noticias del Club de
                  Algoritmia BUAP: {posts.length} {posts.length === 1 ? "nota" : "notas"}
                  {since ? ` desde ${since}` : ""}.
                </p>
                <div className="btn-row">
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
              {featured && heroPhoto && (
                <div className="hero__media span-6 start-7">
                  <img
                    alt={featured.title}
                    style={css({ "--ly-pos": "50% 40%" })}
                    {...responsiveAttrs(heroPhoto, "(max-width: 1023px) calc(100vw - 48px), 50vw")}
                    fetchPriority="high"
                    data-source="client"
                    data-subject={featured.title}
                  />
                  <div className="ly-float">
                    <div className="ly-float__row">
                      <span className="ly-live">{featured.tags[0]}</span>
                      <span>{shortDate(featured.date)}</span>
                    </div>
                    <div className="ly-float__title">{featured.title}</div>
                  </div>
                </div>
              )}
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
