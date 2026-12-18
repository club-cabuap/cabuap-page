# 0001. El kit de taste-skill solo en las páginas informativas

- **Fecha:** 2026-12-17
- **Estado:** Aceptada

## Contexto

El rediseño del sitio usa el kit de [taste-skill](https://github.com/Leonxlnx/taste-skill)
(licencia MIT), copiado sin cambios en `public/assets/`. Trae el sistema de diseño (`system.css`),
el comportamiento de la página (`system.js`), animaciones (`motion/`, `moments/`, `effects/`),
diagramas (`diagrams/`) y ventanas de ejemplo (`ui/`).

Los scripts del kit cambian el HTML **después** de que React arma la página: parten el `h1` en
palabras, montan los fragmentos de interfaz y arrancan las animaciones. Para que React no se
confunda, `src/components/KitScripts.tsx` los carga hasta que React termina de hidratar, y la
navegación usa enlaces `<a>` normales: cada clic recarga la página completa para que el kit arranque
de nuevo.

Eso funciona bien en páginas que solo se leen. La plataforma que describe el plan (leaderboards,
perfiles, problemas diarios, panel de administración) es distinta: son pantallas que React actualiza
con datos de Supabase, con formularios y navegación sin recargar. Si el kit modifica ese HTML,
React y el kit se pisan, y aparecen errores difíciles de rastrear.

## Alternativas consideradas

1. **Usar el kit en todo el sitio.** Un solo sistema, pero la plataforma tendría que recargar en
   cada navegación y convivir con scripts que cambian lo que React dibuja.
2. **Quitar el kit y rehacer las páginas informativas en React.** Un solo sistema sin conflictos,
   pero tira un diseño que ya funciona y pasó las revisiones de diseño y rendimiento.
3. **Kit solo en las páginas informativas y React normal en la plataforma.** Conserva el diseño
   actual y deja a la plataforma libre del kit, a cambio de mantener dos formas de hacer pantallas.

## Decisión

Se elige la opción 3.

- El kit se usa solo en las páginas informativas: inicio (`/`), boletín (`/boletin`), recursos
  (`/recursos`), eventos (`/eventos`) y la página 404.
- Las pantallas de la plataforma (MVP en adelante) se hacen con componentes de React normales. No
  montan fragmentos del kit ni dependen de `system.js`, `motion.js` ni `layout.js`.
- Para que todo se vea como un solo sitio, la plataforma reutiliza los colores y tipografías de la
  paleta: las variables `--p-*`, `--font-display`, `--font-text` y `--font-mono` definidas en
  `src/app/layout.tsx`, con modo claro y modo noche.
- Los archivos del kit no se editan; los ajustes del sitio van en `public/css/sitio.css`.

## Consecuencias

- **A favor:** el diseño actual se queda como está, y la plataforma puede usar navegación del lado
  del cliente, estado y formularios de React sin pelear con el kit.
- **A favor:** si un día se deja de usar el kit, solo hay que tocar las páginas informativas.
- **En contra:** hay dos formas de hacer pantallas. Antes de crear una, hay que saber de qué lado
  cae: si se lee, kit; si el usuario interactúa con sus datos, React.
- **Pendiente:** decidir con qué se estiliza la plataforma. Tailwind está instalado, pero hoy
  `src/app/globals.css` no se importa en ningún lado. Esa decisión irá en su propio ADR.
