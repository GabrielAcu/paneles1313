import Link from "next/link";
import { Heart, Layers, MessageCircle, ShieldCheck, Sparkles } from "lucide-react";
import CatalogGrid from "@/components/CatalogGrid";
import ModelsGallery from "@/components/ModelsGallery";
import Reveal from "@/components/Reveal";
import { buildWaUrl, SITE } from "@/lib/config";
import { listModels } from "@/lib/models-store";

export const dynamic = "force-dynamic";

const BENEFITS = [
  {
    icon: Sparkles,
    title: "Sin obra húmeda",
    text: "No hace falta picar azulejos ni levantar polvo. Renovás el ambiente en pocas horas.",
  },
  {
    icon: Layers,
    title: "Fácil colocación",
    text: `Podés colocarlos vos o coordinar instalación con ${SITE.partnerName}.`,
  },
  {
    icon: ShieldCheck,
    title: "Limpieza simple",
    text: "Resistentes al uso diario y a la humedad ambiental. Se limpian con un paño húmedo.",
  },
  {
    icon: Heart,
    title: "Atención directa",
    text: "Te asesoramos por WhatsApp con el cálculo de piezas, combinaciones y stock real.",
  },
];

const MARQUEE_ITEMS = [
  "Placas símil mármol 60×60",
  "Paneles de listones 3D",
  "Vinilos autoadhesivos",
  "Pisos símil madera 90×15",
  "Renovación en un día sin obra",
  `Colocación con ${SITE.partnerName}`,
  "Asesoramiento personalizado por WhatsApp",
];

