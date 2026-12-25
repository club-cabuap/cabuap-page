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

/*
  El kit apaga todas sus animaciones por debajo de 640px. Lo marcado con data-phone-loop sí se anima en
  teléfono: se le quita la marca de «quieto» en cuanto system.js se la pone, antes de que ui.js arranque
  el fragmento. Con «reducir movimiento» el kit lo deja quieto igual. (Los diagramas traen su propia
  opción para esto: data-dg-phone="loop".)
*/
function keepPhoneLoops() {
  if (!window.matchMedia("(max-width: 639px)").matches) return;
  for (const fragment of document.querySelectorAll("[data-phone-loop] [data-ui]")) {
    new MutationObserver(() => fragment.removeAttribute("data-ui-still")).observe(fragment, {
      attributeFilter: ["data-ui-still"],
    });
  }
}

export function KitScripts() {
  useEffect(() => {
    if (document.querySelector("script[data-kit-boot]")) return;
    keepPhoneLoops();
    const script = document.createElement("script");
    script.type = "module";
    script.dataset.kitBoot = "";
    script.textContent = BOOT;
    document.body.appendChild(script);
  }, []);

  return null;
}
