import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProblemsetTable } from "@/components/ProblemsetTable";
import { OFFICIAL_PROBLEMSET } from "@/data/problemset";
import {
  BIBLIOGRAPHY,
  COMPETITIONS_ECOSYSTEM,
  PLATFORMS,
  SLIDES_RESOURCES,
  YOUTUBE_CLASSES,
} from "@/data/recursos";
import { responsiveAttrs, sizeAttrs } from "@/lib/image-size";

export const metadata: Metadata = {
  title: "Recursos",
  description:
    "Problemset interactivo, clases en YouTube, diapositivas, bibliografía y jueces en línea para entrenar programación competitiva en CABUAP.",
};

const css = (vars: Record<string, string>) => vars as CSSProperties;

const CHANNEL_URL = "https://www.youtube.com/@CABUAP";

/* la miniatura de cada clase (descargada del canal del club) y la página de cada presentación que
   mejor la muestra (sacada de su PDF; no siempre la portada, que en varias se repite) */
const VIDEO_IMAGE: Record<string, string> = {
  "clase-1-intro": "/images/recursos/video-clase-1.webp",
  "subir-problemas-evaluador": "/images/recursos/video-subir-problemas.webp",
  "instalar-cpp-windows": "/images/recursos/video-cpp-windows.webp",
  "complejidad-huronos": "/images/recursos/video-complejidad.webp",
};
const SLIDE_IMAGE: Record<string, string> = {
  "slides-intro-general": "/images/recursos/diapositiva-intro-general.webp",
  "slides-clase-1": "/images/recursos/diapositiva-clase-1.webp",
  "slides-clase-2": "/images/recursos/diapositiva-clase-2.webp",
  "slides-stl-vectores": "/images/recursos/diapositiva-stl-vectores.webp",
  "slides-stl-stack": "/images/recursos/diapositiva-stl-stack.webp",
  "slides-stl-queue": "/images/recursos/diapositiva-stl-queue.webp",
  "slides-stl-map-set": "/images/recursos/diapositiva-stl-map-set.webp",
};

/* el ícono real de cada juez: el de assets/icons (de icons.mjs) o su logo en images/recursos; si no
   hay ninguno, sus iniciales, como en la ventana del problemset: nunca un dibujo parecido a su logo.
   Un logo que se pierde en un fondo va sobre una placa (chip): blanca en modo noche si tiene partes
   negras, oscura en modo claro si es claro, como las letras doradas de CSES */
type MarkProps = {
  icon?: string;
  img?: string;
  logo?: string;
  chip?: "light" | "dark";
  initials: string;
};
const PLATFORM_MARK: Record<string, MarkProps> = {
  Codeforces: { icon: "/assets/icons/codeforces.svg", initials: "CF" },
  "CSES Problem Set": { logo: "/images/recursos/logo-cses.webp", chip: "dark", initials: "CS" },
  AtCoder: { logo: "/images/recursos/logo-atcoder.webp", chip: "light", initials: "AC" },
  CodeChef: { icon: "/assets/icons/codechef.svg", initials: "CC" },
  omegaUp: { logo: "/images/recursos/logo-omegaup.webp", chip: "light", initials: "OU" },
  SPOJ: { logo: "/images/recursos/logo-spoj.webp", initials: "SP" },
  LeetCode: { icon: "/assets/icons/leetcode.svg", initials: "LC" },
};
const COMPETITION_MARK: MarkProps[] = [
  { icon: "/assets/icons/codeforces.svg", initials: "CF" },
  { img: "/images/recursos/logo-rpc.webp", initials: "RPC" },
  { initials: "OMI" },
];

/* la marca va junto al nombre escrito: es decorativa (alt vacío) */
function Mark({ icon, img, logo, chip, initials }: MarkProps) {
  if (logo)
    return (
      <img
        className={`rec-mark rec-mark--logo${chip ? ` rec-mark--chip-${chip}` : ""}`}
        src={logo}
        alt=""
        {...sizeAttrs(logo)}
        loading="lazy"
      />
    );
  if (icon)
    return (
      <img className="ic ic-24 rec-mark" src={icon} alt="" width={24} height={24} loading="lazy" />
    );
  if (img)
    return (
      <img className="rec-mark rec-mark--img" src={img} alt="" {...sizeAttrs(img)} loading="lazy" />
    );
  return (
    <span className="rec-badge" aria-hidden="true">
      {initials}
    </span>
  );
}

