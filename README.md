# Página oficial de CABUAP

Sitio web del **Club de Algoritmia BUAP (CABUAP)** — Asociación estudiantil de la Facultad de Ciencias de la Computación (FCC-BUAP) enfocada en programación competitiva, algoritmos y estructuras de datos.

## Stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript**, todo generado como sitio estático
- **CSS del kit de taste-skill** (`public/assets/`, licencia MIT) más los estilos propios del club en
  `public/css/sitio.css`
- **Markdown** (`gray-matter`, `react-markdown`, `remark-gfm`) para el Boletín CABUAP
- **ESLint** y **Prettier** para el lint y el formato

## Desarrollo local

Requisitos: Node.js 20+ y npm.

```bash
npm install
npm run dev
```

Abre `http://localhost:3000` en tu navegador.

Antes de subir cambios, revisa el formato, el lint, los tipos y el build de producción:

```bash
npm run format        # acomoda el código con Prettier (npm run format:check solo revisa)
npm run lint          # ESLint
npx tsc --noEmit
npm run build
```

La configuración de ESLint está en `eslint.config.mjs`. Las páginas informativas usan el kit de
taste-skill y tienen algunas reglas apagadas (ver `docs/adr/0001-kit-solo-en-paginas-informativas.md`):
si agregas un componente para esas páginas, súmalo a la lista `KIT_PAGES` de ese archivo.

## Estructura del proyecto

Cómo encajan las piezas (sitio estático, validación del contenido, scripts del kit, estilos) está en
[`docs/arquitectura.md`](docs/arquitectura.md). Las decisiones de diseño, en [`docs/adr/`](docs/adr/).

```text
├── content/
│   └── boletin/             # Notas del boletín en Markdown (plantilla: _TEMPLATE.md)
├── docs/
│   ├── arquitectura.md      # Cómo encajan las piezas del sitio
│   └── adr/                 # Decisiones de diseño (ADR)
├── public/
│   ├── assets/              # Kit de taste-skill: CSS, scripts, íconos (ver LICENSE.txt)
│   ├── css/sitio.css        # Estilos propios del club, encima del kit
│   ├── diapositivas/        # PDF de las clases
│   └── images/              # branding, boletin, eventos, recursos
└── src/
    ├── app/                 # Rutas: /, /boletin, /boletin/[slug], /eventos, /recursos, 404,
    │                        # sitemap.xml y robots.txt
    ├── components/          # Barra, pie, carrusel, tabla del problemset, feed del boletín,
    │                        # botones de calendario, íconos y KitScripts (carga los scripts del kit)
    ├── data/                # Contenido editable: site.ts, eventos.ts, problemset.ts, recursos.ts
    ├── lib/                 # Lectura y validación del boletín y los eventos, calendario (.ics),
    │                        # fragmentos del kit y tamaño de imágenes
    └── types/               # Tipos compartidos del boletín y los eventos
```

---

## Cómo añadir una entrada al Boletín CABUAP

