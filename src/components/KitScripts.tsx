"use client";

import { useEffect } from "react";

/*
  Los scripts del kit (system.js, motion.js, layout.js, diagrams/mount.js) cambian el DOM: parten
  el h1 en palabras, montan fragmentos de interfaz y momentos. Si corrieran antes de que React
  hidrate la página, React vería un DOM distinto al del servidor. Por eso se cargan aquí, después de
  la hidratación, en un solo módulo que los importa en orden. Cada script del kit arranca aunque el
  documento ya haya cargado.
*/
const BOOT = [
  "/assets/system.js",
  "/assets/motion/motion.js",
  "/assets/layout/layout.js",
  "/assets/diagrams/mount.js",
]
  .map((src) => `import "${src}";`)
  .join("\n");

export function KitScripts() {
  useEffect(() => {
    if (document.querySelector("script[data-kit-boot]")) return;
    const script = document.createElement("script");
    script.type = "module";
    script.dataset.kitBoot = "";
    script.textContent = BOOT;
    document.body.appendChild(script);
  }, []);

  return null;
}
