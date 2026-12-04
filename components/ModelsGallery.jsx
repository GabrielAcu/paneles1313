"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Search, ShoppingBag, X } from "lucide-react";
import { useCart } from "@/components/CartContext";
import Reveal from "@/components/Reveal";
import { buildWaUrl, MODEL_CATEGORIES } from "@/lib/config";

export default function ModelsGallery({
  initialModels = [],
  initialQuery = "",
  limit = 0,
  showControls = true,
}) {
  const [models] = useState(initialModels);
  const { addItem } = useCart();
  const [category, setCategory] = useState("todos");
  const [query, setQuery] = useState(initialQuery);
  const [lightboxIdx, setLightboxIdx] = useState(null);

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  const baseList = limit > 0 ? models.slice(0, limit) : models;
  const filtered = baseList.filter((m) => {
    const okCat = category === "todos" || m.category === category;
    const q = query.trim().toLowerCase();
    const okQ = !q || `${m.code} ${m.title}`.toLowerCase().includes(q);
    return okCat && okQ;
  });

  useEffect(() => {
    function onKeyDown(e) {
      if (lightboxIdx === null) return;
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowLeft") {
        setLightboxIdx((i) => (i - 1 + filtered.length) % filtered.length);
      }
      if (e.key === "ArrowRight") {
        setLightboxIdx((i) => (i + 1) % filtered.length);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIdx, filtered.length]);

  function waMessageFor(m) {
    if (!m.inStock) {
      return `Hola Camila! Vi que el modelo ${m.code} (${m.title}) figura sin stock en Paneles1313. ¿Cuándo vuelve a entrar?`;
    }
    return `Hola Camila! Me gustó el modelo ${m.code} (${m.title}) de Paneles1313. ¿Tenés stock y precio?`;
  }

  const activeModal = lightboxIdx !== null ? filtered[lightboxIdx] : null;

  return (
    <>
      {showControls && (
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar modelos">
            {MODEL_CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setCategory(c.id)}
                className={`min-h-10 cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] transition ${category === c.id
                    ? "border-[var(--charcoal)] bg-[var(--charcoal)] text-white dark:border-[var(--sage)] dark:bg-[var(--sage)]"
                    : "border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] hover:border-[var(--ink)] hover:text-[var(--ink)]"
                  }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="relative w-full max-w-xs">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted)]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar por código o color (ej: 152)..."
              aria-label="Buscar modelo por código o color"
              className="w-full rounded-full border border-[var(--line)] bg-[var(--surface)] py-2.5 pl-11 pr-4 text-sm text-[var(--ink)] outline-none focus:border-[var(--sage)]"
            />
          </div>
        </div>
      )}

      {filtered.length === 0 ? (
        <p className="border border-[var(--line)] bg-[var(--surface)] p-10 text-center text-sm text-[var(--muted)]">
          No encontramos modelos que coincidan con “{query}”.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {filtered.map((m, idx) => (
            <Reveal key={m.id} variant="up" delay={(idx % 4) * 65} className="flex">
              <article className="editorial-card group flex w-full flex-col overflow-hidden">
                <button
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  aria-label={`Ver en grande ${m.code} - ${m.title}`}
                  className="relative aspect-[4/5] w-full cursor-zoom-in overflow-hidden bg-[var(--surface-soft)]"
                >
                  <img
                    src={m.imageUrl}
                    alt={`${m.code} · ${m.title}`}
                    loading="lazy"
                    className={`h-full w-full object-cover object-top transition duration-700 group-hover:scale-105 ${!m.inStock ? "grayscale-[45%] brightness-75" : ""
                      }`}
                  />
                  <span className="absolute right-0 top-0 min-w-[50%] rounded-bl-xl bg-[var(--charcoal)] px-3 py-2 text-center text-[11px] font-bold uppercase tracking-[0.14em] text-[#f8f6f2] shadow-sm">
                    {m.code}
                  </span>
                  {!m.inStock && (
                    <span className="absolute bottom-3 right-3 bg-red-700 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white">
                      Sin stock
                    </span>
                  )}
                </button>

                <div className="flex flex-1 flex-col gap-3 p-4">
                  <h3 className="text-xl font-medium leading-snug">{m.title}</h3>
                  {m.inStock ? (
                    <button
                      type="button"
                      onClick={() =>
                        addItem({
                          id: `model-${m.id}`,
                          code: m.code,
                          title: m.title,
                          image: m.imageUrl,
                          unitPrice: null,
                        })
                      }
                      className="btn-sheen mt-auto inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[var(--charcoal)] px-3 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-white transition hover:bg-[var(--sage)] dark:bg-[var(--sage)] dark:hover:bg-[var(--sage-dark)]"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      <span>Agregar</span>
                    </button>
                  ) : (
                    <a
                      href={buildWaUrl(waMessageFor(m))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-auto inline-flex min-h-11 w-full items-center justify-center rounded-full border border-[var(--line)] px-3 py-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--ink)] transition hover:border-[var(--ink)]"
                    >
                      Consultar reposición
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      )}

      {activeModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="animate-fade-in fixed inset-0 z-50 grid place-items-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="animate-modal-pop relative w-full max-w-[640px] overflow-hidden border border-[var(--line)] bg-[var(--surface)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Cerrar vista ampliada"
              className="absolute right-3 top-3 z-10 grid h-10 w-10 cursor-pointer place-items-center rounded-full bg-black/70 text-white hover:bg-[var(--sage)]"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() =>
                setLightboxIdx((i) => (i - 1 + filtered.length) % filtered.length)
              }
              aria-label="Modelo anterior"
              className="absolute left-3 top-[42%] z-10 grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-black/65 text-white hover:bg-[var(--sage)]"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <img
              src={activeModal.imageUrl}
              alt={`${activeModal.code} - ${activeModal.title}`}
              className="max-h-[70vh] w-full bg-[#181816] object-contain"
            />

            <button
              type="button"
              onClick={() => setLightboxIdx((i) => (i + 1) % filtered.length)}
              aria-label="Modelo siguiente"
              className="absolute right-3 top-[42%] z-10 grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-black/65 text-white hover:bg-[var(--sage)]"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            <div className="flex flex-wrap items-center justify-between gap-4 p-5">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--sage)]">
                  {activeModal.code}
                  {!activeModal.inStock ? " · SIN STOCK" : ""}
                </span>
                <h3 className="text-2xl font-medium">{activeModal.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {activeModal.inStock && (
                  <button
                    type="button"
                    onClick={() => {
                      addItem({
                        id: `model-${activeModal.id}`,
                        code: activeModal.code,
                        title: activeModal.title,
                        image: activeModal.imageUrl,
                        unitPrice: null,
                      });
                      setLightboxIdx(null);
                    }}
                    className="btn-sheen inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full bg-[var(--charcoal)] px-5 py-2 text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-[var(--sage)]"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" />
                    <span>Agregar al pedido</span>
                  </button>
                )}
                <a
                  href={buildWaUrl(waMessageFor(activeModal))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center rounded-full bg-[var(--wa)] px-5 py-2 text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-[var(--wa-hover)]"
                >
                  {activeModal.inStock ? "Consultar" : "Consultar reposición"}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
