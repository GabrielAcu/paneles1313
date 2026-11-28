import Reveal from "@/components/Reveal";
import { buildWaUrl, SITE } from "@/lib/config";

export const metadata = {
  title: `Colocación, ambientes y preguntas · ${SITE.brand}`,
};

const TIPS = [
  {
    title: "1. Prepará bien la base",
    text: "La pared o el piso debe estar limpio, seco, firme y sin grasa. En azulejos de cocina, pasá desengrasante o alcohol antes de colocar. Para pisos autoadhesivos, la superficie debe estar bien nivelada.",
  },
  {
    title: "2. Aclimatá el material",
    text: "Dejá reposar las placas o listones dentro del ambiente durante 24 horas antes de instalarlos para que se adapten a la temperatura del lugar.",
  },
  {
    title: "3. Presentá antes de pegar",
    text: "Medí y marcá una guía derecha con lápiz o nivel antes de fijar la primera pieza. Los cortes prolijos se hacen fácil con cúter o trincheta bien afilada.",
  },
  {
    title: "4. Mantenimiento diario",
    text: "Usá un paño húmedo con jabón neutro. Evitá esponjas metálicas o químicos abrasivos para conservar el brillo y la textura intactos.",
  },
];

const ROOMS = [
  {
    num: "01",
    title: "Cocina y frente de mesada",
    text: "Tapá azulejos pasados de moda con placas símil mármol o renová las puertas de alacenas y bajomesadas con vinilo autoadhesivo.",
  },
  {
    num: "02",
    title: "Living y sector de TV",
    text: "Destacá la pared principal con paneles de listones símil madera y completá el cambio con piso autoadhesivo en tono cálido.",
  },
  {
    num: "03",
    title: "Baño y lavadero",
    text: "Las placas símil mármol resisten la humedad ambiental y se limpian en segundos, sin tener que picar cerámicos ni convivir con escombros.",
  },
  {
    num: "04",
    title: "Dormitorio y muebles",
    text: "Armá un respaldo de cama de diseño con listones o actualizá escritorios, placares y mesas de luz usando vinilos.",
  },
];

const FAQS = [
  {
    q: "¿Se pueden colocar sobre azulejos o cerámicos viejos?",
    a: "Sí, siempre que los azulejos estén firmes (sin piezas flojas) y la superficie esté limpia, seca y desengrasada. Es una de las formas más elegidas para renovar cocinas y baños sin obra.",
  },
  {
    q: "¿Ofrecen servicio de colocación si no quiero instalarlo yo?",
    a: `¡Sí! Trabajamos en conjunto con ${SITE.partnerName} para que puedas comprar los revestimientos y dejar la colocación en manos de confianza. Este servicio tiene un costo adicional que se cotiza según las medidas y el estado de la pared o el piso.`,
  },
  {
    q: "¿Qué necesito tener en cuenta para colocar el piso autoadhesivo?",
    a: "El piso base debe estar firme, limpio, libre de ceras y bien liso. Si el cerámico anterior tiene juntas muy profundas o desniveles, conviene emparejarlas antes para que el listón adhiera parejo.",
  },
  {
    q: "¿Por qué conviene calcular un 10% extra de material?",
    a: "Ese margen cubre recortes en esquinas, zócalos, marcos de puertas o enchufes, y te asegura contar con piezas del mismo lote de color si necesitás ajustar algo durante la colocación.",
  },
  {
    q: "¿Cómo consulto stock actual, envíos y formas de pago?",
    a: `Como el stock y los modelos se renuevan seguido, confirmamos disponibilidad, precios vigentes y medios de pago directamente por WhatsApp al ${SITE.phoneDisplay}.`,
  },
];

