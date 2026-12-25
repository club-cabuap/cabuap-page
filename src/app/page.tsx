import type { CSSProperties } from "react";
import { Navbar } from "@/components/Navbar";
import { CodeTyping } from "@/components/CodeTyping";
import { HeroCarousel, type HeroSlide } from "@/components/HeroCarousel";
import { Footer } from "@/components/Footer";
import { DiscordIcon } from "@/components/DiscordIcon";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { DISCORD_URL, WHATSAPP_URL } from "@/data/site";
import { OFFICIAL_PROBLEMSET } from "@/data/problemset";
import { YOUTUBE_CLASSES } from "@/data/recursos";
import { imageSize, isNarrowPhoto, responsiveAttrs, sizeAttrs } from "@/lib/image-size";
import { getAllBoletinPosts, getLatestBoletinPosts } from "@/lib/boletin";
import {
  CONTEST_NOTIFY,
  FAQ_CHAT,
  WATERMELON_CODE,
  WATERMELON_DOC,
  problemsetWindow,
  syllabusChecklist,
} from "@/lib/fragments";

/*
  type: software · un club estudiantil de programación competitiva (FCC-BUAP)
  deal: hero split, nav nav-cards, close close-type, footer footer-columns, rhythm surface-pairs,
        buttons arrow, mark: el logo del club, ground sage, effect grain-gradient en #envios
  moments: word-highlight en #icpc
  pantallas a 1440x900: hero 1 · problemset 1 · icpc 1 · club 2 · envios 1 · boletin 1 · preguntas 1 · cierre 1
*/

const css = (vars: Record<string, string>) => vars as CSSProperties;

