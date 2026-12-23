import { getLatestBoletinPosts } from "@/lib/boletin";
import { formatBoletinDate } from "@/types/boletin";
import { DiscordIcon } from "@/components/DiscordIcon";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { DISCORD_URL, WHATSAPP_URL } from "@/data/site";
import { ThemeToggle } from "@/components/ThemeToggle";
import { sizeAttrs } from "@/lib/image-size";

export type NavSection = "inicio" | "recursos" | "boletin" | "eventos";

const LINKS: { id: NavSection; label: string; href: string }[] = [
  { id: "recursos", label: "Recursos", href: "/recursos" },
  { id: "boletin", label: "Boletín", href: "/boletin" },
  { id: "eventos", label: "Eventos", href: "/eventos" },
];

const Chevron = () => (
  <svg className="chev" viewBox="0 0 12 12" aria-hidden="true">
    <path
      d="M3 4.5l3 3 3-3"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/*
  nav-cards (sections-library.md): una barra fija y opaca sobre el .wrap. "Boletín" abre un panel con
  las tres notas más recientes, cada una con su foto. Los enlaces son <a> normales: cada página se
  carga completa y el kit arranca en ella.
*/
export function Navbar({ current = "inicio" }: { current?: NavSection }) {
  const posts = getLatestBoletinPosts(3).filter((post) => post.thumbnail);

  return (
    <header className="nav">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">
          Saltar al contenido
        </a>
        <a className="nav__logo" href="/">
          {/* el logo a color en modo claro y el amarillo en modo noche (archivos del club, sin redibujar) */}
          <img
            className="nav__brand nav__brand--light"
            src="/images/branding/logo-cabuap-color-300.webp"
            alt="CABUAP"
            width={300}
            height={89}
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
        <nav className="nav__links" aria-label="Principal">
          {LINKS.map((link) =>
            link.id === "boletin" && posts.length > 0 ? (
              <div className="nav__item" key={link.id}>
                <a
                  className="nav__link"
                  href={link.href}
                  aria-current={current === link.id ? "page" : undefined}
                >
                  {link.label} <Chevron />
                </a>
                <div className="nav__menu">
                  <div className="wrap grid">
                    {posts.map((post) => (
                      <a
                        className="menu-card span-4"
                        href={`/boletin/${post.slug}`}
                        key={post.slug}
                      >
                        <div className="panel">
                          <img
                            className="frame__img"
                            src={post.thumbnail}
                            alt=""
                            loading="lazy"
                            {...sizeAttrs(post.thumbnail ?? "")}
                            data-source="client"
                            data-subject={post.title}
                          />
                        </div>
                        <span className="t-card">{post.title}</span>
                        <span className="t-small muted">{formatBoletinDate(post.date)}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="nav__item" key={link.id}>
                <a
                  className="nav__link"
                  href={link.href}
                  aria-current={current === link.id ? "page" : undefined}
                >
                  {link.label}
                </a>
              </div>
            ),
          )}
        </nav>
        {/* los dos accesos van discretos (con borde, el logo en su color): los botones llenos de
            Discord y WhatsApp son la acción del héroe y del cierre, y no se repiten en la misma pantalla */}
        <div className="nav__actions">
          <ThemeToggle />
          <a
            className="btn nav__cta nav__cta--discord"
            href={DISCORD_URL}
            rel="noopener noreferrer"
            aria-label="Únete al Discord"
          >
            <DiscordIcon />
            Discord
          </a>
          <a
            className="btn nav__cta nav__cta--whatsapp"
            href={WHATSAPP_URL}
            rel="noopener noreferrer"
            aria-label="Únete al WhatsApp"
          >
            <WhatsAppIcon />
            WhatsApp
          </a>
        </div>
        <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menú">
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path
              d="M2 5h14M2 13h14"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>
    </header>
  );
}
