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

interface Orb {
  x: number;
  y: number;
  r: number;
  phase: number;
  speed: number;
  color: string;
}

interface Wave {
  amp: number;
  len: number;
  speed: number;
  base: number;
  fillTop: string;
  fillBottom: string;
  crest: string;
  crestWidth: number;
  glow: number;
}

/**
 * LiquidBackground — premium fixed canvas behind the main screen:
 * slow gradient-mesh orbs (gold/grey), five layered liquid wave ribbons
 * with glowing crest lines across the bottom third, expanding water
 * ripple rings where the cursor moves/clicks, and drifting gold dust.
 * pointer-events none; reduced-motion draws one static frame only.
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
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const orbs: Orb[] = [
      { x: 0.82, y: 0.12, r: 0.42, phase: 0.4, speed: 0.11, color: '201,168,106' },
      { x: 0.1, y: 0.78, r: 0.48, phase: 2.2, speed: 0.09, color: '69,76,88' },
      { x: 0.3, y: 0.2, r: 0.3, phase: 4.1, speed: 0.13, color: '154,163,174' },
      { x: 0.66, y: 0.88, r: 0.36, phase: 5.3, speed: 0.1, color: '216,201,163' },
    ];

    const waves: Wave[] = [
      {
        amp: 54, len: 0.0034, speed: 0.42, base: 0.74,
        fillTop: 'rgba(69,76,88,0.16)', fillBottom: 'rgba(20,23,28,0.05)',
        crest: 'rgba(154,163,174,0.20)', crestWidth: 1.2, glow: 0,
      },
      {
        amp: 46, len: 0.0044, speed: 0.58, base: 0.8,
        fillTop: 'rgba(201,168,106,0.10)', fillBottom: 'rgba(20,23,28,0.04)',
        crest: 'rgba(201,168,106,0.34)', crestWidth: 1.5, glow: 14,
      },
      {
        amp: 36, len: 0.0058, speed: 0.78, base: 0.86,
        fillTop: 'rgba(216,221,227,0.08)', fillBottom: 'rgba(14,16,19,0.05)',
        crest: 'rgba(232,226,213,0.30)', crestWidth: 1.3, glow: 10,
      },
      {
        amp: 26, len: 0.0078, speed: 1.05, base: 0.915,
        fillTop: 'rgba(201,168,106,0.12)', fillBottom: 'rgba(14,16,19,0.06)',
        crest: 'rgba(216,201,163,0.42)', crestWidth: 1.6, glow: 16,
      },
      {
        amp: 16, len: 0.0105, speed: 1.4, base: 0.96,
        fillTop: 'rgba(232,226,213,0.09)', fillBottom: 'rgba(10,12,15,0.08)',
        crest: 'rgba(255,255,255,0.36)', crestWidth: 1.2, glow: 8,
      },
    ];

    const ripples: Ripple[] = [];
    const dust: Dust[] = Array.from({ length: 54 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.7 + Math.random() * 1.9,
      speed: 0.1 + Math.random() * 0.3,
      drift: (Math.random() - 0.5) * 0.22,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.14 + Math.random() * 0.42,
    }));

    const waveY = (wave: Wave, x: number, t: number) =>
      h * wave.base +
      Math.sin(x * wave.len + t * wave.speed * 2.1) * wave.amp +
      Math.sin(x * wave.len * 2.3 - t * wave.speed * 1.35) * wave.amp * 0.42 +
      Math.sin(x * wave.len * 0.55 + t * wave.speed * 0.8) * wave.amp * 0.3;

    const draw = (t: number, animateDust: boolean) => {
      ctx.clearRect(0, 0, w, h);

      // gradient-mesh orbs drifting slowly
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      for (const orb of orbs) {
        const ox = (orb.x + Math.sin(t * orb.speed + orb.phase) * 0.045) * w;
        const oy = (orb.y + Math.cos(t * orb.speed * 0.85 + orb.phase) * 0.05) * h;
        const radius = orb.r * Math.max(w, h) * 0.62;
        const gradient = ctx.createRadialGradient(ox, oy, 0, ox, oy, radius);
        gradient.addColorStop(0, `rgba(${orb.color},0.13)`);
        gradient.addColorStop(0.55, `rgba(${orb.color},0.05)`);
        gradient.addColorStop(1, `rgba(${orb.color},0)`);
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(ox, oy, radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // gold dust drifting upward with twinkle
      for (const d of dust) {
        if (animateDust) {
          d.y -= d.speed;
          d.x += d.drift + Math.sin(t * 1.4 + d.phase) * 0.14;
          if (d.y < -6) {
            d.y = h + 6;
            d.x = Math.random() * w;
          }
          if (d.x < -6) d.x = w + 6;
          if (d.x > w + 6) d.x = -6;
        }
        const twinkle = 0.65 + 0.35 * Math.sin(t * 2.2 + d.phase);
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(216,201,163,${(d.alpha * twinkle).toFixed(3)})`;
        ctx.fill();
      }

      // premium layered liquid wave ribbons
      const step = w < 640 ? 16 : 12;
      for (const wave of waves) {
        const points: Array<[number, number]> = [];
        for (let x = 0; x <= w + step; x += step) {
          points.push([Math.min(x, w), waveY(wave, x, t)]);
        }

        ctx.beginPath();
        points.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
        ctx.lineTo(w, h);
        ctx.lineTo(0, h);
        ctx.closePath();
        const fill = ctx.createLinearGradient(0, h * wave.base - wave.amp, 0, h);
        fill.addColorStop(0, wave.fillTop);
        fill.addColorStop(1, wave.fillBottom);
        ctx.fillStyle = fill;
        ctx.fill();

        // glowing crest line
        ctx.beginPath();
        points.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
        ctx.strokeStyle = wave.crest;
        ctx.lineWidth = wave.crestWidth;
        ctx.shadowColor = 'rgba(201,168,106,0.55)';
        ctx.shadowBlur = wave.glow;
        ctx.stroke();
        ctx.shadowBlur = 0;

        // faint echo line just below the crest for liquid depth
        ctx.beginPath();
        points.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y + 9) : ctx.lineTo(x, y + 9)));
        ctx.strokeStyle = 'rgba(232,226,213,0.07)';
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
    };

    if (reduced) {
      draw(1.4, false);
      const onResizeStatic = () => {
        resize();
        draw(1.4, false);
      };
      window.addEventListener('resize', onResizeStatic);
      return () => window.removeEventListener('resize', onResizeStatic);
    }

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

    let raf = 0;
    let t = 0;
    const tick = () => {
      t += 0.016;
      draw(t, true);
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
