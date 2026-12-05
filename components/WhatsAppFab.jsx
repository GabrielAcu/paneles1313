"use client";

import { useEffect, useRef, useState } from "react";
import { Share2, X } from "lucide-react";
import { buildWaUrl, SITE } from "@/lib/config";

export default function WhatsAppFab() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    function handleOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    function handleEsc(e) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("touchstart", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("touchstart", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  const socials = [
    {
      name: "TikTok",
      href: SITE.tiktokUrl,
      bg: "bg-[#0a0a0a] hover:bg-[#1a1a1a] ring-1 ring-white/20",
      delay: open ? "delay-100" : "delay-0",
      icon: (
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
          <path
            fill="#25F4EE"
            d="M19.1 6.3a4.8 4.8 0 0 1-3.7-4.2h-2.9v13.5a2.8 2.8 0 0 1-4.8 1.9 2.8 2.8 0 0 1 2-4.8c.3 0 .6 0 .9.1V9.3a6.2 6.2 0 0 0-1-.1 6.2 6.2 0 1 0 6.2 6.2V8.6a8 8 0 0 0 4.6 1.5V6.7c-.4 0-.9-.1-1.3-.4Z"
            transform="translate(-0.7,-0.6)"
          />
          <path
            fill="#FE2C55"
            d="M19.1 6.3a4.8 4.8 0 0 1-3.7-4.2h-2.9v13.5a2.8 2.8 0 0 1-4.8 1.9 2.8 2.8 0 0 1 2-4.8c.3 0 .6 0 .9.1V9.3a6.2 6.2 0 0 0-1-.1 6.2 6.2 0 1 0 6.2 6.2V8.6a8 8 0 0 0 4.6 1.5V6.7c-.4 0-.9-.1-1.3-.4Z"
            transform="translate(0.7,0.6)"
          />
          <path
            fill="#FFFFFF"
            d="M19.1 6.3a4.8 4.8 0 0 1-3.7-4.2h-2.9v13.5a2.8 2.8 0 0 1-4.8 1.9 2.8 2.8 0 0 1 2-4.8c.3 0 .6 0 .9.1V9.3a6.2 6.2 0 0 0-1-.1 6.2 6.2 0 1 0 6.2 6.2V8.6a8 8 0 0 0 4.6 1.5V6.7c-.4 0-.9-.1-1.3-.4Z"
          />
        </svg>
      ),
    },
    {
      name: "Instagram",
      href: SITE.instagramUrl,
      bg: "bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] hover:brightness-110",
      delay: open ? "delay-50" : "delay-50",
      icon: (
        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-white" aria-hidden="true">
          <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.8A3.95 3.95 0 0 0 3.8 7.75v8.5a3.95 3.95 0 0 0 3.95 3.95h8.5a3.95 3.95 0 0 0 3.95-3.95v-8.5a3.95 3.95 0 0 0-3.95-3.95h-8.5Zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4Z" />
        </svg>
      ),
    },
    {
      name: "WhatsApp",
      href: buildWaUrl("Hola! Quiero hacer una consulta sobre los revestimientos de Paneles1313."),
      bg: "bg-[#25D366] hover:bg-[#1ebe5d]",
      delay: open ? "delay-0" : "delay-100",
      icon: (
        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-white" aria-hidden="true">
          <path d="M20.52 3.48A11.86 11.86 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.59 5.95L0 24l6.33-1.66a11.88 11.88 0 0 0 5.72 1.46h.01c6.55 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.44-8.42Zm-8.46 18.3h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.76.99 1-3.66-.24-.38a9.86 9.86 0 0 1-1.51-5.24c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.87-9.89 9.87Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.48-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.1 4.5.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
        </svg>
      ),
    },
  ];

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      className="fixed bottom-5 right-5 z-30 flex flex-col items-end"
    >
      {/* Menú desplegable de redes con colores e íconos oficiales */}
      <div
        aria-hidden={!open}
        className={`mb-3 flex flex-col items-end gap-2.5 transition-all duration-300 ${
          open ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        {socials.map((s) => (
          <a
            key={s.name}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={open ? 0 : -1}
            aria-label={`Ir a ${s.name} de ${SITE.brand}`}
            className={`group flex items-center gap-2.5 transition-all duration-300 ease-out ${s.delay} ${
              open
                ? "translate-y-0 scale-100 opacity-100"
                : "translate-y-4 scale-75 opacity-0"
            }`}
          >
            <span className="rounded-full border border-[var(--line)] bg-[var(--surface)]/95 px-3 py-1 text-xs font-semibold text-[var(--ink)] shadow-md backdrop-blur-sm">
              {s.name}
            </span>
            <span
              className={`grid h-12 w-12 place-items-center rounded-full shadow-lg transition duration-200 group-hover:scale-110 ${s.bg}`}
            >
              {s.icon}
            </span>
          </a>
        ))}
      </div>

      {/* Botón circular principal "REDES" */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? "Cerrar menú de redes" : "Abrir redes sociales"}
        className="btn-sheen flex h-16 w-16 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-full border-2 border-[#d4af37]/80 bg-[var(--charcoal)] text-white shadow-[0_12px_30px_rgba(0,0,0,0.35)] transition duration-300 hover:scale-105 hover:bg-[var(--sage)]"
      >
        {open ? (
          <X className="h-5 w-5 transition-transform duration-200" />
        ) : (
          <Share2 className="h-4 w-4 transition-transform duration-200" />
        )}
        <span className="text-[10px] font-bold uppercase tracking-[0.14em]">
          {open ? "Cerrar" : "Redes"}
        </span>
      </button>
    </div>
  );
}
