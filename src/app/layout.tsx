import type { Metadata, Viewport } from "next";
import { KitScripts } from "@/components/KitScripts";
import { SITE_CONFIG } from "@/data/site";
import { OFFICIAL_PROBLEMSET } from "@/data/problemset";

/*
  Sistema de diseño: taste-skill 2.5 (copiado en public/assets, sin modificar).
  tipo: software (site-kind software) · un club estudiantil de programación competitiva.
  reparto: héroe split · paleta stone-blueprint (modo claro) con blue-black-cornflower como modo
  noche · tipografía Instrument Sans + DM Mono · radio sharp · nav-cards · footer-columns ·
  close-type · ritmo surface-pairs · botones arrow · fondo iluminado sage · efecto grain-gradient
  en el único marco [data-visual] · momento word-highlight.
*/

const TITLE = "CABUAP: club de programación competitiva de la BUAP";
const DESCRIPTION = `Clases en C++, un problemset de ${OFFICIAL_PROBLEMSET.length} problemas y concursos interclubes para llegar preparados al ICPC desde la Facultad de Ciencias de la Computación.`;

/* El dominio definitivo del sitio aún no existe: se toma de NEXT_PUBLIC_SITE_URL al publicar. */
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: `%s | ${SITE_CONFIG.shortName}`,
  },
  description: DESCRIPTION,
  icons: {
    icon: "/images/branding/icono-192.png",
    apple: "/images/branding/icono-apple-180.jpg",
  },
  openGraph: {
    type: "website",
    title: TITLE,
    description: "Entrenamiento para el ICPC en la FCC-BUAP: clases, problemset y concursos.",
    images: ["/share.jpg"],
  },
  twitter: { card: "summary_large_image" },
  other: {
    "site-kind": "software",
    "page-type": "software",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#dfdedb",
};

/* La paleta: stone-blueprint tal como la imprimió start.mjs (modo claro, el que lee el logo azul
   marino) y blue-black-cornflower, la primera repartida, como modo noche. */
const PALETTE = `
:root {
  --p-bg: #dfdedb; --p-surface: #d3d2ce; --p-ink: #26251e; --p-muted: #5a5850;
  --p-accent: #2456d6; --p-accent-ink: #ffffff; --p-action: #2456d6; --p-action-ink: #ffffff;
  --p-inv-bg: #26251e; --p-inv-surface: #313029; --p-inv-ink: #dfdedb; --p-inv-muted: #9e9d99;
  --p-inv-accent: #dfdedb; --p-inv-accent-ink: #26251e; --p-inv-action: #dfdedb; --p-inv-action-ink: #26251e;
  --font-display: "Instrument Sans", system-ui, sans-serif;
  --font-text: "Instrument Sans", system-ui, sans-serif;
  --font-mono: "DM Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
  --display-weight: 500;
  --display-tracking: -0.028em;
  --display-tracking-xl: -0.036em;
  --display-stretch: 96%;
  --ly-scale: 1.04;
}
html[data-theme="dark"] {
  --p-bg: #0a0d14; --p-surface: #131824; --p-ink: #e9edf3; --p-muted: #8891a1;
  --p-accent: #5ab9fc; --p-accent-ink: #0a0d14; --p-action: #5ab9fc; --p-action-ink: #0a0d14;
  --p-inv-bg: #e9edf3; --p-inv-surface: #d7dbe1; --p-inv-ink: #0a0d14; --p-inv-muted: #54575f;
  --p-inv-accent: #0a0d14; --p-inv-accent-ink: #e9edf3; --p-inv-action: #0a0d14; --p-inv-action-ink: #e9edf3;
}`;

/* Antes del primer pintado: el modo guardado o el del sistema, para que nunca parpadee. */
const THEME_INIT = `(function(){try{var t=localStorage.getItem('cabuap-tema');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}var d=document.documentElement;d.setAttribute('data-theme',t);d.setAttribute('data-tone',t);var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content',t==='dark'?'#0a0d14':'#dfdedb')}catch(e){}})();`;

/* La entrada del héroe (motion.md) y la guarda de los momentos (moments.md), como en starter.html. */
const ENTER = `document.documentElement.classList.add('m-enter');setTimeout(function(){document.documentElement.classList.add('m-enter-done')},700);document.documentElement.classList.add('mo-js');setTimeout(function(){document.documentElement.classList.add('mo-safe')},2500);`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      data-type="software"
      data-radius="sharp"
      data-ground="sage"
      data-buttons="arrow"
      data-motion=""
      data-theme="light"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wdth,wght@75..100,400..700&family=DM+Mono:wght@400;500&display=swap"
        />
        <link rel="stylesheet" href="/assets/system.css" />
        <link rel="stylesheet" href="/assets/ui/cards.css" />
        <link rel="stylesheet" href="/assets/motion/motion.css" />
        <link rel="stylesheet" href="/assets/backgrounds/backgrounds.css" />
        <link rel="stylesheet" href="/assets/layout/layout.css" />
        <link rel="stylesheet" href="/assets/icons/icon.css" />
        <style dangerouslySetInnerHTML={{ __html: PALETTE }} />
        <link rel="stylesheet" href="/assets/ui/base.css" />
        {/* el CSS de cada fragmento que usa el sitio, en el head: sin él se vería sin estilo hasta que ui.js lo enlaza */}
        <link rel="stylesheet" href="/assets/ui/window/fragment.css" />
        <link rel="stylesheet" href="/assets/ui/doc/fragment.css" />
        <link rel="stylesheet" href="/assets/ui/code/fragment.css" />
        <link rel="stylesheet" href="/assets/ui/notify/fragment.css" />
        <link rel="stylesheet" href="/assets/ui/checklist/fragment.css" />
        <link rel="stylesheet" href="/assets/ui/calendar/fragment.css" />
        <link rel="stylesheet" href="/assets/diagrams/diagram.css" />
        <link rel="stylesheet" href="/css/sitio.css" />
        <script dangerouslySetInnerHTML={{ __html: ENTER }} />
        <script src="/assets/backgrounds/backgrounds.js" />
        <link rel="modulepreload" href="/assets/moments/moments.js" />
        <link rel="modulepreload" href="/assets/moments/lib.js" />
        <link rel="modulepreload" href="/assets/moments/word-highlight/moment.js" />
      </head>
      {/* Cada página pinta header.nav, main#top y footer.closing (layout-v4.md, The shell), para
          marcar su enlace con aria-current y cerrar con su propia llamada. */}
      <body>
        {children}
        <KitScripts />
      </body>
    </html>
  );
}
