import AdminPanel from "@/components/AdminPanel";
import { SITE } from "@/lib/config";
import { isNeonConfigured, listModels } from "@/lib/models-store";

export const dynamic = "force-dynamic";

export const metadata = {
  title: `Panel Admin · ${SITE.brand}`,
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const models = await listModels();

  return (
    <>
      <header className="mx-auto max-w-[1120px] px-5 pb-4 pt-9">
        <span className="mb-3 inline-block rounded-full bg-[var(--teal)]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[var(--teal)]">
          Panel de gestión · Preparado para Neon + Vercel
        </span>
        <h1 className="mb-2.5 text-3xl font-extrabold sm:text-5xl">
          Gestión de modelos y stock
        </h1>
        <p className="m-0 max-w-[60ch] text-[var(--muted)]">
          Desde acá <strong>{SITE.contactName}</strong> puede cargar nuevos diseños, marcar{" "}
          <strong>Sin stock</strong> o retirar modelos del catálogo.
        </p>
      </header>

      <section className="mx-auto max-w-[1120px] px-5 py-8">
        <AdminPanel initialModels={models} source={isNeonConfigured() ? "neon" : "json"} />
      </section>
    </>
  );
}
