"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Lock } from "lucide-react";
import { SITE } from "@/lib/config";

export default function AdminPinGate() {
  const router = useRouter();
  const [digits, setDigits] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const inputsRef = useRef([]);

  async function submitPin(pinValue) {
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: pinValue }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "PIN incorrecto.");
        setDigits(["", "", "", "", "", ""]);
        inputsRef.current[0]?.focus();
        return;
      }
      router.refresh();
    } catch {
      setError("No se pudo conectar. Intentá de nuevo.");
    } finally {
      setBusy(false);
    }
  }

  function handleChange(idx, val) {
    const clean = val.replace(/\D/g, "");
    if (!clean) {
      const next = [...digits];
      next[idx] = "";
      setDigits(next);
      return;
    }

    // Soporte para pegar los 6 dígitos juntos
    if (clean.length > 1) {
      const next = clean.slice(0, 6).split("");
      while (next.length < 6) next.push("");
      setDigits(next);
      if (clean.length >= 6) {
        submitPin(next.join(""));
      } else {
        inputsRef.current[Math.min(5, clean.length)]?.focus();
      }
      return;
    }

    const next = [...digits];
    next[idx] = clean;
    setDigits(next);
    setError("");

    if (idx < 5) {
      inputsRef.current[idx + 1]?.focus();
    } else {
      const fullPin = next.join("");
      if (fullPin.length === 6) submitPin(fullPin);
    }
  }

  function handleKeyDown(idx, e) {
    if (e.key === "Backspace" && !digits[idx] && idx > 0) {
      inputsRef.current[idx - 1]?.focus();
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    const fullPin = digits.join("");
    if (fullPin.length < 6) {
      setError("Completá los 6 dígitos.");
      return;
    }
    submitPin(fullPin);
  }

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col items-center justify-center px-6 py-16 text-center">
      <div className="w-full border border-[var(--line)] bg-[var(--surface)] p-8 shadow-lg">
        <div className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-full bg-[var(--charcoal)] text-white dark:bg-[var(--sage)]">
          <Lock className="h-6 w-6" />
        </div>

        <span className="mb-1 block text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--sage)]">
          Acceso restringido · {SITE.brand}
        </span>
        <h1 className="mb-2 text-3xl font-medium">Ingresá tu PIN de 6 dígitos</h1>
        <p className="mb-6 text-xs text-[var(--muted)]">
          Área exclusiva para administrar modelos y stock.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="flex justify-center gap-2">
            {digits.map((d, idx) => (
              <input
                key={idx}
                ref={(el) => {
                  inputsRef.current[idx] = el;
                }}
                type="password"
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={6}
                value={d}
                disabled={busy}
                autoFocus={idx === 0}
                onChange={(e) => handleChange(idx, e.target.value)}
                onKeyDown={(e) => handleKeyDown(idx, e)}
                aria-label={`Dígito ${idx + 1} del PIN`}
                className="h-12 w-11 border border-[var(--line)] bg-[var(--bg)] text-center text-lg font-bold text-[var(--ink)] outline-none focus:border-[var(--sage)]"
              />
            ))}
          </div>

          {error && <p className="m-0 text-xs font-semibold text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={busy}
            className="btn-sheen inline-flex min-h-12 w-full cursor-pointer items-center justify-center rounded-full bg-[var(--charcoal)] px-6 py-3 text-xs font-bold uppercase tracking-[0.15em] text-white transition hover:bg-[var(--sage)] disabled:opacity-50 dark:bg-[var(--sage)]"
          >
            {busy ? "Verificando..." : "Ingresar"}
          </button>
        </form>

        <Link
          href="/"
          className="mt-6 inline-block text-xs font-medium text-[var(--muted)] underline underline-offset-4 hover:text-[var(--ink)]"
        >
          Volver al inicio
        </Link>
      </div>
    </div>
  );
}
