import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier/flat";

/*
  ESLint revisa errores y malas prácticas; el formato (espacios, comillas, saltos de línea) es de
  Prettier, por eso `prettier` va al final: apaga las reglas de ESLint que chocarían con él.
*/

/*
  Las páginas informativas usan el kit de taste-skill (docs/adr/0001). El kit arranca en cada carga
  de página, así que estos archivos navegan con <a> y no con <Link>; sirven sus fotos con <img> y
  srcset propios (images.unoptimized), y el layout enlaza a mano los estilos y scripts del kit.
  Las pantallas de la plataforma no van en esta lista: ahí estas reglas sí aplican.
*/
const KIT_PAGES = [
  "src/app/layout.tsx",
  "src/app/page.tsx",
  "src/app/not-found.tsx",
  "src/app/boletin/**",
  "src/app/eventos/**",
  "src/app/recursos/**",
  "src/components/BoletinAudioPlayer.tsx",
  "src/components/BoletinFeed.tsx",
  "src/components/CodeTyping.tsx",
  "src/components/EventActions.tsx",
  "src/components/Footer.tsx",
  "src/components/HeroCarousel.tsx",
  "src/components/KitScripts.tsx",
  "src/components/Navbar.tsx",
  "src/components/ProblemsetTable.tsx",
  "src/components/ThemeToggle.tsx",
];

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      // `const { content, ...resto } = post` para quitar un campo no es un descuido
      "@typescript-eslint/no-unused-vars": ["warn", { ignoreRestSiblings: true }],
    },
  },
  {
    files: KIT_PAGES,
    rules: {
      "@next/next/no-html-link-for-pages": "off",
      "@next/next/no-img-element": "off",
      "@next/next/no-css-tags": "off",
      "@next/next/no-page-custom-font": "off",
      // backgrounds.js debe correr antes del primer pintado para que el modo noche no parpadee
      "@next/next/no-sync-scripts": "off",
    },
  },
  prettier,
  globalIgnores([
    // los de eslint-config-next
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // el kit de taste-skill se copia sin cambios (docs/adr/0001)
    "public/assets/**",
    // herramientas de diseño locales
    ".taste-skill/**",
    "shots/**",
  ]),
]);

export default eslintConfig;
