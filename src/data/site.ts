export interface SocialLink {
  name: "Facebook" | "Instagram" | "Discord" | "YouTube" | "WhatsApp" | "GitHub";
  href: string;
  handle: string;
  /** Marca si el enlace aún está pendiente de colocarse */
  pending?: boolean;
}

export const SITE_CONFIG = {
  shortName: "CABUAP",
  fullName: "Club de Algoritmia BUAP",
  tagline: "Programación competitiva, algoritmos y estructuras de datos en la BUAP.",
  university: "Benemérita Universidad Autónoma de Puebla",
  faculty: "Facultad de Ciencias de la Computación",
  address: "Av. San Claudio y 14 Sur, Ciudad Universitaria, C.P. 72570, Puebla, Pue., México",
  classesStatus: "Próximo periodo de clases por confirmar — síguenos en redes para el anuncio oficial.",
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
      name: "Discord",
      href: "#discord-pendiente",
      handle: "Servidor oficial (enlace por agregar)",
      pending: true,
    },
    {
      name: "WhatsApp",
      href: "#whatsapp-pendiente",
      handle: "Comunidad (enlace por agregar)",
      pending: true,
    },
  ] satisfies SocialLink[],
  navLinks: [
    { label: "Inicio", href: "/" },
    { label: "Boletín", href: "/boletin" },
    { label: "Recursos", href: "/recursos" },
    { label: "Eventos", href: "/eventos" },
  ],
} as const;
