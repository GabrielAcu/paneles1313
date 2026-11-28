"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Search, ShoppingBag, X } from "lucide-react";
import { useCart } from "@/components/CartContext";
import Reveal from "@/components/Reveal";
import { buildWaUrl, MODEL_CATEGORIES } from "@/lib/config";

export default function ModelsGallery({ initialModels = [], limit = 0, showControls = true }) {
  const [models] = useState(initialModels);
  const { addItem } = useCart();
  const [category, setCategory] = useState("todos");
  const [query, setQuery] = useState("");
  const [lightboxIdx, setLightboxIdx] = useState(null);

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
      return `Hola Camila! Vi que el modelo ${m.code} (${m.title}) figura sin stock en Espacio Revestido. ¿Cuándo vuelve a entrar?`;
    }
    return `Hola Camila! Me gustó el modelo ${m.code} (${m.title}) de Espacio Revestido. ¿Tenés stock y precio?`;
  }

  const activeModal = lightboxIdx !== null ? filtered[lightboxIdx] : null;

  return (
    <>
      {showControls && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar modelos">
            {MODEL_CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setCategory(c.id)}
                className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-semibold transition ${
                  category === c.id
                    ? "border-[var(--teal)] bg-[var(--teal)] text-white"
                    : "border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] hover:border-[var(--teal)] hover:text-[var(--ink)]"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="relative w-full max-w-xs">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted)]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar por código o color (ej: 152)..."
              aria-label="Buscar modelo por código o color"
              className="w-full rounded-full border border-[var(--line)] bg-[var(--surface)] py-2.5 pl-10 pr-4 text-sm text-[var(--ink)] outline-none focus:border-[var(--teal)]"
            />
          </div>
        </div>
      )}

      {filtered.length === 0 ? (
        <p className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-8 text-center text-[var(--muted)]">
          No encontramos modelos que coincidan con tu búsqueda.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {filtered.map((m, idx) => (
            <Reveal key={m.id} variant="scale" delay={(idx % 5) * 65} className="flex">
              <article className="glass-card group flex w-full flex-col overflow-hidden rounded-[4px_22px_4px_4px] border border-[var(--line)] shadow-sm hover:border-[var(--teal)]">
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
                    className={`h-full w-full object-cover transition duration-500 group-hover:scale-108 ${
                      !m.inStock ? "grayscale-[45%] brightness-75" : ""
                    }`}
                  />
                  <span className="font-display absolute left-2.5 top-2.5 rounded-full bg-black/80 px-2.5 py-1 text-xs font-bold text-white backdrop-blur-sm">
                    {m.code}
                  </span>
                  {!m.inStock && (
                    <span className="font-display absolute bottom-2.5 right-2.5 rounded-full bg-red-600 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white shadow">
                      Sin stock
                    </span>
                  )}
                </button>

                <div className="flex flex-1 flex-col gap-2.5 p-3.5">
                  <h3 className="text-sm font-bold leading-snug">{m.title}</h3>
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
                      className="btn-sheen mt-auto inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[var(--teal)] px-3 py-2 text-xs font-semibold text-white transition hover:opacity-95"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      <span>Agregar</span>
                    </button>
                  ) : (
                    <a
                      href={buildWaUrl(waMessageFor(m))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-auto inline-flex w-full items-center justify-center rounded-full border border-[var(--line)] bg-transparent px-3 py-2 text-xs font-semibold text-[var(--ink)] transition hover:border-[var(--ink)]"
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
          className="animate-fade-in fixed inset-0 z-50 grid place-items-center bg-black/80 p-4 backdrop-blur-md"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="animate-modal-pop relative w-full max-w-[620px] overflow-hidden rounded-[8px_28px_8px_8px] border border-[var(--line)] bg-[var(--surface)]/95 shadow-2xl backdrop-blur-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Cerrar vista ampliada"
              className="absolute right-3 top-3 z-10 grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-black/75 text-white hover:bg-[var(--teal)]"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() =>
                setLightboxIdx((i) => (i - 1 + filtered.length) % filtered.length)
              }
              aria-label="Modelo anterior"
              className="absolute left-3 top-[42%] z-10 grid h-10 w-10 cursor-pointer place-items-center rounded-full bg-black/75 text-white hover:bg-[var(--teal)]"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <img
              src={activeModal.imageUrl}
              alt={`${activeModal.code} - ${activeModal.title}`}
              className="max-h-[70vh] w-full bg-[#101517] object-contain"
            />

            <button
              type="button"
              onClick={() => setLightboxIdx((i) => (i + 1) % filtered.length)}
              aria-label="Modelo siguiente"
              className="absolute right-3 top-[42%] z-10 grid h-10 w-10 cursor-pointer place-items-center rounded-full bg-black/75 text-white hover:bg-[var(--teal)]"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            <div className="flex flex-wrap items-center justify-between gap-3 p-4">
              <div>
                <span className="text-xs font-bold uppercase text-[var(--teal)]">
                  {activeModal.code}
                  {!activeModal.inStock ? " · SIN STOCK" : ""}
                </span>
                <h3 className="text-lg font-bold">{activeModal.title}</h3>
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
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[var(--teal)] px-4 py-2 text-sm font-semibold text-white hover:opacity-90"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    <span>Agregar al carrito</span>
                  </button>
                )}
                <a
                  href={buildWaUrl(waMessageFor(activeModal))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-[var(--wa)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--wa-hover)]"
                >
                  {activeModal.inStock ? "Consultar directo" : "Consultar reposición"}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
