import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Página no encontrada",
};

/*
  La página 404: se muestra con cualquier dirección que no existe y con notFound() (una nota del
  boletín que no está). Usa el héroe de texto del sitio y lleva a las tres secciones.
*/
export default function NotFound() {
  return (
    <>
      <Navbar />
      <main id="top">
        <section className="hero" data-enter aria-labelledby="nf-h">
          <div className="wrap">
            <div className="hero-text grid hero__grid">
              <div className="hero__text span-7">
                <p className="hero__kicker">
                  <span className="dot" aria-hidden="true" />
                  <code>404 · Wrong Answer on test 1</code>
                </p>
                <h1 id="nf-h">Esta página no existe</h1>
                <p className="hero__lead">
                  La dirección está mal escrita o la página cambió de lugar. Vuelve al inicio o sigue con
                  los recursos, el boletín o los eventos del club.
                </p>
                <div className="btn-row">
                  <a className="btn btn--primary" href="/">
                    Volver al inicio
                  </a>
                  <a className="btn btn--secondary" href="/recursos">
                    Ver los recursos
                  </a>
                  <a className="link" href="/boletin">
                    Boletín
                  </a>
                  <a className="link" href="/eventos">
                    Eventos
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
