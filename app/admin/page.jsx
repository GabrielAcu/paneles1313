import AdminPanel from "@/components/AdminPanel";
import AdminPinGate from "@/components/AdminPinGate";
import Breadcrumbs from "@/components/Breadcrumbs";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { SITE } from "@/lib/config";
import { isNeonConfigured, listModels } from "@/lib/models-store";

export const dynamic = "force-dynamic";

export const metadata = {
  title: `Panel Admin · ${SITE.brand}`,
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const authed = await isAdminAuthenticated();

  if (!authed) {
    return <AdminPinGate />;
  }

  const models = await listModels();

  return (
    <>
      <header className="mx-auto max-w-[1200px] px-6 pb-6 pt-12">
        <Breadcrumbs current="Panel de gestión" />
        <h1 className="mb-3 text-4xl font-medium tracking-tight sm:text-6xl">
          Gestión de modelos y stock
        </h1>
        <p className="m-0 max-w-xl text-sm text-[var(--muted)] sm:text-base">
          Desde acá podés cargar nuevos diseños, marcar <strong>Sin stock</strong> o retirar modelos
          del catálogo.
        </p>
      </header>

      <section className="mx-auto max-w-[1200px] px-6 pb-20 pt-6">
        <AdminPanel initialModels={models} source={isNeonConfigured() ? "neon" : "json"} />
      </section>
    </>
  );
}
