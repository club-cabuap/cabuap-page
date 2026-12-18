import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/site";
import { getAllBoletinSummaries } from "@/lib/boletin";

/*
  /sitemap.xml: la lista de páginas del sitio para los buscadores (Google, Bing). Se genera al
  compilar: cada nota nueva del boletín entra sola, con su fecha como última modificación.
*/
export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllBoletinSummaries();
  const latest = posts[0]?.date;

  return [
    { url: `${SITE_URL}/`, lastModified: latest },
    { url: `${SITE_URL}/boletin`, lastModified: latest },
    { url: `${SITE_URL}/recursos` },
    { url: `${SITE_URL}/eventos` },
    ...posts.map((post) => ({
      url: `${SITE_URL}/boletin/${post.slug}`,
      lastModified: post.date,
    })),
  ];
}
