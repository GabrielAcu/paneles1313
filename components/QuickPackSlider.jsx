"use client";

import { useState } from "react";
import { ShoppingBag, Sparkles } from "lucide-react";
import { formatARS, useCart } from "@/components/CartContext";

export default function QuickPackSlider() {
  const [meters, setMeters] = useState(3.6);
  const { addItem } = useCart();

  const areaWithWaste = meters * 1.1;
  const placas = Math.max(1, Math.ceil(areaWithWaste / 0.36));
  const packs10 = Math.floor(placas / 10);
  const rest = placas % 10;
  const totalPrice = packs10 * 45000 + rest * 5000;
  const regularPrice = placas * 5000;
  const savings = regularPrice - totalPrice;

  return (
    <section className="mx-auto max-w-[1200px] px-6 py-16">
      <div className="grid items-center gap-8 border border-[var(--line)] bg-[var(--surface)] p-7 shadow-sm sm:p-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <span className="mb-2 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[var(--sage)]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Cotizador express</span>
          </span>
          <h2 className="mb-2 text-3xl font-medium sm:text-4xl">
            Mové la barra y calculá tus placas en 5 segundos
          </h2>
          <p className="mb-6 text-sm text-[var(--muted)]">
            Placas símil mármol 60×60 cm ($5.000 c/u · <strong>Pack x10 a $45.000</strong>). Ya
            incluye el 10% extra recomendado por recortes.
          </p>

          <div className="mb-2 flex items-baseline justify-between">
            <label htmlFor="quick-m2" className="text-xs font-bold uppercase tracking-[0.14em]">
              Superficie de tu pared
            </label>
            <strong className="font-serif-display text-3xl font-semibold text-[var(--sage)]">
              {meters.toFixed(1).replace(".", ",")} m²
            </strong>
          </div>

          <input
            id="quick-m2"
            type="range"
            min="1"
            max="20"
            step="0.5"
            value={meters}
            onChange={(e) => setMeters(parseFloat(e.target.value))}
            className="h-2.5 w-full cursor-pointer accent-[var(--sage)]"
          />
          <div className="mt-1 flex justify-between text-[11px] text-[var(--muted)]">
            <span>1 m² (frente chico)</span>
            <span>6 m² (pared estándar)</span>
            <span>20 m² (ambiente completo)</span>
          </div>
        </div>

        <div className="flex flex-col gap-4 border border-[var(--line)] bg-[var(--bg)] p-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <span className="block text-[11px] uppercase tracking-[0.12em] text-[var(--muted)]">
                Necesitás aprox.
              </span>
              <strong className="font-serif-display text-3xl font-semibold text-[var(--ink)]">
                {placas} placas
              </strong>
            </div>
            <div>
              <span className="block text-[11px] uppercase tracking-[0.12em] text-[var(--muted)]">
                Total con promo
              </span>
              <strong className="font-serif-display text-3xl font-semibold text-[var(--sage)]">
                {formatARS(totalPrice)}
              </strong>
            </div>
          </div>

          {savings > 0 && (
            <p className="m-0 rounded-lg bg-[var(--sage)]/15 px-3.5 py-2 text-xs font-semibold text-[var(--sage)]">
              ✦ Ahorrás {formatARS(savings)} llevando {packs10}{" "}
              {packs10 === 1 ? "pack de 10" : "packs de 10"} placas.
            </p>
          )}

          <button
            type="button"
            onClick={() =>
              addItem(
                {
                  id: "placas-marmol",
                  title: "Placas símil mármol 60×60",
                  image: "/img/placas-marmol.jpg",
                  unitPrice: 5000,
                  promo10: true,
                },
                placas
              )
            }
            className="btn-sheen inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[var(--charcoal)] px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:bg-[var(--sage)] dark:bg-[var(--sage)]"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Agregar {placas} placas al carrito</span>
          </button>
        </div>
      </div>
    </section>
  );
}
