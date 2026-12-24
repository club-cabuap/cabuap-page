# 0002. Taste Skill 2.6 revisa el diseño; el sitio sigue con el kit 2.5

- **Fecha:** 2026-12-22
- **Estado:** Aceptada

## Contexto

El sitio se construyó con el kit de taste-skill 2.5, copiado sin cambios en `public/assets/`
([ADR 0001](0001-kit-solo-en-paginas-informativas.md)). La skill ya va en la versión 2.6, que trae
otros archivos (botones `.ts-button`, `menu.css`, `font.css`, plantillas nuevas), otras reglas de
diseño y un checador (`scripts/look.mjs`) que revisa la página en el navegador.

Queremos usar la 2.6 para mejorar el diseño sin romper lo que ya está definido: el kit sin editar,
los ajustes en `sitio.css`, el contenido en `src/data` y la plataforma fuera del kit.

## Alternativas consideradas

1. **Migrar el sitio a los archivos de la 2.6.** Tendríamos lo más nuevo, pero habría que
   reemplazar `public/assets/`, revisar cada página y rehacer los ajustes de `sitio.css`. Es un
   rediseño completo para un sitio que ya funciona.
2. **Usar la 2.6 solo para revisar, y corregir con lo que ya hay.** El checador y las reglas de la
   2.6 señalan los problemas; las correcciones usan las clases y variantes del kit 2.5 y
   `sitio.css`. No se mezclan dos versiones del kit.
3. **Dejar de usar la skill.** Sin riesgo de mezclar versiones, pero perdemos la revisión
   automática.

## Decisión

Se elige la opción 2.

- `public/assets/` sigue siendo el kit 2.5 y no se edita. No se copian archivos de la 2.6
  (`.ts-button`, `menu.css`, `font.css`, plantillas) al repo.
- Las correcciones van donde siempre: estilos en `public/css/sitio.css`, componentes en
  `src/components/`, contenido en `src/data/` y fragmentos en `src/lib/fragments.ts`. Si hace falta
  otra composición, se usa una variante que ya trae el kit 2.5 (por ejemplo, `hero--editorial` en
  el boletín).
- La 2.6 se usa con `look.mjs` contra el sitio local (`npm run build` y `npx next start`). Sus
  resultados quedan en `.taste-skill/`, que está en `.gitignore`.
- No se arranca una construcción del kit en este repo (`gate.mjs --start`): activaría el hook que
  impide terminar hasta pasar todas las revisiones de una página nueva.
- Si una regla de la 2.6 choca con una decisión del club, gana la del club. Por ejemplo, los
  botones de Discord y WhatsApp del héroe resaltan igual, y la regla de «al menos ocho secciones»
  no aplica a un sitio de club.

## Consecuencias

- **A favor:** el diseño mejora con las revisiones de la 2.6 sin tocar la base del sitio, y
  ADR 0001 sigue igual.
- **En contra:** algunas recomendaciones de la 2.6 se basan en piezas que el kit 2.5 no tiene;
  esas se adaptan con lo que hay o se dejan pasar.
- **Pendiente:** si algún día se decide migrar a la 2.6 (o a otra versión), se escribe un ADR nuevo
  que reemplace a este.
