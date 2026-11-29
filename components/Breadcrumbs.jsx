import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function Breadcrumbs({ current }) {
  return (
    <nav aria-label="Ruta de navegación" className="mb-4 flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
      <Link href="/" className="transition hover:text-[var(--ink)]">
        Inicio
      </Link>
      <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
      <span className="font-semibold text-[var(--ink)]">{current}</span>
    </nav>
  );
}
