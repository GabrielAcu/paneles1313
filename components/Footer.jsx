import Link from "next/link";
import { buildWaUrl, SITE } from "@/lib/config";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--line)] bg-[var(--surface)] pb-24 pt-16 text-sm text-[var(--muted)]">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-6 sm:grid-cols-3">
        <div>
          <div className="mb-4 flex items-center gap-4">
            <img
              src="/img/logo-paneles1313.jpeg"
              alt={`Logo ${SITE.brand}`}
              className="h-24 w-24 shrink-0 rounded-full object-cover ring-2 ring-[#d4af37]/70 shadow-md"
            />
            <div>
              <strong className="block text-base font-bold uppercase tracking-[0.16em] text-[var(--ink)]">
                {SITE.brand}
              </strong>
              <span className="text-xs font-medium text-[var(--sage)]">
                Diseño · Calidad · Estilo
              </span>
            </div>
          </div>
          <p className="m-0 max-w-xs leading-relaxed">
            Revestimientos para paredes y pisos sin obra. Asesoría real con uno de nuestros
            representantes y colocación opcional junto a {SITE.partnerName}.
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
              href={buildWaUrl("Hola! Quiero hacer una consulta sobre los revestimientos de Paneles1313.")}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[var(--ink)] underline underline-offset-4 hover:text-[var(--sage)]"
            >
              {SITE.phoneDisplay}
            </a>
          </p>
          <p className="mb-2">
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
          <p className="mb-4">
            TikTok:{" "}
            <a
              href={SITE.tiktokUrl}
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
