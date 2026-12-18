export interface SocialLink {
  name: "Facebook" | "Instagram" | "Discord" | "YouTube" | "WhatsApp" | "GitHub";
  href: string;
  handle: string;
  /** Marca si el enlace aún está pendiente de colocarse */
  pending?: boolean;
}

/**
 * La dirección pública del sitio, sin "/" al final. Se toma de NEXT_PUBLIC_SITE_URL al compilar (en
 * el hosting debe apuntar al dominio real): la usan las vistas previas al compartir, el sitemap y
 * robots.txt. Sin ella, todo apunta a localhost.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(
  /\/+$/,
  "",
);

/** La acción principal del sitio: entrar al servidor de Discord del club. */
export const DISCORD_URL = "https://discord.gg/6CqnkJkjnA";

/** El grupo de WhatsApp del club; va junto al botón de Discord. */
export const WHATSAPP_URL = "https://chat.whatsapp.com/JJJSoFFZFSx2GtAD5cirRz";

export const SITE_CONFIG = {
  shortName: "CABUAP",
  fullName: "Club de Algoritmia BUAP",
  tagline:
    "Asociación estudiantil de la FCC centrada en el aprendizaje y especialización de técnicas y algoritmos para la programación competitiva.",
  university: "Benemérita Universidad Autónoma de Puebla",
  faculty: "FCC - Facultad de Ciencias de la Computación BUAP",
  address:
    "Avenida San Claudio y 14 Sur, Colonia San Manuel, Edificio CCO4-211, Ciudad Universitaria, C.P. 72570, Puebla, Puebla. México.",
  classesStatus:
    "Próximo periodo de clases por confirmar — síguenos en redes para el anuncio oficial.",
  socials: [
    {
      name: "Instagram",
      href: "https://www.instagram.com/cabuap.ig/",
      handle: "@cabuap.ig",
    },
    {
      name: "Facebook",
      href: "https://www.facebook.com/profile.php?id=61558223310114",
      handle: "Club de Algoritmia BUAP",
    },
    {
      name: "Discord",
      href: DISCORD_URL,
      handle: "Servidor oficial de Discord",
    },
    {
      name: "YouTube",
      href: "https://www.youtube.com/@CABUAP",
      handle: "@CABUAP",
    },
    {
      name: "GitHub",
      href: "https://github.com/club-cabuap/cabuap-page",
      handle: "club-cabuap",
    },
    {
      name: "WhatsApp",
      href: WHATSAPP_URL,
      handle: "Grupo de WhatsApp del club",
    },
  ] satisfies SocialLink[],
  navLinks: [
    { label: "Inicio", href: "/" },
    { label: "Boletín", href: "/boletin" },
    { label: "Recursos", href: "/recursos" },
    { label: "Eventos", href: "/eventos" },
  ],
} as const;
