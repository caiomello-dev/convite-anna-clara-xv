import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, AlertCircle } from 'lucide-react';
import { inviteConfig } from '../config/inviteConfig';

interface RsvpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.59 5.95L0 24l6.33-1.66a11.86 11.86 0 0 0 5.73 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42ZM12.07 21.8h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.76.99 1-3.66-.24-.38a9.85 9.85 0 0 1-1.52-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.89-9.88 9.89Zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.44-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

export default function RsvpModal({ isOpen, onClose }: RsvpModalProps) {
  const [guestName, setGuestName] = useState('');
  const [error, setError] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 180);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = guestName.trim();
    if (!cleaned) {
      setError('Por favor, informe seu nome completo para confirmar.');
      inputRef.current?.focus();
      return;
    }

    setError('');
    const message = inviteConfig.buildWhatsAppMessage(cleaned);
    const whatsappUrl = `https://wa.me/${inviteConfig.whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setGuestName('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="rsvp-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-3 backdrop-blur-sm sm:items-center sm:p-4"
        >
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 28, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="ruby-glass relative w-full max-w-[440px] rounded-[26px] p-6 sm:p-7"
          >
            {/* Indicador visual de Bottom Sheet no mobile */}
            <div
              aria-hidden="true"
              className="mx-auto mb-4 h-1 w-10 rounded-full bg-white/20 sm:hidden"
            />

            {/* Botão fechar */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar janela de confirmação"
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-silver-200 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-silver-100"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="pr-8">
              <span className="font-sans text-[10px] font-medium uppercase tracking-[0.28em] text-silver-300/80">
                RSVP • {inviteConfig.eventDateShort}
              </span>
              <h2
                id="rsvp-modal-title"
                className="text-silver-metallic mt-1 font-serif text-3xl font-semibold leading-tight"
              >
                Confirmar Presença
              </h2>
              <p className="mt-1.5 font-sans text-xs leading-relaxed text-silver-200/80">
                Informe seu nome abaixo para enviar sua confirmação diretamente para o WhatsApp da Anna Clara.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="guest-name-input"
                  className="mb-1.5 block font-sans text-xs font-medium tracking-[0.04em] text-silver-100"
                >
                  Seu nome completo
                </label>
                <input
                  ref={inputRef}
                  id="guest-name-input"
                  type="text"
                  name="guestName"
                  autoComplete="name"
                  maxLength={120}
                  value={guestName}
                  onChange={(e) => {
                    setGuestName(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Digite seu nome..."
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? 'guest-name-error' : undefined}
                  className={`min-h-[50px] w-full rounded-xl border bg-[#160307]/80 px-4 py-3 font-sans text-[15px] text-white placeholder:text-silver-400/60 transition-colors focus:outline-none focus:ring-2 ${
                    error
                      ? 'border-rose-400/80 focus:border-rose-400 focus:ring-rose-400/30'
                      : 'border-white/15 focus:border-silver-200/60 focus:ring-silver-200/20'
                  }`}
                />
                {error && (
                  <p
                    id="guest-name-error"
                    role="alert"
                    className="mt-2 flex items-center gap-1.5 font-sans text-xs text-rose-300"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{error}</span>
                  </p>
                )}
              </div>

              <motion.button
                type="submit"
                whileTap={{ scale: 0.97 }}
                className="flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#168A47] to-[#1DA851] px-5 py-3.5 font-sans text-sm font-semibold tracking-[0.03em] text-white shadow-[0_12px_28px_-8px_rgba(29,168,81,0.48)] transition-all hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#22060C]"
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0" />
                <span>Confirmar pelo WhatsApp</span>
              </motion.button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
