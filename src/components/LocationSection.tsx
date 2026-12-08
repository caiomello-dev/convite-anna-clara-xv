import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Copy, Check, Clock } from 'lucide-react';
import { inviteConfig } from '../config/inviteConfig';

export function LocationSection() {
  const [copied, setCopied] = useState(false);

  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY?.trim();
  const encodedQuery = encodeURIComponent(inviteConfig.venue.mapsQuery);

  // Usa Google Maps Embed API quando VITE_GOOGLE_MAPS_API_KEY estiver configurada;
  // caso contrário, ativa automaticamente o fallback público interativo do Google Maps.
  const mapEmbedUrl = apiKey
    ? `https://www.google.com/maps/embed/v1/place?key=${encodeURIComponent(
        apiKey
      )}&q=${encodedQuery}&zoom=16`
    : `https://maps.google.com/maps?q=${encodedQuery}&t=&z=16&ie=UTF8&iwloc=&output=embed`;

  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodedQuery}`;

  const handleCopyAddress = async () => {
    const textToCopy = inviteConfig.venue.fullAddressForCopy;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(textToCopy);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = textToCopy;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <motion.section
      aria-labelledby="location-heading"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="ruby-glass mt-8 rounded-[26px] p-5 sm:p-6"
    >
      {/* Cabeçalho da seção */}
      <div className="text-center">
        <span className="font-sans text-[10px] font-medium uppercase tracking-[0.28em] text-silver-300/80">
          Onde vamos celebrar
        </span>
        <h2
          id="location-heading"
          className="text-silver-metallic mt-1 font-serif text-[1.9rem] font-semibold leading-tight"
        >
          Localização
        </h2>
      </div>

      {/* Dados do local */}
      <div className="mt-4 rounded-2xl border border-white/10 bg-[#160307]/50 p-4 text-center">
        <div className="inline-flex items-center gap-1.5 text-silver-50">
          <MapPin className="h-4 w-4 text-ruby-400" aria-hidden="true" />
          <h3 className="font-serif text-xl font-semibold tracking-[0.06em] text-white">
            {inviteConfig.venue.name}
          </h3>
        </div>

        <p className="mt-1.5 font-sans text-sm font-medium text-silver-100">
          {inviteConfig.venue.addressLine1}
        </p>
        <p className="mt-0.5 font-sans text-xs leading-relaxed text-silver-300/85">
          {inviteConfig.venue.addressLine2}
        </p>

        <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-sans text-xs text-silver-200 tabular-nums">
          <Clock className="h-3.5 w-3.5 text-silver-300" aria-hidden="true" />
          <span>Início às {inviteConfig.eventTimeDisplay}</span>
        </div>
      </div>

      {/* Mini Mapa Integrado (Google Maps API + Fallback Inteligente) */}
      <div className="mt-4 h-[210px] w-full overflow-hidden rounded-2xl border border-white/15 bg-[#1C050A]">
        <iframe
          title={`Mapa para ${inviteConfig.venue.name}`}
          src={mapEmbedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="h-full w-full border-0 brightness-[0.94] contrast-[1.04]"
        />
      </div>

      {/* Botões de ação lado a lado */}
      <div className="mt-4 grid grid-cols-2 gap-2.5">
        <motion.a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          whileTap={{ scale: 0.97 }}
          className="flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-gradient-to-b from-white/[0.11] to-white/[0.04] px-3 py-2.5 font-sans text-xs font-medium text-silver-50 transition-colors hover:border-white/25 hover:bg-white/[0.12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-silver-100 sm:text-[13px]"
        >
          <Navigation className="h-3.5 w-3.5 shrink-0 text-silver-200" aria-hidden="true" />
          <span>Abrir no Google Maps</span>
        </motion.a>

        <motion.button
          type="button"
          onClick={handleCopyAddress}
          whileTap={{ scale: 0.97 }}
          className="flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-3 py-2.5 font-sans text-xs font-medium text-silver-100 transition-colors hover:border-white/25 hover:bg-white/[0.09] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-silver-100 sm:text-[13px]"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 shrink-0 text-emerald-300" aria-hidden="true" />
              <span className="text-emerald-200">Endereço copiado!</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5 shrink-0 text-silver-300" aria-hidden="true" />
              <span>Copiar Endereço</span>
            </>
          )}
        </motion.button>
      </div>
    </motion.section>
  );
}
