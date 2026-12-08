import { useState } from 'react';
import { motion, AnimatePresence, type PanInfo } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { inviteConfig, type InvitePhoto } from '../config/inviteConfig';

interface PhotoGallerySectionProps {
  onSelectPhoto: (index: number) => void;
}

const SWIPE_THRESHOLD = 45;

export function PhotoGallerySection({ onSelectPhoto }: PhotoGallerySectionProps) {
  const photos: InvitePhoto[] = inviteConfig.photos;
  const [[currentIndex, direction], setSlide] = useState<[number, number]>([0, 0]);

  if (photos.length === 0) return null;

  const paginate = (newDirection: number) => {
    setSlide(([prev]) => {
      const next = (prev + newDirection + photos.length) % photos.length;
      return [next, newDirection];
    });
  };

  const goToIndex = (index: number) => {
    setSlide(([prev]) => [index, index > prev ? 1 : -1]);
  };

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -SWIPE_THRESHOLD || info.velocity.x < -300) {
      paginate(1);
    } else if (info.offset.x > SWIPE_THRESHOLD || info.velocity.x > 300) {
      paginate(-1);
    }
  };

  const activePhoto = photos[currentIndex];

  return (
    <motion.section
      aria-labelledby="gallery-heading"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="ruby-glass mt-7 rounded-[26px] p-5 sm:p-6"
    >
      {/* Cabeçalho */}
      <div className="flex items-end justify-between gap-3">
        <div>
          <span className="font-sans text-[10px] font-medium uppercase tracking-[0.28em] text-silver-300/80">
            Momentos
          </span>
          <h2
            id="gallery-heading"
            className="text-silver-metallic mt-1 font-serif text-[1.9rem] font-semibold leading-tight"
          >
            Galeria
          </h2>
        </div>

        <span className="font-sans text-xs font-medium tracking-[0.12em] text-silver-300/80 tabular-nums">
          {String(currentIndex + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
        </span>
      </div>

      {/* Palco do Carrossel com Swipe Tátil */}
      <div className="relative mt-4 overflow-hidden rounded-[22px] border border-white/15 bg-[#160307]">
        <div className="relative aspect-[4/5] w-full touch-pan-y select-none">
          <AnimatePresence initial={false} custom={direction} mode="popLayout">
            <motion.div
              key={activePhoto.id}
              custom={direction}
              initial={{ opacity: 0, x: direction >= 0 ? 90 : -90 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction >= 0 ? -90 : 90 }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.22}
              onDragEnd={handleDragEnd}
              className="absolute inset-0 cursor-grab active:cursor-grabbing"
            >
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                loading="lazy"
                decoding="async"
                draggable={false}
                style={{ objectPosition: activePhoto.objectPosition ?? '50% 20%' }}
                className="h-full w-full object-cover"
              />

              {/* Gradiente suave na base */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#160307]/90 via-[#160307]/35 to-transparent"
              />

              {activePhoto.caption && (
                <p className="pointer-events-none absolute inset-x-4 bottom-3.5 font-serif text-base italic tracking-[0.04em] text-silver-100/95">
                  {activePhoto.caption}
                </p>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Botão ampliar Lightbox */}
          <motion.button
            type="button"
            onClick={() => onSelectPhoto(currentIndex)}
            whileTap={{ scale: 0.94 }}
            aria-label="Ampliar foto em tela cheia"
            className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#160307]/65 text-silver-100 backdrop-blur-md transition-colors hover:bg-[#160307]/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-silver-100"
          >
            <Expand className="h-4 w-4" aria-hidden="true" />
          </motion.button>

          {/* Controles laterais */}
          {photos.length > 1 && (
            <>
              <motion.button
                type="button"
                onClick={() => paginate(-1)}
                whileTap={{ scale: 0.92 }}
                aria-label="Foto anterior"
                className="absolute left-2.5 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#160307]/60 text-silver-100 backdrop-blur-md transition-colors hover:bg-[#160307]/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-silver-100"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </motion.button>

              <motion.button
                type="button"
                onClick={() => paginate(1)}
                whileTap={{ scale: 0.92 }}
                aria-label="Próxima foto"
                className="absolute right-2.5 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#160307]/60 text-silver-100 backdrop-blur-md transition-colors hover:bg-[#160307]/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-silver-100"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </motion.button>
            </>
          )}
        </div>
      </div>

      {/* Indicadores minimalistas em prata + dica de swipe */}
      <div className="mt-4 flex items-center justify-between gap-3">
        <span className="font-sans text-[11px] text-silver-300/70">
          Arraste ou toque para ampliar
        </span>

        <div className="flex items-center gap-1.5" role="tablist" aria-label="Selecionar foto">
          {photos.map((photo, index) => {
            const isActive = index === currentIndex;
            return (
              <button
                key={photo.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Ver foto ${index + 1}`}
                onClick={() => goToIndex(index)}
                className="flex h-6 items-center justify-center px-0.5 focus-visible:outline-none"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-300 ${
                    isActive
                      ? 'w-6 bg-silver-100 shadow-[0_0_8px_rgba(241,245,249,0.55)]'
                      : 'w-1.5 bg-white/25 hover:bg-white/45'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
}
