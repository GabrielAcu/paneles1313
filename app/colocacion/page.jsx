import Breadcrumbs from "@/components/Breadcrumbs";
import Reveal from "@/components/Reveal";
import { buildWaUrl, SITE } from "@/lib/config";

export const metadata = {
  title: `Colocación, ambientes y preguntas · ${SITE.brand}`,
};

const TIPS = [
  {
    num: "01",
    title: "Prepará la base",
    text: "Superficie limpia, seca, firme y sin grasa. En pisos autoadhesivos, asegurar nivelación pareja.",
  },
  {
    num: "02",
    title: "Aclimatá 24 horas",
    text: "Dejá reposar las placas o listones en el ambiente antes de instalarlos para estabilizar el material.",
  },
  {
    num: "03",
    title: "Presentá y cortá",
    text: "Marcá una guía derecha antes de pegar. Los cortes prolijos se realizan con cúter bien afilado.",
  },
  {
    num: "04",
    title: "Cuidado diario",
    text: "Limpieza simple con paño húmedo y jabón neutro. Evitar esponjas abrasivas.",
  },
];

const ROOMS = [
  {
    num: "01",
    title: "Cocina y mesada",
    image: "/img/ambientes/cocina.jpg",
    alt: "Cocina renovada con placas símil mármol blanco y dorado",
    text: "Placas símil mármol sobre azulejos o vinilos autoadhesivos para renovar alacenas.",
  },
  {
    num: "02",
    title: "Living y TV",
    image: "/img/ambientes/living.jpg",
    alt: "Living moderno con pared de paneles de listones símil madera y piso vinílico",
    text: "Paneles de listones símil madera en la pared principal combinados con piso vinílico.",
  },
  {
    num: "03",
    title: "Baño y lavadero",
    image: "/img/placas-marmol.jpg",
    alt: "Placas símil mármol resistentes a la humedad para baño y lavadero",
    text: "Placas resistentes a la humedad ambiental, sin picar cerámicos ni levantar polvo.",
  },
  {
    num: "04",
    title: "Dormitorio y muebles",
    image: "/img/paneles-listones.jpg",
    alt: "Paneles de listones símil madera ideales para respaldo de cama y muebles",
    text: "Respaldos de cama con listones o actualización de placares y mesas con vinilo.",
  },
];

const FAQS = [
  {
    q: "¿Se pueden colocar sobre azulejos o cerámicos viejos?",
    a: "Sí, siempre que los azulejos estén firmes y la superficie esté limpia, seca y desengrasada.",
  },
  {
    q: "¿Ofrecen servicio de colocación si no quiero instalarlo yo?",
    a: `¡Sí! Trabajamos en conjunto con ${SITE.partnerName}. La mano de obra tiene un costo adicional que se cotiza según las medidas y el estado de la superficie.`,
  },
  {
    q: "¿Qué superficie requiere el piso autoadhesivo?",
    a: "Una base firme, seca, libre de ceras y bien nivelada. Si hay juntas muy profundas, conviene emparejarlas antes.",
  },
  {
    q: "¿Por qué conviene calcular un 10% extra de material?",
    a: "Cubre recortes en esquinas, zócalos o marcos y asegura piezas del mismo lote de color.",
  },
  {
    q: "¿Cómo consulto stock actual, envíos y medios de pago?",
    a: `Directamente por WhatsApp con uno de nuestros representantes al ${SITE.phoneDisplay}.`,
  },
];

