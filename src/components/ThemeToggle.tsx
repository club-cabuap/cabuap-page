"use client";

import { useEffect, useState } from "react";

type Theme = "light" | "dark";

const STORAGE_KEY = "cabuap-tema";
const THEME_COLOR: Record<Theme, string> = { light: "#dfdedb", dark: "#0a0d14" };

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.dataset.tone = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLOR[theme]);
}

/* El modo se elige al cargar (guardado o el del sistema, en el script del <head>) o con un clic aquí;
   nunca cambia con el scroll. */
export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- el modo lo fija el script del <head>; el HTML estático no lo conoce
    setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
  }, []);

  const next: Theme = theme === "dark" ? "light" : "dark";
  const label = next === "dark" ? "Cambiar a modo noche" : "Cambiar a modo claro";

  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label={label}
      title={label}
      onClick={() => {
        applyTheme(next);
        try {
          localStorage.setItem(STORAGE_KEY, next);
        } catch {
          /* sin almacenamiento: el modo dura lo que la visita */
        }
        setTheme(next);
      }}
    >
      {/* sol en modo noche, luna en modo claro: el ícono muestra el modo al que lleva el clic */}
      <svg
        className="theme-toggle__moon"
        width="18"
        height="18"
        viewBox="0 0 18 18"
        aria-hidden="true"
      >
        <path
          d="M14.5 11.2A6.2 6.2 0 0 1 6.8 3.5a6.2 6.2 0 1 0 7.7 7.7Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
      <svg
        className="theme-toggle__sun"
        width="18"
        height="18"
        viewBox="0 0 18 18"
        aria-hidden="true"
      >
        <circle cx="9" cy="9" r="3.2" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M9 1.8v1.6M9 14.6v1.6M1.8 9h1.6M14.6 9h1.6M3.9 3.9l1.1 1.1M13 13l1.1 1.1M3.9 14.1 5 13M13 5l1.1-1.1"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
      {/* el texto solo se ve en el menú del teléfono; el CSS muestra el que corresponde al modo */}
      <span className="theme-toggle__text theme-toggle__text--to-dark">Modo noche</span>
      <span className="theme-toggle__text theme-toggle__text--to-light">Modo claro</span>
    </button>
  );
}
