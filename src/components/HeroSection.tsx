import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock } from 'lucide-react';
import { inviteConfig } from '../config/inviteConfig';

interface CountdownTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function getRemainingTime(targetISO: string): CountdownTime {
  const target = new Date(targetISO).getTime();
  const now = Date.now();
  const diff = target - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds, isPast: false };
}

function padTwo(value: number): string {
  return String(value).padStart(2, '0');
}

export function HeroSection() {
  const [countdown, setCountdown] = useState<CountdownTime>(() =>
    getRemainingTime(inviteConfig.eventDateISO)
  );

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCountdown(getRemainingTime(inviteConfig.eventDateISO));
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const timeUnits = [
    { label: 'Dias', value: padTwo(countdown.days) },
    { label: 'Horas', value: padTwo(countdown.hours) },
    { label: 'Min', value: padTwo(countdown.minutes) },
    { label: 'Seg', value: padTwo(countdown.seconds) },
  ];

  return (
    <header className="relative pt-8 sm:pt-10">
      {/* Selo superior delicado */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-center justify-center gap-3"
      >
        <span className="h-px w-8 bg-gradient-to-r from-transparent to-silver-300/60" />
        <span className="font-sans text-[11px] font-medium uppercase tracking-[0.34em] text-silver-200/90">
          {inviteConfig.celebrationTag}
        </span>
        <span className="h-px w-8 bg-gradient-to-l from-transparent to-silver-300/60" />
      </motion.div>

      {/* Brasão Oficial AH com fusão invisível e halo prateado sutil */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto mt-3 flex h-[176px] w-[220px] items-center justify-center sm:h-[192px] sm:w-[240px]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 rounded-full bg-silver-100/15 blur-2xl"
        />
        <img
          src={inviteConfig.assets.crestSrc}
          alt="Monograma AH — Anna Clara Hubner"
          fetchPriority="high"
          decoding="async"
          draggable={false}
          className="relative z-10 h-[230px] w-[230px] select-none object-contain mix-blend-normal drop-shadow-[0_6px_18px_rgba(0,0,0,0.45)] sm:h-[250px] sm:w-[250px]"
        />
      </motion.div>

      {/* Nome principal em serifada editorial prateada */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
        className="mt-1 text-center"
      >
        <h1 className="text-silver-metallic font-serif text-[2.45rem] font-semibold leading-[1.08] tracking-[0.02em] sm:text-[2.9rem]">
          {inviteConfig.celebrantName}
        </h1>
        <p className="mt-2 font-serif text-base italic tracking-[0.06em] text-silver-200/80 sm:text-lg">
          Convida você para celebrar seus 15 anos
        </p>
      </motion.div>

      {/* Bloco compacto de Data & Horário */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
        className="ruby-glass mt-6 rounded-2xl px-5 py-4 text-center"
      >
        <div className="flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-5">
          <div className="flex items-center gap-2 text-silver-50">
            <Calendar className="h-4 w-4 shrink-0 text-silver-300" aria-hidden="true" />
            <span className="font-sans text-[13.5px] font-medium tracking-[0.02em] tabular-nums sm:text-sm">
              {inviteConfig.eventDateDisplay}
            </span>
          </div>

          <span
            aria-hidden="true"
            className="hidden h-4 w-px bg-white/20 sm:inline-block"
          />

          <div className="flex items-center gap-2 text-silver-100">
            <Clock className="h-4 w-4 shrink-0 text-silver-300" aria-hidden="true" />
            <span className="font-sans text-[13.5px] font-medium tracking-[0.03em] tabular-nums sm:text-sm">
              Horário: <strong className="font-semibold text-white">{inviteConfig.eventTimeDisplay}</strong>
            </span>
          </div>
        </div>

        {/* Linha divisória prateada delicada */}
        <div className="my-3.5 h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent" />

        {/* Contador Regressivo Minimalista */}
        {countdown.isPast ? (
          <p className="font-serif text-lg italic text-silver-100">
            Chegou o grande dia! Esperamos você.
          </p>
        ) : (
          <div
            className="grid grid-cols-4 gap-2"
            aria-label="Contagem regressiva para a festa"
          >
            {timeUnits.map((unit, idx) => (
              <div
                key={unit.label}
                className="relative flex flex-col items-center justify-center rounded-xl bg-white/[0.03] px-2 py-2"
              >
                <span className="font-serif text-2xl font-semibold leading-none tracking-tight text-silver-50 tabular-nums sm:text-[1.7rem]">
                  {unit.value}
                </span>
                <span className="mt-1.5 font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-silver-300/80">
                  {unit.label}
                </span>
                {idx < timeUnits.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-1 top-1/2 -translate-y-1/2 text-xs text-silver-300/40"
                  >
                    •
                  </span>
                )}
              </div>
            ))}
          </div>
        )}
      </motion.div>

      {/* Foto Principal Editorial em Moldura Vertical Arredondada */}
      <motion.figure
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
        className="relative mt-6 overflow-hidden rounded-[26px] border border-white/20 bg-[#1A0409] shadow-ruby-glow"
      >
        <div className="relative aspect-[4/5] w-full overflow-hidden">
          <img
            src={inviteConfig.heroPhoto.src}
            alt={inviteConfig.heroPhoto.alt}
            fetchPriority="high"
            decoding="async"
            style={{ objectPosition: inviteConfig.heroPhoto.objectPosition ?? '50% 20%' }}
            className="h-full w-full object-cover"
          />

          {/* Moldura interna prateada ultrassutil */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2.5 rounded-[18px] border border-white/15"
          />

          {/* Fusão suave na base da foto */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#160307] via-[#160307]/60 to-transparent"
          />

          {/* Detalhe editorial sutil na base */}
          <figcaption className="absolute inset-x-0 bottom-4 flex items-center justify-center gap-2.5 px-4 text-center">
            <span className="h-px w-6 bg-silver-300/45" />
            <span className="font-serif text-sm tracking-[0.18em] text-silver-100/90 uppercase">
              XV • {inviteConfig.eventDateShort}
            </span>
            <span className="h-px w-6 bg-silver-300/45" />
          </figcaption>
        </div>
      </motion.figure>
    </header>
  );
}