export default function ColocacionPage() {
  return (
    <>
      <header className="mx-auto max-w-[1200px] px-6 pb-6 pt-12">
        <Breadcrumbs current="Colocación y FAQ" />
        <h1 className="mb-3 text-4xl font-medium tracking-tight sm:text-6xl">
          Colocación, ambientes y preguntas
        </h1>
        <p className="m-0 max-w-xl text-sm text-[var(--muted)] sm:text-base">
          Todo lo necesario para instalar tus revestimientos de forma prolija, o coordinar el
          trabajo completo junto a <strong>{SITE.partnerName}</strong>.
        </p>
      </header>

      <section className="mx-auto max-w-[1200px] px-6 py-12" id="colocacion">
        <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-[var(--sage)]">
          Guía rápida
        </span>
        <h2 className="mb-8 text-3xl font-medium sm:text-4xl">Colocación y cuidados</h2>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TIPS.map((t, idx) => (
            <Reveal key={t.num} variant="up" delay={idx * 75} className="flex">
              <article className="editorial-card w-full p-6">
                <span className="font-serif-display mb-2 block text-3xl text-[var(--sage)]">
                  {t.num}
                </span>
                <h3 className="mb-2 text-2xl font-medium">{t.title}</h3>
                <p className="m-0 text-sm text-[var(--muted)]">{t.text}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal variant="up" delay={100}>
          <aside
            aria-label={`Servicio de colocación con ${SITE.partnerName}`}
            className="mt-8 grid items-center gap-6 border-2 border-[var(--sage)] bg-[var(--surface)] p-7 sm:p-10 md:grid-cols-[1.35fr_auto]"
          >
            <div>
              <span className="mb-2.5 inline-block text-xs font-bold uppercase tracking-[0.16em] text-[var(--sage)]">
                Servicio opcional · Trabajo en conjunto
              </span>
              <h3 className="mb-2.5 text-3xl font-medium">¿Preferís que lo coloquemos por vos?</h3>
              <p className="mb-3 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
                En <strong>{SITE.brand}</strong> trabajamos en conjunto con{" "}
                <strong>{SITE.partnerName}</strong> para ofrecerte una colocación prolija, rápida y
                de confianza. Ideal para quienes prefieren recibir su espacio listo sin ocuparse de
                cortes ni herramientas.
              </p>
              <p className="m-0 border-l-2 border-[var(--sage)] bg-[var(--bg)] px-4 py-2.5 text-xs text-[var(--muted)]">
                La mano de obra tiene un <strong>costo adicional</strong> al valor de los materiales
                y se cotiza según la superficie y el revestimiento elegido.
              </p>
            </div>
            <div className="flex flex-col items-start gap-2 md:items-end md:text-right">
              <a
                href={buildWaUrl(
                  "Hola! Quiero consultar por revestimientos incluyendo el servicio de colocación con Gabriel Construcciones."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sheen inline-flex min-h-12 items-center rounded-full bg-[var(--wa)] px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:bg-[var(--wa-hover)]"
              >
                Consultar material + colocación
              </a>
              <small className="text-xs text-[var(--muted)]">
                Coordinamos materiales y colocación en conjunto
              </small>
            </div>
          </aside>
        </Reveal>
      </section>

      <section className="border-y border-[var(--line)] bg-[var(--surface)] py-16" id="ambientes">
        <div className="mx-auto max-w-[1200px] px-6">
          <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-[var(--sage)]">
            Inspiración
          </span>
          <h2 className="mb-8 text-3xl font-medium sm:text-4xl">Ideas por ambiente</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ROOMS.map((r, idx) => (
              <Reveal key={r.num} variant="up" delay={idx * 75} className="flex">
                <article className="editorial-card group flex w-full flex-col overflow-hidden bg-[var(--bg)]">
                  <div className="relative overflow-hidden bg-[var(--surface-soft)]">
                    <img
                      src={r.image}
                      alt={r.alt}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                    <span className="font-serif-display absolute left-3 top-3 bg-[#f8f6f2]/95 px-2.5 py-0.5 text-sm font-semibold text-[#22211e]">
                      {r.num}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="mb-2 text-2xl font-medium">{r.title}</h3>
                    <p className="m-0 text-sm text-[var(--muted)]">{r.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 py-16" id="faq">
        <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-[var(--sage)]">
          Dudas frecuentes
        </span>
        <h2 className="mb-8 text-3xl font-medium sm:text-4xl">Preguntas frecuentes</h2>
        <div className="grid gap-3">
          {FAQS.map((item, idx) => (
            <details
              key={item.q}
              open={idx === 0}
              className="border border-[var(--line)] bg-[var(--surface)] px-6 py-4"
            >
              <summary className="cursor-pointer text-base font-semibold text-[var(--ink)]">
                {item.q}
              </summary>
              <p className="mb-0 mt-2.5 text-sm text-[var(--muted)]">{item.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
