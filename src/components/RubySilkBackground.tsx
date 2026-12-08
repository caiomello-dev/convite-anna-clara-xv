import { inviteConfig } from '../config/inviteConfig';

export function RubySilkBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#160307]"
    >
      {/* Textura artística de seda rubi com respiração GPU ultrassutil */}
      <img
        src={inviteConfig.assets.backgroundSrc}
        alt=""
        fetchPriority="high"
        decoding="async"
        className="animate-ruby-silk h-full w-full object-cover opacity-50"
      />

      {/* Overlay rubi aveludado controlado para garantir contraste WCAG AA em todos os textos */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 85% 65% at 50% 18%, rgba(38, 5, 12, 0.42) 0%, rgba(22, 3, 7, 0.82) 65%, rgba(16, 2, 5, 0.94) 100%)',
        }}
      />

      {/* Brilho rubi sutil no centro superior para emoldurar o brasão */}
      <div
        className="absolute left-1/2 top-0 h-[420px] w-[540px] -translate-x-1/2 rounded-full opacity-30 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(158, 14, 38, 0.55) 0%, rgba(22, 3, 7, 0) 70%)',
        }}
      />
    </div>
  );
}
