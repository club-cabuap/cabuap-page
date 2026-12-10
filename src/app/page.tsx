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
import { SITE_CONFIG } from "@/data/site";
import { BOLETIN_POSTS } from "@/data/boletin";
import { CLUB_EVENTS } from "@/data/eventos";

const PILLARS = [
  {
    icon: Trophy,
    title: "Competencias ICPC y Torneos",
    description:
      "Entrenamos para el Gran Premio de México del ICPC, Code Rush, torneos universitarios y encuentros interclubes.",
  },
  {
    icon: Briefcase,
    title: "Entrevistas e Internships",
    description:
      "Dominar estructuras de datos y algoritmos (DSA) te prepara para pruebas técnicas en empresas de tecnología.",
  },
  {
    icon: Cpu,
    title: "Lógica, Matemáticas y Eficiencia",
    description:
      "Aplica matemáticas discretas, teoría de números y diseño de algoritmos a problemas con límites estrictos de tiempo y memoria.",
  },
  {
    icon: Users,
    title: "Comunidad abierta a toda la BUAP",
    description:
      "Sin importar tu semestre o facultad, aquí encuentras compañeros de equipo, mentoría y un ambiente colaborativo.",
  },
];

const MILESTONES = [
  {
    metric: "2023",
    label: "Fundación de CABUAP",
    detail: "Nace la comunidad de programación competitiva en la BUAP.",
  },
  {
    metric: "10 años",
    label: "Regreso al ICPC Mexico Finals",
    detail: "Clasificación nacional en 2024 (tras ausencia desde 2014) y continuidad en 2025.",
  },
  {
    metric: "Sede BUAP",
    label: "Gran Premio de México ICPC",
    detail: "Sede oficial en la Facultad de Ciencias de la Computación desde 2024.",
  },
  {
    metric: "4 → 10",
    label: "Equipos en Code Rush",
    detail: "Más del doble de equipos participantes entre 2024 y 2025, más 1er lugar en FEPRO 2024.",
  },
];

const LANGUAGES = ["C++ (Principal)", "C", "Python", "Java"];

export default function HomePage() {
  const latestPosts = BOLETIN_POSTS.slice(0, 3);
  const nextEvent = CLUB_EVENTS[0];

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#0B1B3B] text-white">
        <div className="bg-tech-grid absolute inset-0 opacity-60" aria-hidden="true" />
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
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-amber-200 backdrop-blur-xs">
                <span className="h-2 w-2 rounded-full bg-[#F5A623]" />
                {SITE_CONFIG.classesStatus}
              </div>

              <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
                Club de Algoritmia{" "}
                <span className="text-[#F5A623]">BUAP</span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Comunidad estudiantil enfocada en la{" "}
                <strong className="font-semibold text-white">programación competitiva</strong>,
                el diseño de algoritmos y las estructuras de datos. Entrenamos juntos para
                representar a la BUAP en el{" "}
                <strong className="font-semibold text-white">ICPC</strong> y destacar en
                entrevistas técnicas.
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
                  <span className="font-mono text-xs text-slate-400">cabuap.cpp</span>
                </div>
                <pre className="overflow-x-auto p-5 font-mono text-xs leading-relaxed text-slate-200 sm:text-[13px]">
                  <code>
                    <span className="text-sky-400">#include</span>{" "}
                    <span className="text-amber-300">&lt;bits/stdc++.h&gt;</span>
                    {"\n"}
                    <span className="text-purple-400">using namespace</span> std;{"\n\n"}
                    <span className="text-purple-400">int</span>{" "}
                    <span className="text-emerald-400">main</span>() {"{\n"}
                    {"  "}ios::sync_with_stdio(<span className="text-amber-300">false</span>);
                    {"\n"}
                    {"  "}cin.tie(<span className="text-amber-300">nullptr</span>);{"\n\n"}
                    {"  "}
                    <span className="text-slate-400">{"// 3 integrantes · 1 computadora · 5 horas"}</span>
                    {"\n"}
                    {"  "}cout &lt;&lt; <span className="text-amber-300">&quot;Bienvenido a CABUAP\\n&quot;</span>;
                    {"\n"}
                    {"  "}
                    <span className="text-purple-400">return</span>{" "}
                    <span className="text-amber-300">0</span>;{"\n"}
                    {"}"}
                  </code>
                </pre>
                <div className="flex items-center justify-between border-t border-white/10 bg-emerald-500/10 px-4 py-2.5 font-mono text-xs">
                  <span className="font-semibold text-emerald-400">Verdict: AC (Accepted)</span>
                  <span className="text-slate-400">FCC · BUAP</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ¿Qué hacemos / Beneficios? */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#C61E24]">
            {"// Propósito"}
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0B1B3B] sm:text-3xl">
            ¿Qué es la programación competitiva y por qué unirte?
          </h2>
          <p className="mt-3 text-slate-600">
            Es un &ldquo;deporte mental&rdquo; donde resuelves problemas de lógica,
            algoritmos y matemáticas bajo límites de tiempo y memoria. En CABUAP
            entrenamos desde cero hasta nivel competitivo.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-[#0B1B3B]/30 hover:shadow-md"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B1B3B] text-[#F5A623]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-[#0B1B3B]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Trayectoria y Logros */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#F5A623]">
                {"// Trayectoria"}
              </span>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0B1B3B] sm:text-3xl">
                Logros recientes del club
              </h2>
            </div>
            <Link
              href="/boletin?tag=Logros"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1B3B] hover:text-[#C61E24]"
            >
              Ver más en el boletín
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {MILESTONES.map((m) => (
              <div
                key={m.label}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-6"
              >
                <p className="font-mono text-2xl font-extrabold text-[#C61E24]">{m.metric}</p>
                <p className="mt-1 text-sm font-bold text-[#0B1B3B]">{m.label}</p>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{m.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Últimas notas del Boletín + Próximo Evento */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Boletín preview */}
          <div className="lg:col-span-8">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-extrabold text-[#0B1B3B]">Boletín CABUAP</h2>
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
                  className="block rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-[#0B1B3B]/40 hover:shadow-sm"
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-[#0B1B3B]/10 px-2.5 py-0.5 font-semibold text-[#0B1B3B]"
                      >
                        {tag}
                      </span>
                    ))}
                    <span className="ml-auto text-slate-500">{post.date}</span>
                  </div>
                  <h3 className="mt-2.5 text-lg font-bold text-[#0B1B3B]">{post.title}</h3>
                  <p className="mt-1.5 text-sm text-slate-600">{post.excerpt}</p>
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
                {nextEvent.isSample && (
                  <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-800">
                    Ejemplo
                  </span>
                )}
              </div>
              <h3 className="mt-3 text-lg font-bold text-[#0B1B3B]">{nextEvent.title}</h3>
              <p className="mt-2 text-xs font-medium text-slate-500">
                {nextEvent.dateLabel} · {nextEvent.timeLabel}
              </p>
              <p className="mt-3 text-sm text-slate-600">{nextEvent.description}</p>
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
              Síguenos en Instagram, Facebook y YouTube para conocer convocatorias,
              horarios del semestre y torneos universitarios.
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