export default function ColocacionPage() {
  return (
    <>
      <header className="mx-auto max-w-[1120px] px-5 pb-4 pt-9">
        <span className="mb-3 inline-block rounded-full bg-[var(--teal)]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[var(--teal)]">
          Guía práctica · Colocación propia o profesional
        </span>
        <h1 className="mb-2.5 text-3xl font-extrabold sm:text-5xl">
          Ambientes, colocación y preguntas frecuentes
        </h1>
        <p className="m-0 max-w-[60ch] text-[var(--muted)]">
          Todo lo que necesitás saber para instalar tus revestimientos de forma prolija, o dejarlo
          en manos de confianza junto a <strong>{SITE.partnerName}</strong>.
        </p>
      </header>

      <section className="mx-auto max-w-[1120px] px-5 py-8" id="colocacion">
        <span className="mb-2 inline-block text-xs font-bold uppercase tracking-wider text-[var(--teal)]">
          Consejos prácticos
        </span>
        <h2 className="mb-5 text-2xl font-extrabold sm:text-4xl">
          Guía rápida de colocación y cuidados
        </h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TIPS.map((t, idx) => (
            <Reveal key={t.title} variant="up" delay={idx * 85} className="flex">
              <article className="glass-card w-full rounded-[4px_22px_4px_4px] border border-[var(--line)] p-5 hover:border-[var(--teal)]">
                <h3 className="mb-2 text-lg font-bold">{t.title}</h3>
                <p className="m-0 text-sm text-[var(--muted)]">{t.text}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal variant="scale" delay={120}>
          <aside
            aria-label={`Servicio de colocación con ${SITE.partnerName}`}
            className="glass-card mt-6 grid items-center gap-5 rounded-[6px_32px_6px_6px] border-2 border-[var(--teal)] p-6 shadow-sm md:grid-cols-[1.35fr_auto] md:p-8"
          >
            <div>
              <span className="mb-2.5 inline-block rounded-full bg-[var(--teal)]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[var(--teal)]">
                Servicio opcional · Trabajo en conjunto
              </span>
              <h3 className="mb-2 text-2xl font-bold">¿Preferís que lo coloquemos por vos?</h3>
              <p className="mb-3 text-sm text-[var(--muted)]">
                Sabemos que muchas veces no tenés tiempo, herramientas o simplemente preferís no
                renegar con cortes y mediciones. En <strong>{SITE.brand}</strong> trabajamos en
                conjunto con <strong>{SITE.partnerName}</strong> para ofrecerte una colocación
                prolija, rápida y de confianza.
              </p>
              <p className="m-0 rounded-r-lg border-l-[3px] border-[var(--gold)] bg-[var(--surface-soft)] px-3.5 py-2.5 text-sm text-[var(--muted)]">
                La mano de obra tiene un <strong>costo adicional</strong> al valor de los materiales
                y se cotiza a medida según la superficie y el tipo de revestimiento. Podés pedir
                todo resuelto en una sola consulta.
              </p>
            </div>
            <div className="flex flex-col items-start gap-2 md:items-end md:text-right">
              <a
                href={buildWaUrl(
                  "Hola Camila! Quiero consultar por revestimientos incluyendo el servicio de colocación con Gabriel Construcciones."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sheen rounded-full bg-[var(--wa)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--wa-hover)]"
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

      <section className="mx-auto max-w-[1120px] px-5 py-8" id="ambientes">
        <Reveal variant="up">
          <span className="mb-2 inline-block text-xs font-bold uppercase tracking-wider text-[var(--teal)]">
            Inspiración
          </span>
          <h2 className="mb-5 text-2xl font-extrabold sm:text-4xl">
            Ideas según el ambiente que quieras renovar
          </h2>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ROOMS.map((r, idx) => (
            <Reveal key={r.num} variant="blur" delay={idx * 90} className="flex">
              <article className="glass-card w-full rounded-[4px_22px_4px_4px] border border-[var(--line)] p-5 hover:border-[var(--gold)]">
                <span className="font-display mb-2 inline-block text-2xl font-extrabold text-[var(--gold)]">
                  {r.num}
                </span>
                <h3 className="mb-2 text-lg font-bold">{r.title}</h3>
                <p className="m-0 text-sm text-[var(--muted)]">{r.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1120px] px-5 py-8" id="faq">
        <Reveal variant="up">
          <span className="mb-2 inline-block text-xs font-bold uppercase tracking-wider text-[var(--teal)]">
            Dudas habituales
          </span>
          <h2 className="mb-5 text-2xl font-extrabold sm:text-4xl">Preguntas frecuentes</h2>
        </Reveal>
        <div className="grid gap-3">
          {FAQS.map((item, idx) => (
            <Reveal key={item.q} variant="up" delay={idx * 65}>
              <details
                open={idx === 0}
                className="glass-card rounded-[4px_18px_4px_4px] border border-[var(--line)] px-5 py-4 hover:border-[var(--teal)]"
              >
                <summary className="font-display cursor-pointer text-base font-bold">
                  {item.q}
                </summary>
                <p className="mb-0 mt-2.5 text-sm text-[var(--muted)]">{item.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
