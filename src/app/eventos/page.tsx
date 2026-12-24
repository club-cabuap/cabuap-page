import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { EventActions } from "@/components/EventActions";
import { getAllEvents } from "@/lib/eventos";
import { getAllBoletinSummaries } from "@/lib/boletin";
import { monthCalendar } from "@/lib/fragments";
import { sizeAttrs } from "@/lib/image-size";
import { DiscordIcon } from "@/components/DiscordIcon";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { DISCORD_URL, WHATSAPP_URL } from "@/data/site";
import { formatEventDateRangeEs, toEventIsoRange, type ClubEvent } from "@/types/eventos";

export const metadata: Metadata = {
  title: "Eventos",
  description:
    "Concursos, sesiones y talleres de CABUAP, con enlace a Google Calendar y archivo .ics para cada evento.",
};

const css = (vars: Record<string, string>) => vars as CSSProperties;

const MONTHS = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
/** "2026-12-04" -> "4 dic 2026" */
const shortDate = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
};

/* El lugar se muestra con calle y barrio, sin número ni código postal; Google Calendar y el .ics
   reciben la dirección completa. */
const placeName = (location: string) => location.split("—")[0].trim();
const placeShort = (location: string) =>
  location
    .replace(/\s*No\.\s*\d+[A-Za-z]?/g, "")
    .replace(/,?\s*C\.P\.\s*\d{5}/g, "")
    .replace(/\s*—\s*/, ", ")
    .replace(/,\s*Pue\.?$/, "")
    .trim();

const timeRange = (ev: ClubEvent) =>
  ev.endTime ? `${ev.startTime} a ${ev.endTime}` : ev.startTime;

/* La descripción admite párrafos (línea en blanco) y viñetas («•» al inicio de línea). */
function Description({ text }: { text: string }) {
  return (
    <>
      {text.split(/\n\s*\n/).map((block, i) => {
        const lines = block
          .split("\n")
          .map((l) => l.trim())
          .filter(Boolean);
        const intro = lines.filter((l) => !l.startsWith("•"));
        const bullets = lines.filter((l) => l.startsWith("•")).map((l) => l.replace(/^•\s*/, ""));
        return (
          <div className="stack-2" key={i}>
            {intro.map((l, j) => (
              <p key={j}>{l}</p>
            ))}
            {bullets.length > 0 && (
              <ul className="event__rules">
                {bullets.map((b, j) => (
                  <li key={j}>– {b}</li>
                ))}
              </ul>
            )}
          </div>
        );
      })}
    </>
  );
}

/* el título, la entrada y los botones del héroe (en el recuadro sobre la foto, o solos si el último
   evento no tiene foto) */
function HeroText({ latest }: { latest?: ClubEvent }) {
  return (
    <>
      <h1 id="hero-h">Eventos del club</h1>
      <p className="hero__lead">
        Concursos, sesiones y talleres de CABUAP. Cada evento se guarda en Google Calendar o se
        descarga como archivo .ics para Apple Calendar u Outlook.
      </p>
      <div className="btn-row">
        <a className="btn btn--primary btn--discord" href={DISCORD_URL} rel="noopener noreferrer">
          <DiscordIcon />
          Únete al Discord
        </a>
        <a className="btn btn--primary btn--whatsapp" href={WHATSAPP_URL} rel="noopener noreferrer">
          <WhatsAppIcon />
          Únete al WhatsApp
        </a>
        {latest && (
          <a className="btn btn--secondary" href={`#${latest.id}`}>
            Ver el último evento
          </a>
        )}
      </div>
    </>
  );
}

/* la hora del build: la página es estática, así que se toma una vez al compilar y no en cada render
   (EventActions la vuelve a calcular en el navegador) */
const BUILT_AT = Date.now();

