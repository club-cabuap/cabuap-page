"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  Search,
  Tag,
  User,
} from "lucide-react";
import {
  BOLETIN_TAGS,
  formatBoletinDate,
  type BoletinPostSummary,
  type BoletinTag,
} from "@/types/boletin";

const ITEMS_PER_PAGE = 4;

interface BoletinFeedProps {
  posts: BoletinPostSummary[];
}

export function BoletinFeed({ posts }: BoletinFeedProps) {
  const searchParams = useSearchParams();
  const initialTagParam = searchParams.get("tag");
  const validInitialTag = BOLETIN_TAGS.includes(initialTagParam as BoletinTag)
    ? (initialTagParam as BoletinTag)
    : "Todas";

  const [selectedTag, setSelectedTag] = useState<BoletinTag | "Todas">(validInitialTag);
  const [query, setQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesTag =
        selectedTag === "Todas" || post.tags.includes(selectedTag);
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

  return (
    <div>
      {/* Barra de filtros editorial */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
              <Tag className="h-3.5 w-3.5 text-[#0B1B3B]" />
              Etiquetas:
            </span>
            <button
              type="button"
              onClick={() => handleTagChange("Todas")}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                selectedTag === "Todas"
                  ? "bg-[#0B1B3B] text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              Todas ({posts.length})
            </button>
            {BOLETIN_TAGS.map((tag) => {
              const count = posts.filter((p) => p.tags.includes(tag)).length;
              const active = selectedTag === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => handleTagChange(tag)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    active
                      ? "bg-[#0B1B3B] text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {tag} ({count})
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => handleQueryChange(e.target.value)}
              placeholder="Buscar en el boletín..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B1B3B] focus:bg-white focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Grid de tarjetas alimentadas 100% desde BoletinPostSummary */}
      {pagePosts.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="text-base font-semibold text-[#0B1B3B]">
            No encontramos publicaciones con ese filtro.
          </p>
          <button
            type="button"
            onClick={() => {
              handleTagChange("Todas");
              handleQueryChange("");
            }}
            className="mt-4 rounded-xl bg-[#0B1B3B] px-4 py-2 text-sm font-semibold text-white hover:bg-[#152D5E]"
          >
            Mostrar todas las publicaciones
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {pagePosts.map((post) => (
            <article
              key={post.slug}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition hover:-translate-y-0.5 hover:border-[#0B1B3B]/35 hover:shadow-md"
            >
              {/* Miniatura (thumbnail opcional con fallback consistente) */}
              <Link
                href={`/boletin/${post.slug}`}
                className="relative block aspect-video w-full overflow-hidden bg-[#0B1B3B]"
              >
                {post.thumbnail ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={post.thumbnail}
                    alt={post.title}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="bg-tech-grid flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B1B3B] via-[#122752] to-[#1a366d] p-6 text-center text-white">
                    <ImageIcon className="h-7 w-7 text-[#F5A623]/70" />
                    <span className="mt-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-300">
                      {post.tags[0]}
                    </span>
                  </div>
                )}
              </Link>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap items-center gap-1.5">
                  {post.tags.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => handleTagChange(tag)}
                      className="rounded-full bg-[#0B1B3B]/8 px-2.5 py-0.5 text-xs font-semibold text-[#0B1B3B] hover:bg-[#0B1B3B]/15"
                    >
                      {tag}
                    </button>
                  ))}
                </div>

                <h2 className="mt-3 text-xl font-bold leading-snug text-[#0B1B3B] group-hover:text-[#C61E24]">
                  <Link href={`/boletin/${post.slug}`}>{post.title}</Link>
                </h2>

                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                  {post.excerpt}
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4 text-xs">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-slate-500">
                    <time
                      dateTime={post.date}
                      className="inline-flex items-center gap-1.5 font-medium"
                    >
                      <Calendar className="h-3.5 w-3.5 text-[#F5A623]" />
                      {formatBoletinDate(post.date)}
                    </time>
                    {post.author && (
                      <span className="inline-flex items-center gap-1 font-medium">
                        <User className="h-3.5 w-3.5 text-slate-400" />
                        {post.author}
                      </span>
                    )}
                  </div>
                  <Link
                    href={`/boletin/${post.slug}`}
                    className="inline-flex items-center gap-1 font-bold text-[#0B1B3B] hover:text-[#C61E24]"
                  >
                    Leer nota
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Paginación numérica (1, 2, 3...) */}
      {totalPages > 1 && (
        <nav
          className="mt-10 flex flex-wrap items-center justify-center gap-2"
          aria-label="Paginación del boletín"
        >
          <button
            type="button"
            disabled={safePage === 1}
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" />
            Anterior
          </button>

          {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => {
            const isCurrent = page === safePage;
            return (
              <button
                key={page}
                type="button"
                onClick={() => setCurrentPage(page)}
                aria-current={isCurrent ? "page" : undefined}
                className={`h-10 w-10 rounded-xl text-sm font-bold transition ${
                  isCurrent
                    ? "bg-[#0B1B3B] text-white shadow-xs"
                    : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                {page}
              </button>
            );
          })}

          <button
            type="button"
            disabled={safePage === totalPages}
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Siguiente
            <ChevronRight className="h-4 w-4" />
          </button>
        </nav>
      )}
    </div>
  );
}