export default async function HomePage() {
  const models = await listModels();

  return (
    <div className="relative overflow-hidden">
      {/* Orbes ambientales translúcidos detrás del Hero */}
      <div
        aria-hidden="true"
        className="ambient-orb -left-24 top-8 h-80 w-80 bg-[var(--teal)]"
      />
      <div
        aria-hidden="true"
        className="ambient-orb ambient-orb-delay -right-24 top-40 h-96 w-96 bg-[var(--gold)]"
      />

      <header className="mx-auto grid max-w-[1120px] items-center gap-7 px-5 pb-10 pt-8 md:grid-cols-[1.08fr_0.92fr] md:pt-14">
        <div>
          <span className="animate-hero-in mb-4 inline-block rounded-full border border-[var(--teal)]/25 bg-[var(--teal)]/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[var(--teal)] backdrop-blur-sm">
            Sin obra · Sin escombros · Asesoramiento personalizado
          </span>
          <h1 className="animate-hero-in-delay-1 text-4xl font-extrabold leading-[1.06] tracking-tight sm:text-5xl lg:text-[3.5rem]">
            Renová tus paredes y pisos en un día,{" "}
            <span className="gradient-text">sin hacer obra</span>
          </h1>
          <p className="animate-hero-in-delay-2 my-5 max-w-[50ch] text-base text-[var(--muted)] sm:text-lg">
            Placas símil mármol, paneles de listones símil madera, vinilos y pisos autoadhesivos.
            Elegí el estilo que imaginás y escribile a <strong>{SITE.contactName}</strong> por
            WhatsApp: te ayudamos con medidas, stock y precio.
          </p>
          <div className="animate-hero-in-delay-3 flex flex-wrap gap-3">
            <a
              href={buildWaUrl("Hola Camila! Quiero consultar por los revestimientos de Espacio Revestido.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sheen inline-flex items-center gap-2 rounded-full bg-[var(--wa)] px-6 py-3.5 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[var(--wa-hover)]"
            >
              <MessageCircle className="h-5 w-5" />
              <span>Consultar con {SITE.contactName}</span>
            </a>
            <Link
              href="/modelos"
              className="glass-card inline-flex items-center rounded-full border border-[var(--line)] px-6 py-3.5 text-sm font-semibold text-[var(--ink)] hover:border-[var(--teal)]"
            >
              Ver los {models.length} modelos
            </Link>
          </div>
          <div className="animate-hero-in-delay-3 mt-5 flex flex-wrap items-center gap-2.5 text-sm text-[var(--muted)]">
            <span>
              WhatsApp: <strong className="text-[var(--ink)]">{SITE.phoneDisplay}</strong>
            </span>
            <span aria-hidden="true">·</span>
            <a
              href={SITE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[var(--teal)] hover:underline"
            >
              Instagram {SITE.handle}
            </a>
          </div>
        </div>

        <div className="animate-hero-in-delay-2 relative">
          <div className="group overflow-hidden rounded-[6px_60px_6px_6px] shadow-2xl">
            <img
              src="/img/hero.jpg"
              alt="Pared renovada con placas símil mármol, paneles de listones símil madera y rollos de vinilo"
              className="h-[340px] w-full object-cover transition duration-700 group-hover:scale-105 md:h-[490px]"
            />
          </div>
          <div className="animate-float glass-card absolute bottom-4 left-4 max-w-[265px] rounded-[4px_20px_4px_4px] border border-[var(--gold)]/45 px-4 py-3 shadow-xl">
            <strong className="font-display block text-base text-[var(--teal)]">
              Cambio inmediato
            </strong>
            <span className="text-xs text-[var(--muted)]">
              Se colocan directo sobre paredes o pisos firmes
            </span>
          </div>
        </div>
      </header>

      {/* Cinta decorativa infinita translúcida */}
      <div
        aria-hidden="true"
        className="my-4 overflow-hidden border-y border-[var(--line)] bg-[var(--surface-glass)] py-3.5 backdrop-blur-md"
      >
        <div className="marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={idx}
              className="font-display inline-flex items-center gap-3 whitespace-nowrap text-sm font-bold tracking-wide text-[var(--ink)]/85"
            >
              <span className="text-[var(--gold)]">✦</span>
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>

      <section className="mx-auto max-w-[1120px] px-5 pb-6 pt-8" aria-label="Ventajas">
        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map(({ icon: Icon, title, text }, idx) => (
            <Reveal key={title} variant="up" delay={idx * 85} className="flex">
              <div className="glass-card flex w-full items-start gap-3 rounded-[4px_20px_4px_4px] border border-[var(--line)] p-4 hover:border-[var(--teal)]">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[var(--teal)]/12 text-[var(--teal)]">
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="mb-1 text-base font-bold">{title}</h3>
                  <p className="m-0 text-sm text-[var(--muted)]">{text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CatalogGrid />

      <section className="mx-auto max-w-[1120px] px-5 py-10">
        <Reveal variant="up">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="mb-2 inline-block text-xs font-bold uppercase tracking-wider text-[var(--teal)]">
                Muestrario real
              </span>
              <h2 className="text-2xl font-extrabold sm:text-4xl">Algunos de nuestros modelos</h2>
            </div>
            <Link
              href="/modelos"
              className="glass-card rounded-full border border-[var(--line)] px-4 py-2 text-sm font-semibold text-[var(--ink)] hover:border-[var(--teal)]"
            >
              Ver catálogo completo →
            </Link>
          </div>
        </Reveal>

        <ModelsGallery initialModels={models} limit={8} showControls={false} />

        <Reveal variant="up" delay={120}>
          <div className="mt-7 flex justify-center">
            <Link
              href="/modelos"
              className="btn-sheen rounded-full bg-[var(--teal)] px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5"
            >
              Ver todos los modelos y buscar por código →
            </Link>
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-[1120px] px-5 py-10">
        <Reveal variant="up">
          <span className="mb-2 inline-block text-xs font-bold uppercase tracking-wider text-[var(--teal)]">
            Paso a paso
          </span>
          <h2 className="mb-5 text-2xl font-extrabold sm:text-4xl">
            Cómo comprar en {SITE.brand}
          </h2>
        </Reveal>
        <ol className="m-0 grid list-none gap-4 p-0 md:grid-cols-3">
          {[
            <>
              <strong>Elegí tu revestimiento</strong> desde la sección{" "}
              <Link href="/modelos" className="font-semibold text-[var(--teal)] underline">
                Modelos
              </Link>{" "}
              o usá la{" "}
              <Link href="/calculadora" className="font-semibold text-[var(--teal)] underline">
                Calculadora
              </Link>{" "}
              para estimar cuántas piezas necesitás.
            </>,
            <>
              <strong>Armá tu carrito o escribile a {SITE.contactName}</strong> al{" "}
              {SITE.phoneDisplay} con el código del diseño y las medidas de tu espacio.
            </>,
            <>
              <strong>Te confirmamos stock y precio</strong> al instante. Si necesitás colocación,
              también la coordinamos con {SITE.partnerName}.
            </>,
          ].map((content, idx) => (
            <Reveal key={idx} variant="blur" delay={idx * 110} className="flex">
              <li className="relative w-full rounded-[4px_22px_4px_4px] bg-[var(--blush)] py-5 pl-14 pr-5 text-sm leading-relaxed transition duration-300 hover:-translate-y-1 hover:shadow-md">
                <span className="font-display absolute left-4 top-3.5 text-3xl font-extrabold text-[var(--teal)]">
                  {idx + 1}
                </span>
                {content}
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="mx-auto mb-6 max-w-[1120px] px-5 py-6">
        <Reveal variant="scale">
          <div className="glass-card flex flex-wrap items-center justify-between gap-5 rounded-[6px_36px_6px_6px] border border-[var(--line)] p-7 shadow-sm hover:border-[var(--gold)]">
            <div className="max-w-xl">
              <span className="mb-1.5 inline-block text-xs font-bold uppercase tracking-wider text-[var(--teal)]">
                ¿Querés calcular tu pared o piso?
              </span>
              <h2 className="mb-2 text-2xl font-extrabold sm:text-3xl">
                Probá nuestra calculadora o escribile a {SITE.contactName}
              </h2>
              <p className="m-0 text-sm text-[var(--muted)]">
                Te ayudamos a elegir el diseño, calcular las piezas exactas y, si querés, coordinar
                la colocación.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <Link
                href="/calculadora"
                className="btn-sheen rounded-full bg-[var(--teal)] px-5 py-3 text-sm font-semibold text-white transition hover:opacity-95"
              >
                Abrir calculadora
              </Link>
              <a
                href={buildWaUrl(
                  "Hola Camila! Estoy buscando un revestimiento para renovar un ambiente y quiero ver qué tienen disponible."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sheen rounded-full bg-[var(--wa)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--wa-hover)]"
              >
                Escribir por WhatsApp
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
