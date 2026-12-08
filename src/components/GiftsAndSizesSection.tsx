import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift, Ruler, ShoppingBag, MapPin } from 'lucide-react';
import { inviteConfig } from '../config/inviteConfig';

type TabKey = 'gifts' | 'sizes';

export function GiftsAndSizesSection() {
  const [activeTab, setActiveTab] = useState<TabKey>('gifts');

  return (
    <motion.section
      aria-labelledby="gifts-heading"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="ruby-glass mt-7 rounded-[26px] p-5 sm:p-6"
    >
      {/* Cabeçalho */}
      <div className="text-center">
        <span className="font-sans text-[10px] font-medium uppercase tracking-[0.28em] text-silver-300/80">
          Mimos & Detalhes
        </span>
        <h2
          id="gifts-heading"
          className="text-silver-metallic mt-1 font-serif text-[1.9rem] font-semibold leading-tight"
        >
          Presentes & Tamanhos
        </h2>
      </div>

      {/* Seletor de Abas Suave */}
      <div
        role="tablist"
        aria-label="Sugestões de presentes e guia de tamanhos"
        className="mt-5 grid grid-cols-2 gap-1.5 rounded-2xl border border-white/12 bg-[#160307]/65 p-1.5"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'gifts'}
          aria-controls="panel-gifts"
          id="tab-gifts"
          onClick={() => setActiveTab('gifts')}
          className={`relative flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-3 py-2 font-sans text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-silver-100 sm:text-[13px] ${
            activeTab === 'gifts' ? 'text-white' : 'text-silver-300/75 hover:text-silver-100'
          }`}
        >
          {activeTab === 'gifts' && (
            <motion.span
              layoutId="gifts-tab-pill"
              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              className="absolute inset-0 rounded-xl border border-white/15 bg-gradient-to-b from-ruby-600/80 to-ruby-700/85 shadow-silver-top"
            />
          )}
          <Gift className="relative z-10 h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="relative z-10">Sugestões de Lojas</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'sizes'}
          aria-controls="panel-sizes"
          id="tab-sizes"
          onClick={() => setActiveTab('sizes')}
          className={`relative flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-3 py-2 font-sans text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-silver-100 sm:text-[13px] ${
            activeTab === 'sizes' ? 'text-white' : 'text-silver-300/75 hover:text-silver-100'
          }`}
        >
          {activeTab === 'sizes' && (
            <motion.span
              layoutId="gifts-tab-pill"
              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              className="absolute inset-0 rounded-xl border border-white/15 bg-gradient-to-b from-ruby-600/80 to-ruby-700/85 shadow-silver-top"
            />
          )}
          <Ruler className="relative z-10 h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="relative z-10">Guia de Tamanhos</span>
        </button>
      </div>

      {/* Conteúdo das Abas */}
      <div className="mt-4">
        <AnimatePresence mode="wait">
          {activeTab === 'gifts' ? (
            <motion.div
              key="gifts"
              id="panel-gifts"
              role="tabpanel"
              aria-labelledby="tab-gifts"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="grid grid-cols-1 gap-2.5 sm:grid-cols-2"
            >
              {inviteConfig.giftStores.map((store) => (
                <div
                  key={store.name}
                  className="flex items-start gap-3 rounded-2xl border border-white/10 bg-[#160307]/50 p-3.5 transition-colors hover:border-white/20"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.05] text-silver-200">
                    <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-sans text-[13.5px] font-semibold leading-snug text-white">
                      {store.name}
                    </p>
                    <p className="mt-0.5 flex items-center gap-1 font-sans text-[11.5px] text-silver-300/80">
                      <MapPin className="h-3 w-3 shrink-0 text-silver-400" aria-hidden="true" />
                      <span className="truncate">{store.location}</span>
                    </p>
                  </div>
                </div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="sizes"
              id="panel-sizes"
              role="tabpanel"
              aria-labelledby="tab-sizes"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="space-y-2.5"
            >
              {inviteConfig.sizes.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#160307]/50 px-4 py-3.5"
                >
                  <span className="font-sans text-sm font-medium text-silver-100">
                    {item.label}
                  </span>
                  <span className="inline-flex min-w-[48px] items-center justify-center rounded-xl border border-silver-200/30 bg-gradient-to-b from-silver-100/20 to-silver-300/10 px-3.5 py-1.5 font-serif text-lg font-semibold leading-none text-white shadow-silver-top tabular-nums">
                    {item.size}
                  </span>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  );
}
