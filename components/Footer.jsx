import Link from "next/link";
import { ArrowUpRight, Calculator, Clock, Sparkles } from "lucide-react";
import SecretLogoTap from "@/components/SecretLogoTap";
import { buildWaUrl, SITE } from "@/lib/config";

function WhatsAppSvg({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.59 5.95L0 24l6.33-1.66a11.88 11.88 0 0 0 5.72 1.46h.01c6.55 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.44-8.42Zm-8.46 18.3h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.76.99 1-3.66-.24-.38a9.86 9.86 0 0 1-1.51-5.24c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.87-9.89 9.87Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.48-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.1 4.5.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

function InstagramSvg({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.8A3.95 3.95 0 0 0 3.8 7.75v8.5a3.95 3.95 0 0 0 3.95 3.95h8.5a3.95 3.95 0 0 0 3.95-3.95v-8.5a3.95 3.95 0 0 0-3.95-3.95h-8.5Zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4Z" />
    </svg>
  );
}

function TikTokSvg({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#25F4EE"
        d="M19.1 6.3a4.8 4.8 0 0 1-3.7-4.2h-2.9v13.5a2.8 2.8 0 0 1-4.8 1.9 2.8 2.8 0 0 1 2-4.8c.3 0 .6 0 .9.1V9.3a6.2 6.2 0 0 0-1-.1 6.2 6.2 0 1 0 6.2 6.2V8.6a8 8 0 0 0 4.6 1.5V6.7c-.4 0-.9-.1-1.3-.4Z"
        transform="translate(-0.6,-0.5)"
      />
      <path
        fill="#FE2C55"
        d="M19.1 6.3a4.8 4.8 0 0 1-3.7-4.2h-2.9v13.5a2.8 2.8 0 0 1-4.8 1.9 2.8 2.8 0 0 1 2-4.8c.3 0 .6 0 .9.1V9.3a6.2 6.2 0 0 0-1-.1 6.2 6.2 0 1 0 6.2 6.2V8.6a8 8 0 0 0 4.6 1.5V6.7c-.4 0-.9-.1-1.3-.4Z"
        transform="translate(0.6,0.5)"
      />
      <path
        fill="#FFFFFF"
        d="M19.1 6.3a4.8 4.8 0 0 1-3.7-4.2h-2.9v13.5a2.8 2.8 0 0 1-4.8 1.9 2.8 2.8 0 0 1 2-4.8c.3 0 .6 0 .9.1V9.3a6.2 6.2 0 0 0-1-.1 6.2 6.2 0 1 0 6.2 6.2V8.6a8 8 0 0 0 4.6 1.5V6.7c-.4 0-.9-.1-1.3-.4Z"
      />
    </svg>
  );
}

export default function Footer() {
  const waHref = buildWaUrl(
    "Hola! Quiero hacer una consulta sobre los revestimientos de Paneles1313."
  );

  return (
    <footer className="editorial-nav-bg border-t-2 border-[#d4af37]/60 text-white/80">
      {/* Franja superior de cierre con llamada a la acción */}
      <div className="border-b border-white/10">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-6 px-6 py-10">
          <div>
            <span className="mb-1.5 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#d4af37]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Renová hoy, sin obra</span>
            </span>
            <h2 className="font-serif-display text-3xl font-normal text-white sm:text-4xl">
              ¿Querés saber cuántas placas lleva tu pared?
            </h2>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/calculadora"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-white backdrop-blur-sm transition hover:bg-white hover:text-[#22211e]"
            >
              <Calculator className="h-4 w-4" />
              <span>Calcular mi espacio</span>
            </Link>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sheen inline-flex min-h-11 items-center gap-2 rounded-full bg-[#25D366] px-6 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-lg transition hover:bg-[#1ebe5d]"
            >
              <WhatsAppSvg className="h-4 w-4" />
              <span>Hablar por WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Cuerpo principal en 4 columnas con identidad real */}
      <div className="mx-auto grid max-w-[1200px] gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.9fr_0.9fr_1.1fr]">
        {/* Columna 1: Medallón + identidad + botones de redes a todo color */}
        <div>
          <div className="mb-4 flex items-center gap-4">
            <SecretLogoTap className="shrink-0 cursor-pointer select-none">
              <img
                src="/img/logo-paneles1313.jpeg"
                alt={`Logo ${SITE.brand}`}
                draggable={false}
                className="h-20 w-20 rounded-full object-cover ring-2 ring-[#d4af37]/80 shadow-lg"
              />
            </SecretLogoTap>
            <div>
              <strong className="block text-lg font-bold uppercase tracking-[0.18em] text-white">
                {SITE.brand}
              </strong>
              <span className="text-xs font-medium tracking-wide text-[#d4af37]">
                Diseño · Calidad · Estilo
              </span>
            </div>
          </div>

          <p className="mb-5 max-w-xs text-sm leading-relaxed text-white/70">
            Revestimientos símil mármol, paneles de listones, vinilos y pisos autoadhesivos para
            renovar tus ambientes en un día, sin albañiles.
          </p>

          <div className="flex items-center gap-2.5">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Paneles1313"
              className="grid h-10 w-10 place-items-center rounded-full bg-[#25D366] text-white shadow-md transition hover:scale-110"
            >
              <WhatsAppSvg className="h-5 w-5" />
            </a>
            <a
              href={SITE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram Paneles1313"
              className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white shadow-md transition hover:scale-110"
            >
              <InstagramSvg className="h-5 w-5" />
            </a>
            <a
              href={SITE.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok Paneles1313"
              className="grid h-10 w-10 place-items-center rounded-full bg-[#0a0a0a] ring-1 ring-white/25 shadow-md transition hover:scale-110"
            >
              <TikTokSvg className="h-5 w-5" />
            </a>
          </div>
        </div>

        {/* Columna 2: Productos */}
        <div>
          <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-[#d4af37]">
            Productos
          </h4>
          <ul className="m-0 flex list-none flex-col gap-2.5 p-0 text-sm">
            <li>
              <Link href="/modelos" className="transition hover:text-white">
                Placas símil mármol 60×60
              </Link>
            </li>
            <li>
              <Link href="/#productos" className="transition hover:text-white">
                Paneles de listones 3D
              </Link>
            </li>
            <li>
              <Link href="/#productos" className="transition hover:text-white">
                Vinilos autoadhesivos
              </Link>
            </li>
            <li>
              <Link href="/#productos" className="transition hover:text-white">
                Pisos autoadhesivos 90×15
              </Link>
            </li>
            <li>
              <Link href="/#probador" className="transition hover:text-white">
                Probador de ambientes en vivo
              </Link>
            </li>
          </ul>
        </div>

        {/* Columna 3: Ayuda y guías */}
        <div>
          <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-[#d4af37]">
            Guías y herramientas
          </h4>
          <ul className="m-0 flex list-none flex-col gap-2.5 p-0 text-sm">
            <li>
              <Link href="/modelos" className="transition hover:text-white">
                Ver los 19 modelos
              </Link>
            </li>
            <li>
              <Link href="/calculadora" className="transition hover:text-white">
                Calculadora de m²
              </Link>
            </li>
            <li>
              <Link href="/colocacion#video-instalacion" className="transition hover:text-white">
                Video de instalación
              </Link>
            </li>
            <li>
              <Link href="/colocacion#ambientes" className="transition hover:text-white">
                Ideas por ambiente
              </Link>
            </li>
            <li>
              <Link href="/colocacion#faq" className="transition hover:text-white">
                Preguntas frecuentes
              </Link>
            </li>
          </ul>
        </div>

        {/* Columna 4: Canales directos con íconos a color */}
        <div>
          <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-[#d4af37]">
            Canales oficiales
          </h4>
          <div className="flex flex-col gap-3 text-sm">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 transition hover:border-[#25D366]/60 hover:bg-white/10"
            >
              <span className="flex items-center gap-3">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-[#25D366] text-white">
                  <WhatsAppSvg className="h-4 w-4" />
                </span>
                <span>
                  <strong className="block text-xs font-semibold text-white">WhatsApp</strong>
                  <span className="text-xs text-white/75">{SITE.phoneDisplay}</span>
                </span>
              </span>
              <ArrowUpRight className="h-4 w-4 text-white/50 transition group-hover:text-white" />
            </a>

            <a
              href={SITE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 transition hover:border-[#dc2743]/60 hover:bg-white/10"
            >
              <span className="flex items-center gap-3">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white">
                  <InstagramSvg className="h-4 w-4" />
                </span>
                <span>
                  <strong className="block text-xs font-semibold text-white">Instagram</strong>
                  <span className="text-xs text-white/75">{SITE.handle}</span>
                </span>
              </span>
              <ArrowUpRight className="h-4 w-4 text-white/50 transition group-hover:text-white" />
            </a>

            <a
              href={SITE.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 transition hover:border-white/40 hover:bg-white/10"
            >
              <span className="flex items-center gap-3">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-[#0a0a0a] ring-1 ring-white/25">
                  <TikTokSvg className="h-4 w-4" />
                </span>
                <span>
                  <strong className="block text-xs font-semibold text-white">TikTok</strong>
                  <span className="text-xs text-white/75">{SITE.handle}</span>
                </span>
              </span>
              <ArrowUpRight className="h-4 w-4 text-white/50 transition group-hover:text-white" />
            </a>

            <p className="m-0 mt-1 flex items-center gap-2 text-xs text-white/60">
              <Clock className="h-3.5 w-3.5 shrink-0 text-[#d4af37]" />
              <span>Asesoría directa con nuestros representantes · Envíos y retiros a coordinar</span>
            </p>
          </div>
        </div>
      </div>

      {/* Barra inferior legal */}
      <div className="border-t border-white/10 bg-black/25">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-3 px-6 py-5 text-xs text-white/55">
          <span>
            © {new Date().getFullYear()} {SITE.brand} · Revestimientos y Pisos Autoadhesivos.
          </span>
          <div className="flex flex-wrap items-center gap-4">
            <span>Precios y stock sujetos a confirmación por WhatsApp.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
