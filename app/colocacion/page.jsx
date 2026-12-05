import Breadcrumbs from "@/components/Breadcrumbs";
import InstallVideoSection from "@/components/InstallVideoSection";
import Reveal from "@/components/Reveal";
import { SITE } from "@/lib/config";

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
    q: "¿Necesito herramientas especiales para colocar las placas?",
    a: "No. Solo necesitás un cúter o trincheta bien afilada para los recortes, cinta métrica y un paño limpio para presionar bien las piezas.",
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
          Cómo instalarlo, ambientes y preguntas
        </h1>
        <p className="m-0 max-w-xl text-sm text-[var(--muted)] sm:text-base">
          Mirá el video real de instalación paso a paso y todo lo que necesitás saber para renovar
          tus paredes y pisos en un día.
        </p>
      </header>

      <InstallVideoSection />

      <section className="mx-auto max-w-[1200px] px-6 py-12" id="colocacion">
        <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-[var(--sage)]">
          Guía rápida
        </span>
        <h2 className="mb-8 text-3xl font-medium sm:text-4xl">4 claves para un resultado perfecto</h2>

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
