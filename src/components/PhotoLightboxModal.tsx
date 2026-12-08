import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { inviteConfig } from '../config/inviteConfig';

interface PhotoLightboxModalProps {
  selectedIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export default function PhotoLightboxModal({
  selectedIndex,
  onClose,
  onChangeIndex,
}: PhotoLightboxModalProps) {
  const photos = inviteConfig.photos;
  const isOpen = selectedIndex !== null && photos[selectedIndex] !== undefined;

  useEffect(() => {
    if (!isOpen || selectedIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onChangeIndex((selectedIndex + 1) % photos.length);
      }
      if (e.key === 'ArrowLeft') {
        onChangeIndex((selectedIndex - 1 + photos.length) % photos.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, selectedIndex, photos.length, onClose, onChangeIndex]);

  return (
    <AnimatePresence>
      {isOpen && selectedIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Visualização de foto em tela cheia"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0D0204]/95 p-4 backdrop-blur-md"
        >
          {/* Barra superior */}
          <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4 sm:p-6">
            <span className="font-sans text-xs font-medium tracking-[0.16em] text-silver-200/85 tabular-nums">
              {String(selectedIndex + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
            </span>

            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar visualização em tela cheia"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-silver-100 transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-silver-100"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Imagem principal */}
          <motion.div
            key={photos[selectedIndex].id}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 360, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[82dvh] max-w-[92vw] flex-col items-center"
          >
            <img
              src={photos[selectedIndex].src}
              alt={photos[selectedIndex].alt}
              className="max-h-[76dvh] w-auto rounded-2xl border border-white/15 object-contain shadow-ruby-glow"
            />
            {photos[selectedIndex].caption && (
              <p className="mt-3 text-center font-serif text-lg italic text-silver-100/90">
                {photos[selectedIndex].caption}
              </p>
            )}
          </motion.div>

          {/* Navegação lateral */}
          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onChangeIndex((selectedIndex - 1 + photos.length) % photos.length);
                }}
                aria-label="Foto anterior"
                className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#160307]/75 text-silver-100 transition-colors hover:bg-[#160307] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-silver-100 sm:left-6"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onChangeIndex((selectedIndex + 1) % photos.length);
                }}
                aria-label="Próxima foto"
                className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#160307]/75 text-silver-100 transition-colors hover:bg-[#160307] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-silver-100 sm:right-6"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
