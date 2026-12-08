import { useEffect, useState } from 'react';

interface Sparkle {
  id: number;
  tx: number;
  ty: number;
  size: number;
}

interface RippleBurst {
  id: number;
  x: number;
  y: number;
  sparkles: Sparkle[];
}

export function SilverTouchRipple() {
  const [bursts, setBursts] = useState<RippleBurst[]>([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    let counter = 0;

    const handlePointerDown = (e: PointerEvent) => {
      const id = ++counter;
      const sparkleCount = 6;
      const sparkles: Sparkle[] = Array.from({ length: sparkleCount }, (_, i) => {
        const angle = (Math.PI * 2 * i) / sparkleCount + (Math.random() - 0.5) * 0.5;
        const distance = 22 + Math.random() * 22;
        return {
          id: i,
          tx: Math.cos(angle) * distance,
          ty: Math.sin(angle) * distance,
          size: 2.2 + Math.random() * 2.2,
        };
      });

      setBursts((prev) => [...prev.slice(-4), { id, x: e.clientX, y: e.clientY, sparkles }]);

      window.setTimeout(() => {
        setBursts((prev) => prev.filter((item) => item.id !== id));
      }, 600);
    };

    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
    };
  }, []);

  if (bursts.length === 0) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    >
      {bursts.map((burst) => (
        <div
          key={burst.id}
          className="absolute"
          style={{ left: burst.x, top: burst.y }}
        >
          {/* Onda circular prateada */}
          <span className="touch-ripple-ring absolute h-14 w-14 rounded-full border border-silver-100/50 bg-silver-100/10" />

          {/* Micro-brilhos dissipando */}
          {burst.sparkles.map((sp) => (
            <span
              key={sp.id}
              className="touch-sparkle absolute rounded-full bg-silver-50 shadow-[0_0_8px_rgba(248,250,252,0.85)]"
              style={
                {
                  width: `${sp.size}px`,
                  height: `${sp.size}px`,
                  '--tx': `${sp.tx.toFixed(1)}px`,
                  '--ty': `${sp.ty.toFixed(1)}px`,
                } as React.CSSProperties
              }
            />
          ))}
        </div>
      ))}
    </div>
  );
}
