import { DISCORD_URL, SITE_CONFIG } from "@/data/site";
import { getLatestBoletinPosts } from "@/lib/boletin";

const Arrow = () => (
  <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
    <path className="m-arrow__stem" d="M1 6h8" />
    <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
  </svg>
);

/*
  footer.closing (layout-v4.md): el cierre y el pie en una sola pantalla (dos en teléfono, .g2m). Fila 1, close-type: el h2,
  una línea y el botón grande con la acción principal, palabra por palabra. Fila 2, footer-columns:
  el club en una línea, las columnas en el orden de la barra y la fila legal.
*/
export function Footer() {
  const [latest] = getLatestBoletinPosts(1);
  /* ícono de cada red; YouTube es apaisado y GitHub es negro (se invierte en modo noche) */
  const SOCIAL_ICON: Record<string, { src: string; h?: number; cls?: string }> = {
    Instagram: { src: "/assets/icons/instagram.svg" },
    Facebook: { src: "/assets/icons/facebook.svg" },
    YouTube: { src: "/assets/icons/youtube.svg", h: 17, cls: "ic-land" },
    GitHub: { src: "/assets/icons/github.svg", cls: "ic-ink" },
    WhatsApp: { src: "/assets/icons/whatsapp.svg" },
  };
  const socials = SITE_CONFIG.socials.filter(
    (s) => !("pending" in s && s.pending) && s.name !== "Discord",
  );

  return (
    <footer className="footer closing" id="contact" aria-labelledby="close-h">
      <div className="wrap">
        <div className="closing__cta close--type">
          <div className="section-head">
            <h2 id="close-h">Entra al Discord del club</h2>
            <p>Ahí anunciamos las clases, las convocatorias y los equipos de cada concurso.</p>
          </div>
          <a
            className="btn btn--primary btn--xl btn--wide"
            href={DISCORD_URL}
            rel="noopener noreferrer"
          >
            Únete al Discord
            <Arrow />
          </a>
        </div>
        <div className="closing__links">
          <div className="grid">
            <div className="span-4 stack-4">
              <a className="nav__logo" href="/">
                {/* el logo a color en modo claro y el amarillo en modo noche (archivos del club, sin redibujar) */}
                <img
                  className="nav__brand nav__brand--light"
                  src="/images/branding/logo-cabuap-color-300.webp"
                  alt="CABUAP"
                  width={300}
                  height={89}
                  loading="lazy"
                />
                <img
                  className="nav__brand nav__brand--dark"
                  src="/images/branding/logo-cabuap-amarillo-300.webp"
                  alt="CABUAP"
                  width={300}
                  height={89}
                  loading="lazy"
                />
              </a>
              <p className="footer__lede">Programación competitiva en la FCC-BUAP.</p>
              <p className="t-small muted">Edificio CCO4, Ciudad Universitaria, Puebla</p>
            </div>
            <div className="span-2 footer__col">
              <h3>Recursos</h3>
              <ul>
                <li>
                  <a href="/recursos#problemset">Problemset</a>
                </li>
                <li>
                  <a href="/recursos#clases">Clases grabadas</a>
                </li>
                <li>
                  <a href="/recursos#diapositivas">Diapositivas</a>
                </li>
                <li>
                  <a href="/recursos#bibliografia">Bibliografía</a>
                </li>
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>Boletín</h3>
              <ul>
                <li>
                  <a href="/boletin">Todas las notas</a>
                </li>
                {latest && (
                  <li>
                    <a href={`/boletin/${latest.slug}`}>Nota más reciente</a>
                  </li>
                )}
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>Eventos</h3>
              <ul>
                <li>
                  <a href="/eventos">Calendario</a>
                </li>
                <li>
                  <a href="/recursos#competencias">Concursos</a>
                </li>
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>Comunidad</h3>
              {/* el ícono real de cada red (archivos de Simple Icons en /assets/icons), con su nombre para lectores de pantalla */}
              <ul className="footer__socials">
                {socials.map((s) => {
                  const icon = SOCIAL_ICON[s.name];
                  return (
                    <li key={s.name}>
                      <a
                        className="footer__social"
                        href={s.href}
                        rel="noopener noreferrer"
                        aria-label={s.name}
                        title={s.name}
                      >
                        {icon ? (
                          <img
                            className={`ic ic-24 ${icon.cls ?? ""}`}
                            src={icon.src}
                            alt=""
                            width={24}
                            height={icon.h ?? 24}
                            loading="lazy"
                          />
                        ) : (
                          s.name
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
          <div className="footer__legal">
            <span>
              &copy; {new Date().getFullYear()} {SITE_CONFIG.fullName}
            </span>
            <span>Los logos de jueces, concursos y redes son marcas de sus dueños</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
