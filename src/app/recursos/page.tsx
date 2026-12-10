import type { Metadata } from "next";
import {
  BookOpen,
  ExternalLink,
  FileSpreadsheet,
  Globe,
  PlayCircle,
  Presentation,
} from "lucide-react";
import { ProblemsetTable } from "@/components/ProblemsetTable";
import {
  BIBLIOGRAPHY,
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
            lista interactiva de problemas, clases grabadas en YouTube, diapositivas,
            bibliografía y jueces en línea.
          </p>

          {/* Atajos internos */}
          <div className="mt-6 flex flex-wrap gap-2 text-xs font-semibold">
            <a
              href="#problemset"
              className="rounded-lg bg-white/10 px-3 py-1.5 text-white transition hover:bg-white/20"
            >
              Problemset
            </a>
            <a
              href="#clases"
              className="rounded-lg bg-white/10 px-3 py-1.5 text-white transition hover:bg-white/20"
            >
              Clases en YouTube
            </a>
            <a
              href="#diapositivas"
              className="rounded-lg bg-white/10 px-3 py-1.5 text-white transition hover:bg-white/20"
            >
              Diapositivas
            </a>
            <a
              href="#bibliografia"
              className="rounded-lg bg-white/10 px-3 py-1.5 text-white transition hover:bg-white/20"
            >
              Bibliografía y Plataformas
            </a>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-16 px-4 py-12 sm:px-6">
        {/* 1. Problemset */}
        <section id="problemset" className="scroll-mt-24">
          <div className="mb-5 flex items-center gap-2.5">
            <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#0B1B3B] text-[#F5A623]">
              <FileSpreadsheet className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-2xl font-extrabold text-[#0B1B3B]">
                Hoja de Problemas
              </h2>
              <p className="text-sm text-slate-600">
                Organizada por tema, plataforma y dificultad. Lista para crecer con el
                problemset completo del club.
              </p>
            </div>
          </div>

          <ProblemsetTable />
        </section>

        {/* 2. Clases en YouTube */}
        <section id="clases" className="scroll-mt-24">
          <div className="mb-5 flex items-center gap-2.5">
            <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#C61E24] text-white">
              <PlayCircle className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-2xl font-extrabold text-[#0B1B3B]">
                Clases en YouTube
              </h2>
              <p className="text-sm text-slate-600">
                Sesiones grabadas del canal oficial{" "}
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

          <div className="grid gap-6 lg:grid-cols-2">
            {YOUTUBE_CLASSES.map((cls) => (
              <div
                key={cls.id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs"
              >
                {cls.youtubeId ? (
                  <div className="aspect-video w-full bg-slate-900">
                    <iframe
                      className="h-full w-full"
                      src={`https://www.youtube-nocookie.com/embed/${cls.youtubeId}`}
                      title={cls.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <div className="bg-tech-grid flex aspect-video w-full flex-col items-center justify-center bg-[#0B1B3B] p-6 text-center text-white">
                    <PlayCircle className="h-10 w-10 text-[#F5A623]" />
                    <p className="mt-3 font-mono text-xs uppercase tracking-wider text-amber-200">
                      Próximamente
                    </p>
                    <p className="mt-1 max-w-xs text-sm text-slate-300">
                      Las nuevas grabaciones se publicarán aquí conforme inicie el periodo.
                    </p>
                  </div>
                )}

                <div className="p-5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-semibold ${
                        cls.status === "Disponible"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {cls.status}
                    </span>
                    <span className="text-slate-500">{cls.duration}</span>
                  </div>
                  <h3 className="mt-2.5 text-lg font-bold text-[#0B1B3B]">{cls.title}</h3>
                  <p className="mt-1.5 text-sm text-slate-600">{cls.description}</p>
                  {cls.url && (
                    <a
                      href={cls.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#C61E24] hover:underline"
                    >
                      Abrir en YouTube
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Diapositivas */}
        <section id="diapositivas" className="scroll-mt-24">
          <div className="mb-5 flex items-center gap-2.5">
            <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#F5A623] text-[#0B1B3B]">
              <Presentation className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-2xl font-extrabold text-[#0B1B3B]">Diapositivas</h2>
              <p className="text-sm text-slate-600">
                Presentaciones de apoyo utilizadas en las sesiones del club.
              </p>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {SLIDES_RESOURCES.map((slide) => (
              <div
                key={slide.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                <div>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-600">
                    PDF / Presentación
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-[#0B1B3B]">{slide.title}</h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {slide.topics.map((topic) => (
                      <li
                        key={topic}
                        className="rounded-lg bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700"
                      >
                        {topic}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  {slide.fileUrl ? (
                    <a
                      href={slide.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0B1B3B] hover:text-[#C61E24]"
                    >
                      Descargar PDF
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  ) : (
                    <p className="text-xs text-slate-500">
                      Archivo pendiente de publicarse en{" "}
                      <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[11px]">
                        /public/slides/
                      </code>
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Bibliografía y Plataformas */}
        <section id="bibliografia" className="scroll-mt-24 space-y-10">
          <div>
            <div className="mb-5 flex items-center gap-2.5">
              <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#0B1B3B] text-white">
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
          </div>

          <div>
            <div className="mb-5 flex items-center gap-2.5">
              <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-[#F5A623]">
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

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PLATFORMS.map((platform) => (
                <a
                  key={platform.name}
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-[#0B1B3B]/40 hover:shadow-sm"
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
          </div>
        </section>
      </div>
    </div>
  );
}
