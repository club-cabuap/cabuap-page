import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Calendar,
  Code2,
  Cpu,
  Newspaper,
  Trophy,
  Users,
} from "lucide-react";
import { getLatestBoletinPosts } from "@/lib/boletin";
import { getNextEvent } from "@/lib/eventos";
import { formatBoletinDate } from "@/types/boletin";
import { formatEventDateRangeEs, formatEventTimeRange } from "@/types/eventos";

const BENEFITS = [
  {
    icon: Trophy,
    title: "Acceso a torneos",
    description:
      "Gracias al club puedes participar y ser invitado a concursos presenciales y en línea como el ICPC, Code Rush, el Concurso de Programación ANIEI, además de encuentros interclubes.",
  },
  {
    icon: Briefcase,
    title: "Entrevistas e Internships",
    description:
      "Dominar estructuras de datos y algoritmos (DSA) te prepara para pruebas técnicas en empresas de tecnología en México y el extranjero.",
  },
  {
    icon: Cpu,
    title: "Creatividad y rigor técnico",
    description:
      "Lleva al límite tu lógica y aplica matemáticas discretas y diseño de algoritmos a problemas con límites reales de tiempo y memoria.",
  },
  {
    icon: Users,
    title: "Comunidad y networking BUAP",
    description:
      "Encuentra compañeros de equipo, mentoría y una comunidad colaborativa abierta a estudiantes de cualquier semestre y facultad.",
  },
];

