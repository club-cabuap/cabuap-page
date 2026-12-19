import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BoletinAudioPlayer } from "@/components/BoletinAudioPlayer";
import { getAllBoletinPosts, getBoletinPostBySlug } from "@/lib/boletin";
import { isNarrowPhoto, sizeAttrs } from "@/lib/image-size";
import { formatBoletinDate } from "@/types/boletin";

/* id de un encabezado a partir de su texto: «Podios por sede» → «podios-por-sede» */
const slugify = (t: string) =>
  t
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/* el texto plano de un nodo de Markdown (un encabezado puede traer negritas o enlaces) */
type HastLike = { type: string; value?: string; children?: HastLike[] };
const textOf = (n?: HastLike): string =>
  !n ? "" : n.type === "text" ? (n.value ?? "") : (n.children ?? []).map(textOf).join("");

/* el índice de la nota: sus títulos de primer y segundo nivel (# y ##), sin el formato */
const tocOf = (md: string) =>
  [...md.matchAll(/^#{1,2}\s+(.+)$/gm)].map((m) => {
    const text = m[1]
      .replace(/[*_`]/g, "")
      .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
      .trim();
    return { text, id: slugify(text) };
  });

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllBoletinPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBoletinPostBySlug(slug);
  if (!post) {
    return { title: "Publicación no encontrada" };
  }
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BoletinDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getBoletinPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const narrow = post.thumbnail ? isNarrowPhoto(post.thumbnail) : false;
  const toc = tocOf(post.content);

  return (
    <>
      <Navbar current="boletin" />
      <main id="top">
        {/* la portada de la nota: una pantalla, como las de Boletín y Eventos (el título a la izquierda,
            la foto a la derecha; una foto angosta entera sobre un fondo, sin estirarse) */}
        <section className="hero hero--split note-hero" data-enter aria-labelledby="note-h">
          <div className="wrap">
            <div className="hero-text grid hero__grid">
              <div className="hero__text span-5">
                <p className="note-hero__back">
                  <Link className="link" href="/boletin">
                    Todas las notas del boletín
                  </Link>
                </p>
                <p className="t-label">
                  <time dateTime={post.date}>{formatBoletinDate(post.date)}</time>
                  {post.author ? ` · Por ${post.author}` : ""}
                </p>
                <h1 id="note-h">{post.title}</h1>
                <p className="hero__lead">{post.excerpt}</p>
                <div className="btn-row">
                  <a className="btn btn--primary" href="#nota">
                    Leer la nota completa
                  </a>
                </div>
              </div>
              {post.thumbnail && (
                <div className={`hero__media span-6 start-7${narrow ? " note-hero__whole" : ""}`}>
                  <img
                    src={post.thumbnail}
                    alt={post.title}
                    {...sizeAttrs(post.thumbnail)}
                    fetchPriority="high"
                    data-source="client"
                    data-subject={post.title}
                  />
                </div>
              )}
            </div>
          </div>
        </section>

        {/* el texto de la nota es largo: va en un <article> fuera de la regla de «una sección por
            pantalla» del kit (que aplica a main > section), a 68 caracteres por línea */}
        <article className="note" id="nota" aria-labelledby="note-h">
          <div className="wrap">
            <div className="grid note__layout">
              <div className="span-8 note__body">
                {post.audioUrl && (
                  <div className="note__audio">
                    <BoletinAudioPlayer url={post.audioUrl} title={post.audioTitle} />
                  </div>
                )}

                {/* Markdown seguro: react-markdown omite el HTML crudo por defecto */}
                <div className="prose">
                  <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    components={{
                      h1: ({ node, children }) => (
                        <h2 id={slugify(textOf(node as HastLike))}>{children}</h2>
                      ),
                      h2: ({ node, children }) => (
                        <h2 id={slugify(textOf(node as HastLike))}>{children}</h2>
                      ),
                      /* un renglón que es solo un enlace (sin texto alrededor) se marca para darle 44px */
                      li: ({ node, children }) => {
                        const kids = (node?.children ?? []).filter(
                          (c) => !(c.type === "text" && !c.value.trim()),
                        );
                        const onlyLink =
                          kids.length === 1 &&
                          kids[0].type === "element" &&
                          kids[0].tagName === "a";
                        return <li className={onlyLink ? "prose__link" : undefined}>{children}</li>;
                      },
                      a: ({ href, children }) => (
                        <a href={href} target="_blank" rel="noopener noreferrer">
                          {children}
                        </a>
                      ),
                      img: ({ src, alt }) => (
                        <img
                          src={typeof src === "string" ? src : ""}
                          alt={alt ?? ""}
                          loading="lazy"
                        />
                      ),
                    }}
                  >
                    {post.content}
                  </ReactMarkdown>
                </div>
              </div>

              {/* en computadora la columna derecha lleva el índice de la nota, fijo mientras se lee */}
              <aside className="span-3 start-10 note__aside" aria-label="En esta nota">
                {toc.length > 0 && (
                  <nav className="stack-3">
                    <p className="t-label">En esta nota</p>
                    <ol className="note__toc">
                      {toc.map((h) => (
                        <li key={h.id}>
                          <a href={`#${h.id}`}>{h.text}</a>
                        </li>
                      ))}
                    </ol>
                  </nav>
                )}
                <div className="stack-3">
                  <p className="t-label">Etiquetas</p>
                  <ul className="note__tags">
                    {post.tags.map((tag) => (
                      <li key={tag}>
                        <Link className="pill" href={`/boletin?tag=${encodeURIComponent(tag)}`}>
                          {tag}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>
            </div>
          </div>

          <footer className="wrap note__end stack-4">
            <h2>Más del boletín del club</h2>
            <p>Resultados de concursos, visitas a empresas y noticias del club, nota por nota.</p>
            <ul className="note__tags" aria-label="Más notas con estas etiquetas">
              {post.tags.map((tag) => (
                <li key={tag}>
                  <Link className="pill" href={`/boletin?tag=${encodeURIComponent(tag)}`}>
                    {tag}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="btn-row">
              <Link className="btn btn--primary" href="/boletin">
                Leer todas las notas
              </Link>
              <Link className="btn btn--secondary" href="/recursos">
                Ver los recursos del club
              </Link>
            </div>
          </footer>
        </article>
      </main>
      <Footer />
    </>
  );
}
