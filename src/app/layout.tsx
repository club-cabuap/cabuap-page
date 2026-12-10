import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: {
    default: `${SITE_CONFIG.shortName} | ${SITE_CONFIG.fullName}`,
    template: `%s | ${SITE_CONFIG.shortName}`,
  },
  description: SITE_CONFIG.tagline,
  icons: {
    icon: "/images/branding/logo-cabuap-sin-fondo.png",
    apple: "/images/branding/logo-cabuap-con-fondo.jpeg",
  },
  keywords: [
    "CABUAP",
    "Club de Algoritmia BUAP",
    "Programación Competitiva",
    "ICPC México",
    "BUAP",
    "Facultad de Ciencias de la Computación",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="flex min-h-screen flex-col antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
