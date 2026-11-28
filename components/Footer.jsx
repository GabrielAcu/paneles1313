import Link from "next/link";
import { buildWaUrl, SITE } from "@/lib/config";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--line)] pb-24 pt-9 text-sm text-[var(--muted)]">
      <div className="mx-auto grid max-w-[1120px] gap-6 px-5 sm:grid-cols-3">
        <div>
          <strong className="font-display mb-1.5 block text-lg text-[var(--ink)]">
            {SITE.brand}
          </strong>
          <p className="m-0">
            Revestimientos para paredes y pisos sin obra. Atención personalizada por{" "}
            {SITE.contactName}.
          </p>
        </div>

        <div>
          <h4 className="mb-2 text-base font-bold text-[var(--ink)]">Secciones</h4>
          <p className="mb-1.5 flex flex-wrap gap-2">
            <Link href="/" className="font-semibold text-[var(--teal)] hover:underline">
              Inicio
            </Link>
            <span>·</span>
            <Link href="/modelos" className="font-semibold text-[var(--teal)] hover:underline">
              Modelos
            </Link>
            <span>·</span>
            <Link href="/calculadora" className="font-semibold text-[var(--teal)] hover:underline">
              Calculadora
            </Link>
          </p>
          <p className="m-0 flex flex-wrap gap-2">
            <Link href="/colocacion" className="font-semibold text-[var(--teal)] hover:underline">
              Colocación y FAQ
            </Link>
            <span>·</span>
            <Link href="/admin" className="font-semibold text-[var(--teal)] hover:underline">
              Panel Admin
            </Link>
          </p>
        </div>

        <div>
          <h4 className="mb-2 text-base font-bold text-[var(--ink)]">Contacto</h4>
          <p className="mb-1.5">
            WhatsApp:{" "}
            <a
              href={buildWaUrl("Hola Camila! Quiero hacer una consulta.")}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[var(--teal)] hover:underline"
            >
              {SITE.phoneDisplay}
            </a>
          </p>
          <p className="m-0">
            Instagram:{" "}
            <a
              href={SITE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[var(--teal)] hover:underline"
            >
              {SITE.handle}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
