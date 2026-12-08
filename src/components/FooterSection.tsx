import { inviteConfig } from '../config/inviteConfig';

export function FooterSection() {
  return (
    <footer className="mt-10 pb-10 pt-2 text-center">
      <div className="mx-auto mb-5 h-px w-24 bg-gradient-to-r from-transparent via-silver-300/40 to-transparent" />

      <div className="mx-auto flex h-16 w-20 items-center justify-center">
        <img
          src={inviteConfig.assets.crestSrc}
          alt="Monograma AH"
          loading="lazy"
          decoding="async"
          draggable={false}
          className="h-20 w-20 select-none object-contain mix-blend-normal opacity-90 drop-shadow-[0_6px_18px_rgba(0,0,0,0.45)]"
        />
      </div>

      <p className="mt-2 font-serif text-base tracking-[0.06em] text-silver-100/90">
        {inviteConfig.celebrantName}
      </p>
      <p className="mt-1 font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-silver-300/70 tabular-nums">
        {inviteConfig.celebrationTag} • {inviteConfig.eventDateShort}
      </p>
    </footer>
  );
}
