import { useEffect, useRef } from 'react';

interface Ripple {
  x: number;
  y: number;
  r: number;
  maxR: number;
  alpha: number;
  width: number;
}

interface Dust {
  x: number;
  y: number;
  r: number;
  speed: number;
  drift: number;
  phase: number;
  alpha: number;
}

/**
 * LiquidBackground — fixed canvas behind content:
 * layered sine "liquid" waves along the bottom, expanding water
 * ripple rings where the cursor moves/clicks, and drifting gold dust.
 * pointer-events none; reduced-motion renders nothing animated.
 */
export default function LiquidBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let w = window.innerWidth;
    let h = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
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
    if (reduced) return;

    const ripples: Ripple[] = [];
    const dust: Dust[] = Array.from({ length: 42 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.7 + Math.random() * 1.8,
      speed: 0.12 + Math.random() * 0.3,
      drift: (Math.random() - 0.5) * 0.22,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.16 + Math.random() * 0.4,
    }));

    let lastX = -999;
    let lastY = -999;
    let lastRippleAt = 0;
    const addRipple = (x: number, y: number, big: boolean) => {
      if (ripples.length > 26) ripples.shift();
      ripples.push({
        x,
        y,
        r: big ? 8 : 4,
        maxR: big ? 150 : 74,
        alpha: big ? 0.5 : 0.34,
        width: big ? 2 : 1.3,
      });
    };
    const onMove = (e: PointerEvent) => {
      const now = performance.now();
      const moved = Math.hypot(e.clientX - lastX, e.clientY - lastY);
      if (now - lastRippleAt > 110 && moved > 46) {
        lastRippleAt = now;
        lastX = e.clientX;
        lastY = e.clientY;
        addRipple(e.clientX, e.clientY, false);
      }
    };
    const onDown = (e: PointerEvent) => addRipple(e.clientX, e.clientY, true);

    const waves = [
      { amp: 26, len: 0.0042, speed: 0.55, base: 0.9, color: 'rgba(69,76,88,0.20)' },
      { amp: 20, len: 0.0058, speed: 0.8, base: 0.93, color: 'rgba(201,168,106,0.10)' },
      { amp: 15, len: 0.0076, speed: 1.15, base: 0.955, color: 'rgba(216,221,227,0.08)' },
      { amp: 10, len: 0.01, speed: 1.5, base: 0.975, color: 'rgba(201,168,106,0.13)' },
    ];

    let raf = 0;
    let t = 0;
    const tick = () => {
      t += 0.016;
      ctx.clearRect(0, 0, w, h);

      // gold dust drifting upward
      for (const d of dust) {
        d.y -= d.speed;
        d.x += d.drift + Math.sin(t * 1.4 + d.phase) * 0.14;
        if (d.y < -6) {
          d.y = h + 6;
          d.x = Math.random() * w;
        }
        if (d.x < -6) d.x = w + 6;
        if (d.x > w + 6) d.x = -6;
        const twinkle = 0.65 + 0.35 * Math.sin(t * 2.2 + d.phase);
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(216,201,163,${(d.alpha * twinkle).toFixed(3)})`;
        ctx.fill();
      }

      // liquid waves along the bottom
      for (const wave of waves) {
        ctx.beginPath();
        const baseY = h * wave.base;
        for (let x = 0; x <= w; x += 14) {
          const y =
            baseY +
            Math.sin(x * wave.len + t * wave.speed * 2.1) * wave.amp +
            Math.sin(x * wave.len * 2.3 - t * wave.speed * 1.35) * wave.amp * 0.42;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.lineTo(w, h);
        ctx.lineTo(0, h);
        ctx.closePath();
        ctx.fillStyle = wave.color;
        ctx.fill();
        // bright crest line
        ctx.beginPath();
        for (let x = 0; x <= w; x += 14) {
          const y =
            baseY +
            Math.sin(x * wave.len + t * wave.speed * 2.1) * wave.amp +
            Math.sin(x * wave.len * 2.3 - t * wave.speed * 1.35) * wave.amp * 0.42;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = 'rgba(232,226,213,0.14)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // expanding water ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.r += (r.maxR - r.r) * 0.045 + 0.7;
        const progress = r.r / r.maxR;
        const a = r.alpha * (1 - progress);
        if (progress >= 0.99 || a <= 0.004) {
          ripples.splice(i, 1);
          continue;
        }
        for (let ring = 0; ring < 3; ring++) {
          const rr = r.r - ring * 13;
          if (rr <= 2) continue;
          ctx.beginPath();
          ctx.ellipse(r.x, r.y, rr, rr * 0.62, 0, 0, Math.PI * 2);
          ctx.strokeStyle =
            ring === 0
              ? `rgba(216,201,163,${a.toFixed(3)})`
              : `rgba(216,221,227,${(a * 0.55).toFixed(3)})`;
          ctx.lineWidth = Math.max(0.6, r.width - ring * 0.35);
          ctx.stroke();
        }
      }

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
