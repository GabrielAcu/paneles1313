import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import Calculator from "@/components/Calculator";
import { SITE } from "@/lib/config";

export const metadata = {
  title: `Calculadora de materiales · ${SITE.brand}`,
};

export default function CalculadoraPage() {
  return (
    <>
      <header className="mx-auto max-w-[1200px] px-6 pb-6 pt-12">
        <Breadcrumbs current="Calculadora" />
        <h1 className="mb-3 text-4xl font-medium tracking-tight sm:text-6xl">
          Calculá tu espacio
        </h1>
        <p className="m-0 max-w-xl text-sm text-[var(--muted)] sm:text-base">
          Ingresá las medidas aproximadas de tu pared o piso y estimá al instante la cantidad de
          piezas y presupuesto orientativo.
        </p>
      </header>

      <section className="mx-auto max-w-[1200px] px-6 py-10">
        <Calculator />
      </section>

      <section className="mx-auto max-w-[1200px] px-6 pb-20 pt-4">
        <div className="flex flex-wrap items-center justify-between gap-6 border border-[var(--line)] bg-[var(--surface)] p-8">
          <div>
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.16em] text-[var(--sage)]">
              Catálogo visual
            </span>
            <h2 className="mb-1 text-3xl font-medium">¿Todavía no elegiste el diseño?</h2>
            <p className="m-0 text-sm text-[var(--muted)]">
              Mirá las fotos reales por código y color antes de enviar tu pedido.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/modelos"
              className="btn-sheen inline-flex min-h-11 items-center rounded-full bg-[var(--charcoal)] px-6 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:bg-[var(--sage)] dark:bg-[var(--sage)]"
            >
              Ver modelos
            </Link>
            <Link
              href="/colocacion"
              className="inline-flex min-h-11 items-center rounded-full border border-[var(--line)] px-6 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[var(--ink)] transition hover:border-[var(--ink)]"
            >
              Guía de colocación
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
