import Link from "next/link";
import { buildWaUrl, SITE } from "@/lib/config";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--line)] bg-[var(--surface)] pb-24 pt-16 text-sm text-[var(--muted)]">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-6 sm:grid-cols-3">
        <div>
          <strong className="mb-3 block text-base font-bold uppercase tracking-[0.18em] text-[var(--ink)]">
            {SITE.brand}
          </strong>
          <p className="m-0 max-w-xs leading-relaxed">
            Revestimientos para paredes y pisos sin obra. Atención personalizada por{" "}
            {SITE.contactName} y colocación opcional junto a {SITE.partnerName}.
          </p>
        </div>

        <div>
          <h4 className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-[var(--ink)]">
            Navegación
          </h4>
          <ul className="m-0 flex list-none flex-col gap-2 p-0">
            <li>
              <Link href="/" className="transition hover:text-[var(--ink)]">
                Inicio
              </Link>
            </li>
            <li>
              <Link href="/modelos" className="transition hover:text-[var(--ink)]">
                Modelos disponibles
              </Link>
            </li>
            <li>
              <Link href="/calculadora" className="transition hover:text-[var(--ink)]">
                Calculadora de materiales
              </Link>
            </li>
            <li>
              <Link href="/colocacion" className="transition hover:text-[var(--ink)]">
                Colocación y preguntas frecuentes
              </Link>
            </li>
            <li>
              <Link href="/admin" className="transition hover:text-[var(--ink)]">
                Panel de gestión
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-[var(--ink)]">
            Contacto directo
          </h4>
          <p className="mb-2">
            WhatsApp:{" "}
            <a
              href={buildWaUrl("Hola Camila! Quiero hacer una consulta.")}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[var(--ink)] underline underline-offset-4 hover:text-[var(--sage)]"
            >
              {SITE.phoneDisplay}
            </a>
          </p>
          <p className="mb-4">
            Instagram:{" "}
            <a
              href={SITE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[var(--ink)] underline underline-offset-4 hover:text-[var(--sage)]"
            >
              {SITE.handle}
            </a>
          </p>
          <p className="m-0 text-xs text-[var(--muted)]">
            Precios y stock sujetos a cambios. Consultanos para confirmar disponibilidad.
          </p>
        </div>
      </div>
    </footer>
  );
}
