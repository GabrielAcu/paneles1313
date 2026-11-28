"use client";

import { useState } from "react";
import Link from "next/link";
import { Database, Plus, Trash2 } from "lucide-react";

const CAT_LABELS = {
  marmol: "Mármol clásico",
  color: "Mármol en color",
  especiales: "Madera, azulejo y 3D",
};

export default function AdminPanel({ initialModels = [], source = "json" }) {
  const [models, setModels] = useState(initialModels);
  const [code, setCode] = useState("");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("marmol");
  const [imageUrl, setImageUrl] = useState("");
  const [busy, setBusy] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");

  async function handleAdd(e) {
    e.preventDefault();
    if (!code.trim() || !title.trim()) return;
    setBusy(true);
    setStatusMsg("");
    try {
      const res = await fetch("/api/models", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, title, category, imageUrl }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Error al guardar");
      setModels((prev) => [data.model, ...prev]);
      setCode("");
      setTitle("");
      setImageUrl("");
      setStatusMsg(`Modelo ${data.model.code} agregado.`);
    } catch (err) {
      setStatusMsg(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function handleToggleStock(model) {
    const nextStock = !model.inStock;
    const res = await fetch(`/api/models/${model.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ inStock: nextStock }),
    });
    if (res.ok) {
      setModels((prev) =>
        prev.map((m) => (m.id === model.id ? { ...m, inStock: nextStock } : m))
      );
    }
  }

  async function handleDelete(id) {
    const res = await fetch(`/api/models/${id}`, { method: "DELETE" });
    if (res.ok) {
      setModels((prev) => prev.filter((m) => m.id !== id));
    }
  }

  const inStockCount = models.filter((m) => m.inStock).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[4px_20px_4px_4px] border border-[var(--gold)] bg-[var(--gold)]/15 px-4 py-3 text-sm">
        <div className="flex items-center gap-2">
          <Database className="h-4 w-4 text-[var(--gold)]" />
          <span>
            <strong>Origen de datos:</strong>{" "}
            {source === "neon"
              ? "Conectado a Neon PostgreSQL"
              : "Modo local (data/modelos.json) · Listo para conectar Neon vía DATABASE_URL en Vercel"}
          </span>
        </div>
        <Link
          href="/modelos"
          className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1 text-xs font-semibold text-[var(--teal)] hover:border-[var(--teal)]"
        >
          Ver catálogo en la web →
        </Link>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[360px_1fr]">
        <div className="rounded-[6px_28px_6px_6px] border border-[var(--line)] bg-[var(--surface)] p-6 shadow-sm">
          <h2 className="mb-4 text-xl font-bold">Subir nuevo modelo</h2>
          <form onSubmit={handleAdd} className="flex flex-col gap-3.5">
            <div className="flex flex-col gap-1">
              <label htmlFor="adm-code" className="text-sm font-semibold">
                Código
              </label>
              <input
                id="adm-code"
                required
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Ej: Cód. 260"
                className="rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--ink)]"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="adm-title" className="text-sm font-semibold">
                Nombre / descripción
              </label>
              <input
                id="adm-title"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ej: Mármol Arena y Oro"
                className="rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--ink)]"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="adm-category" className="text-sm font-semibold">
                Categoría
              </label>
              <select
                id="adm-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--ink)]"
              >
                <option value="marmol">Mármol clásico</option>
                <option value="color">Mármol en color</option>
                <option value="especiales">Madera, azulejo y 3D</option>
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="adm-image" className="text-sm font-semibold">
                URL de imagen (opcional)
              </label>
              <input
                id="adm-image"
                type="url"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://... (Cloudinary / Vercel Blob)"
                className="rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--ink)]"
              />
            </div>

            <button
              type="submit"
              disabled={busy}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[var(--teal)] px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
            >
              <Plus className="h-4 w-4" />
              <span>{busy ? "Guardando..." : "Agregar al catálogo"}</span>
            </button>

            {statusMsg && (
              <p className="m-0 text-xs font-semibold text-[var(--teal)]">{statusMsg}</p>
            )}
          </form>
        </div>

        <div className="rounded-[6px_28px_6px_6px] border border-[var(--line)] bg-[var(--surface)] p-6 shadow-sm">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-xl font-bold">Modelos cargados</h2>
              <small className="text-[var(--muted)]">
                {models.length} modelos ({inStockCount} en stock · {models.length - inStockCount}{" "}
                sin stock)
              </small>
            </div>
          </div>

          <div className="grid gap-3">
            {models.map((m) => (
              <div
                key={m.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--line)] bg-[var(--bg)] p-3"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={m.imageUrl}
                    alt={m.title}
                    className="h-16 w-14 shrink-0 rounded-lg object-cover"
                  />
                  <div>
                    <strong className="font-display block text-sm">
                      {m.code} · {m.title}
                    </strong>
                    <small className="text-xs text-[var(--muted)]">
                      {CAT_LABELS[m.category] || m.category}
                    </small>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                      m.inStock
                        ? "bg-[var(--teal)]/15 text-[var(--teal)]"
                        : "bg-red-500/15 text-red-500"
                    }`}
                  >
                    {m.inStock ? "En stock" : "Sin stock"}
                  </span>

                  <button
                    type="button"
                    onClick={() => handleToggleStock(m)}
                    className="cursor-pointer rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1.5 text-xs font-semibold text-[var(--ink)] hover:border-[var(--teal)] hover:text-[var(--teal)]"
                  >
                    {m.inStock ? "Marcar sin stock" : "Marcar en stock"}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(m.id)}
                    aria-label={`Quitar ${m.code}`}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1.5 text-xs font-semibold text-[var(--ink)] hover:border-red-500 hover:text-red-500"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Quitar</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