> **Esto va a cambiar.** El plan es que cualquier alumno pueda solicitar una entrada desde un
> dashboard sencillo, que un admin la autorice antes de publicarse, y que las notas tengan
> comentarios y reacciones. Eso necesita cuentas y una base de datos, así que llegará con la
> plataforma (ver [`docs/arquitectura.md`](docs/arquitectura.md#8-lo-que-viene-el-boletín-con-solicitudes-comentarios-y-reacciones)).
> Mientras tanto, las notas se agregan como se explica aquí.

El boletín lee automáticamente todos los archivos `.md` dentro de `content/boletin/` (excepto los que empiezan con `_`, como `_TEMPLATE.md`) y los ordena de la fecha más reciente a la más antigua. Además, **Inicio** muestra automáticamente los últimos 3 boletines.

### Paso 1: Crear el archivo `.md`

Copia `content/boletin/_TEMPLATE.md` y renómbralo con un _slug_ en minúsculas separado por guiones (ese nombre será la URL en `/boletin/<slug>`):

```text
content/boletin/mi-nueva-nota.md
```

### Paso 2: Completar el frontmatter

Al inicio del archivo coloca los metadatos obligatorios:

```markdown
---
title: "Título de la publicación"
date: "2026-09-15"
author: "Nombre del autor" # Opcional
excerpt: "Resumen corto de 1 o 2 líneas para la tarjeta del boletín y SEO."
tags:
  - Competencias
  - Logros
thumbnail: "/images/boletin/mi-imagen.webp" # Opcional
---

## Subtítulo de la nota

Escribe el cuerpo en **Markdown estándar**.
```

### Reglas y validaciones automáticas

El proyecto valida cada entrada al cargar/compilar. Si algo no cumple, el build falla con un mensaje indicando el archivo exacto:

1. **Etiquetas cerradas (`tags`):** debe incluir al menos una etiqueta y **solo** se aceptan valores de esta lista exacta:
   - `Internships`
   - `Competencias`
   - `Logros`
   - `Noticias`
   - `Encuentros`
2. **Fecha (`date`):** formato ISO obligatorio `YYYY-MM-DD` (ejemplo: `2026-09-15`).
3. **Miniatura (`thumbnail`, opcional):**
   - Si es local, guárdala en `public/images/boletin/` y referénciala como `/images/boletin/nombre.webp` (formatos permitidos: `.webp`, `.jpg`, `.jpeg`, `.png`, `.avif`). También acepta URLs `https://`.
   - Recomendación: proporción **16:9** (ej. `1200×675`) y peso **≤ 500 KB** para mantener el repositorio ligero.
4. **Cuerpo en Markdown:**
   - **No usar HTML crudo** (`<script>`, `<iframe>`, estilos inline): se omite por seguridad.
   - Usa encabezados a partir de `##` (`#` se reserva para el título principal de la nota).

### Paso 3: Verificar y publicar

1. Corre `npm run dev` y revisa la nota en `/boletin` y `/boletin/<tu-slug>`.
2. Corre `npm run build` para confirmar que pasa la validación.
3. Crea un commit o abre un Pull Request hacia `main`.

---

## Cómo añadir un evento

Los eventos se definen en `src/data/eventos.ts` siguiendo el contrato estricto `ClubEvent` (`src/types/eventos.ts`). A partir de estas propiedades se generan automáticamente las tarjetas en `/eventos`, el resumen en **Inicio**, los enlaces de **Google Calendar** y la descarga de archivos **`.ics`**.

### Estructura de un evento

```ts
{
  id: "posada-navidena-de-clubes-2026",
  types: ["Comunidad", "Concurso"],
  modality: "Presencial",
  title: "Posada Navideña de Clubes 2026",
  location: "Campus Central UPAEP — 21 Sur No. 1103, Puebla, Pue.",
  date: "2026-12-04",
  endDate: "2026-12-04",             // Opcional (para eventos de varios días)
  startTime: "12:00",
  endTime: "19:00",                  // Opcional (si se omite, el calendario usa 1 h)
  description: "Descripción breve de qué se hará en el evento.",
  thumbnail: "/images/eventos/posada.webp", // Opcional
  registrationUrl: "https://forms.gle/...", // Opcional (habilita botón de registro)
  registrationLabel: "Registrarse",         // Opcional
}
```

### Reglas y validaciones automáticas (`src/lib/eventos.ts`)

1. **`id`:** identificador único en minúsculas con guiones (se usa también como nombre del archivo `.ics`).
2. **`types` (lista cerrada, 1 o más):** arreglo con valores de `"Concurso"`, `"Sesión"`, `"Taller"` o `"Comunidad"`.
3. **`modality` (lista cerrada):** solo acepta `"Presencial"`, `"En línea"` o `"Híbrido"`.
4. **`date` y `endDate` (opcional):** formato ISO obligatorio `YYYY-MM-DD`. Si se indica `endDate`, debe ser igual o posterior a `date`.
5. **`startTime` y `endTime` (opcional):** formato 24 horas `HH:MM` (hora de Puebla, `-06:00`). Si el evento termina el mismo día, `endTime` debe ser posterior a `startTime`.
6. **`location` y `description`:** ubicación física o plataforma en línea, y descripción (admite saltos de línea `\n`).
7. **`thumbnail` (opcional):** ruta local en `/images/eventos/*.{webp,jpg,jpeg,png,avif}` (guardando el archivo en `public/images/eventos/`) o URL `https://`.
8. **`registrationUrl` (opcional):** URL `https://` para mostrar un botón extra de registro junto a los botones de calendario.

---

## Cómo actualizar otras secciones

- **Redes sociales y datos institucionales:** `src/data/site.ts`
- **Problemset oficial:** `src/data/problemset.ts`
- **Clases en YouTube, diapositivas y bibliografía:** `src/data/recursos.ts`
