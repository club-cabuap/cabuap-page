import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/site";

/*
  /robots.txt: les dice a los buscadores qué pueden recorrer y dónde está el sitemap. Hoy todo el
  sitio es público. Cuando existan rutas privadas (perfil, panel de administración), se agregan en
  disallow; ojo: esto solo es una petición a los buscadores, no protege nada.
*/
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
