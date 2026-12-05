"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Package, X } from "lucide-react";
import SecretLogoTap from "@/components/SecretLogoTap";
import { buildWaUrl, SITE } from "@/lib/config";

const SLIDES = [
  {
    image: "/img/hero.jpg",
    alt: "Pared renovada con placas símil mármol, paneles de listones y vinilos",
    title: "Renová tus espacios sin obra",
    subtitle:
      "Placas símil mármol, paneles de listones y pisos autoadhesivos listos para transformar tu hogar en un día.",
    ctaLabel: "VER MODELOS",
    ctaHref: "/modelos",
  },
  {
    image: "/img/placas-marmol.jpg",
    alt: "Placas símil mármol 60x60 en tonos blanco y dorado",
    title: "Elegancia en cada placa",
    subtitle:
      "Placas símil mármol 60×60 cm resistentes a la humedad. Ideales para cocinas, baños y livings.",
    ctaLabel: "CALCULAR PLACAS",
    ctaHref: "/calculadora",
  },
  {
    image: "/img/paneles-listones.jpg",
    alt: "Paneles de listones símil madera para paredes",
    title: "Calidez y diseño en relieve",
    subtitle:
      "Paneles acanalados símil madera para transformar livings, respaldos y paredes en minutos.",
    ctaLabel: "VER COLOCACIÓN",
    ctaHref: "/colocacion",
  },
];

export default function HeroSlider({ modelCount = 19 }) {
  const [index, setIndex] = useState(0);
  const [showPromoPill, setShowPromoPill] = useState(true);
  const [showPromoCircle, setShowPromoCircle] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const current = SLIDES[index];

  return (
    <section
      aria-label="Destacados de Paneles1313"
      className="relative min-h-[76vh] w-full overflow-hidden bg-[#2b2925] sm:min-h-[82vh]"
    >
      {/* Imágenes del carrusel full-bleed con crossfade suave */}
      {SLIDES.map((slide, i) => (
        <div
          key={slide.image}
          aria-hidden={i !== index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
            i === index ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        >
          <img
            src={slide.image}
            alt={slide.alt}
            className={`h-full w-full object-cover transition-transform duration-[7000ms] ease-out ${
              i === index ? "scale-105" : "scale-100"
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-black/20" />
        </div>
      ))}

      {/* Cartel promo crema superior izquierdo (inspirado en diseño1.png) */}
      {showPromoPill && (
        <div className="animate-fade-in absolute left-5 top-5 z-10 inline-flex items-center gap-2.5 bg-[#f7f5f0]/95 px-4 py-2.5 text-xs font-medium text-[#22211e] shadow-md backdrop-blur-sm sm:left-10 sm:top-7">
          <Package className="h-4 w-4 text-[var(--sage)]" />
          <span>Pack 10 placas 60×60 por $45.000 · {modelCount} diseños reales</span>
          <button
            type="button"
            onClick={() => setShowPromoPill(false)}
            aria-label="Cerrar aviso promocional"
            className="ml-1 cursor-pointer p-0.5 text-[#5d5a52] hover:text-[#22211e]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Flechas laterales minimalistas (< >) */}
      <button
        type="button"
        onClick={() => setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length)}
        aria-label="Imagen anterior"
        className="absolute left-3 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full text-white/80 transition hover:bg-black/25 hover:text-white sm:grid sm:left-6"
      >
        <ChevronLeft className="h-7 w-7 stroke-[1.5]" />
      </button>
      <button
        type="button"
        onClick={() => setIndex((i) => (i + 1) % SLIDES.length)}
        aria-label="Imagen siguiente"
        className="absolute right-3 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full text-white/80 transition hover:bg-black/25 hover:text-white sm:grid sm:right-6"
      >
        <ChevronRight className="h-7 w-7 stroke-[1.5]" />
      </button>

      {/* Contenido editorial + Logo Medallón protagonista */}
      <div className="relative z-10 mx-auto flex min-h-[76vh] max-w-[1280px] flex-col justify-end px-5 pb-14 pt-24 sm:min-h-[82vh] sm:px-10 sm:pb-16">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          {/* Logo completo en gran formato: centrado arriba en mobile, protagonista a la derecha en desktop */}
          <div className="order-first flex justify-center md:order-last md:justify-end">
            <SecretLogoTap className="relative cursor-pointer select-none rounded-full bg-white/10 p-2 backdrop-blur-md ring-1 ring-white/25 shadow-[0_24px_70px_rgba(0,0,0,0.55)] transition duration-500 hover:scale-[1.03]">
              <img
                src="/img/logo-paneles1313.jpeg"
                alt={`Logo oficial ${SITE.brand}`}
                draggable={false}
                className="h-44 w-44 rounded-full object-cover ring-2 ring-[#d4af37]/80 sm:h-52 sm:w-52 lg:h-64 lg:w-64"
              />
            </SecretLogoTap>
          </div>

          <div className="max-w-2xl">
            <h1
              key={current.title}
              className="animate-fade-in font-serif-display mb-3 text-5xl font-normal leading-[1.03] tracking-tight text-white sm:text-6xl lg:text-[4.4rem]"
            >
              {current.title}
            </h1>
            <p
              key={current.subtitle}
              className="animate-fade-in mb-7 max-w-xl text-sm leading-relaxed text-white/90 sm:text-base"
            >
              {current.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={current.ctaHref}
                className="btn-sheen inline-flex min-h-11 items-center justify-center rounded-full bg-white px-7 py-3 text-xs font-bold uppercase tracking-[0.16em] text-[#22211e] shadow-lg transition hover:bg-[#f5f2eb]"
              >
                {current.ctaLabel}
              </Link>
              <a
                href={buildWaUrl("Hola! Quiero consultar por los revestimientos de Paneles1313.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/60 bg-black/25 px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white backdrop-blur-sm transition hover:bg-white hover:text-[#22211e]"
              >
                Asesoría por WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Indicadores del slider */}
        <div className="mt-8 flex items-center gap-2">
          {SLIDES.map((s, i) => (
            <button
              key={s.title}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Ir a diapositiva ${i + 1}`}
              className={`h-1.5 cursor-pointer rounded-full transition-all ${
                i === index ? "w-9 bg-white" : "w-3 bg-white/45 hover:bg-white/75"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Sello circular salvia inferior izquierdo (inspirado en "10% OFF" de diseño1.png) */}
      {showPromoCircle && (
        <div className="fixed bottom-5 left-5 z-20 hidden sm:block">
          <button
            type="button"
            onClick={() => setShowPromoCircle(false)}
            aria-label="Cerrar sello promocional"
            className="absolute -right-1 -top-1 z-10 grid h-5 w-5 cursor-pointer place-items-center rounded-full bg-[#22211e] text-white"
          >
            <X className="h-3 w-3" />
          </button>
          <Link
            href="/calculadora"
            className="font-serif-display grid h-[76px] w-[76px] place-items-center rounded-full bg-[var(--sage)] text-center text-base leading-tight text-white shadow-xl transition hover:scale-105 hover:bg-[var(--sage-dark)]"
          >
            <span>
              PACK
              <br />
              10×$45K
            </span>
          </Link>
        </div>
      )}
    </section>
  );
}
