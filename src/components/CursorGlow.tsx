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
 * Performance-tuned: transform-only updates, sparkles capped and
 * shadow-free, DPR 1, RAF stops completely when the cursor settles
 * and no sparkles remain, paused while the tab is hidden.
 * Disabled on touch devices and for prefers-reduced-motion;
 * sparkles also disabled on low-core / low-memory devices.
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

    const nav = navigator as Navigator & { deviceMemory?: number };
    const lowPower =
      (nav.hardwareConcurrency ?? 8) <= 4 || (nav.deviceMemory ?? 8) <= 4;

    let w = window.innerWidth;
    let h = window.innerHeight;
    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w;
      canvas.height = h;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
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
    let running = false;

    const tick = () => {
      gx += (tx - gx) * 0.1;
      gy += (ty - gy) * 0.1;
      cx += (tx - cx) * 0.35;
      cy += (ty - cy) * 0.35;
      glow.style.transform = `translate3d(${gx - 150}px, ${gy - 150}px, 0)`;
      core.style.transform = `translate3d(${cx - 32}px, ${cy - 32}px, 0)`;

      if (sparkles.length > 0) {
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
          // soft halo + bright centre, plain alpha circles (no shadowBlur)
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size * fade * 2.4, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(201, 168, 106, ${(0.16 * fade).toFixed(3)})`;
          ctx.fill();
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size * fade, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(232, 226, 213, ${(0.8 * fade).toFixed(3)})`;
          ctx.fill();
        }
        if (sparkles.length === 0) ctx.clearRect(0, 0, w, h);
      }

      // Idle stop: settled glow + no sparkles = zero ongoing cost.
      const settled =
        Math.abs(tx - gx) < 0.5 &&
        Math.abs(ty - gy) < 0.5 &&
        Math.abs(tx - cx) < 0.5 &&
        Math.abs(ty - cy) < 0.5;
      if (settled && sparkles.length === 0) {
        running = false;
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    const start = () => {
      if (running || document.hidden) return;
      running = true;
      raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!visible) {
        visible = true;
        gx = tx; gy = ty; cx = tx; cy = ty;
        glow.style.opacity = '1';
        core.style.opacity = '1';
      }
      if (!lowPower) {
        const now = performance.now();
        if (now - lastSparkle > 90 && sparkles.length < 28) {
          lastSparkle = now;
          sparkles.push({
            x: tx + (Math.random() - 0.5) * 24,
            y: ty + (Math.random() - 0.5) * 24,
            vx: (Math.random() - 0.5) * 0.35,
            vy: -0.3 - Math.random() * 0.5,
            life: 0,
            maxLife: 34 + Math.random() * 22,
            size: 1 + Math.random() * 1.7,
          });
        }
      }
      start();
    };
    const onLeave = () => {
      visible = false;
      glow.style.opacity = '0';
      core.style.opacity = '0';
    };
    const onVisibility = () => {
      if (document.hidden) stop();
      else if (visible) start();
    };
    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 150);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);
    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      stop();
      window.clearTimeout(resizeTimer);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <>
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[90] h-[300px] w-[300px] rounded-full opacity-0 transition-opacity duration-500"
        style={{
          background:
            'radial-gradient(circle, rgba(201,168,106,0.20) 0%, rgba(201,168,106,0.08) 38%, transparent 68%)',
          mixBlendMode: 'screen',
        }}
      />
      <div
        ref={coreRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[91] h-[64px] w-[64px] rounded-full opacity-0 transition-opacity duration-300"
        style={{
          background:
            'radial-gradient(circle, rgba(255,244,214,0.34) 0%, rgba(201,168,106,0.16) 42%, transparent 70%)',
          mixBlendMode: 'screen',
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
