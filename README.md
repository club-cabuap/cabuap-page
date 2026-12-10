# Página oficial de CABUAP

Sitio web del **Club de Algoritmia BUAP (CABUAP)** — Asociación estudiantil de la Facultad de Ciencias de la Computación (FCC-BUAP) enfocada en programación competitiva, algoritmos y estructuras de datos.

## Stack

- **Next.js** (App Router) + **React** + **TypeScript**
- **Tailwind CSS**
- **Markdown** (`gray-matter`, `react-markdown`, `remark-gfm`) para el Boletín CABUAP

## Desarrollo local

Requisitos: Node.js 20+ y npm.

```bash
npm install
npm run dev
```

Abre `http://localhost:3000` en tu navegador.

Para verificar tipos y build de producción antes de subir cambios:

```bash
npx tsc --noEmit
npm run build
```

## Estructura del proyecto

```text
├── content/
│   └── boletin/             # Entradas del Boletín CABUAP en Markdown (.md)
├── public/
│   └── images/
│       ├── branding/        # Logos oficiales de CABUAP
│       └── boletin/         # Miniaturas e imágenes de las notas del boletín
└── src/
    ├── app/                 # Rutas: /, /boletin, /boletin/[slug], /recursos, /eventos
    ├── components/          # Navbar, Footer, BoletinFeed, ProblemsetTable, EventCard
    ├── data/                # Datos estructurados (site.ts, recursos.ts, eventos.ts)
    ├── lib/                 # Utilidades (lector de boletín, generador Google Calendar / .ics)
    └── types/               # Tipos e interfaces compartidas (BoletinPost, BOLETIN_TAGS)
```

---

## Cómo añadir una entrada al Boletín CABUAP

El boletín lee automáticamente todos los archivos `.md` dentro de `content/boletin/` (excepto los que empiezan con `_`, como `_TEMPLATE.md`) y los ordena de la fecha más reciente a la más antigua. Además, **Inicio** muestra automáticamente los últimos 3 boletines.

### Paso 1: Crear el archivo `.md`
Copia `content/boletin/_TEMPLATE.md` y renómbralo con un *slug* en minúsculas separado por guiones (ese nombre será la URL en `/boletin/<slug>`):

```text
content/boletin/mi-nueva-nota.md
```

### Paso 2: Completar el frontmatter
Al inicio del archivo coloca los metadatos obligatorios:

```markdown
---
title: "Título de la publicación"
date: "2026-09-15"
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

## Cómo actualizar otras secciones

- **Redes sociales y datos institucionales:** `src/data/site.ts`
- **Problemset oficial:** `src/data/problemset.ts`
- **Clases en YouTube, diapositivas y bibliografía:** `src/data/recursos.ts`
- **Eventos (con exportación a Google Calendar y `.ics`):** `src/data/eventos.ts`
