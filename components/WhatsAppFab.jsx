import { MessageCircle } from "lucide-react";
import { buildWaUrl } from "@/lib/config";

export default function WhatsAppFab() {
  return (
    <a
      href={buildWaUrl("Hola Camila! Quiero hacer una consulta sobre los revestimientos.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Consultar por WhatsApp con Camila"
      className="animate-fab-pulse btn-sheen fixed bottom-4 right-4 z-20 inline-flex items-center gap-2 rounded-full bg-[var(--wa)] px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-1 hover:bg-[var(--wa-hover)]"
    >
      <MessageCircle className="h-5 w-5" />
      <span>WhatsApp</span>
    </a>
  );
}
