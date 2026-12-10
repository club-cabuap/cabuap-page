import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { BOLETIN_POSTS } from "@/data/boletin";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BOLETIN_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = BOLETIN_POSTS.find((p) => p.slug === slug);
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
  const post = BOLETIN_POSTS.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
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
            {post.date}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-[#F5A623]" />
            Lectura aproximada: {post.readTime}
          </span>
        </div>
      </header>

      <div className="mt-8 space-y-5 text-base leading-relaxed text-slate-700">
        {post.content.map((paragraph, idx) => (
          <p key={idx}>{paragraph}</p>
        ))}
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
  );
}