/* una clase del canal: su miniatura, su título y de qué trata; todo el mosaico abre el video */
function ClassTile({
  video,
  className,
}: {
  video: (typeof YOUTUBE_CLASSES)[number];
  className: string;
}) {
  return (
    <a
      className={`tile rec-class ${className}`}
      href={video.url}
      target="_blank"
      rel="noopener noreferrer"
    >
      <div className="tile__media">
        <img
          alt=""
          {...responsiveAttrs(
            VIDEO_IMAGE[video.id],
            className.includes("rec-class--big")
              ? "(max-width: 639px) calc(100vw - 48px), (max-width: 1023px) 40vw, 50vw"
              : "(max-width: 1023px) 40vw, (max-width: 1279px) 170px, 260px",
          )}
          loading="lazy"
          data-source="client"
          data-subject={video.title}
        />
      </div>
      <p className="rec-class__title">{video.title}</p>
      <p>{video.description}</p>
    </a>
  );
}

export default function RecursosPage() {
  const [firstClass, bigClass, ...rowClasses] = YOUTUBE_CLASSES;
  const problems = OFFICIAL_PROBLEMSET.length;
  const judgeCount = (j: string) => OFFICIAL_PROBLEMSET.filter((p) => p.plataforma === j).length;
  const judges = [...new Set(OFFICIAL_PROBLEMSET.map((p) => p.plataforma))].sort(
    (a, b) => judgeCount(b) - judgeCount(a),
  );
  /* el ícono de cada juez en el diagrama: el de Simple Icons (assets/icons) o su logo en images/recursos */
  const JUDGE_ICON: Record<string, string> = {
    Codeforces: "si:codeforces",
    HackerRank: "si:hackerrank",
    LeetCode: "si:leetcode",
    CSES: "/images/recursos/logo-cses.webp",
    omegaUp: "/images/recursos/logo-omegaup.webp",
    SPOJ: "/images/recursos/logo-spoj.webp",
  };
  const judgesDiagram = JSON.stringify({
    layout: "hub",
    alt: `De dónde vienen los ${problems} problemas del problemset: ${judges.map((j) => `${judgeCount(j)} de ${j}`).join(", ")}.`,
    center: { label: "Problemset" },
    spokes: judges.map((j) => ({
      label: j,
      ...(JUDGE_ICON[j] ? { icon: JUDGE_ICON[j] } : {}),
      meta: `${judgeCount(j)}`,
    })),
  });
  const topics = new Set(OFFICIAL_PROBLEMSET.map((p) => p.tema)).size;

  return (
    <>
      <Navbar current="recursos" />
      <main id="top">
        {/* HÉROE: la Clase 1 es por donde empieza quien llega; las demás van en #clases */}
        <section className="hero hero--split" data-enter aria-labelledby="hero-h">
          <div className="wrap">
            <div className="hero-text grid hero__grid">
              <div className="hero__text span-5">
                <h1 id="hero-h">Recursos para entrenar</h1>
                <p className="hero__lead">
                  Para programación competitiva: {problems} problemas por semana y tema,{" "}
                  {YOUTUBE_CLASSES.length} clases en YouTube, {SLIDES_RESOURCES.length}{" "}
                  presentaciones en PDF y los libros que usa el club. Tu avance en el problemset se
                  guarda en este navegador.
                </p>
                <div className="btn-row">
                  <a className="btn btn--primary" href="#problemset">
                    Abrir el problemset
                  </a>
                  <a className="btn btn--secondary" href="#clases">
                    Ver las clases del club
                  </a>
                </div>
              </div>
              <a
                className="hero__media span-6 start-7 rec-video"
                href={firstClass.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Ver en YouTube: ${firstClass.title}`}
              >
                <img
                  alt=""
                  {...responsiveAttrs(
                    VIDEO_IMAGE[firstClass.id],
                    "(max-width: 1023px) calc(100vw - 48px), 50vw",
                  )}
                  fetchPriority="high"
                  data-source="client"
                  data-subject={firstClass.title}
                />
                <span className="rec-video__play" aria-hidden="true">
                  <svg viewBox="0 0 20 20">
                    <path d="M6.5 4.2v11.6a.6.6 0 0 0 .9.5l9-5.8a.6.6 0 0 0 0-1L7.4 3.7a.6.6 0 0 0-.9.5Z" />
                  </svg>
                </span>
                <span className="ly-float">
                  <span className="ly-float__row">
                    <span className="ly-live">YouTube</span>
                    <span>@CABUAP</span>
                  </span>
                  <span className="ly-float__title">{firstClass.title}</span>
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* EL PROBLEMSET: la ventana de la portada, ahora interactiva, sobre su fondo (.frame, como los
            fragmentos del kit); llena lo que deja el título */}
        <section
          className="section"
          id="problemset"
          aria-labelledby="problemset-h"
          style={css({ "--hm": "2" })}
        >
          <div className="wrap">
            <div className="grid">
              <h2 id="problemset-h" className="span-5">
                El problemset del club, {topics} temas
              </h2>
              <p className="span-6 start-7">
                Marca cada problema que resuelvas: tu avance se queda en este navegador, sin cuenta.
                El botón Resolver abre el enunciado en su juez.
              </p>
            </div>
            <div className="fill frame rec-pset">
              <ProblemsetTable />
            </div>
          </div>
        </section>

        {/* CLASES: las otras tres clases del canal, como mosaicos abiertos */}
        <section className="section" id="clases" aria-labelledby="clases-h">
          <div className="wrap stack-6">
            <div className="grid">
              <h2 id="clases-h" className="span-5">
                Más clases del club en YouTube
              </h2>
              <p className="span-6 start-7">
                Sesiones del canal{" "}
                <a
                  className="rec-inline"
                  href={CHANNEL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  @CABUAP
                </a>
                : tus primeros envíos, C++ en Windows y complejidad.
              </p>
            </div>
            {/* dos clases en fila a la izquierda (sus palabras primero) y la primera, grande, a la derecha */}
            <div className="grid fill rec-classes">
              <div className="span-6 rec-classes__more">
                {rowClasses.map((video) => (
                  <ClassTile video={video} className="rec-class--row" key={video.id} />
                ))}
              </div>
              {bigClass && <ClassTile video={bigClass} className="span-6 start-7 rec-class--big" />}
            </div>
          </div>
        </section>

        {/* DIAPOSITIVAS: la lista a la izquierda (pestañas del kit: system.js) y la presentación
            elegida a la derecha, con su PDF para verlo o descargarlo */}
        <section
          className="section"
          id="diapositivas"
          aria-labelledby="diapositivas-h"
          style={css({ "--hm": "2" })}
        >
          <div className="wrap">
            <div className="grid fill rec-decks">
              <div className="span-5 stack-5">
                <h2 id="diapositivas-h">Diapositivas de las clases del club</h2>
                <div
                  className="rec-decks__list"
                  role="tablist"
                  aria-orientation="vertical"
                  aria-label="Presentaciones"
                >
                  {SLIDES_RESOURCES.map((slide, i) => (
                    <button
                      type="button"
                      className="rec-deck"
                      role="tab"
                      id={`tab-${slide.id}`}
                      aria-controls={`panel-${slide.id}`}
                      aria-selected={i === 0}
                      key={slide.id}
                    >
                      <span className="rec-deck__title">{slide.title}</span>
                      <span className="rec-deck__topics">{slide.topics.join(" · ")}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div className="span-6 start-7 rec-decks__view">
                {SLIDES_RESOURCES.map((slide, i) => {
                  const file = encodeURI(slide.fileUrl);
                  return (
                    <div
                      className="rec-deck__panel"
                      role="tabpanel"
                      id={`panel-${slide.id}`}
                      aria-labelledby={`tab-${slide.id}`}
                      hidden={i !== 0}
                      key={slide.id}
                    >
                      <div className="frame frame--photo rec-deck__page">
                        <img
                          className="frame__img"
                          alt={`Una página de «${slide.title}»`}
                          {...responsiveAttrs(
                            SLIDE_IMAGE[slide.id],
                            "(max-width: 639px) calc(100vw - 48px), 50vw",
                          )}
                          loading="lazy"
                          data-source="client"
                          data-subject={slide.title}
                        />
                      </div>
                      <div className="btn-row">
                        <a
                          className="btn btn--primary"
                          href={file}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Ver el PDF
                        </a>
                        <a className="btn btn--secondary" href={file} download>
                          Descargar el PDF
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* BIBLIOGRAFÍA: los libros a la izquierda; a la derecha, la diapositiva del club que los presenta */}
        <section
          className="section"
          id="bibliografia"
          aria-labelledby="bibliografia-h"
          style={css({ "--hm": "2" })}
        >
          <div className="wrap">
            <div className="grid fill rec-books">
              <div className="span-6 stack-5">
                <h2 id="bibliografia-h">Bibliografía del club de programación</h2>
                <ul className="rec-books__list">
                  {BIBLIOGRAPHY.map((book) => (
                    <li className="rec-book" key={book.title}>
                      <p className="t-label">
                        {book.type} · {book.author}
                      </p>
                      <p className="rec-book__title">
                        <a href={book.url} target="_blank" rel="noopener noreferrer">
                          {book.title}
                        </a>
                      </p>
                      <p className="rec-book__desc">{book.description}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="frame frame--photo frame--fill span-6 start-7 rec-books__slide">
                <img
                  className="frame__img"
                  alt="La diapositiva de bibliografía de la Clase 1, con las portadas de los libros"
                  {...responsiveAttrs(
                    "/images/recursos/diapositiva-bibliografia.webp",
                    "(max-width: 639px) calc(100vw - 48px), 50vw",
                  )}
                  loading="lazy"
                  data-source="client"
                  data-subject="Bibliografía de la Clase 1"
                />
              </div>
            </div>
          </div>
        </section>

        {/* PLATAFORMAS: los jueces a la izquierda; a la derecha, de qué juez vienen los problemas del
            problemset (diagrama del kit, quieto, con las cuentas reales) */}
        <section
          className="section"
          id="plataformas"
          aria-labelledby="plataformas-h"
          style={css({ "--hm": "2" })}
        >
          <div className="wrap">
            <div className="grid fill rec-split">
              <div className="span-6 stack-5">
                <h2 id="plataformas-h">Jueces en línea para entrenar</h2>
                <p>
                  Crea tu cuenta en estos jueces: ahí están los problemas del problemset y los
                  concursos de cada semana.
                </p>
                <ul className="rec-list">
                  {PLATFORMS.map((platform) => {
                    const mark = PLATFORM_MARK[platform.name] ?? {
                      initials: platform.name.slice(0, 2),
                    };
                    return (
                      <li className="rec-item" key={platform.name}>
                        <a
                          className="rec-item__title"
                          href={platform.url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Mark {...mark} />
                          {platform.name}
                        </a>
                        <p>{platform.description}</p>
                      </li>
                    );
                  })}
                </ul>
              </div>
              <div className="frame frame--fill span-6 start-7 rec-split__visual">
                <div className="dg" data-diagram={judgesDiagram} data-dg-still="" />
              </div>
            </div>
          </div>
        </section>

        {/* COMPETENCIAS: dónde competir fuera del club, junto a la foto de los equipos del club en el
            15° Concurso de Programación ANIEI */}
        <section
          className="section"
          id="competencias"
          aria-labelledby="competencias-h"
          style={css({ "--hm": "2" })}
        >
          <div className="wrap">
            <div className="grid fill rec-split">
              <div className="span-6 stack-5">
                <h2 id="competencias-h">Concursos fuera del club</h2>
                <p>
                  Además del ICPC, puedes competir cada semana contra programadores de todo el
                  mundo.
                </p>
                <ul className="rec-list">
                  {COMPETITIONS_ECOSYSTEM.map((comp, i) => (
                    <li className="rec-item" key={comp.title}>
                      <span className="t-label">{comp.tag}</span>
                      <a
                        className="rec-item__title"
                        href={comp.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Mark {...COMPETITION_MARK[i]} />
                        {comp.title}
                      </a>
                      <p>{comp.description}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="frame frame--photo frame--fill span-6 start-7">
                <img
                  className="frame__img"
                  alt="Los equipos de CABUAP en el 15° Concurso de Programación ANIEI 2026"
                  {...responsiveAttrs(
                    "/images/boletin/aniei-2026.webp",
                    "(max-width: 639px) calc(100vw - 48px), 50vw",
                  )}
                  style={css({ objectPosition: "50% 40%" })}
                  loading="lazy"
                  data-source="client"
                  data-subject="Equipos de CABUAP en el concurso ANIEI 2026"
                />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
