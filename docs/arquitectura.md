# Arquitectura del sitio

Cómo está armada la parte informativa del sitio (inicio, boletín, eventos, recursos). Los pasos para
publicar una nota o un evento están en el [README](../README.md); aquí está el porqué de cada pieza.
La plataforma (cuentas, envíos, ranking) todavía no tiene código.

## 1. Todo se genera al compilar

Las 11 rutas son HTML estático: `next build` lee el contenido, arma cada página y el hosting solo
sirve archivos. No hay servidor ni base de datos en la parte informativa.

- **Ventaja**: es barato de hospedar, rápido y casi no tiene puntos de falla.
- **Consecuencia**: cualquier cambio de contenido (una nota, un evento, un problema) llega al sitio
  con un nuevo build. El flujo es commit → push → el hosting compila y publica.

| Ruta                                     | Cómo se genera                                         |
| ---------------------------------------- | ------------------------------------------------------ |
| `/`, `/boletin`, `/eventos`, `/recursos` | Estática                                               |
| `/boletin/[slug]`                        | Estática, una página por nota (`generateStaticParams`) |
| `/sitemap.xml`, `/robots.txt`            | Estáticas (`src/app/sitemap.ts`, `src/app/robots.ts`)  |
| Cualquier otra URL                       | `src/app/not-found.tsx` (404, con `noindex`)           |

## 2. El contenido vive en el repo y se valida al compilar

| Contenido                                     | Dónde                                                | Quién lo lee y valida |
| --------------------------------------------- | ---------------------------------------------------- | --------------------- |
| Boletín                                       | `content/boletin/*.md` (plantilla en `_TEMPLATE.md`) | `src/lib/boletin.ts`  |
| Eventos                                       | `src/data/eventos.ts`                                | `src/lib/eventos.ts`  |
| Problemset                                    | `src/data/problemset.ts`                             | Tipos de TypeScript   |
| Recursos (clases, diapositivas, bibliografía) | `src/data/recursos.ts`                               | Tipos de TypeScript   |
| Datos del club (redes, Discord, WhatsApp)     | `src/data/site.ts`                                   | Tipos de TypeScript   |

- **Boletín**: cada nota es Markdown con datos al inicio (frontmatter). `gray-matter` separa los
  datos del texto; `boletin.ts` revisa la fecha, las etiquetas (lista cerrada) y las rutas de las
  imágenes. El texto se muestra con `react-markdown` + `remark-gfm` **sin HTML crudo**, así que una
  nota no puede meter scripts.
- **Eventos**: `eventos.ts` revisa tipos, modalidad, formato de fechas y horas, y que el término no
  sea antes del inicio.
- **Si algo no pasa la validación, el build falla** con un mensaje en español que dice qué archivo y
  qué campo están mal. Así nunca se publica una página rota: el sitio anterior se queda en línea.

## 3. Fechas y horas de los eventos

- Las horas se escriben en hora de Puebla y se convierten con un desfase fijo de `-06:00`
  (`toEventIsoRange` en `src/types/eventos.ts`). Es correcto porque México quitó el horario de
  verano en 2022.
- **Próximo o pasado**: un evento próximo muestra los botones de registro y de calendario; uno que
  ya pasó muestra el enlace a su nota del boletín, si la tiene. El HTML decide con la hora del build
  (`BUILT_AT` en `src/app/eventos/page.tsx`) y `EventActions` lo vuelve a decidir en el navegador
  con la hora real. Aunque el sitio no se compile en semanas, el visitante ve lo correcto.
- **Agregar al calendario**: `src/lib/calendar.ts` arma el enlace de Google Calendar y el archivo
  `.ics` (Apple Calendar, Outlook) en el propio sitio, sin servicios externos.

## 4. Las ventanas de ejemplo del kit

Las ventanas del inicio y de eventos (la lista del problemset, el enunciado, el código que se escribe
solo, la notificación, el calendario) son **decorativas**: muestran cómo se verá la plataforma, pero
no hacen nada todavía.

- Salen de `src/lib/fragments.ts`, que arma el HTML como texto con los datos del club y la
  estructura exacta que esperan los scripts del kit para animarlo. React lo inserta tal cual con
  `dangerouslySetInnerHTML`.
