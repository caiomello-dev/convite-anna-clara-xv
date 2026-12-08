import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  baseAlpha: number;
  phase: number;
  speed: number;
  warm: boolean;
}

export function StardustCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let startTimeout = 0;
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const seedParticles = () => {
      const count = width < 640 ? 22 : 28;
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.7 + Math.random() * 1.45,
        vx: (Math.random() - 0.5) * 0.14,
        vy: -0.08 - Math.random() * 0.18,
        baseAlpha: 0.18 + Math.random() * 0.45,
        phase: Math.random() * Math.PI * 2,
        speed: 0.008 + Math.random() * 0.014,
        warm: Math.random() > 0.72,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.phase += p.speed;

        if (p.y < -8) {
          p.y = height + 8;
          p.x = Math.random() * width;
        }
        if (p.x < -8) p.x = width + 8;
        if (p.x > width + 8) p.x = -8;

        const twinkle = 0.45 + 0.55 * Math.sin(p.phase);
        const alpha = p.baseAlpha * twinkle;

        const color = p.warm
          ? `rgba(254, 243, 226, ${alpha.toFixed(3)})`
          : `rgba(241, 245, 249, ${alpha.toFixed(3)})`;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();

        if (p.r > 1.45 && twinkle > 0.75) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 2.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(241, 245, 249, ${(alpha * 0.16).toFixed(3)})`;
          ctx.fill();
        }
      }

      rafId = window.requestAnimationFrame(draw);
    };

    // Monta após a primeira pintura para zero impacto no LCP
    startTimeout = window.setTimeout(() => {
      resize();
      seedParticles();
      rafId = window.requestAnimationFrame(draw);
      window.addEventListener('resize', resize, { passive: true });
    }, 180);

    return () => {
      window.clearTimeout(startTimeout);
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1]"
    />
  );
}
