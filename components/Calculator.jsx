"use client";

import { useState } from "react";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/components/CartContext";
import { buildWaUrl, SITE } from "@/lib/config";

function formatARS(value) {
  return `$${value.toLocaleString("es-AR")}`;
}

export default function Calculator() {
  const { addItem, setWithInstall: setCartInstall } = useCart();
  const [product, setProduct] = useState("placas");
  const [width, setWidth] = useState("3");
  const [height, setHeight] = useState("2.4");
  const [waste, setWaste] = useState(true);
  const [withInstall, setWithInstall] = useState(false);

  const w = Math.max(0.1, parseFloat(width) || 0);
  const h = Math.max(0.1, parseFloat(height) || 0);
  const area = waste ? w * h * 1.1 : w * h;
  const areaText = `${area.toFixed(2).replace(".", ",")} m²`;

  let qtyText = "Según rollo / tira";
  let priceText = "A confirmar";
  let calcCount = 1;
  let waMsg = `Hola Camila! Quiero cotizar paneles de listones o vinilos en Espacio Revestido para una superficie de ${w} m × ${h} m (${areaText}). ¿Me pasás opciones y precios?`;

  if (product === "placas") {
    calcCount = Math.ceil(area / 0.36);
    const total = Math.floor(calcCount / 10) * 45000 + (calcCount % 10) * 5000;
    qtyText = `${calcCount} ${calcCount === 1 ? "placa" : "placas"}`;
    priceText = formatARS(total);
    waMsg = `Hola Camila! Usé la calculadora de Espacio Revestido para Placas símil mármol 60x60: ${w} m × ${h} m (${areaText}). Me dio aprox. ${qtyText} (estimado ${priceText}). ¿Tienen stock?`;
  } else if (product === "piso") {
    calcCount = Math.ceil(area / 0.135);
    const total = calcCount * 3000;
    qtyText = `${calcCount} ${calcCount === 1 ? "listón" : "listones"}`;
    priceText = formatARS(total);
    waMsg = `Hola Camila! Usé la calculadora de Espacio Revestido para Piso autoadhesivo 90x15: ${w} m × ${h} m (${areaText}). Me dio aprox. ${qtyText} (estimado ${priceText}). ¿Tienen stock?`;
  }

  function handleAddCalculated() {
    if (withInstall) setCartInstall(true);
    if (product === "placas") {
      addItem(
        {
          id: "placas-marmol",
          title: "Placas símil mármol 60×60",
          image: "/img/placas-marmol.jpg",
          unitPrice: 5000,
          promo10: true,
        },
        calcCount
      );
    } else if (product === "piso") {
      addItem(
        {
          id: "piso-autoadhesivo",
          title: "Piso autoadhesivo 90×15",
          image: "/img/piso-autoadhesivo.jpg",
          unitPrice: 3000,
        },
        calcCount
      );
    } else {
      addItem(
        {
          id: `otros-${areaText}`,
          title: `Paneles / Vinilos (${areaText})`,
          image: "/img/paneles-listones.jpg",
          unitPrice: null,
        },
        1
      );
    }
  }

  if (withInstall) {
    waMsg += ` También me interesa cotizar la colocación con ${SITE.partnerName}.`;
  }

  return (
    <div className="grid items-center gap-7 rounded-[6px_36px_6px_6px] border border-[var(--line)] bg-[var(--surface)] p-6 shadow-sm md:grid-cols-[0.95fr_1.05fr] md:p-9">
      <div>
        <span className="mb-2 inline-block text-xs font-bold uppercase tracking-wider text-[var(--teal)]">
          Cálculo orientativo
        </span>
        <h2 className="mb-3 text-2xl font-extrabold sm:text-3xl">
          Estimá piezas y presupuesto al instante
        </h2>
        <p className="mb-3 text-[var(--muted)]">
          Recomendamos mantener tildado el <strong>10% extra</strong> para cubrir recortes en
          esquinas, zócalos o enchufes.
        </p>
        <p className="m-0 rounded-r-lg border-l-[3px] border-[var(--gold)] bg-[var(--surface-soft)] px-3.5 py-3 text-sm text-[var(--muted)]">
          Si preferís no encargarte de instalarlo vos, tildá la opción de colocación y cotizamos
          también la mano de obra junto a <strong>{SITE.partnerName}</strong>.
        </p>
      </div>

      <div className="flex flex-col gap-3.5">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="calc-product" className="text-sm font-semibold">
            Producto
          </label>
          <select
            id="calc-product"
            value={product}
            onChange={(e) => setProduct(e.target.value)}
            className="w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3.5 py-2.5 text-sm font-medium text-[var(--ink)]"
          >
            <option value="placas">
              Placas símil mármol (60 × 60 cm · $5.000 c/u · 10×$45.000)
            </option>
            <option value="piso">Piso autoadhesivo (90 × 15 cm · $3.000 c/u)</option>
            <option value="otros">Paneles de listones o vinilos (cálculo por m²)</option>
          </select>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="calc-width" className="text-sm font-semibold">
              Ancho (en metros)
            </label>
            <input
              id="calc-width"
              type="number"
              min="0.1"
              step="0.1"
              value={width}
              onChange={(e) => setWidth(e.target.value)}
              className="w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3.5 py-2.5 text-sm font-medium text-[var(--ink)]"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="calc-height" className="text-sm font-semibold">
              Alto o largo (en metros)
            </label>
            <input
              id="calc-height"
              type="number"
              min="0.1"
              step="0.1"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              className="w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3.5 py-2.5 text-sm font-medium text-[var(--ink)]"
            />
          </div>
        </div>

        <label className="flex cursor-pointer items-center gap-2.5 text-sm text-[var(--muted)]">
          <input
            type="checkbox"
            checked={waste}
            onChange={(e) => setWaste(e.target.checked)}
            className="h-4 w-4 accent-[var(--teal)]"
          />
          <span>Sumar 10% extra recomendado por recortes y merma</span>
        </label>

        <label className="flex cursor-pointer items-center gap-2.5 text-sm text-[var(--muted)]">
          <input
            type="checkbox"
            checked={withInstall}
            onChange={(e) => setWithInstall(e.target.checked)}
            className="h-4 w-4 accent-[var(--teal)]"
          />
          <span>
            Quiero cotizar también colocación con <strong>{SITE.partnerName}</strong> (costo
            adicional)
          </span>
        </label>

        <div className="grid grid-cols-1 gap-3 rounded-[4px_20px_4px_4px] bg-[var(--blush)] p-4 sm:grid-cols-3">
          <div>
            <span className="block text-xs text-[var(--muted)]">Superficie a cubrir</span>
            <strong className="font-display text-lg text-[var(--teal)]">{areaText}</strong>
          </div>
          <div>
            <span className="block text-xs text-[var(--muted)]">Cantidad estimada</span>
            <strong className="font-display text-lg text-[var(--teal)]">{qtyText}</strong>
          </div>
          <div>
            <span className="block text-xs text-[var(--muted)]">Presupuesto orientativo</span>
            <strong className="font-display text-lg text-[var(--teal)]">{priceText}</strong>
          </div>
        </div>

        <div className="flex flex-col gap-2.5 sm:flex-row">
          <button
            type="button"
            onClick={handleAddCalculated}
            className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-[var(--teal)] px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Agregar al carrito ({product === "otros" ? areaText : qtyText})</span>
          </button>
          <a
            href={buildWaUrl(waMsg)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center rounded-full bg-[var(--wa)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--wa-hover)]"
          >
            Enviar por WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
