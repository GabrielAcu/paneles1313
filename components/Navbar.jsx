"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Moon, ShoppingBag, Sun, X } from "lucide-react";
import { useCart } from "@/components/CartContext";
import { buildWaUrl, SITE } from "@/lib/config";

const NAV_ITEMS = [
  { href: "/", label: "Inicio" },
  { href: "/modelos", label: "Modelos" },
  { href: "/calculadora", label: "Calculadora" },
  { href: "/colocacion", label: "Colocación y FAQ" },
  { href: "/admin", label: "Admin", isAdmin: true },
];

export default function Navbar() {
  const pathname = usePathname();
  const { totalCount, setIsOpen } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const saved = localStorage.getItem("er-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initial = saved === "dark" || saved === "light" ? saved : prefersDark ? "dark" : "light";
    setTheme(initial);
    document.documentElement.setAttribute("data-theme", initial);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("er-theme", next);
  }

  return (
    <nav
      aria-label="Navegación principal"
      className="marble-surface sticky top-0 z-30 border-b-2 border-[var(--gold)] shadow-md"
    >
      <div className="mx-auto flex min-h-[74px] max-w-[1120px] items-center justify-between gap-4 px-5">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 rounded-full border border-[var(--gold)]/45 bg-[var(--nav-pill)] py-1.5 pl-1.5 pr-3.5 backdrop-blur-md transition hover:border-[var(--teal)]"
        >
          <span className="font-display grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[var(--teal)] to-[var(--gold)] text-sm font-extrabold text-white">
            ER
          </span>
          <span className="flex flex-col leading-tight">
            <strong className="font-display text-[1rem]">{SITE.brand}</strong>
            <small className="text-xs text-[var(--muted)]">{SITE.handle}</small>
          </span>
        </Link>

        <div className="hidden items-center gap-1.5 text-sm font-semibold md:flex">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-3.5 py-2 backdrop-blur-sm transition ${
                  active
                    ? item.isAdmin
                      ? "border border-[var(--gold)] bg-[var(--gold)] text-white"
                      : "border border-[var(--teal)] bg-[var(--teal)] text-white"
                    : item.isAdmin
                    ? "border border-dashed border-[var(--gold)]/70 bg-[var(--nav-pill)] text-[var(--muted)] hover:bg-[var(--gold)] hover:text-white"
                    : "border border-transparent bg-[var(--nav-pill)] text-[var(--ink)] hover:border-[var(--gold)] hover:text-[var(--teal)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label={`Abrir carrito (${totalCount} productos)`}
            title="Ver carrito de pedido"
            className="relative grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-[var(--gold)]/50 bg-[var(--nav-pill)] text-[var(--ink)] backdrop-blur-sm transition hover:border-[var(--teal)]"
          >
            <ShoppingBag className="h-4 w-4" />
            {totalCount > 0 && (
              <span
                key={totalCount}
                className="animate-badge-pop absolute -right-1 -top-1 grid min-h-4 min-w-4 place-items-center rounded-full bg-[var(--wa)] px-1 text-[10px] font-bold text-white shadow"
              >
                {totalCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Cambiar tema claro u oscuro"
            title="Cambiar tema"
            className="grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-[var(--gold)]/50 bg-[var(--nav-pill)] text-[var(--ink)] backdrop-blur-sm transition hover:border-[var(--teal)]"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href={buildWaUrl("Hola Camila! Quiero consultar por los revestimientos de Espacio Revestido.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-full bg-[var(--wa)] px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-[var(--wa-hover)]"
          >
            WhatsApp
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Abrir menú"
            aria-expanded={menuOpen}
            className="grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-[var(--gold)]/50 bg-[var(--nav-pill)] text-[var(--ink)] backdrop-blur-sm md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Menú hamburguesa mobile con el MISMO fondo de placa mármol */}
      {menuOpen && (
        <div className="marble-surface animate-slide-down border-t border-[var(--gold)]/40 border-b-2 border-b-[var(--gold)] px-5 py-4 shadow-2xl md:hidden">
          <div className="flex flex-col gap-2.5 text-sm font-semibold">
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-4 py-2.5 backdrop-blur-sm transition ${
                    active
                      ? item.isAdmin
                        ? "bg-[var(--gold)] text-white"
                        : "bg-[var(--teal)] text-white"
                      : item.isAdmin
                      ? "border border-dashed border-[var(--gold)] bg-[var(--nav-pill)] text-[var(--ink)]"
                      : "bg-[var(--nav-pill)] text-[var(--ink)]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </nav>
  );
}
