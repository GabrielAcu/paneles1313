"use client";

import { useEffect } from "react";
import { CheckCircle2, Instagram, Play } from "lucide-react";
import Reveal from "@/components/Reveal";
import { buildWaUrl, SITE } from "@/lib/config";

export default function InstallVideoSection() {
  const url = SITE.installVideoUrl || "";
  const isInstagram = /instagram\.com\/(reel|p)\//i.test(url);
  const isLocalMp4 = url.endsWith(".mp4") || url.endsWith(".webm");

  useEffect(() => {
    if (!isInstagram) return;
    const existing = document.querySelector('script[src="https://www.instagram.com/embed.js"]');
    if (!existing) {
      const script = document.createElement("script");
      script.src = "https://www.instagram.com/embed.js";
      script.async = true;
      script.onload = () => {
        if (window.instgrm?.Embeds) window.instgrm.Embeds.process();
      };
      document.body.appendChild(script);
    } else if (window.instgrm?.Embeds) {
      window.instgrm.Embeds.process();
    }
  }, [isInstagram, url]);

  return (
    <section className="mx-auto max-w-[1200px] px-6 py-20" id="video-instalacion">
      <Reveal variant="up">
        <div className="grid items-center gap-10 border border-[var(--line)] bg-[var(--surface)] p-7 shadow-sm sm:p-12 md:grid-cols-[1.15fr_0.85fr]">
          <div>
            <span className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[var(--sage)]">
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>Mirá lo fácil que se colocan</span>
            </span>
            <h2 className="mb-4 text-4xl font-medium leading-tight sm:text-5xl">
              Instalación real paso a paso, sin albañiles
            </h2>
            <p className="mb-6 max-w-xl text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              No hace falta romper ni ensuciar. Mirá cómo se colocan nuestras placas en pocos
              minutos y transformá tu pared o piso en el mismo día.
            </p>

            <ul className="m-0 mb-8 flex list-none flex-col gap-3 p-0 text-sm">
              {[
                "Limpiás la pared o azulejo para que quede seco y sin polvo.",
                "Medís y cortás con cúter o trincheta si necesitás ajustar bordes.",
                "Aplicás adhesivo o retirás el film protector, presionás y ¡listo!",
              ].map((step) => (
                <li key={step} className="flex items-start gap-2.5 text-[var(--ink)]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--sage)]" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3">
              <a
                href={isInstagram ? url : SITE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sheen inline-flex min-h-12 items-center gap-2 rounded-full bg-[var(--charcoal)] px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:bg-[var(--sage)] dark:bg-[var(--sage)]"
              >
                <Instagram className="h-4 w-4" />
                <span>Ver video en {SITE.handle}</span>
              </a>
              <a
                href={buildWaUrl("Hola! Vi el video de instalación y quiero consultar por las placas de Paneles1313.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center rounded-full border border-[var(--line)] px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[var(--ink)] transition hover:border-[var(--ink)]"
              >
                Consultar por WhatsApp
              </a>
            </div>
          </div>

          {/* Reproductor vertical: MP4 nativo o Widget oficial de Instagram (sin iframe bloqueado) */}
          <div className="mx-auto w-full max-w-[360px]">
            {isLocalMp4 ? (
              <div className="relative aspect-[9/14] w-full overflow-hidden rounded-2xl border border-[var(--line)] bg-[#181715] shadow-2xl">
                <video src={url} controls playsInline className="h-full w-full object-cover" />
              </div>
            ) : isInstagram ? (
              <div className="overflow-hidden rounded-2xl border border-[var(--line)] bg-white shadow-2xl">
                <blockquote
                  className="instagram-media"
                  data-instgrm-permalink={url}
                  data-instgrm-version="14"
                  style={{
                    margin: 0,
                    width: "100%",
                    minWidth: "100%",
                    background: "#FFF",
                    border: 0,
                  }}
                >
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative flex aspect-[9/14] w-full flex-col items-center justify-center overflow-hidden bg-[#181715] text-white"
                  >
                    <img
                      src="/img/hero.jpg"
                      alt="Ver video de instalación en Instagram Paneles1313"
                      className="absolute inset-0 h-full w-full object-cover opacity-70 transition duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/30" />
                    <span className="relative z-10 mb-3 grid h-16 w-16 place-items-center rounded-full border-2 border-white/80 bg-black/50 backdrop-blur-sm transition duration-300 group-hover:scale-110 group-hover:bg-[var(--sage)]">
                      <Play className="ml-1 h-7 w-7 fill-white text-white" />
                    </span>
                    <span className="relative z-10 px-6 text-center text-xs font-bold uppercase tracking-[0.16em]">
                      Ver instalación en Instagram
                    </span>
                  </a>
                </blockquote>
              </div>
            ) : (
              <div className="relative aspect-[9/14] w-full overflow-hidden rounded-2xl border border-[var(--line)] bg-[#181715] shadow-2xl">
                <a
                  href={SITE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex h-full w-full flex-col items-center justify-center text-white"
                >
                  <img
                    src="/img/hero.jpg"
                    alt="Video de instalación de placas en Instagram Paneles1313"
                    className="absolute inset-0 h-full w-full object-cover opacity-70 transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/30" />
                  <span className="relative z-10 mb-3 grid h-16 w-16 place-items-center rounded-full border-2 border-white/80 bg-black/50 backdrop-blur-sm transition duration-300 group-hover:scale-110 group-hover:bg-[var(--sage)]">
                    <Play className="ml-1 h-7 w-7 fill-white text-white" />
                  </span>
                  <span className="relative z-10 px-6 text-center text-xs font-bold uppercase tracking-[0.16em]">
                    Ver instalación en {SITE.handle}
                  </span>
                </a>
              </div>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
