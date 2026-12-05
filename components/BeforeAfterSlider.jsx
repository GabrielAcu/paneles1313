"use client";

import { useState } from "react";
import { MoveHorizontal } from "lucide-react";

const SCENES = [
  {
    id: "cocina",
    label: "Cocina · Placas Símil Mármol",
    image: "/img/ambientes/cocina.jpg",
    beforeCaption: "Antes · Azulejos apagados sin onda",
    afterCaption: "Después · Renovada en 1 día sin obra",
  },
  {
    id: "living",
    label: "Living · Listones Símil Madera",
    image: "/img/ambientes/living.jpg",
    beforeCaption: "Antes · Pared lisa y fría",
    afterCaption: "Después · Calidez y diseño 3D",
  },
];

export default function BeforeAfterSlider() {
  const [sceneId, setSceneId] = useState("cocina");
  const [position, setPosition] = useState(50);

  const scene = SCENES.find((s) => s.id === sceneId) || SCENES[0];

  return (
    <section className="border-y border-[var(--line)] bg-[var(--surface)] py-20">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="mb-2 block text-xs font-bold uppercase tracking-[0.18em] text-[var(--sage)]">
              Transformación real
            </span>
            <h2 className="text-4xl font-medium tracking-tight sm:text-5xl">
              Deslizá y mirá el antes y después
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[var(--muted)]">
              Sin escombros, sin albañiles y sin mudarte de tu casa. Así cambia un espacio en pocas
              horas.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {SCENES.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSceneId(s.id)}
                className={`min-h-10 cursor-pointer rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-[0.1em] transition ${
                  sceneId === s.id
                    ? "border-[var(--charcoal)] bg-[var(--charcoal)] text-white dark:border-[var(--sage)] dark:bg-[var(--sage)]"
                    : "border-[var(--line)] bg-[var(--bg)] text-[var(--muted)] hover:text-[var(--ink)]"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <div className="relative mx-auto aspect-[16/10] max-h-[540px] w-full overflow-hidden border border-[var(--line)] shadow-xl select-none">
          {/* DESPUÉS (fondo completo a todo color) */}
          <img
            src={scene.image}
            alt={scene.afterCaption}
            className="absolute inset-0 h-full w-full object-cover"
          />

          {/* ANTES (capa recortada a la izquierda: aspecto opaco / envejecido sin revestimiento) */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          >
            <img
              src={scene.image}
              alt={scene.beforeCaption}
              className="h-full w-full object-cover grayscale contrast-75 brightness-75 sepia-[.18]"
            />
            <div className="absolute inset-0 bg-[#2a2723]/30" />
          </div>

          {/* Etiquetas Antes / Después */}
          <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-black/70 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-sm">
            {scene.beforeCaption}
          </span>
          <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-[var(--sage)] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-white shadow">
            {scene.afterCaption}
          </span>

          {/* Línea divisoria + manija arrastrable */}
          <div
            className="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-white shadow-[0_0_16px_rgba(0,0,0,0.7)]"
            style={{ left: `${position}%` }}
          >
            <div className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-[#d4af37] bg-[var(--charcoal)] text-white shadow-xl">
              <MoveHorizontal className="h-5 w-5" />
            </div>
          </div>

          {/* Range input invisible de ancho completo para mouse, touch y teclado */}
          <input
            type="range"
            min="5"
            max="95"
            value={position}
            onChange={(e) => setPosition(Number(e.target.value))}
            aria-label="Deslizar para comparar el antes y el después"
            className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
          />
        </div>
      </div>
    </section>
  );
}
