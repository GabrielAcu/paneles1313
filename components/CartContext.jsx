"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { buildWaUrl, SITE } from "@/lib/config";

const STORAGE_KEY = "er-cart-v1";
const CartContext = createContext(null);

export function calcItemSubtotal(item) {
  if (typeof item.unitPrice !== "number") return null;
  if (item.promo10) {
    const packs = Math.floor(item.quantity / 10);
    const rest = item.quantity % 10;
    return packs * 45000 + rest * item.unitPrice;
  }
  return item.quantity * item.unitPrice;
}

export function formatARS(value) {
  return `$${value.toLocaleString("es-AR")}`;
}

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [withInstall, setWithInstall] = useState(false);
  const [customerNote, setCustomerNote] = useState("");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setItems(parsed);
      }
    } catch {
      // ignore storage errors
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore storage errors
    }
  }, [items, hydrated]);

  function addItem(product, qty = 1) {
    const amount = Math.max(1, Number(qty) || 1);
    setItems((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, quantity: i.quantity + amount } : i
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          title: product.title,
          code: product.code || "",
          image: product.image || "/img/placas-marmol.jpg",
          unitPrice: typeof product.unitPrice === "number" ? product.unitPrice : null,
          promo10: Boolean(product.promo10),
          quantity: amount,
        },
      ];
    });
    setIsOpen(true);
  }

  function updateQty(id, delta) {
    setItems((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.quantity > 0)
    );
  }

  function removeItem(id) {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }

  function clearCart() {
    setItems([]);
  }

  const totalCount = items.reduce((sum, i) => sum + i.quantity, 0);
  const pricedTotal = items.reduce((sum, i) => {
    const sub = calcItemSubtotal(i);
    return sum + (sub || 0);
  }, 0);
  const hasUnpriced = items.some((i) => typeof i.unitPrice !== "number");

  function buildOrderWhatsAppUrl() {
    const lines = [
      `Hola ${SITE.contactName}! Te paso mi pedido desde ${SITE.brand}:`,
      "",
      ...items.map((item) => {
        const sub = calcItemSubtotal(item);
        const label = item.code ? `${item.code} · ${item.title}` : item.title;
        const pricePart = sub !== null ? formatARS(sub) : "Precio a confirmar";
        return `• ${item.quantity}x ${label} — ${pricePart}`;
      }),
      "",
    ];

    if (pricedTotal > 0) {
      lines.push(
        `Estimado${hasUnpriced ? " (productos con precio)" : ""}: ${formatARS(pricedTotal)}`
      );
    }
    if (hasUnpriced) {
      lines.push("*(Algunos ítems requieren confirmar precio según medida/rollo)*");
    }
    if (withInstall) {
      lines.push(`+ También quiero cotizar colocación con ${SITE.partnerName}.`);
    }
    if (customerNote.trim()) {
      lines.push(`Nota / zona: ${customerNote.trim()}`);
    }
    lines.push("", "¿Me confirmás stock y total?");

    return buildWaUrl(lines.join("\n"));
  }

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        setIsOpen,
        withInstall,
        setWithInstall,
        customerNote,
        setCustomerNote,
        addItem,
        updateQty,
        removeItem,
        clearCart,
        totalCount,
        pricedTotal,
        hasUnpriced,
        buildOrderWhatsAppUrl,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
