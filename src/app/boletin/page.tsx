import type { Metadata } from "next";
import "../globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Suspense } from "react";
import { Newspaper } from "lucide-react";
import { BoletinFeed } from "@/components/BoletinFeed";
import { getAllBoletinSummaries } from "@/lib/boletin";

export const metadata: Metadata = {
  title: "Boletín CABUAP",
  description:
    "Anuncios de internships, participaciones destacadas en competencias, encuentros y noticias del Club de Algoritmia BUAP.",
};

export default function BoletinPage() {
  const posts = getAllBoletinSummaries();

  return (
    <>
      <Navbar current="boletin" />
      <main id="top" className="pt-[72px]">
    <div>
      {/* Encabezado editorial */}
      <section className="border-b border-slate-200 bg-[#0B1B3B] text-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-[#F5A623]">
            <Newspaper className="h-3.5 w-3.5" />
            Comunicación del club
          </div>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Boletín CABUAP
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Anuncios de internships, participaciones destacadas en competencias,
            encuentros y noticias relevantes del Club de Algoritmia BUAP.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
        <Suspense
          fallback={
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-sm text-slate-500">
              Cargando publicaciones...
            </div>
          }
        >
          <BoletinFeed posts={posts} />
        </Suspense>
      </section>
    </div>
      </main>
      <Footer />
    </>
  );
}
