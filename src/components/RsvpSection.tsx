import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

interface RsvpSectionProps {
  onOpenRsvp: () => void;
}

export function RsvpSection({ onOpenRsvp }: RsvpSectionProps) {
  return (
    <motion.section
      aria-label="Confirmação de Presença"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="mt-7 text-center"
    >
      {/* Wrapper com Border Beam prateado giratório */}
      <div className="relative mx-auto inline-flex w-full overflow-hidden rounded-full p-[1.5px] shadow-[0_14px_38px_-10px_rgba(201,24,53,0.55)]">
        <span aria-hidden="true" className="border-beam-ring" />

        <motion.button
          type="button"
          onClick={onOpenRsvp}
          whileTap={{ scale: 0.97 }}
          className="cta-shimmer relative flex min-h-[56px] w-full items-center justify-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-r from-[#850A1F] via-[#B4122E] to-[#850A1F] px-7 py-4 font-sans text-[15px] font-semibold tracking-[0.06em] text-white uppercase shadow-[inset_0_1px_0_rgba(255,255,255,0.3)] transition-colors hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-silver-100 focus-visible:ring-offset-2 focus-visible:ring-offset-[#160307]"
        >
          <Sparkles className="h-4 w-4 text-silver-100" aria-hidden="true" />
          <span>Confirmar Presença</span>
        </motion.button>
      </div>

      <p className="mt-3 font-sans text-xs tracking-[0.02em] text-silver-300/80">
        Toque acima para confirmar sua presença diretamente pelo WhatsApp
      </p>
    </motion.section>
  );
}
