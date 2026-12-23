import { useEffect, useRef } from 'react';

interface Sparkle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
}

/**
 * CursorGlow — golden radial glow that trails the cursor with smooth
 * lerp, a bright core, and tiny fading sparkle particles.
 * Disabled on touch devices and for prefers-reduced-motion.
 */
export default function CursorGlow() {
  const glowRef = useRef<HTMLDivElement | null>(null);
  const coreRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;

    const glow = glowRef.current;
    const core = coreRef.current;
    const canvas = canvasRef.current;
    if (!glow || !core || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = window.innerWidth;
    let h = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    let tx = w / 2;
    let ty = h / 2;
    let gx = tx;
    let gy = ty;
    let cx = tx;
    let cy = ty;
    let visible = false;
    let lastSparkle = 0;
    const sparkles: Sparkle[] = [];
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!visible) {
        visible = true;
        gx = tx; gy = ty; cx = tx; cy = ty;
        glow.style.opacity = '1';
        core.style.opacity = '1';
      }
      const now = performance.now();
      if (now - lastSparkle > 46 && sparkles.length < 70) {
        lastSparkle = now;
        sparkles.push({
          x: tx + (Math.random() - 0.5) * 26,
          y: ty + (Math.random() - 0.5) * 26,
          vx: (Math.random() - 0.5) * 0.35,
          vy: -0.25 - Math.random() * 0.45,
          life: 0,
          maxLife: 46 + Math.random() * 30,
          size: 1 + Math.random() * 1.9,
        });
      }
    };
    const onLeave = () => {
      visible = false;
      glow.style.opacity = '0';
      core.style.opacity = '0';
    };

    const tick = () => {
      gx += (tx - gx) * 0.085;
      gy += (ty - gy) * 0.085;
      cx += (tx - cx) * 0.32;
      cy += (ty - cy) * 0.32;
      glow.style.transform = `translate(${gx - 190}px, ${gy - 190}px)`;
      core.style.transform = `translate(${cx - 42}px, ${cy - 42}px)`;

      ctx.clearRect(0, 0, w, h);
      for (let i = sparkles.length - 1; i >= 0; i--) {
        const s = sparkles[i];
        s.life += 1;
        if (s.life >= s.maxLife) {
          sparkles.splice(i, 1);
          continue;
        }
        s.x += s.vx;
        s.y += s.vy;
        const fade = 1 - s.life / s.maxLife;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * fade, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(216, 201, 163, ${(0.75 * fade).toFixed(3)})`;
        ctx.shadowColor = 'rgba(201,168,106,0.9)';
        ctx.shadowBlur = 7;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <>
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[90] h-[380px] w-[380px] rounded-full opacity-0 transition-opacity duration-500"
        style={{
          background:
            'radial-gradient(circle, rgba(201,168,106,0.20) 0%, rgba(201,168,106,0.08) 38%, transparent 68%)',
          mixBlendMode: 'screen',
          willChange: 'transform',
        }}
      />
      <div
        ref={coreRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[91] h-[84px] w-[84px] rounded-full opacity-0 transition-opacity duration-300"
        style={{
          background:
            'radial-gradient(circle, rgba(255,244,214,0.34) 0%, rgba(201,168,106,0.16) 42%, transparent 70%)',
          mixBlendMode: 'screen',
          willChange: 'transform',
        }}
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[92]"
        style={{ mixBlendMode: 'screen' }}
      />
    </>
  );
}
