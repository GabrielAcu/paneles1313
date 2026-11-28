import Link from "next/link";
import Calculator from "@/components/Calculator";
import { SITE } from "@/lib/config";

export const metadata = {
  title: `Calculadora de materiales · ${SITE.brand}`,
};

export default function CalculadoraPage() {
  return (
    <>
      <header className="mx-auto max-w-[1120px] px-5 pb-4 pt-9">
        <span className="mb-3 inline-block rounded-full bg-[var(--teal)]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[var(--teal)]">
          Herramienta rápida
        </span>
        <h1 className="mb-2.5 text-3xl font-extrabold sm:text-5xl">
          Calculá cuánto material necesitás
        </h1>
        <p className="m-0 max-w-[60ch] text-[var(--muted)]">
          Cargá el ancho y el alto (o largo) de tu pared o piso para estimar la cantidad de piezas y
          enviarle la consulta lista a <strong>{SITE.contactName}</strong>.
        </p>
      </header>

      <section className="mx-auto max-w-[1120px] px-5 py-8">
        <Calculator />
      </section>

      <section className="mx-auto mb-6 max-w-[1120px] px-5 py-6">
        <div className="flex flex-wrap items-center justify-between gap-5 rounded-[6px_36px_6px_6px] border border-[var(--line)] bg-[var(--surface)] p-7 shadow-sm">
          <div>
            <span className="mb-1.5 inline-block text-xs font-bold uppercase tracking-wider text-[var(--teal)]">
              ¿Todavía no elegiste el diseño?
            </span>
            <h2 className="mb-2 text-2xl font-extrabold">Mirá los modelos reales disponibles</h2>
            <p className="m-0 text-sm text-[var(--muted)]">
              Podés elegir por código o color y luego volver a calcular tu espacio.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link
              href="/modelos"
              className="rounded-full bg-[var(--teal)] px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
            >
              Ver modelos
            </Link>
            <Link
              href="/colocacion"
              className="rounded-full border border-[var(--line)] px-5 py-3 text-sm font-semibold text-[var(--ink)] transition hover:border-[var(--ink)]"
            >
              Guía de colocación
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
