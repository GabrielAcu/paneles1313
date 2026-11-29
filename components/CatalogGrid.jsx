"use client";

import { useState } from "react";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/components/CartContext";
import Reveal from "@/components/Reveal";
import { buildWaUrl, MAIN_PRODUCTS } from "@/lib/config";

const FILTERS = [
  { id: "todos", label: "Todos" },
  { id: "paredes", label: "Paredes" },
  { id: "pisos", label: "Pisos" },
  { id: "muebles", label: "Cocina y muebles" },
];

export default function CatalogGrid() {
  const [active, setActive] = useState("todos");
  const { addItem } = useCart();

  const visible =
    active === "todos"
      ? MAIN_PRODUCTS
      : MAIN_PRODUCTS.filter((p) => p.categories.includes(active));

  return (
    <section className="mx-auto max-w-[1200px] px-6 py-20" id="productos">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <div>
          <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-[var(--sage)]">
            Colección principal
          </span>
          <h2 className="text-4xl font-medium tracking-tight sm:text-5xl">
            Revestimientos para cada superficie
          </h2>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar productos">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setActive(f.id)}
              className={`min-h-10 cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] transition ${
                active === f.id
                  ? "border-[var(--charcoal)] bg-[var(--charcoal)] text-white dark:border-[var(--sage)] dark:bg-[var(--sage)]"
                  : "border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] hover:border-[var(--ink)] hover:text-[var(--ink)]"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {visible.map((p, idx) => (
          <Reveal key={p.id} variant="up" delay={idx * 80} className="flex">
            <article className="editorial-card group flex w-full flex-col overflow-hidden">
              <div className="relative overflow-hidden bg-[var(--surface-soft)]">
                <img
                  src={p.image}
                  alt={p.alt}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 bg-[#f7f5f0]/95 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#22211e]">
                  {p.tag}
                </span>
              </div>

              <div className="flex flex-1 flex-col gap-3 p-6">
                <h3 className="text-2xl font-medium leading-tight">{p.title}</h3>
                <p className="m-0 text-sm text-[var(--muted)]">{p.description}</p>
                <p className="m-0 border-t border-[var(--line)] pt-3 text-xs text-[var(--muted)]">
                  <strong className="text-[var(--ink)]">{p.specs[0][0]}:</strong> {p.specs[0][1]}
                </p>

                <span className="mt-1 text-sm font-bold text-[var(--sage)]">{p.price}</span>

                <div className="mt-auto flex flex-col gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      addItem({
                        id: p.id,
                        title: p.title,
                        image: p.image,
                        unitPrice: p.unitPrice,
                        promo10: p.promo10,
                      })
                    }
                    className="btn-sheen inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[var(--charcoal)] px-4 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:bg-[var(--sage)] dark:bg-[var(--sage)] dark:hover:bg-[var(--sage-dark)]"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" />
                    <span>Agregar</span>
                  </button>
                  <a
                    href={buildWaUrl(p.waMsg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 w-full items-center justify-center rounded-full border border-[var(--line)] px-4 py-2 text-xs font-semibold text-[var(--muted)] transition hover:border-[var(--ink)] hover:text-[var(--ink)]"
                  >
                    Consultar por WhatsApp
                  </a>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
