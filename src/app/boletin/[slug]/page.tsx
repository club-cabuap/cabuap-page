import type { Metadata } from "next";
import "../../globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowLeft, Calendar, User } from "lucide-react";
import { BoletinAudioPlayer } from "@/components/BoletinAudioPlayer";
import { getAllBoletinPosts, getBoletinPostBySlug } from "@/lib/boletin";
import { formatBoletinDate } from "@/types/boletin";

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

  return (
    <>
      <Navbar current="boletin" />
      <main id="top" className="pt-[72px]">
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <Link
        href="/boletin"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1B3B] hover:text-[#C61E24]"
      >
        <ArrowLeft className="h-4 w-4" />
        Volver al Boletín CABUAP
      </Link>

      <header className="mt-6 border-b border-slate-200 pb-6">
        <div className="flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <Link
              key={tag}
              href={`/boletin?tag=${encodeURIComponent(tag)}`}
              className="rounded-full bg-[#0B1B3B]/10 px-3 py-1 text-xs font-semibold text-[#0B1B3B] hover:bg-[#0B1B3B]/20"
            >
              {tag}
            </Link>
          ))}
        </div>

        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0B1B3B] sm:text-4xl">
          {post.title}
        </h1>

        <p className="mt-3 text-base text-slate-600">{post.excerpt}</p>

        <div className="mt-5 flex flex-wrap items-center gap-4 text-xs font-medium text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-[#F5A623]" />
            <time dateTime={post.date}>{formatBoletinDate(post.date)}</time>
          </span>
          {post.author && (
            <span className="inline-flex items-center gap-1.5">
              <User className="h-3.5 w-3.5 text-[#0B1B3B]" />
              Por {post.author}
            </span>
          )}
        </div>
      </header>

      {post.thumbnail && (
        <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={post.thumbnail}
            alt={post.title}
            className="aspect-video w-full object-cover"
          />
        </div>
      )}

      {post.audioUrl && (
        <BoletinAudioPlayer url={post.audioUrl} title={post.audioTitle} />
      )}

      {/* Cuerpo Markdown seguro (react-markdown omite HTML crudo por defecto) */}
      <div className="mt-8 space-y-5 text-base leading-relaxed text-slate-700">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            h1: ({ children }) => (
              <h2 className="mt-8 text-2xl font-extrabold text-[#0B1B3B]">
                {children}
              </h2>
            ),
            h2: ({ children }) => (
              <h2 className="mt-8 text-2xl font-extrabold text-[#0B1B3B]">
                {children}
              </h2>
            ),
            h3: ({ children }) => (
              <h3 className="mt-6 text-xl font-bold text-[#0B1B3B]">
                {children}
              </h3>
            ),
            p: ({ children }) => <p className="leading-relaxed">{children}</p>,
            ul: ({ children }) => (
              <ul className="list-disc space-y-2 pl-6">{children}</ul>
            ),
            ol: ({ children }) => (
              <ol className="list-decimal space-y-2 pl-6">{children}</ol>
            ),
            blockquote: ({ children }) => (
              <blockquote className="border-l-4 border-[#F5A623] bg-slate-50 py-2 pr-4 pl-4 italic text-slate-700">
                {children}
              </blockquote>
            ),
            a: ({ href, children }) => (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#0B1B3B] underline decoration-[#F5A623] underline-offset-2 hover:text-[#C61E24]"
              >
                {children}
              </a>
            ),
            code: ({ children }) => (
              <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-sm text-[#0B1B3B]">
                {children}
              </code>
            ),
            pre: ({ children }) => (
              <pre className="overflow-x-auto rounded-xl bg-[#0F172A] p-4 font-mono text-sm text-slate-100">
                {children}
              </pre>
            ),
            img: ({ src, alt }) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={src ?? ""}
                alt={alt ?? ""}
                className="my-6 w-full rounded-2xl border border-slate-200 object-cover"
              />
            ),
          }}
        >
          {post.content}
        </ReactMarkdown>
      </div>

      <div className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-6">
        <p className="text-sm font-bold text-[#0B1B3B]">
          ¿Quieres seguir las novedades del club?
        </p>
        <p className="mt-1 text-sm text-slate-600">
          Consulta más anuncios en el boletín o explora nuestra sección de recursos para
          comenzar a entrenar.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/boletin"
            className="rounded-xl bg-[#0B1B3B] px-4 py-2 text-xs font-bold text-white hover:bg-[#152D5E]"
          >
            Ver más del boletín
          </Link>
          <Link
            href="/recursos"
            className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-[#0B1B3B] hover:bg-slate-100"
          >
            Ir a Recursos
          </Link>
        </div>
      </div>
    </article>
      </main>
      <Footer />
    </>
  );
}
