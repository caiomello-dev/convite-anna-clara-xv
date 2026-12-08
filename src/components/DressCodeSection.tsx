import { motion } from 'framer-motion';
import { Waves, Sparkles } from 'lucide-react';
import { inviteConfig } from '../config/inviteConfig';

export function DressCodeSection() {
  return (
    <motion.section
      aria-labelledby="dresscode-heading"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="mt-7 space-y-3.5"
    >
      {/* Card 1 — Dress Code */}
      <div className="ruby-glass rounded-[26px] p-5 sm:p-6">
        <div className="text-center">
          <div className="inline-flex items-center gap-1.5 text-silver-300/80">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="font-sans text-[10px] font-medium uppercase tracking-[0.28em]">
              {inviteConfig.dressCode.subtitle}
            </span>
          </div>
          <h2
            id="dresscode-heading"
            className="text-silver-metallic mt-1 font-serif text-[1.9rem] font-semibold leading-tight"
          >
            {inviteConfig.dressCode.title}
          </h2>
        </div>

        {/* 4 Swatches de cor em pílulas elegantes */}
        <ul className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {inviteConfig.dressCode.colors.map((color) => (
            <li
              key={color.name}
              className="flex items-center gap-3 rounded-2xl border border-white/12 bg-[#160307]/55 px-3.5 py-3 sm:flex-col sm:justify-center sm:gap-2 sm:px-2 sm:py-3.5"
            >
              <span
                aria-hidden="true"
                className="h-7 w-7 shrink-0 rounded-full shadow-[inset_0_1px_2px_rgba(255,255,255,0.5),0_4px_12px_rgba(0,0,0,0.45)] sm:h-8 sm:w-8"
                style={{
                  backgroundColor: color.hex,
                  border: `1.5px solid ${color.borderHex ?? 'rgba(255,255,255,0.28)'}`,
                }}
              />
              <span className="font-sans text-[13px] font-medium tracking-[0.02em] text-silver-100">
                {color.name}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Card 2 — Aviso Especial (Levar roupa de banho) */}
      <div className="ruby-glass-subtle flex items-center gap-4 rounded-[22px] px-5 py-4">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-gradient-to-br from-ruby-600/35 to-ruby-900/70 text-silver-100 shadow-silver-top">
          <Waves className="h-5 w-5" aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <p className="font-serif text-[1.25rem] font-semibold leading-snug text-white">
            {inviteConfig.specialNotice.title}
          </p>
          <p className="mt-0.5 font-sans text-xs text-silver-300/85">
            {inviteConfig.specialNotice.subtitle}
          </p>
        </div>
      </div>
    </motion.section>
  );
}