const TIMELINE = [
  {
    year: "2023",
    title: "Lorem ipsum dolor sit amet",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    year: "2024",
    title: "Consectetur adipiscing elit",
    description:
      "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  },
  {
    year: "2025",
    title: "Sed do eiusmod tempor",
    description:
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
  },
  {
    year: "2026",
    title: "Incididunt ut labore et dolore",
    description:
      "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
  },
];

const LANGUAGES = ["C++ (Principal)", "C", "Python", "Java"];

export default function HomePage() {
  const latestPosts = getLatestBoletinPosts(3);
  const nextEvent = getNextEvent();

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#0B1B3B] text-white">
        <div
          className="bg-tech-grid absolute inset-0 opacity-60"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#F5A623]/15 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-[#C61E24]/15 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
                Club de Algoritmia <span className="text-[#F5A623]">BUAP</span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Asociación estudiantil de la{" "}
                <strong className="font-semibold text-white">FCC-BUAP</strong>{" "}
                centrada en el aprendizaje y especialización de técnicas y
                algoritmos para la{" "}
                <strong className="font-semibold text-white">
                  programación competitiva
                </strong>
                . Principalmente nos preparamos para el{" "}
                <strong className="font-semibold text-white">
                  International Collegiate Programming Contest (ICPC)
                </strong>
                .
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/recursos"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#F5A623] px-5 py-3 text-sm font-bold text-[#0B1B3B] shadow-sm transition hover:bg-[#e59716]"
                >
                  <BookOpen className="h-4 w-4" />
                  Explorar recursos
                </Link>
                <Link
                  href="/boletin"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
                >
                  <Newspaper className="h-4 w-4" />
                  Boletín CABUAP
                </Link>
                <Link
                  href="/eventos"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-white/30 hover:text-white"
                >
                  <Calendar className="h-4 w-4" />
                  Ver eventos
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-2 text-xs text-slate-300">
                <span className="font-mono text-slate-400">Lenguajes:</span>
                {LANGUAGES.map((lang) => (
                  <span
                    key={lang}
                    className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-slate-200"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>

            {/* Tarjeta estilo terminal / competencia */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#0F172A]/90 shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/10 bg-white/5 px-4 py-3">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#C61E24]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#F5A623]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <span className="font-mono text-xs text-slate-400">
                    cabuap.cpp
                  </span>
                </div>
                <pre className="overflow-x-auto p-5 font-mono text-xs leading-relaxed text-slate-200 sm:text-[13px]">
                  <code>
                    <span className="text-sky-400">#include</span>{" "}
                    <span className="text-amber-300">
                      &lt;bits/stdc++.h&gt;
                    </span>
                    {"\n"}
                    <span className="text-purple-400">
                      using namespace
                    </span>{" "}
                    std;{"\n\n"}
                    <span className="text-purple-400">int</span>{" "}
                    <span className="text-emerald-400">main</span>() {"{\n"}
                    {"  "}ios::sync_with_stdio(
                    <span className="text-amber-300">false</span>);
                    {"\n"}
                    {"  "}cin.tie(
                    <span className="text-amber-300">nullptr</span>);{"\n\n"}
                    {"  "}
                    <span className="text-slate-400">
                      {"// 3 integrantes · 1 computadora · 5 horas"}
                    </span>
                    {"\n"}
                    {"  "}cout &lt;&lt;{" "}
                    <span className="text-amber-300">
                      &quot;Bienvenido a CABUAP\\n&quot;
                    </span>
                    ;{"\n"}
                    {"  "}
                    <span className="text-purple-400">return</span>{" "}
                    <span className="text-amber-300">0</span>;{"\n"}
                    {"}"}
                  </code>
                </pre>
                <div className="flex items-center justify-between border-t border-white/10 bg-emerald-500/10 px-4 py-2.5 font-mono text-xs">
                  <span className="font-semibold text-emerald-400">
                    Verdict: AC (Accepted)
                  </span>
                  <span className="text-slate-400">FCC · BUAP</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ¿Qué es y qué beneficios ofrece? */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="max-w-3xl">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#C61E24]">
            {"// Programación Competitiva y Beneficios"}
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0B1B3B] sm:text-3xl">
            ¿Qué es la programación competitiva y qué te ofrece CABUAP?
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Es una disciplina competitiva —un deporte mental— que combina
            codificación, diseño de algoritmos, estructuras de datos y
            matemáticas en retos que llevan tu creatividad y resolución de
            problemas al límite. Entrenar con nosotros te brinda beneficios
            clave para tu formación universitaria y profesional:
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-[#0B1B3B]/30 hover:shadow-md"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B1B3B] text-[#F5A623]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-[#0B1B3B]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Línea del tiempo */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#F5A623]">
              {"// Historia"}
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0B1B3B] sm:text-3xl">
              Nuestra línea del tiempo
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>

          <ol className="relative mt-10 ml-3 border-l-2 border-slate-200 space-y-8">
            {TIMELINE.map((item, idx) => (
              <li key={item.year} className="relative pl-8">
                <span
                  className={`absolute -left-[9px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full ring-4 ring-white ${
                    idx % 2 === 0 ? "bg-[#0B1B3B]" : "bg-[#F5A623]"
                  }`}
                  aria-hidden="true"
                />
                <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 sm:p-6">
                  <span className="inline-block rounded-md bg-[#0B1B3B] px-2.5 py-0.5 font-mono text-xs font-bold text-[#F5A623]">
                    {item.year}
                  </span>
                  <h3 className="mt-2.5 text-lg font-bold text-[#0B1B3B]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Últimas notas del Boletín + Próximo Evento */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Boletín preview */}
          <div className="lg:col-span-8">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-extrabold text-[#0B1B3B]">
                Boletín CABUAP
              </h2>
              <Link
                href="/boletin"
                className="inline-flex items-center gap-1 text-sm font-semibold text-[#0B1B3B] hover:text-[#C61E24]"
              >
                Ver todo
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-6 space-y-4">
              {latestPosts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/boletin/${post.slug}`}
                  className="group flex flex-col gap-4 overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-[#0B1B3B]/40 hover:shadow-sm sm:flex-row sm:items-center"
                >
                  {post.thumbnail && (
                    <div className="aspect-video w-full shrink-0 overflow-hidden rounded-xl bg-slate-100 sm:w-40">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={post.thumbnail}
                        alt={post.title}
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-[#0B1B3B]/10 px-2.5 py-0.5 font-semibold text-[#0B1B3B]"
                        >
                          {tag}
                        </span>
                      ))}
                      <time
                        dateTime={post.date}
                        className="ml-auto text-slate-500"
                      >
                        {formatBoletinDate(post.date)}
                      </time>
                    </div>
                    <h3 className="mt-2.5 text-lg font-bold text-[#0B1B3B] group-hover:text-[#C61E24]">
                      {post.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600">
                      {post.excerpt}
                    </p>
                    {post.author && (
                      <p className="mt-2 text-xs font-medium text-slate-500">
                        Por {post.author}
                      </p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Próximo evento + acceso rápido a recursos */}
          <div className="space-y-6 lg:col-span-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#C61E24]">
                  <Calendar className="h-3.5 w-3.5" />
                  Eventos
                </span>
                {nextEvent && (
                  <span className="rounded-full bg-[#0B1B3B]/8 px-2.5 py-0.5 text-[11px] font-semibold text-[#0B1B3B]">
                    {nextEvent.types.join(" / ")} · {nextEvent.modality}
                  </span>
                )}
              </div>

              {nextEvent ? (
                <>
                  <h3 className="mt-3 text-lg font-bold text-[#0B1B3B]">
                    {nextEvent.title}
                  </h3>
                  <p className="mt-2 text-xs font-medium text-slate-500">
                    {formatEventDateRangeEs(nextEvent.date, nextEvent.endDate)} ·{" "}
                    {formatEventTimeRange(nextEvent.startTime, nextEvent.endTime)}
                  </p>
                  <p className="mt-3 line-clamp-4 whitespace-pre-line text-sm text-slate-600">
                    {nextEvent.description}
                  </p>
                </>
              ) : (
                <p className="mt-3 text-sm text-slate-600">
                  No hay eventos próximos registrados por el momento.
                </p>
              )}

              <Link
                href="/eventos"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B1B3B] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#152D5E]"
              >
                Ir a eventos y calendario
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="rounded-2xl border border-[#0B1B3B]/15 bg-[#0B1B3B] p-6 text-white">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F5A623] text-[#0B1B3B]">
                <Code2 className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-bold">Empieza hoy mismo</h3>
              <p className="mt-2 text-sm text-slate-300">
                Consulta el problemset interactivo, la grabación de la Clase 1,
                diapositivas y bibliografía gratuita.
              </p>
              <Link
                href="/recursos"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#F5A623] hover:underline"
              >
                Abrir sección de Recursos
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Banner final CTA */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-gradient-to-r from-[#0B1B3B] to-[#152D5E] p-8 text-white sm:flex-row sm:items-center sm:p-10">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#F5A623]">
              <Award className="h-4 w-4" />
              Comunidad CABUAP
            </div>
            <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
              ¿Quieres enterarte cuando abran las próximas clases?
            </h2>
            <p className="mt-2 max-w-xl text-sm text-slate-300">
              Síguenos en Instagram, Facebook y YouTube para conocer
              convocatorias, horarios del semestre y torneos universitarios.
            </p>
          </div>
          <a
            href="https://www.instagram.com/cabuap.ig/"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 rounded-xl bg-[#F5A623] px-6 py-3 text-sm font-bold text-[#0B1B3B] transition hover:bg-[#e59716]"
          >
            Seguir a @cabuap.ig
          </a>
        </div>
      </section>
    </div>
  );
}
