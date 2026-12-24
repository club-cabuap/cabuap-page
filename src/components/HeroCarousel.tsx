"use client";

import { useEffect, useState, type CSSProperties } from "react";

/*
 * La foto del inicio como carrusel: una foto por nota del boletín, de la más reciente a la más
 * antigua, con su tarjeta (etiqueta, fecha y título) enlazada a la nota. La foto activa va al
 * centro y la anterior y la siguiente asoman a los lados, chicas y borrosas; cada 6 s todas
 * rotan a la izquierda; se detiene con el puntero o el foco encima y con el botón de pausa, y con «reducir
 * movimiento» no avanza solo (los puntos siguen funcionando).
 */

export type HeroSlide = {
  img: { src: string; srcSet?: string; sizes?: string; width?: number; height?: number };
  alt: string;
  pos: string;
  href: string;
  label: string;
  date: string;
  title: string;
};

const INTERVAL_MS = 6000;

export function HeroCarousel({
  slides,
  className = "hero__media span-6 start-7",
}: {
  slides: HeroSlide[];
  /* el marco que ocupa en el héroe (por defecto, la columna derecha de un hero--split) */
  className?: string;
}) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hold, setHold] = useState(false);
  const [auto, setAuto] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- «reducir movimiento» solo se conoce en el navegador; el HTML estático sale quieto
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) setAuto(true);
  }, []);

  const running = auto && !paused && !hold && slides.length > 1;

  /* la foto activa anterior: se actualiza durante el render, en el mismo paso en que cambia la
     activa (https://react.dev/learn/you-might-not-need-an-effect#adjusting-some-state-when-a-prop-changes) */
  const [move, setMove] = useState({ from: current, to: current });
  if (move.to !== current) setMove({ from: move.to, to: current });

  /* posición de cada foto respecto a la activa: 0 al centro, 1 a la derecha, n-1 a la izquierda.
     La que pasa de la izquierda a la derecha (da la vuelta) entra por la derecha con un fundido
     en vez de cruzar por detrás de la del centro. */
  const n = slides.length;
  const wrapped = new Set<number>();
  slides.forEach((_, k) => {
    const before = (k - move.from + n) % n;
    const now = (k - current + n) % n;
    if (before === n - 1 && now !== 0 && now !== n - 1 && n > 2) wrapped.add(k);
  });
  const place = (k: number) => {
    const rel = (k - current + n) % n;
    const pos = rel === 0 ? "is-on" : rel === 1 ? "is-next" : rel === n - 1 ? "is-prev" : "is-off";
    return wrapped.has(k) ? `${pos} is-wrap` : pos;
  };

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setCurrent((n) => (n + 1) % slides.length), INTERVAL_MS);
    return () => clearTimeout(t);
  }, [current, running, slides.length]);

  if (slides.length === 0) return null;
  const s = slides[current];

  return (
    <div
      className={`${className} hero-carousel${running ? " is-running" : ""}`}
      role="group"
      aria-roledescription="carrusel"
      aria-label="Fotos de las notas del boletín"
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHold(false);
      }}
    >
      {slides.map((slide, k) => (
        <img
          key={slide.img.src}
          {...slide.img}
          className={place(k)}
          alt={k === current ? slide.alt : ""}
          aria-hidden={k === current ? undefined : true}
          style={{ "--ly-pos": slide.pos } as CSSProperties}
          fetchPriority={k === 0 ? "high" : undefined}
          loading={k === 0 ? undefined : "lazy"}
          data-source="client"
          data-subject={slide.title}
        />
      ))}

      <a className="ly-float hero-carousel__card" href={s.href} key={`card-${current}`}>
        <span className="ly-float__row">
          <span className="ly-live">{s.label}</span>
          <span>{s.date}</span>
        </span>
        <span className="ly-float__title">{s.title}</span>
      </a>

      {slides.length > 1 && (
        <div className="hero-carousel__controls">
          {slides.map((slide, k) => (
            <button
              type="button"
              key={slide.href}
              className="hero-carousel__dot"
              aria-label={`Foto ${k + 1} de ${slides.length}: ${slide.title}`}
              aria-current={k === current ? "true" : undefined}
              onClick={() => setCurrent(k)}
            >
              <span key={k === current ? `on-${current}` : "off"} />
            </button>
          ))}
          {auto && (
            <button
              type="button"
              className="hero-carousel__pause"
              aria-pressed={paused}
              aria-label={paused ? "Reanudar el carrusel" : "Pausar el carrusel"}
              onClick={() => setPaused((p) => !p)}
            >
              {paused ? (
                <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
                  <path d="M5 3.5v9l7-4.5-7-4.5Z" fill="currentColor" />
                </svg>
              ) : (
                <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
                  <path d="M5 3.5h2v9H5zM9 3.5h2v9H9z" fill="currentColor" />
                </svg>
              )}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