const MONTHS = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
/** "2026-12-04" -> "4 dic" */
const shortDate = (iso: string) => {
  const [, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]}`;
};

/* dónde cae el centro de interés de una foto del carrusel, si no es el de por defecto */
const HERO_POS: Record<string, string> = { "/images/eventos/posada-navidena-2026.webp": "38% 50%" };

const SUBMIT_VIDEO = YOUTUBE_CLASSES.find((c) => c.id === "subir-problemas-evaluador");

export default function HomePage() {
  const problems = OFFICIAL_PROBLEMSET;
  const judges = new Map<string, number>();
  for (const p of problems) judges.set(p.plataforma, (judges.get(p.plataforma) ?? 0) + 1);
  const judgeCount = (name: string) => judges.get(name) ?? 0;

  const byTopic = (prefix: string) => problems.filter((p) => p.tema.startsWith(prefix));
  const listRows = [...byTopic("Semana 1:"), ...byTopic("Semana 2:")];
  const listSide = [
    { label: "Todos", count: problems.length },
    { label: "Intro", count: byTopic("Semana 1:").length },
    { label: "Prefijos", count: byTopic("Semana 2:").length },
    { label: "Orden", count: byTopic("Semana 3:").length },
    { label: "Búsqueda", count: byTopic("Semana 4: Búsqueda").length },
  ];

  const posts = getLatestBoletinPosts(3);

  /* el carrusel del inicio: una foto por nota (la de portada si la tiene, si no la más ancha de la
     nota que llene el marco sin estirarse), de la más reciente a la más antigua */
  const heroSlides: HeroSlide[] = getAllBoletinPosts().flatMap((post) => {
    const inBody = [...post.content.matchAll(/!\[[^\]]*\]\((\/images\/[^)\s]+)\)/g)].map(
      (m) => m[1],
    );
    const photo =
      post.cover ??
      [post.thumbnail, ...inBody]
        .filter((src): src is string => !!src && src.startsWith("/") && !isNarrowPhoto(src))
        .sort((a, b) => (imageSize(b)?.width ?? 0) - (imageSize(a)?.width ?? 0))[0];
    if (!photo) return [];
    return [
      {
        img: responsiveAttrs(photo, "(max-width: 1023px) calc(100vw - 48px), 50vw"),
        alt: post.title,
        pos: HERO_POS[photo] ?? "50% 40%",
        href: `/boletin/${post.slug}`,
        label: post.tags[0],
        date: shortDate(post.date),
        title: post.title,
      },
    ];
  });

  const judgesDiagram = JSON.stringify({
    layout: "hub",
    alt: `El problemset reúne ${problems.length} problemas, entre ellos ${judgeCount("Codeforces")} de Codeforces, ${judgeCount("HackerRank")} de HackerRank y ${judgeCount("LeetCode")} de LeetCode.`,
    center: { label: "Problemset" },
    spokes: [
      { label: "Codeforces", icon: "si:codeforces", meta: `${judgeCount("Codeforces")}` },
      { label: "HackerRank", icon: "si:hackerrank", meta: `${judgeCount("HackerRank")}` },
      { label: "LeetCode", icon: "si:leetcode", meta: `${judgeCount("LeetCode")}` },
    ],
  });

  return (
    <>
      <Navbar current="inicio" />
      <main id="top">
        {/* HERO product: arriba el nombre a la izquierda y la entrada con los botones a la derecha;
            abajo, a todo lo ancho, el carrusel con las fotos de las notas del boletín */}
        <section className="hero hero--product hero--club" data-enter aria-labelledby="hero-h">
          <div className="wrap">
            <div className="hero-text hero__in">
              <div className="hero__head">
                <div>
                  {/* el nombre en los colores del logo: Club en rojo, Algoritmia en amarillo, BUAP en azul */}
                  <h1 id="hero-h">
                    <span className="brand-red">Club</span> de{" "}
                    <span className="brand-yellow">Algoritmia</span> de la{" "}
                    <span className="brand-blue">BUAP</span>
                  </h1>
                  <p className="hero__lead">
                    Entrenamos para el ICPC en la Facultad de Ciencias de la Computación: clases en
                    C++, un problemset de {problems.length} problemas y concursos contra otras
                    universidades.
                  </p>
                </div>
                <div className="btn-row">
                  <a
                    className="btn btn--primary btn--discord"
                    href={DISCORD_URL}
                    rel="noopener noreferrer"
                  >
                    <DiscordIcon />
                    Únete al Discord
                  </a>
                  <a
                    className="btn btn--primary btn--whatsapp"
                    href={WHATSAPP_URL}
                    rel="noopener noreferrer"
                  >
                    <WhatsAppIcon />
                    Únete al WhatsApp
                  </a>
                  <a className="btn btn--secondary" href="/recursos#problemset">
                    Ver problemas
                  </a>
                </div>
              </div>
              <HeroCarousel slides={heroSlides} className="hero__stage" />
            </div>
          </div>
        </section>

        {/* APP-FRAME: el problemset (window) junto al enunciado abierto (doc) */}
        <section className="section" id="problemset" aria-labelledby="problemset-h">
          <div className="wrap">
            <div className="grid">
              <h2 id="problemset-h" className="span-5">
                El problemset del club, semana por semana
              </h2>
              <div className="span-6 start-7 stack-4">
                <p>
                  Cada tema trae sus problemas en Codeforces, omegaUp, CSES y otros jueces. Lees el
                  enunciado, piensas el caso borde y envías tu solución.
                </p>
                <p>
                  <a className="link" href="/recursos#problemset">
                    Abrir el problemset completo
                  </a>
                </p>
              </div>
            </div>
            <div
              className="ui app fill"
              role="img"
              aria-label="Ventana del problemset: los problemas de las semanas 1 y 2 con su juez y su estado, junto al enunciado de Watermelon con las notas del club al margen"
              data-ui-pause-host=""
            >
              <div
                className="app__pane app__pane--list"
                dangerouslySetInnerHTML={{ __html: problemsetWindow(listRows, listSide) }}
              />
              <div
                className="app__pane app__pane--open"
                data-ui-loop=""
                data-phone-loop=""
                dangerouslySetInnerHTML={{ __html: WATERMELON_DOC }}
              />
            </div>
          </div>
        </section>

        {/* MOMENT word-highlight: una sola declaración, palabra por palabra */}
        <section
          className="section statement"
          id="icpc"
          data-moment="word-highlight"
          aria-label="El ICPC"
        >
          <div className="wrap">
            {/* la frase arriba a la izquierda y, abajo a la derecha, una solución que se termina de escribir */}
            <div className="grid fill icpc__grid">
              <div className="span-7 icpc__text">
                {/* las dos frases en un solo párrafo: el momento ilumina uno por página */}
                <p className="mo-wh__text">
                  <span className="icpc__frase">
                    El ICPC se compite en equipos de tres, con una sola computadora y cinco horas de
                    reloj. Todo lo que hace el club apunta a ese concurso: las clases, el problemset
                    y los <strong>interclubes</strong>.
                  </span>{" "}
                  <span className="icpc__frase">
                    Cuando te preparas para los problemas de ICPC, te preparas también para los
                    problemas de las <strong>entrevistas técnicas</strong>.{" "}
                    <small className="icpc__nota">
                      (Incluso los de las entrevistas son más sencillos.)
                    </small>
                  </span>
                </p>
              </div>
              <div className="span-5 start-8 icpc__code">
                <CodeTyping />
              </div>
            </div>
          </div>
        </section>

        {/* FEATURES-2x2: las cuatro tarjetas juntas, a la distancia del grid entre filas */}
        <section className="section" id="club" aria-labelledby="club-h">
          <div className="wrap">
            <div className="group">
              <div className="section-head">
                <h2 id="club-h">
                  Lo que te da el club.{" "}
                  <span className="muted">Concursos, temario, jueces y empresas.</span>
                </h2>
              </div>
              <div className="grid">
                <article className="card card--row card--open span-6">
                  <h3>Concursos de programación</h3>
                  <p>
                    ICPC, Code Rush, el Concurso ANIEI e interclubes, presenciales y en línea. Las
                    convocatorias salen en Discord.
                  </p>
                  <div className="panel">
                    <div className="stage stage--fade-b">
                      <div
                        className="at-rise fit"
                        style={css({
                          "--fit-max": "380px",
                          "--ax": "32px",
                          "--ay": "calc(100% - 180px)",
                          "--ay-sm": "24px",
                        })}
                        data-ui-loop=""
                        data-phone-loop=""
                        dangerouslySetInnerHTML={{ __html: CONTEST_NOTIFY }}
                      />
                    </div>
                  </div>
                </article>
                <article className="card card--row card--open span-6">
                  <h3>Temario del club</h3>
                  <p>
                    Estructuras de datos y algoritmos, la base de las entrevistas técnicas en
                    empresas de tecnología.
                  </p>
                  <div className="panel">
                    <div className="stage stage--fade-b">
                      <div
                        className="at-rise fit"
                        style={css({
                          "--fit-max": "340px",
                          "--ax": "max(24px, 50% - 170px)",
                          "--ay": "40px",
                          "--ay-sm": "24px",
                        })}
                        data-ui-loop=""
                        data-phone-loop=""
                        dangerouslySetInnerHTML={{
                          __html: syllabusChecklist(
                            [
                              "Documentación y vectores",
                              "Stack",
                              "Queue y priority queue",
                              "Mapas y set",
                              "Dos punteros",
                            ],
                            2,
                          ),
                        }}
                      />
                    </div>
                  </div>
                </article>
              </div>
            </div>
            <div className="grid">
              <article className="card card--row card--open span-6">
                <h3>{judges.size} jueces en un problemset</h3>
                <p>
                  {judgeCount("Codeforces")} problemas vienen de Codeforces y{" "}
                  {judgeCount("omegaUp")} de omegaUp; el resto, de CSES, HackerRank, LeetCode, Aizu
                  y SPOJ.
                </p>
                <div className="panel">
                  <div className="dg" data-diagram={judgesDiagram} data-dg-phone="loop" />
                </div>
              </article>
              <article className="card card--row card--open span-6">
                <h3>Visitas del club a empresas</h3>
                <p>
                  En noviembre, colaboradores del club visitaron las oficinas de Google México por
                  invitación de ingenieros de Google.
                </p>
                <div className="panel">
                  <img
                    className="frame__img"
                    src="/images/boletin/visita-google-mexico-2026-equipo.webp"
                    alt="Integrantes de CABUAP frente al logo de Google en las oficinas de Google México"
                    style={css({ objectPosition: "50% 38%" })}
                    width={720}
                    height={1280}
                    loading="lazy"
                    data-source="client"
                    data-subject="Visita a Google México, noviembre de 2026"
                  />
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* SPLIT-TEXT-LEFT con el único marco [data-visual]: el efecto grain-gradient bajo el código */}
        <section className="section" id="envios" aria-labelledby="envios-h">
          <div className="wrap">
            <div className="grid fill">
              <div className="span-5 stack-5">
                <h2 id="envios-h">Tu primer Accepted en el club</h2>
                <p className="t-lead">
                  Escribes la solución en C++ (o en C, Python o Java), la envías a uno de los{" "}
                  {judges.size} jueces y lees el veredicto. La Semana 1 empieza con A+B y un video
                  que muestra cada paso del envío.
                </p>
                {SUBMIT_VIDEO && (
                  <p>
                    <a className="link" href={SUBMIT_VIDEO.url} rel="noopener noreferrer">
                      Ver cómo se envía un problema
                    </a>
                  </p>
                )}
              </div>
              <div
                className="frame frame--fill span-6 start-7"
                data-visual=""
                data-fx="grain-gradient"
                data-fx-seed="30499"
              >
                <div className="stage stage--fade-b">
                  <div
                    className="at-rise to-edge"
                    style={css({
                      "--w": "420px",
                      "--ay": "max(56px, calc(100% - 460px))",
                      "--ay-sm": "40px",
                    })}
                    data-ui-loop=""
                    data-phone-loop=""
                    dangerouslySetInnerHTML={{ __html: WATERMELON_CODE }}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ: cada respuesta abierta, sin acordeón */}
        <section className="section" id="faq" aria-labelledby="faq-h">
          <div className="wrap">
            <div className="grid">
              <div className="span-5 stack-4 faq__side">
                <h2 id="faq-h">Preguntas sobre el club</h2>
                <p>
                  <a className="link" href={DISCORD_URL} rel="noopener noreferrer">
                    Otra duda: escríbenos en Discord
                  </a>
                </p>
                {/* una de las preguntas, como se resuelve en el Discord (fragmento chat del kit) */}
                <div className="panel faq__chat">
                  <div className="stage stage--fade-b">
                    <div
                      className="at-rise fit"
                      style={css({
                        "--fit-max": "400px",
                        "--ax": "max(24px, 50% - 200px)",
                        "--ay": "40px",
                        "--ay-sm": "24px",
                      })}
                      data-ui-loop=""
                      dangerouslySetInnerHTML={{ __html: FAQ_CHAT }}
                    />
                  </div>
                </div>
              </div>
              <div className="faq span-6 start-7">
                <div className="faq__item">
                  <h3>¿El club pide saber programar?</h3>
                  <p>No. La Semana 1 empieza con A+B y la Clase 2 es una introducción a C++.</p>
                </div>
                <div className="faq__item">
                  <h3>¿El club es solo para la FCC?</h3>
                  <p>No. Está abierto a estudiantes de la BUAP de cualquier semestre y facultad.</p>
                </div>
                <div className="faq__item">
                  <h3>¿Qué lenguaje usa el club?</h3>
                  <p>
                    Las clases son en C++. En los jueces también puedes enviar en C, Python o Java.
                  </p>
                </div>
                <div className="faq__item">
                  <h3>¿Cuándo hay clases del club?</h3>
                  <p>
                    El próximo periodo está por confirmar. Lo anunciamos en Discord y en Instagram.
                  </p>
                </div>
                <div className="faq__item">
                  <h3>¿Dónde se reúne el club?</h3>
                  <p>
                    En el edificio CCO4 de la Facultad de Ciencias de la Computación, en Ciudad
                    Universitaria.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SURFACE-PAIRS + PEEK-LIST: las notas del boletín junto a la foto de la fila activa */}
        <section className="section ground-surface" id="boletin" aria-labelledby="boletin-h">
          <div className="wrap">
            <div className="section-head section-head--row">
              <div>
                <h2 id="boletin-h">
                  Boletín del club. <span className="muted">Resultados, visitas y concursos.</span>
                </h2>
              </div>
              <a className="link" href="/boletin">
                Leer todas las notas
              </a>
            </div>
            <div className="grid grid--top fill" data-peek="">
              <ul className="rows span-5">
                {posts.map((post) => (
                  <li data-peek-to={post.slug} key={post.slug}>
                    <a className="rows__name" href={`/boletin/${post.slug}`}>
                      {post.title}
                    </a>
                    <p>{post.tags.join(", ")}</p>
                    <span className="rows__value">{shortDate(post.date)}</span>
                  </li>
                ))}
              </ul>
              <div className="frame frame--photo frame--fill span-6 start-7">
                {posts.map((post, i) =>
                  post.thumbnail ? (
                    <img
                      className={
                        isNarrowPhoto(post.thumbnail)
                          ? "frame__img frame__img--whole"
                          : "frame__img"
                      }
                      data-peek-for={post.slug}
                      src={post.thumbnail}
                      alt={post.title}
                      hidden={i > 0}
                      loading="lazy"
                      {...sizeAttrs(post.thumbnail)}
                      key={post.slug}
                      data-source="client"
                      data-subject={post.title}
                    />
                  ) : null,
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
