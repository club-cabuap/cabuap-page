interface CabuapLogoProps {
  /** "dark" para fondos claros (Navbar); "light" para fondos oscuros (Footer) */
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
}

export function CabuapLogo({ variant = "dark", size = "md" }: CabuapLogoProps) {
  const heightClass =
    size === "sm"
      ? "h-7"
      : size === "lg"
        ? "h-12 sm:h-14"
        : "h-9";

  const img = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/images/branding/logo-cabuap.png"
      alt="CABUAP - Club de Algoritmia BUAP"
      width={1994}
      height={612}
      className={`${heightClass} w-auto select-none object-contain`}
    />
  );

  if (variant === "light") {
    return (
      <span className="inline-flex items-center rounded-xl bg-white px-3.5 py-2 shadow-xs">
        {img}
      </span>
    );
  }

  return <span className="inline-flex items-center">{img}</span>;
}
