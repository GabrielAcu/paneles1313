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
      className="animate-fade-in fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-xs"
      onClick={() => setIsOpen(false)}
    >
      <div
        className="animate-slide-right flex h-full w-full max-w-md flex-col border-l border-[var(--line)] bg-[var(--surface)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="editorial-nav-bg flex items-center justify-between px-6 py-5 text-white">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-4 w-4 text-white/85" />
            <strong className="text-xs font-bold uppercase tracking-[0.18em]">
              Tu pedido ({totalCount})
            </strong>
          </div>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Cerrar carrito"
            className="grid h-10 w-10 cursor-pointer place-items-center rounded-full text-white/85 transition hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 text-center text-[var(--muted)]">
              <ShoppingBag className="h-11 w-11 opacity-25" />
              <p className="font-serif-display m-0 text-2xl text-[var(--ink)]">
                Tu pedido está vacío
              </p>
              <p className="m-0 max-w-xs text-sm">
                Agregá placas, pisos o modelos del catálogo para enviarle tu pedido a uno de
                nuestros representantes por WhatsApp.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-3.5">
              {items.map((item) => {
                const sub = calcItemSubtotal(item);
                return (
                  <div
                    key={item.id}
                    className="flex gap-3.5 border border-[var(--line)] bg-[var(--bg)] p-3.5"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-20 w-16 shrink-0 object-cover"
                    />
                    <div className="flex flex-1 flex-col gap-1">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          {item.code && (
                            <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--sage)]">
                              {item.code}
                            </span>
                          )}
                          <strong className="text-sm font-semibold leading-snug text-[var(--ink)]">
                            {item.title}
                          </strong>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          aria-label={`Quitar ${item.title}`}
                          className="cursor-pointer p-1 text-[var(--muted)] hover:text-red-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-auto flex items-center justify-between pt-2">
                        <div className="inline-flex items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--surface)] px-1.5 py-0.5">
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, -1)}
                            aria-label="Restar cantidad"
                            className="grid h-7 w-7 cursor-pointer place-items-center rounded-full hover:bg-[var(--surface-soft)]"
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
                            className="grid h-7 w-7 cursor-pointer place-items-center rounded-full hover:bg-[var(--surface-soft)]"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <span className="text-sm font-semibold text-[var(--ink)]">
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
                className="self-end text-xs font-medium text-[var(--muted)] underline underline-offset-4 hover:text-red-600"
              >
                Vaciar carrito
              </button>
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="space-y-3.5 border-t border-[var(--line)] bg-[var(--surface)] p-6">
            <label className="flex cursor-pointer items-center gap-2.5 text-xs text-[var(--muted)]">
              <input
                type="checkbox"
                checked={withInstall}
                onChange={(e) => setWithInstall(e.target.checked)}
                className="h-4 w-4 accent-[var(--sage)]"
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
              className="w-full rounded-full border border-[var(--line)] bg-[var(--bg)] px-4 py-2.5 text-xs text-[var(--ink)]"
            />

            <div className="flex items-baseline justify-between pt-1">
              <span className="text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
                {hasUnpriced ? "Subtotal orientativo" : "Total estimado"}
              </span>
              <strong className="font-serif-display text-2xl font-semibold text-[var(--ink)]">
                {pricedTotal > 0 ? formatARS(pricedTotal) : "A confirmar"}
              </strong>
            </div>

            <a
              href={buildOrderWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sheen inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[var(--wa)] px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:bg-[var(--wa-hover)]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Enviar pedido por WhatsApp</span>
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
