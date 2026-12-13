import type { Metadata } from "next";
import "../globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  BookOpen,
  ExternalLink,
  FileSpreadsheet,
  Globe,
  PlayCircle,
  Presentation,
  Trophy,
} from "lucide-react";
import { ProblemsetTable } from "@/components/ProblemsetTable";
import { RecursosSubnav } from "@/components/RecursosSubnav";
import { SlidesSection } from "@/components/SlidesSection";
import { VideosCarousel } from "@/components/VideosCarousel";
import {
  BIBLIOGRAPHY,
  COMPETITIONS_ECOSYSTEM,
  PLATFORMS,
  SLIDES_RESOURCES,
  YOUTUBE_CLASSES,
} from "@/data/recursos";

export const metadata: Metadata = {
  title: "Recursos",
  description:
    "Problemset interactivo, clases en YouTube, diapositivas, bibliografía y plataformas para entrenar programación competitiva en CABUAP.",
};

export default function RecursosPage() {
  return (
    <>
      <Navbar current="recursos" />
      <main id="top" className="pt-[72px]">
    <div>
      {/* Header */}
      <section className="border-b border-slate-200 bg-[#0B1B3B] text-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-[#F5A623]">
            <BookOpen className="h-3.5 w-3.5" />
            Material de entrenamiento
          </div>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Recursos CABUAP
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Todo lo que necesitas para empezar y mejorar en programación competitiva:
            lista interactiva de problemas, clases en YouTube, diapositivas,
            bibliografía y jueces en línea.
          </p>
        </div>
      </section>

      {/* Barra sticky de navegación interna solo para Recursos */}
      <RecursosSubnav />

      <div className="mx-auto max-w-6xl divide-y divide-slate-200/80 px-4 sm:px-6">
        {/* 1. Problemset */}
        <section id="problemset" className="scroll-mt-32 pt-10 pb-14">
          <div className="mb-6 flex items-center gap-3">
            <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0B1B3B] text-[#F5A623]">
              <FileSpreadsheet className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-2xl font-extrabold text-[#0B1B3B]">
                Hoja de Problemas
              </h2>
              <p className="text-sm text-slate-600">
                Organizada por semana, tema y plataforma. Marca tu avance conforme
                resuelvas cada problema.
              </p>
            </div>
          </div>

          <ProblemsetTable />
        </section>

        {/* 2. Clases en YouTube */}
        <section id="clases" className="scroll-mt-32 py-14">
          <div className="mb-6 flex items-center gap-3">
            <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#C61E24] text-white">
              <PlayCircle className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-2xl font-extrabold text-[#0B1B3B]">
                Clases en YouTube
              </h2>
              <p className="text-sm text-slate-600">
                Selección de sesiones clave del canal oficial{" "}
                <a
                  href="https://www.youtube.com/@CABUAP"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#0B1B3B] underline hover:text-[#C61E24]"
                >
                  @CABUAP
                </a>
                .
              </p>
            </div>
          </div>

          <VideosCarousel videos={YOUTUBE_CLASSES} />
        </section>

        {/* 3. Diapositivas */}
        <section id="diapositivas" className="scroll-mt-32 py-14">
          <div className="mb-6 flex items-center gap-3">
            <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F5A623] text-[#0B1B3B]">
              <Presentation className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-2xl font-extrabold text-[#0B1B3B]">Diapositivas</h2>
              <p className="text-sm text-slate-600">
                Presentaciones de apoyo utilizadas en las sesiones del club.
              </p>
            </div>
          </div>

          <SlidesSection slides={SLIDES_RESOURCES} />
        </section>

        {/* 4. Bibliografía */}
        <section id="bibliografia" className="scroll-mt-32 py-14">
          <div className="mb-6 flex items-center gap-3">
            <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0B1B3B] text-white">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-2xl font-extrabold text-[#0B1B3B]">
                Bibliografía y Guías Recomendadas
              </h2>
              <p className="text-sm text-slate-600">
                Libros gratuitos, guías interactivas y referencias clásicas usadas en el
                club.
              </p>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {BIBLIOGRAPHY.map((book) => (
              <a
                key={book.title}
                href={book.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-[#0B1B3B]/40 hover:shadow-md"
              >
                <span className="w-fit rounded-full bg-[#F5A623]/15 px-2.5 py-0.5 text-xs font-bold text-[#9a6308]">
                  {book.type}
                </span>
                <h3 className="mt-3 text-base font-bold text-[#0B1B3B] group-hover:text-[#C61E24]">
                  {book.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-slate-500">{book.author}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                  {book.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#0B1B3B]">
                  Abrir recurso
                  <ExternalLink className="h-3.5 w-3.5" />
                </span>
              </a>
            ))}
          </div>
        </section>

        {/* 5. Plataformas */}
        <section id="plataformas" className="scroll-mt-32 py-14">
          <div className="mb-6 flex items-center gap-3">
            <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-[#F5A623]">
              <Globe className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-2xl font-extrabold text-[#0B1B3B]">
                Plataformas de Entrenamiento
              </h2>
              <p className="text-sm text-slate-600">
                Jueces automáticos recomendados para crear cuenta y subir soluciones.
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PLATFORMS.map((platform) => (
              <a
                key={platform.name}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:-translate-y-0.5 hover:border-[#0B1B3B]/40 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-[#0B1B3B] group-hover:text-[#C61E24]">
                    {platform.name}
                  </h3>
                  <ExternalLink className="h-4 w-4 text-slate-400 group-hover:text-[#0B1B3B]" />
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {platform.description}
                </p>
              </a>
            ))}
          </div>
        </section>

        {/* 6. Competencias en general */}
        <section id="competencias" className="scroll-mt-32 pt-14 pb-16">
          <div className="mb-6 flex items-start gap-3">
            <div className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0B1B3B] text-[#F5A623]">
              <Trophy className="h-5 w-5" />
            </div>
            <div className="max-w-3xl">
              <h2 className="text-2xl font-extrabold text-[#0B1B3B]">
                Competencias en general
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                Más allá de los torneos universitarios, puedes competir cada
                semana contra programadores de todo el planeta en Codeforces
                (Div. 1–4), AtCoder (ABC/ARC/AGC) y CodeChef. También existen
                competencias globales organizadas por empresas como Meta
                Hacker Cup, donde destacar es una excelente carta de
                presentación técnica.
              </p>
            </div>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {COMPETITIONS_ECOSYSTEM.map((comp) => (
              <a
                key={comp.title}
                href={comp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-[#0B1B3B]/40 hover:shadow-md"
              >
                <span className="w-fit rounded-full bg-[#0B1B3B]/8 px-2.5 py-0.5 font-mono text-xs font-semibold text-[#0B1B3B]">
                  {comp.tag}
                </span>
                <h3 className="mt-3 text-base font-bold text-[#0B1B3B] group-hover:text-[#C61E24]">
                  {comp.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                  {comp.description}
                </p>
                {comp.url && (
                  <span className="mt-4 inline-flex w-fit items-center gap-1.5 text-xs font-bold text-[#0B1B3B]">
                    {comp.linkLabel ?? "Abrir enlace"}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </span>
                )}
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
      </main>
      <Footer />
    </>
  );
}