- Todo dato que entra pasa por `esc()`. Hoy los datos son del repo; **no debe entrar ahí texto que
  escriban usuarios**. Cuando la plataforma exista, sus pantallas se hacen en React normal
  ([ADR 0001](adr/0001-kit-solo-en-paginas-informativas.md)), no con estos fragmentos.
- Algunos textos están fijos dentro de los fragmentos (por ejemplo, la fecha de `CONTEST_NOTIFY`) y
  hay que cambiarlos a mano.

## 5. El JavaScript de una página, en orden

1. **Antes de pintar**: un script en línea en `src/app/layout.tsx` (`THEME_INIT`) lee el tema
   guardado (`localStorage`, clave `cabuap-tema`) o el del sistema y lo pone en `<html>`. Si
   esperara a React, la página parpadearía en claro antes de pasar a noche.
2. **React hidrata** la página y sus partes interactivas: el carrusel, la tabla del problemset, el
   feed del boletín con etiquetas, el reproductor de audio, el botón de tema y los de calendario.
3. **Después de hidratar**: `src/components/KitScripts.tsx` carga los scripts del kit, que cambian
   el DOM (parten títulos en palabras, animan las ventanas). Si corrieran antes, React vería un DOM
   distinto al que generó.

Por esto mismo, las páginas informativas navegan con `<a>` (recarga completa) y no con `<Link>`:
ver [ADR 0001](adr/0001-kit-solo-en-paginas-informativas.md).

## 6. Estilos

- Hojas del kit en `public/assets/` (`system.css`, `motion.css`, `layout.css`…) y, al final,
  `public/css/sitio.css` con lo propio del club. Tailwind está instalado pero no se usa.
- El kit se configura con atributos en `<html>`: `data-type="software"`, `data-buttons="arrow"`,
  `data-theme` (claro o noche) y `data-motion`.
- Para cambiar algo del kit, a veces hay que ganarle en especificidad (por ejemplo,
  `html[data-buttons] .btn.btn--discord`). Si un estilo de `sitio.css` no se aplica, lo primero es
  ver qué regla del kit está ganando.
- El kit es la versión 2.5. La skill 2.6 solo se usa para revisar el diseño: sus correcciones van
  en `sitio.css` y en los componentes, con las clases del kit 2.5; ver
  [ADR 0002](adr/0002-skill-2-6-solo-para-revisar.md).

## 7. Imágenes

- `next.config.ts` tiene `images.unoptimized: true`: las imágenes se sirven tal cual, sin el
  optimizador de Next. Por eso se suben ya en `.webp` y en varios anchos (`.w640`, `.w288`).
- `src/lib/image-size.ts` lee el ancho y alto de cada foto de sus primeros bytes al compilar (PNG,
  JPEG, WebP). Con eso la página decide si la recorta o la muestra completa, sin estirarla más allá
  de su tamaño real.

## 8. Lo que viene: el boletín con solicitudes, comentarios y reacciones

Lo acordado hasta ahora (2026-12-18):

- **Cualquier alumno puede solicitar una entrada** desde un dashboard sencillo.
- **Un admin la autoriza** antes de que se publique.
- Las notas publicadas tienen **comentarios y reacciones**.

Esto ya no cabe en el modelo de la sección 1 (contenido en el repo, publicado con un build):

- Necesita **cuentas** (alumno y admin) y una **base de datos** para las solicitudes, las notas, los
  comentarios y las reacciones. La plataforma va a tener ambas cosas, así que el boletín se muda ahí
  en lugar de montar una base de datos solo para él.
- Las páginas de las notas pueden seguir siendo estáticas y regenerarse cuando un admin publica algo
  (ISR, con `revalidateTag`). Los comentarios y las reacciones se cargan aparte, porque cambian todo
  el tiempo.
- La validación que hoy hace el build (sección 2) pasa a los formularios del dashboard y al
  servidor.
- Los comentarios necesitan **moderación** (borrar, ocultar, reportar). Al ser texto de usuarios, se
  muestran como texto plano o Markdown sin HTML, **nunca** con los fragmentos del kit (sección 4).
- Hay que decidir qué pasa con las notas que hoy están en `content/boletin/`: importarlas a la base
  de datos una vez o seguir leyéndolas del repo junto a las nuevas.

Cada una de estas decisiones (base de datos, cuentas, dónde corre el servidor) se registrará como ADR
en [`docs/adr/`](adr/) antes de escribir el código.