export default function EventosPage() {
  const events = getAllEvents();
  const notes = getAllBoletinSummaries();
  const latest = events[0];

  return (
    <>
      <Navbar current="eventos" />
      <main id="top">
        {/* HERO film: la foto del último evento llena la primera pantalla; el título, la entrada y
            los botones van en un recuadro sólido abajo a la izquierda y el enlace al evento, abajo a
            la derecha. Nada se pone encima de la foto para que se lea el texto (sin velos). */}
        <section
          className={`hero ${latest?.thumbnail ? "hero--film" : "hero--statement"} ev-hero`}
          data-enter
          aria-labelledby="hero-h"
        >
          <div className="wrap">
            <div className="hero-text hero__in">
              {latest?.thumbnail ? (
                <div className="hero__media hero__fill">
                  <img
                    src={latest.thumbnail}
                    alt={`Participantes del ${latest.title}`}
                    style={css({ "--ly-pos": "50% 30%", "--ly-pos-phone": "30% 40%" })}
                    {...sizeAttrs(latest.thumbnail)}
                    fetchPriority="high"
                    data-source="client"
                    data-subject={latest.title}
                  />
                  <div className="hero__over">
                    <div>
                      <HeroText latest={latest} />
                    </div>
                    <a className="ly-play" href={`#${latest.id}`}>
                      <span className="ly-play__disc" aria-hidden="true">
                        <svg viewBox="0 0 18 18">
                          <path
                            d="M5 1.5v2M13 1.5v2M2.5 6.5h13M3.5 3.5h11a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1v-10a1 1 0 0 1 1-1Z"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                          />
                        </svg>
                      </span>
                      <span className="ly-play__label">
                        {latest.title}
                        <small>
                          {shortDate(latest.date)} · {placeName(latest.location)}
                        </small>
                      </span>
                    </a>
                  </div>
                </div>
              ) : (
                <div>
                  <HeroText latest={latest} />
                </div>
              )}
            </div>
          </div>
        </section>

        {events.length === 0 && (
          <section className="section" id="sin-eventos" aria-labelledby="sin-eventos-h">
            <div className="wrap stack-4">
              <h2 id="sin-eventos-h">No hay eventos del club programados</h2>
              <p>Las convocatorias salen primero en Discord y en el boletín.</p>
              <p>
                <a className="link" href="/boletin">
                  Leer el boletín del club
                </a>
              </p>
            </div>
          </section>
        )}

        {events.map((ev) => {
          const [y, m, d] = ev.date.split("-").map(Number);
          const endDay =
            ev.endDate && ev.endDate.slice(0, 7) === ev.date.slice(0, 7)
              ? Number(ev.endDate.slice(8))
              : d;
          const sameMonth = notes.filter((n) => n.date.slice(0, 7) === ev.date.slice(0, 7));
          const note = notes.find((n) => n.date === ev.date);
          const rows = [
            { day: d, title: ev.title, sub: `${placeName(ev.location)} · ${timeRange(ev)}` },
            ...sameMonth.map((n) => ({
              day: Number(n.date.slice(8)),
              title: n.title,
              sub: n.tags.join(", "),
            })),
          ];
          const pastAtBuild = BUILT_AT > new Date(toEventIsoRange(ev).endIso).getTime();

          return (
            <section
              className="section event"
              id={ev.id}
              aria-labelledby={`${ev.id}-h`}
              style={css({ "--hm": "2" })}
              key={ev.id}
            >
              <div className="wrap">
                <div className="grid">
                  <div className="span-5 stack-5">
                    {/* el tipo y la modalidad van con la fecha y el lugar, no como etiqueta sobre el título */}
                    <div className="stack-3">
                      <h2 id={`${ev.id}-h`}>{ev.title}</h2>
                      <p>
                        {formatEventDateRangeEs(ev.date, ev.endDate)}, {timeRange(ev)} (hora de
                        Puebla). {placeShort(ev.location)}.{" "}
                        <span className="muted">
                          {ev.types.join(" · ")} · {ev.modality}.
                        </span>
                      </p>
                    </div>
                    <Description text={ev.description} />
                    <EventActions
                      event={ev}
                      pastAtBuild={pastAtBuild}
                      note={note ? { slug: note.slug, title: note.title } : undefined}
                    />
                  </div>
                  <div className="panel span-6 start-7">
                    <div className="stage">
                      <div
                        className="at-rise fit"
                        style={css({
                          "--fit-max": "440px",
                          "--ax": "max(24px, 50% - 220px)",
                          "--ay": "48px",
                          "--ay-sm": "24px",
                        })}
                        data-ui-loop=""
                        dangerouslySetInnerHTML={{
                          __html: monthCalendar({
                            year: y,
                            month: m,
                            start: d,
                            end: endDay,
                            mark: d,
                            rows,
                          }),
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </main>
      <Footer />
    </>
  );
}
