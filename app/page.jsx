import Link from "next/link";
import { ArrowRight, Heart, Layers, ShieldCheck, Sparkles } from "lucide-react";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import CatalogGrid from "@/components/CatalogGrid";
import HeroSlider from "@/components/HeroSlider";
import InstallVideoSection from "@/components/InstallVideoSection";
import ModelsGallery from "@/components/ModelsGallery";
import QuickPackSlider from "@/components/QuickPackSlider";
import Reveal from "@/components/Reveal";
import RoomVisualizer from "@/components/RoomVisualizer";
import { SITE } from "@/lib/config";
import { listModels } from "@/lib/models-store";

export const dynamic = "force-dynamic";

const BENEFITS = [
  {
    icon: Sparkles,
    title: "Sin obra ni polvo",
    text: "Renovás en un día, sin picar azulejos.",
  },
  {
    icon: Layers,
    title: "Colocación simple",
    text: "Las pegás vos en minutos, sin albañiles.",
  },
  {
    icon: ShieldCheck,
    title: "Fácil limpieza",
    text: "Resistentes a la humedad ambiental.",
  },
  {
    icon: Heart,
    title: "Asesoría real",
    text: "Atención directa con uno de nuestros representantes.",
  },
];

export default async function HomePage() {
  const models = await listModels();

  return (
    <>
      <HeroSlider modelCount={models.length} />

      {/* Franja de 4 valores */}
      <section className="border-b border-[var(--line)] bg-[var(--surface)]" aria-label="Ventajas">
        <div className="mx-auto grid max-w-[1200px] gap-6 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map(({ icon: Icon, title, text }, idx) => (
            <Reveal key={title} variant="up" delay={idx * 70}>
              <div className="flex items-start gap-3.5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[var(--bg)] text-[var(--sage)]">
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="text-xl font-medium">{title}</h3>
                  <p className="m-0 text-sm text-[var(--muted)]">{text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 1. Experiencia interactiva: Probador de placas en ambiente real */}
      <RoomVisualizer models={models} />

      {/* 2. Comparador interactivo Antes y Después */}
      <BeforeAfterSlider />

      {/* 3. Colección principal */}
      <CatalogGrid />

      {/* 4. Cotizador express con barra deslizable */}
      <QuickPackSlider />

      {/* 5. Muestrario destacado */}
      <section className="border-y border-[var(--line)] bg-[var(--surface)] py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <Reveal variant="up">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-[var(--sage)]">
                  Muestrario real · {models.length} diseños
                </span>
                <h2 className="text-4xl font-medium tracking-tight sm:text-5xl">
                  Algunos de nuestros modelos
                </h2>
              </div>
              <Link
                href="/modelos"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[var(--ink)] underline underline-offset-8 transition hover:text-[var(--sage)]"
              >
                <span>Ver todos</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <ModelsGallery initialModels={models} limit={8} showControls={false} />

          <Reveal variant="up" delay={100}>
            <div className="mt-12 flex justify-center">
              <Link
                href="/modelos"
                className="btn-sheen inline-flex min-h-12 items-center gap-2 rounded-full bg-[var(--charcoal)] px-8 py-3 text-xs font-bold uppercase tracking-[0.16em] text-white transition hover:bg-[var(--sage)] dark:bg-[var(--sage)]"
              >
                <span>Explorar catálogo completo</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. Video real de instalación (reemplaza Gabriel Construcciones) */}
      <InstallVideoSection />

      {/* 7. 3 pasos claros de compra */}
      <section className="mx-auto max-w-[1200px] px-6 pb-24">
        <Reveal variant="up">
          <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-[var(--sage)]">
            Simple y directo
          </span>
          <h2 className="mb-10 text-4xl font-medium tracking-tight sm:text-5xl">
            Cómo comprar en {SITE.brand}
          </h2>
        </Reveal>

        <ol className="m-0 grid list-none gap-6 p-0 md:grid-cols-3">
          {[
            {
              num: "01",
              title: "Probá y elegí tu diseño",
              body: "Usá el probador de ambientes o explorá los 19 modelos reales y calculá cuántas placas necesitás.",
            },
            {
              num: "02",
              title: "Armá tu pedido",
              body: `Agregá al carrito y envialo por WhatsApp a nuestro equipo (${SITE.phoneDisplay}) en un clic.`,
            },
            {
              num: "03",
              title: "Confirmamos stock",
              body: "Te pasamos disponibilidad, precio final y coordinamos retiro o envío en el día.",
            },
          ].map((step, idx) => (
            <Reveal key={step.num} variant="up" delay={idx * 90} className="flex">
              <li className="w-full border border-[var(--line)] bg-[var(--surface)] p-7">
                <span className="font-serif-display mb-3 block text-4xl font-medium text-[var(--sage)]">
                  {step.num}
                </span>
                <h3 className="mb-2 text-2xl font-medium">{step.title}</h3>
                <p className="m-0 text-sm text-[var(--muted)]">{step.body}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>
    </>
  );
}
