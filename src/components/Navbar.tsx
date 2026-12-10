"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { SITE_CONFIG } from "@/data/site";
import { CabuapLogo } from "./CabuapLogo";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link href="/" className="flex items-end gap-3.5" onClick={() => setOpen(false)}>
          <CabuapLogo variant="dark" size="md" />
          <span className="hidden border-l-2 border-[#F5A623] pl-3 pb-0.5 text-sm font-bold tracking-tight text-[#0B1B3B] sm:inline lg:text-base">
            Club de Algoritmia BUAP
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Navegación principal">
          {SITE_CONFIG.navLinks.map((item) => {
            const isActive =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? "bg-[#0B1B3B] text-white"
                    : "text-slate-700 hover:bg-slate-100 hover:text-[#0B1B3B]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <a
            href="https://www.instagram.com/cabuap.ig/"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 rounded-lg bg-[#F5A623] px-4 py-2 text-sm font-bold text-[#0B1B3B] shadow-xs transition hover:bg-[#e59716]"
          >
            Únete
          </a>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg p-2 text-slate-700 hover:bg-slate-100 md:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label="Abrir menú de navegación"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Navegación móvil">
            {SITE_CONFIG.navLinks.map((item) => {
              const isActive =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-sm font-semibold ${
                    isActive
                      ? "bg-[#0B1B3B] text-white"
                      : "text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <a
              href="https://www.instagram.com/cabuap.ig/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 rounded-lg bg-[#F5A623] px-4 py-2.5 text-center text-sm font-bold text-[#0B1B3B]"
            >
              Síguenos en Instagram
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
