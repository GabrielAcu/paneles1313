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
    <section className="mx-auto max-w-[1120px] px-5 py-10" id="productos">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="mb-2 inline-block text-xs font-bold uppercase tracking-wider text-[var(--teal)]">
            Rubros principales
          </span>
          <h2 className="text-2xl font-extrabold sm:text-4xl">
            Qué tenemos para renovar tu hogar
          </h2>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar productos">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setActive(f.id)}
              className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-semibold transition ${
                active === f.id
                  ? "border-[var(--teal)] bg-[var(--teal)] text-white"
                  : "border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] hover:border-[var(--teal)] hover:text-[var(--ink)]"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {visible.map((p, idx) => (
          <Reveal key={p.id} variant="up" delay={idx * 90} className="flex">
            <article className="glass-card group flex w-full flex-col overflow-hidden rounded-[4px_28px_4px_4px] border border-[var(--line)] shadow-sm hover:border-[var(--teal)]">
              <div className="relative overflow-hidden">
                <img
                  src={p.image}
                  alt={p.alt}
                  className="h-[215px] w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-black/75 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                  {p.tag}
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-2.5 p-5">
                <h3 className="text-xl font-bold">{p.title}</h3>
                <p className="m-0 text-sm text-[var(--muted)]">{p.description}</p>
                <ul className="m-0 flex list-none flex-col gap-1 border-t border-dashed border-[var(--line)] pt-2.5 text-xs text-[var(--muted)]">
                  {p.specs.map(([label, val]) => (
                    <li key={label}>
                      <strong className="text-[var(--ink)]">{label}:</strong> {val}
                    </li>
                  ))}
                </ul>
                <span className="font-display mt-1 text-lg font-bold text-[var(--teal)]">
                  {p.price}
                </span>
                <div className="mt-auto flex flex-col gap-2 pt-1">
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
                    className="btn-sheen inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[var(--teal)] px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-95"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    <span>Agregar al carrito</span>
                  </button>
                  <a
                    href={buildWaUrl(p.waMsg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center rounded-full border border-[var(--line)] px-4 py-2 text-xs font-semibold text-[var(--ink)] transition hover:border-[var(--wa)] hover:text-[var(--wa)]"
                  >
                    Consultar directo por WhatsApp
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
