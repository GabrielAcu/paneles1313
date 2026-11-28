"use client";

import { useEffect } from "react";
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { calcItemSubtotal, formatARS, useCart } from "@/components/CartContext";
import { SITE } from "@/lib/config";

export default function CartDrawer() {
  const {
    items,
    isOpen,
    setIsOpen,
    withInstall,
    setWithInstall,
    customerNote,
    setCustomerNote,
    updateQty,
    removeItem,
    clearCart,
    totalCount,
    pricedTotal,
    hasUnpriced,
    buildOrderWhatsAppUrl,
  } = useCart();

  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape" && isOpen) setIsOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, setIsOpen]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Carrito de pedido"
      className="animate-fade-in fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm"
      onClick={() => setIsOpen(false)}
    >
      <div
        className="animate-slide-right flex h-full w-full max-w-md flex-col border-l border-[var(--line)] bg-[var(--surface)]/95 shadow-2xl backdrop-blur-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="marble-surface flex items-center justify-between border-b-2 border-[var(--gold)] px-5 py-4">
          <div className="flex items-center gap-2.5 rounded-full bg-[var(--nav-pill)] px-3.5 py-1.5 backdrop-blur-sm">
            <ShoppingBag className="h-4 w-4 text-[var(--teal)]" />
            <strong className="font-display text-base">
              Tu pedido ({totalCount})
            </strong>
          </div>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Cerrar carrito"
            className="grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-[var(--gold)]/50 bg-[var(--nav-pill)] text-[var(--ink)] hover:border-[var(--teal)]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 text-center text-[var(--muted)]">
              <ShoppingBag className="h-12 w-12 opacity-30" />
              <p className="m-0 font-semibold text-[var(--ink)]">Tu carrito está vacío</p>
              <p className="m-0 max-w-xs text-sm">
                Agregá placas, pisos o modelos del catálogo para armar tu pedido y enviárselo listo
                a {SITE.contactName} por WhatsApp.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {items.map((item) => {
                const sub = calcItemSubtotal(item);
                return (
                  <div
                    key={item.id}
                    className="flex gap-3 rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-3"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-18 w-16 shrink-0 rounded-xl object-cover"
                    />
                    <div className="flex flex-1 flex-col gap-1">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          {item.code && (
                            <span className="block text-[11px] font-bold uppercase text-[var(--teal)]">
                              {item.code}
                            </span>
                          )}
                          <strong className="font-display text-sm leading-tight">
                            {item.title}
                          </strong>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          aria-label={`Quitar ${item.title}`}
                          className="cursor-pointer p-1 text-[var(--muted)] hover:text-red-500"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-auto flex items-center justify-between pt-1">
                        <div className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-1.5 py-0.5">
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, -1)}
                            aria-label="Restar cantidad"
                            className="grid h-6 w-6 cursor-pointer place-items-center rounded-full hover:bg-[var(--surface-soft)]"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-6 text-center text-xs font-bold">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, 1)}
                            aria-label="Sumar cantidad"
                            className="grid h-6 w-6 cursor-pointer place-items-center rounded-full hover:bg-[var(--surface-soft)]"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <span className="font-display text-sm font-bold text-[var(--teal)]">
                          {sub !== null ? formatARS(sub) : "A confirmar"}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}

              <button
                type="button"
                onClick={clearCart}
                className="self-end text-xs font-semibold text-[var(--muted)] underline hover:text-red-500"
              >
                Vaciar carrito
              </button>
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="space-y-3 border-t border-[var(--line)] bg-[var(--surface)] p-5">
            <label className="flex cursor-pointer items-center gap-2.5 text-xs text-[var(--muted)]">
              <input
                type="checkbox"
                checked={withInstall}
                onChange={(e) => setWithInstall(e.target.checked)}
                className="h-4 w-4 accent-[var(--teal)]"
              />
              <span>
                Incluir cotización de colocación con <strong>{SITE.partnerName}</strong> (costo
                adicional)
              </span>
            </label>

            <input
              type="text"
              value={customerNote}
              onChange={(e) => setCustomerNote(e.target.value)}
              placeholder="Tu nombre, zona o medidas (opcional)..."
              className="w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3.5 py-2 text-xs text-[var(--ink)]"
            />

            <div className="flex items-baseline justify-between">
              <span className="text-sm text-[var(--muted)]">
                {hasUnpriced ? "Subtotal orientativo" : "Total estimado"}
              </span>
              <strong className="font-display text-xl text-[var(--teal)]">
                {pricedTotal > 0 ? formatARS(pricedTotal) : "A confirmar"}
              </strong>
            </div>

            <a
              href={buildOrderWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sheen inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--wa)] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[var(--wa-hover)]"
            >
              <MessageCircle className="h-5 w-5" />
              <span>Enviar pedido por WhatsApp a {SITE.contactName}</span>
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
