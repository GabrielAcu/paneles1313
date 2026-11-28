import Link from "next/link";
import ModelsGallery from "@/components/ModelsGallery";
import { SITE } from "@/lib/config";
import { listModels } from "@/lib/models-store";

export const dynamic = "force-dynamic";

export const metadata = {
  title: `Modelos disponibles · ${SITE.brand}`,
};

export default async function ModelosPage() {
  const models = await listModels();

  return (
    <>
      <header className="mx-auto max-w-[1120px] px-5 pb-4 pt-9">
        <span className="mb-3 inline-block rounded-full bg-[var(--teal)]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[var(--teal)]">
          Muestrario real · Actualizable desde Admin
        </span>
        <h1 className="mb-2.5 text-3xl font-extrabold sm:text-5xl">
          Modelos y diseños disponibles
        </h1>
        <p className="m-0 max-w-[60ch] text-[var(--muted)]">
          Tocá cualquier foto para verla en grande con su código, buscá por color o consultale
          directo a <strong>{SITE.contactName}</strong> por stock y precio.
        </p>
      </header>

      <section className="mx-auto max-w-[1120px] px-5 py-8">
        <ModelsGallery initialModels={models} showControls />
      </section>

      <section className="mx-auto mb-6 max-w-[1120px] px-5 py-6">
        <div className="flex flex-wrap items-center justify-between gap-5 rounded-[6px_36px_6px_6px] border border-[var(--line)] bg-[var(--surface)] p-7 shadow-sm">
          <div>
            <span className="mb-1.5 inline-block text-xs font-bold uppercase tracking-wider text-[var(--teal)]">
              ¿Ya elegiste tu diseño?
            </span>
            <h2 className="mb-2 text-2xl font-extrabold">
              Calculá cuántas piezas necesitás para tu ambiente
            </h2>
            <p className="m-0 text-sm text-[var(--muted)]">
              Ingresá el ancho y alto de tu pared o piso y mandale el cálculo listo a{" "}
              {SITE.contactName}.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link
              href="/calculadora"
              className="rounded-full bg-[var(--teal)] px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
            >
              Ir a la calculadora
            </Link>
            <Link
              href="/colocacion"
              className="rounded-full border border-[var(--line)] px-5 py-3 text-sm font-semibold text-[var(--ink)] transition hover:border-[var(--ink)]"
            >
              Colocación con {SITE.partnerName}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
