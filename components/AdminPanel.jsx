"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Database, LogOut, Plus, Trash2 } from "lucide-react";

const CAT_LABELS = {
  marmol: "Mármol clásico",
  color: "Mármol en color",
  especiales: "Madera, azulejo y 3D",
};

export default function AdminPanel({ initialModels = [], source = "json" }) {
  const router = useRouter();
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

  async function handleLogout() {
    await fetch("/api/admin/auth", { method: "DELETE" });
    router.refresh();
  }

  const inStockCount = models.filter((m) => m.inStock).length;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border border-[var(--sage)]/40 bg-[var(--surface)] px-5 py-4 text-sm">
        <div className="flex items-center gap-2.5">
          <Database className="h-4 w-4 text-[var(--sage)]" />
          <span>
            <strong>Origen de datos:</strong>{" "}
            {source === "neon"
              ? "Conectado a Neon PostgreSQL"
              : "Modo local (JSON) · Listo para conectar Neon vía DATABASE_URL en Vercel"}
          </span>
        </div>
        <div className="flex items-center gap-4">
          <Link
            href="/modelos"
            className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--sage)] underline underline-offset-4"
          >
            Ver catálogo →
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--line)] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink)] hover:border-red-600 hover:text-red-600"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Cerrar sesión</span>
          </button>
        </div>
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-[360px_1fr]">
        <div className="border border-[var(--line)] bg-[var(--surface)] p-6">
          <h2 className="mb-5 text-2xl font-medium">Subir nuevo modelo</h2>
          <form onSubmit={handleAdd} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="adm-code" className="text-xs font-bold uppercase tracking-[0.12em]">
                Código
              </label>
              <input
                id="adm-code"
                required
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Ej: Cód. 260"
                className="min-h-11 border border-[var(--line)] bg-[var(--bg)] px-3.5 py-2 text-sm text-[var(--ink)]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="adm-title" className="text-xs font-bold uppercase tracking-[0.12em]">
                Nombre / descripción
              </label>
              <input
                id="adm-title"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ej: Mármol Arena y Oro"
                className="min-h-11 border border-[var(--line)] bg-[var(--bg)] px-3.5 py-2 text-sm text-[var(--ink)]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="adm-category" className="text-xs font-bold uppercase tracking-[0.12em]">
                Categoría
              </label>
              <select
                id="adm-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="min-h-11 border border-[var(--line)] bg-[var(--bg)] px-3.5 py-2 text-sm text-[var(--ink)]"
              >
                <option value="marmol">Mármol clásico</option>
                <option value="color">Mármol en color</option>
                <option value="especiales">Madera, azulejo y 3D</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="adm-image" className="text-xs font-bold uppercase tracking-[0.12em]">
                URL de imagen (opcional)
              </label>
              <input
                id="adm-image"
                type="url"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://... (Cloudinary / Vercel Blob)"
                className="min-h-11 border border-[var(--line)] bg-[var(--bg)] px-3.5 py-2 text-sm text-[var(--ink)]"
              />
            </div>

            <button
              type="submit"
              disabled={busy}
              className="btn-sheen inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full bg-[var(--charcoal)] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:bg-[var(--sage)] disabled:opacity-50 dark:bg-[var(--sage)]"
            >
              <Plus className="h-4 w-4" />
              <span>{busy ? "Guardando..." : "Agregar al catálogo"}</span>
            </button>

            {statusMsg && (
              <p className="m-0 text-xs font-semibold text-[var(--sage)]">{statusMsg}</p>
            )}
          </form>
        </div>

        <div className="border border-[var(--line)] bg-[var(--surface)] p-6">
          <div className="mb-5">
            <h2 className="text-2xl font-medium">Modelos cargados</h2>
            <small className="text-xs text-[var(--muted)]">
              {models.length} modelos ({inStockCount} en stock · {models.length - inStockCount} sin
              stock)
            </small>
          </div>

          <div className="grid gap-3">
            {models.map((m) => (
              <div
                key={m.id}
                className="flex flex-wrap items-center justify-between gap-3 border border-[var(--line)] bg-[var(--bg)] p-3"
              >
                <div className="flex items-center gap-3.5">
                  <img
                    src={m.imageUrl}
                    alt={m.title}
                    className="h-16 w-14 shrink-0 object-cover"
                  />
                  <div>
                    <strong className="block text-sm font-semibold">
                      {m.code} · {m.title}
                    </strong>
                    <small className="text-xs text-[var(--muted)]">
                      {CAT_LABELS[m.category] || m.category}
                    </small>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wide ${
                      m.inStock
                        ? "bg-[var(--sage)]/15 text-[var(--sage)]"
                        : "bg-red-500/15 text-red-600"
                    }`}
                  >
                    {m.inStock ? "En stock" : "Sin stock"}
                  </span>

                  <button
                    type="button"
                    onClick={() => handleToggleStock(m)}
                    className="min-h-9 cursor-pointer rounded-full border border-[var(--line)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink)] hover:border-[var(--sage)] hover:text-[var(--sage)]"
                  >
                    {m.inStock ? "Sin stock" : "En stock"}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(m.id)}
                    aria-label={`Quitar ${m.code}`}
                    className="inline-flex min-h-9 cursor-pointer items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink)] hover:border-red-600 hover:text-red-600"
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
