"use client";

import { useState } from "react";
import { Shuffle, ShoppingBag, Sparkles, Sun, Sunset, Moon } from "lucide-react";
import { useCart } from "@/components/CartContext";

const ROOMS = [
  { id: "living", label: "Living / TV" },
  { id: "cocina", label: "Cocina / Mesada" },
  { id: "bano", label: "Baño / Espejo" },
];

const LIGHTS = [
  { id: "day", label: "Luz día", icon: Sun, overlay: "from-white/10 via-transparent to-black/25" },
  { id: "warm", label: "Luz cálida", icon: Sunset, overlay: "from-amber-400/20 via-amber-900/5 to-black/40" },
  { id: "night", label: "Noche LED", icon: Moon, overlay: "from-slate-900/45 via-slate-900/30 to-black/65" },
];

export default function RoomVisualizer({ models = [] }) {
  const available = models.filter((m) => m.inStock !== false);
  const [selected, setSelected] = useState(available[0] || models[0] || null);
  const [room, setRoom] = useState("living");
  const [light, setLight] = useState("day");
  const { addItem } = useCart();

  if (!selected) return null;

  const activeLight = LIGHTS.find((l) => l.id === light) || LIGHTS[0];

  function pickRandom() {
    if (available.length <= 1) return;
    const pool = available.filter((m) => m.id !== selected.id);
    const next = pool[Math.floor(Math.random() * pool.length)];
    if (next) setSelected(next);
  }

  return (
    <section className="mx-auto max-w-[1200px] px-6 py-20" id="probador">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="mb-2 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[var(--sage)]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Experiencia interactiva</span>
          </span>
          <h2 className="text-4xl font-medium tracking-tight sm:text-5xl">
            Probá las placas en un ambiente real
          </h2>
          <p className="mt-2 max-w-xl text-sm text-[var(--muted)]">
            Tocá cualquier diseño para ver al instante cómo transforma la pared, cambiá de ambiente
            y probá distintas luces.
          </p>
        </div>

        <button
          type="button"
          onClick={pickRandom}
          className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-[var(--ink)] transition hover:border-[var(--sage)] hover:text-[var(--sage)]"
        >
          <Shuffle className="h-3.5 w-3.5" />
          <span>Sorprendeme</span>
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.35fr_0.85fr]">
        {/* Escenario interactivo del ambiente */}
        <div className="flex flex-col overflow-hidden border border-[var(--line)] bg-[var(--surface)] shadow-xl">
          {/* Controles superiores: Ambiente + Iluminación */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)] bg-[var(--surface-soft)] px-4 py-3">
            <div className="flex flex-wrap gap-1.5">
              {ROOMS.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setRoom(r.id)}
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    room === r.id
                      ? "bg-[var(--charcoal)] text-white dark:bg-[var(--sage)]"
                      : "bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1">
              {LIGHTS.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setLight(id)}
                  title={label}
                  className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1.5 text-[11px] font-semibold transition ${
                    light === id
                      ? "bg-[var(--sage)] text-white"
                      : "text-[var(--muted)] hover:bg-[var(--surface)] hover:text-[var(--ink)]"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Viewport arquitectónico con la textura REAL de la placa seleccionada */}
          <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#1e1c19] select-none">
            {/* Pared revestida con la placa elegida (transición suave) */}
            <img
              key={selected.id}
              src={selected.imageUrl}
              alt={`Vista previa ${selected.code} - ${selected.title}`}
              className="animate-fade-in absolute inset-0 h-full w-full object-cover object-center scale-[1.15]"
            />

            {/* Brillo realista y caída de luz ambiental */}
            <div
              className={`absolute inset-0 bg-gradient-to-br transition-all duration-500 ${activeLight.overlay}`}
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(125deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0) 42%, rgba(0,0,0,0.22) 100%)",
              }}
            />

            {/* Luz LED ambiental superior en modo Noche LED */}
            {light === "night" && (
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-28"
                style={{
                  background:
                    "radial-gradient(ellipse at top, rgba(255, 224, 160, 0.52), transparent 72%)",
                }}
              />
            )}

            {/* Etiqueta flotante del modelo activo */}
            <div className="absolute left-4 top-4 z-20 rounded-full bg-black/70 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
              <span className="text-[#e6c88a]">{selected.code}</span> · {selected.title}
            </div>

            {/* ESCENA 1: LIVING / TV */}
            {room === "living" && (
              <>
                {/* Zócalo y piso madera */}
                <div className="absolute inset-x-0 bottom-0 h-[18%] bg-gradient-to-b from-[#6e553e] to-[#4a3726] border-t-4 border-[#f3efe7]" />
                {/* TV minimalista flotante con retroiluminación sutil */}
                <div className="absolute left-1/2 top-[18%] h-[42%] w-[54%] -translate-x-1/2 rounded-md border-[5px] border-[#111] bg-gradient-to-tr from-[#0d0f12] via-[#1c2128] to-[#0a0c0f] shadow-[0_24px_45px_rgba(0,0,0,0.65)]">
                  {light === "night" && (
                    <div className="absolute -inset-2 -z-10 rounded-lg bg-amber-300/35 blur-xl" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/15" />
                </div>
                {/* Rack flotante de roble/taupe */}
                <div className="absolute bottom-[20%] left-1/2 flex h-[13%] w-[64%] -translate-x-1/2 items-center justify-around rounded-sm border-t border-white/20 bg-gradient-to-b from-[#9c8872] to-[#746350] shadow-[0_18px_30px_rgba(0,0,0,0.45)]">
                  <span className="h-1 w-8 rounded-full bg-black/25" />
                  <span className="h-1 w-8 rounded-full bg-black/25" />
                  <span className="h-1 w-8 rounded-full bg-black/25" />
                </div>
                {/* Jarrón decorativo sobre el rack */}
                <div className="absolute bottom-[33%] left-[22%] h-8 w-5 rounded-t-full rounded-b-md bg-[#ede8de] shadow-md" />
              </>
            )}

            {/* ESCENA 2: COCINA / MESADA */}
            {room === "cocina" && (
              <>
                {/* Alacena superior minimalista taupe */}
                <div className="absolute inset-x-0 top-0 h-[22%] border-b border-black/20 bg-gradient-to-b from-[#8f8274] to-[#7a6e61] shadow-[0_12px_28px_rgba(0,0,0,0.35)]">
                  <div className="absolute inset-x-0 bottom-0 h-1 bg-amber-200/75 shadow-[0_4px_20px_rgba(255,220,150,0.85)]" />
                </div>
                {/* Mesada blanca cuarzo */}
                <div className="absolute inset-x-0 bottom-[22%] h-[7%] bg-gradient-to-b from-[#f8f6f2] to-[#ddd8ce] shadow-[0_-4px_16px_rgba(0,0,0,0.2)]" />
                {/* Bajomesada */}
                <div className="absolute inset-x-0 bottom-0 h-[22%] bg-gradient-to-b from-[#84776a] to-[#63584d]" />
                {/* Grifería dorada minimalista */}
                <div className="absolute bottom-[29%] left-1/2 -translate-x-1/2">
                  <div className="h-14 w-10 rounded-t-full border-t-[4px] border-l-[4px] border-r-[4px] border-[#c8a45c] shadow" />
                </div>
              </>
            )}

            {/* ESCENA 3: BAÑO / ESPEJO */}
            {room === "bano" && (
              <>
                {/* Espejo circular con retroiluminación */}
                <div className="absolute left-1/2 top-[13%] h-[46%] aspect-square -translate-x-1/2 rounded-full border-2 border-[#d4af37]/80 bg-gradient-to-tr from-[#cfd5d8]/85 via-[#eef2f3]/90 to-white/95 shadow-[0_18px_40px_rgba(0,0,0,0.45)]">
                  {light === "night" && (
                    <div className="absolute -inset-3 -z-10 rounded-full bg-amber-200/50 blur-xl" />
                  )}
                </div>
                {/* Bacha blanca + vanitory madera */}
                <div className="absolute bottom-[24%] left-1/2 h-[10%] w-[26%] -translate-x-1/2 rounded-b-2xl border-t border-white bg-gradient-to-b from-white to-[#e3dfd7] shadow-md" />
                <div className="absolute bottom-0 left-1/2 h-[24%] w-[52%] -translate-x-1/2 border-t-4 border-[#f5f2eb] bg-gradient-to-b from-[#8e7257] to-[#644e39] shadow-2xl" />
              </>
            )}
          </div>

          {/* Pie del escenario con CTA directa al carrito */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-[var(--surface)] px-5 py-4">
            <div>
              <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--sage)]">
                Diseño seleccionado
              </span>
              <strong className="font-serif-display text-2xl font-medium">
                {selected.code} · {selected.title}
              </strong>
            </div>
            <button
              type="button"
              onClick={() =>
                addItem({
                  id: `model-${selected.id}`,
                  code: selected.code,
                  title: selected.title,
                  image: selected.imageUrl,
                  unitPrice: null,
                })
              }
              className="btn-sheen inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-[var(--charcoal)] px-6 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:bg-[var(--sage)] dark:bg-[var(--sage)]"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Me encantó · Agregar</span>
            </button>
          </div>
        </div>

        {/* Selector de muestras reales */}
        <div className="flex flex-col border border-[var(--line)] bg-[var(--surface)] p-5">
          <div className="mb-3 flex items-center justify-between">
            <strong className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--ink)]">
              Elegí una placa ({available.length})
            </strong>
            <span className="text-xs text-[var(--muted)]">Tocá para probar</span>
          </div>

          <div className="grid max-h-[430px] grid-cols-3 gap-2.5 overflow-y-auto pr-1 sm:grid-cols-4 lg:grid-cols-3">
            {available.map((m) => {
              const isSelected = m.id === selected.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setSelected(m)}
                  className={`group relative cursor-pointer overflow-hidden border-2 text-left transition ${
                    isSelected
                      ? "border-[var(--sage)] ring-2 ring-[var(--sage)]/35 scale-[0.98]"
                      : "border-transparent hover:border-[var(--line)]"
                  }`}
                >
                  <div className="aspect-square w-full overflow-hidden bg-[var(--surface-soft)]">
                    <img
                      src={m.imageUrl}
                      alt={m.title}
                      loading="lazy"
                      className="h-full w-full object-cover object-bottom scale-110 transition duration-300 group-hover:scale-125"
                    />
                  </div>
                  <span className="block truncate bg-[var(--bg)] px-1.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[var(--ink)]">
                    {m.code}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
