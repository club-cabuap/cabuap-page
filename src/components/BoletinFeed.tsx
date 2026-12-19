"use client";

import { useEffect, useMemo, useState } from "react";
import {
  BOLETIN_TAGS,
  formatBoletinDate,
  type BoletinPostSummary,
  type BoletinTag,
} from "@/types/boletin";

const ITEMS_PER_PAGE = 6;

interface BoletinFeedProps {
  /* thumbnailAttrs: src, srcSet, ancho y alto de la foto, leídos al compilar (lib/image-size, solo servidor) */
  posts: (BoletinPostSummary & {
    thumbnailAttrs?: {
      src: string;
      srcSet?: string;
      sizes?: string;
      width?: number;
      height?: number;
    };
  })[];
}

/*
  El listado del boletín: filtro por etiqueta (también desde ?tag= en la URL), búsqueda en título,
  resumen y etiquetas, y páginas de seis notas. Cada nota es un mosaico abierto del kit (.tile): su
  foto arriba y sus palabras sobre el fondo de la página, tres por fila.
*/
export function BoletinFeed({ posts }: BoletinFeedProps) {
  const [selectedTag, setSelectedTag] = useState<BoletinTag | "Todas">("Todas");
  const [query, setQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  /* ?tag= se lee en el navegador después de montar: así el listado completo sale en el HTML
     estático (sin useSearchParams, que obliga a renderizarlo solo en el cliente) */
  useEffect(() => {
    const tag = new URLSearchParams(window.location.search).get("tag");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- ?tag= solo existe en el navegador (ver arriba)
    if (tag && BOLETIN_TAGS.includes(tag as BoletinTag)) setSelectedTag(tag as BoletinTag);
  }, []);

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesTag = selectedTag === "Todas" || post.tags.includes(selectedTag);
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q));
      return matchesTag && matchesQuery;
    });
  }, [posts, selectedTag, query]);

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * ITEMS_PER_PAGE;
  const pagePosts = filteredPosts.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handleTagChange = (tag: BoletinTag | "Todas") => {
    setSelectedTag(tag);
    setCurrentPage(1);
  };

  const handleQueryChange = (value: string) => {
    setQuery(value);
    setCurrentPage(1);
  };

  const countFor = (tag: BoletinTag | "Todas") =>
    tag === "Todas" ? posts.length : posts.filter((p) => p.tags.includes(tag)).length;
  /* una etiqueta sin notas no filtra nada: solo sale si es la elegida (por ejemplo, desde ?tag=) */
  const tags = (["Todas", ...BOLETIN_TAGS] as (BoletinTag | "Todas")[]).filter(
    (tag) => countFor(tag) > 0 || tag === selectedTag,
  );

  return (
    <div className="feed stack-6">
      <div className="grid feed__bar">
        <div className="span-8 feed__tags" role="group" aria-label="Filtrar por etiqueta">
          {tags.map((tag) => (
            <button
              key={tag}
              type="button"
              className="tab"
              aria-pressed={selectedTag === tag}
              onClick={() => handleTagChange(tag)}
            >
              {tag} <span className="feed__count">{countFor(tag)}</span>
            </button>
          ))}
        </div>
        <label className="field span-4 feed__search">
          Buscar en el boletín
          <input
            type="search"
            value={query}
            onChange={(e) => handleQueryChange(e.target.value)}
            placeholder="Título, tema o etiqueta"
          />
        </label>
      </div>

      {pagePosts.length === 0 ? (
        <div className="stack-4 feed__empty">
          <p>No hay notas del boletín con ese filtro.</p>
          <p>
            <button
              type="button"
              className="btn btn--secondary"
              onClick={() => {
                handleTagChange("Todas");
                handleQueryChange("");
              }}
            >
              Mostrar todas las notas
            </button>
          </p>
        </div>
      ) : (
        <div className="grid feed__tiles">
          {pagePosts.map((post) => (
            <a className="tile span-4" href={`/boletin/${post.slug}`} key={post.slug}>
              <div className="tile__media">
                {post.thumbnail && (
                  <img src={post.thumbnail} alt="" {...post.thumbnailAttrs} loading="lazy" />
                )}
              </div>
              <div className="tile__head">
                <h3>{post.title}</h3>
              </div>
              <p className="tile__facts">
                <time dateTime={post.date}>{formatBoletinDate(post.date)}</time> ·{" "}
                {post.tags.join(", ")}
              </p>
              <p className="tile__excerpt">{post.excerpt}</p>
            </a>
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <nav className="feed__pager" aria-label="Páginas del boletín">
          <button
            type="button"
            className="tab"
            disabled={safePage === 1}
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
          >
            Anterior
          </button>
          {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
            <button
              key={page}
              type="button"
              className="tab"
              aria-pressed={page === safePage}
              aria-current={page === safePage ? "page" : undefined}
              onClick={() => setCurrentPage(page)}
            >
              {page}
            </button>
          ))}
          <button
            type="button"
            className="tab"
            disabled={safePage === totalPages}
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
          >
            Siguiente
          </button>
        </nav>
      )}
    </div>
  );
}
