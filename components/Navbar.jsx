"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Instagram, Menu, Moon, Search, ShoppingBag, Sparkles, Sun, X } from "lucide-react";
import { SITE } from "@/lib/config";
import { useCart } from "@/components/CartContext";

const NAV_ITEMS = [
  { href: "/modelos", label: "Modelos" },
  { href: "/colocacion", label: "Colocación" },
  { href: "/colocacion#ambientes", label: "Ambientes" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { totalCount, setIsOpen } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState("light");
  const [search, setSearch] = useState("");
  const brandTaps = useRef({ count: 0, lastAt: 0 });

  function handleBrandClick(e) {
    const now = Date.now();
    if (now - brandTaps.current.lastAt > 2500) {
      brandTaps.current.count = 1;
    } else {
      brandTaps.current.count += 1;
    }
    brandTaps.current.lastAt = now;

    if (brandTaps.current.count >= 5) {
      e.preventDefault();
      brandTaps.current.count = 0;
      router.push("/admin");
    }
  }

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

  function handleSearchSubmit(e) {
    e.preventDefault();
    const q = search.trim();
    setMenuOpen(false);
    router.push(q ? `/modelos?q=${encodeURIComponent(q)}` : "/modelos");
  }

  return (
    <header className="sticky top-0 z-30">
      {/* Barra superior salvia (inspirada en diseño1.png) */}
      <div className="bg-[var(--sage)] px-4 py-2 text-center text-[11px] font-medium uppercase tracking-[0.16em] text-white sm:text-xs">
        ✦ Pack 10 placas símil mármol 60×60 por $45.000 · Renovación sin obra · WhatsApp{" "}
        {SITE.phoneDisplay} ✦
      </div>

      {/* Barra de navegación editorial oscura con textura sutil de mármol */}
      <nav aria-label="Navegación principal" className="editorial-nav-bg border-b border-white/10">
        <div className="mx-auto flex min-h-[68px] max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6">
          {/* Izquierda: Wordmark + Links + Pill CTA (como diseño1.png) */}
          <div className="flex items-center gap-7">
            <Link
              href="/"
              onClick={handleBrandClick}
              className="text-lg font-bold tracking-[0.18em] text-white uppercase transition hover:opacity-85 select-none"
            >
              {SITE.brand}
            </Link>

            <div className="hidden items-center gap-6 text-[13px] font-medium text-white/85 lg:flex">
              {NAV_ITEMS.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`transition hover:text-white ${
                      active ? "text-white underline underline-offset-8" : ""
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <Link
                href="/calculadora"
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  pathname === "/calculadora"
                    ? "bg-[var(--sage)] text-white"
                    : "bg-[#f5f2eb] text-[#22211e] hover:bg-white"
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Calculá tu espacio</span>
              </Link>
            </div>
          </div>

          {/* Derecha: Buscador pill (desktop) + Tema + Carrito + Hamburguesa 44x44 (mobile) */}
          <div className="flex items-center gap-2 sm:gap-3">
            <form onSubmit={handleSearchSubmit} className="relative hidden md:block">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#5d5a52]" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar código o color..."
                aria-label="Buscar modelo por código o color"
                className="w-48 rounded-full bg-[#f5f2eb] py-1.5 pl-9 pr-3.5 text-xs font-medium text-[#22211e] placeholder:text-[#736f66] focus:w-56 focus:bg-white focus:outline-none transition-all"
              />
            </form>

            <a
              href={SITE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram ${SITE.handle}`}
              title={`Instagram ${SITE.handle}`}
              className="hidden h-10 w-10 place-items-center rounded-full text-white/85 transition hover:bg-white/10 hover:text-white sm:grid"
            >
              <Instagram className="h-4 w-4" />
            </a>

            <a
              href={SITE.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`TikTok ${SITE.handle}`}
              title={`TikTok ${SITE.handle}`}
              className="hidden h-10 w-10 place-items-center rounded-full text-white/85 transition hover:bg-white/10 hover:text-white sm:grid"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1Z" />
              </svg>
            </a>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Cambiar tema claro u oscuro"
              title="Cambiar tema"
              className="hidden h-10 w-10 cursor-pointer place-items-center rounded-full text-white/85 transition hover:bg-white/10 hover:text-white sm:grid"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() => setIsOpen(true)}
              aria-label={`Abrir carrito (${totalCount} productos)`}
              title="Ver pedido"
              className="relative inline-flex h-11 min-w-11 cursor-pointer items-center justify-center gap-1.5 rounded-full px-2.5 text-white/90 transition hover:bg-white/10 hover:text-white"
            >
              <ShoppingBag className="h-5 w-5" />
              <span
                key={totalCount}
                className="animate-badge-pop text-xs font-semibold"
              >
                {totalCount}
              </span>
            </button>

            {/* Botón hamburguesa 44x44px amigable con el pulgar (Principio #7) */}
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={menuOpen}
              className="grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-full border border-white/20 text-white transition hover:bg-white/10 lg:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Menú hamburguesa mobile con el MISMO fondo editorial de mármol */}
        {menuOpen && (
          <div className="editorial-nav-bg animate-slide-down border-t border-white/15 px-5 py-5 shadow-2xl lg:hidden">
            <form onSubmit={handleSearchSubmit} className="relative mb-4">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5d5a52]" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar código o color (ej: 152)..."
                aria-label="Buscar modelo"
                className="w-full rounded-full bg-[#f5f2eb] py-2.5 pl-10 pr-4 text-sm text-[#22211e] placeholder:text-[#736f66]"
              />
            </form>

            <div className="flex flex-col gap-1.5 text-sm font-medium text-white">
              <Link
                href="/"
                className={`rounded-xl px-4 py-3 transition ${
                  pathname === "/" ? "bg-white/15" : "hover:bg-white/10"
                }`}
              >
                Inicio
              </Link>
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-xl px-4 py-3 transition ${
                    pathname === item.href ? "bg-white/15" : "hover:bg-white/10"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/calculadora"
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#f5f2eb] px-4 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#22211e]"
              >
                <Sparkles className="h-4 w-4" />
                <span>Calculá tu espacio</span>
              </Link>

              <div className="mt-1 grid grid-cols-2 gap-2">
                <a
                  href={SITE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-white/15 px-4 py-3 text-xs uppercase tracking-[0.12em] text-white/90"
                >
                  <span>Instagram</span>
                  <Instagram className="h-4 w-4" />
                </a>
                <a
                  href={SITE.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-white/15 px-4 py-3 text-xs uppercase tracking-[0.12em] text-white/90"
                >
                  <span>TikTok</span>
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1Z" />
                  </svg>
                </a>
              </div>

              <button
                type="button"
                onClick={toggleTheme}
                className="mt-2 flex items-center justify-between rounded-xl border border-white/15 px-4 py-3 text-xs uppercase tracking-[0.12em] text-white/85 sm:hidden"
              >
                <span>Modo {theme === "dark" ? "claro" : "oscuro"}</span>
                {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
