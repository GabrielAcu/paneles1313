import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import ModelsGallery from "@/components/ModelsGallery";
import { SITE } from "@/lib/config";
import { listModels } from "@/lib/models-store";

export const dynamic = "force-dynamic";

export const metadata = {
  title: `Modelos disponibles · ${SITE.brand}`,
};

export default async function ModelosPage({ searchParams }) {
  const params = await searchParams;
  const initialQuery = typeof params?.q === "string" ? params.q : "";
  const models = await listModels();

  return (
    <>
      <header className="mx-auto max-w-[1200px] px-6 pb-6 pt-12">
        <Breadcrumbs current="Modelos" />
        <h1 className="mb-3 text-4xl font-medium tracking-tight sm:text-6xl">
          Modelos y diseños disponibles
        </h1>
        <p className="m-0 max-w-xl text-sm text-[var(--muted)] sm:text-base">
          Tocá cualquier foto para verla en detalle, buscá por código o agregá directo a tu pedido
          para consultar con <strong>uno de nuestros representantes</strong>.
        </p>
      </header>

      <section className="mx-auto max-w-[1200px] px-6 py-10">
        <ModelsGallery initialModels={models} initialQuery={initialQuery} showControls />
      </section>

      <section className="mx-auto max-w-[1200px] px-6 pb-20 pt-6">
        <div className="flex flex-wrap items-center justify-between gap-6 border border-[var(--line)] bg-[var(--surface)] p-8">
          <div>
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.16em] text-[var(--sage)]">
              Siguiente paso
            </span>
            <h2 className="mb-1 text-3xl font-medium">¿Ya elegiste tu diseño?</h2>
            <p className="m-0 text-sm text-[var(--muted)]">
              Calculá cuántas piezas necesitás para tu pared o piso en segundos.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/calculadora"
              className="btn-sheen inline-flex min-h-11 items-center rounded-full bg-[var(--charcoal)] px-6 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:bg-[var(--sage)] dark:bg-[var(--sage)]"
            >
              Ir a la calculadora
            </Link>
            <Link
              href="/colocacion"
              className="inline-flex min-h-11 items-center rounded-full border border-[var(--line)] px-6 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[var(--ink)] transition hover:border-[var(--ink)]"
            >
              Ver colocación
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
