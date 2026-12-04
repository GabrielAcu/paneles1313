import { MessageCircle } from "lucide-react";
import { buildWaUrl } from "@/lib/config";

export default function WhatsAppFab() {
  return (
    <a
      href={buildWaUrl("Hola! Quiero hacer una consulta sobre los revestimientos de Paneles1313.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Asesoría por WhatsApp con uno de nuestros representantes"
      className="btn-sheen fixed bottom-5 right-5 z-20 inline-flex min-h-12 items-center gap-2 rounded-full bg-[var(--wa)] px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] text-white shadow-xl transition hover:-translate-y-0.5 hover:bg-[var(--wa-hover)]"
    >
      <MessageCircle className="h-4 w-4" />
      <span>WhatsApp</span>
    </a>
  );
}
