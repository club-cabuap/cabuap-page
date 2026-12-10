interface CabuapLogoProps {
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
}

/**
 * Wordmark vectorial temporal basado en la identidad oficial de CABUAP
 * (C roja con globo ICPC, A amarilla con foco, BUAP en azul marino).
 * Cuando subas el logo oficial en PNG/SVG a public/images/, puedes
 * reemplazar este componente fácilmente por <img src="/images/logo-cabuap.svg" />.
 */
export function CabuapLogo({ variant = "dark", size = "md" }: CabuapLogoProps) {
  const sizeClass =
    size === "sm"
      ? "text-xl"
      : size === "lg"
        ? "text-3xl sm:text-4xl"
        : "text-2xl";

  const buapColor = variant === "light" ? "text-white" : "text-[#0B1B3B]";

  return (
    <span
      className={`inline-flex items-baseline font-black tracking-tight select-none ${sizeClass}`}
      aria-label="CABUAP - Club de Algoritmia BUAP"
    >
      <span className="relative text-[#C61E24]">
        C
        <span
          className="absolute -top-1.5 left-1/2 -translate-x-1/2 h-2 w-2 rounded-full bg-[#C61E24] ring-2 ring-current/20"
          aria-hidden="true"
        />
      </span>
      <span className="relative text-[#F5A623]">
        A
        <span
          className="absolute -top-1.5 left-1/2 -translate-x-1/2 h-2 w-2 rounded-full bg-[#F5A623]"
          aria-hidden="true"
        />
      </span>
      <span className={buapColor}>BUAP</span>
    </span>
  );
}
