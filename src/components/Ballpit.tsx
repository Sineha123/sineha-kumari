import { useEffect, useRef } from 'react';

export interface BallpitProps {
  count?: number;
  gravity?: number;
  friction?: number;
  wallBounce?: number;
  followCursor?: boolean;
  colors?: number[];
}

interface Ball {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  sprite: HTMLCanvasElement;
}

/**
 * Ballpit — lightweight Canvas2D replacement for the old WebGL/Three
 * physics ballpit (a major source of hang/lag on Sineha's device).
 * Same props API and same glossy grey/white/gold look, but:
 *  - pre-rendered radial-gradient sprites (drawImage only, no gradients
 *    or shadowBlur per frame)
 *  - max 20 balls (12 on narrow screens), simple gravity + wall bounce
 *    + cheap O(n^2) ball-ball separation (n<=20 => <=190 pairs)
 *  - 30fps cap, DPR fixed at 1
 *  - pauses offscreen (IntersectionObserver) and when tab hidden
 *  - prefers-reduced-motion draws one static frame
 */

function shade(hex: number, amt: number): string {
  const r = Math.max(0, Math.min(255, ((hex >> 16) & 255) + amt));
  const g = Math.max(0, Math.min(255, ((hex >> 8) & 255) + amt));
  const b = Math.max(0, Math.min(255, (hex & 255) + amt));
  return `rgb(${r},${g},${b})`;
}

function makeSprite(color: number, r: number): HTMLCanvasElement {
  const d = Math.ceil(r * 2) + 2;
  const c = document.createElement('canvas');
  c.width = d;
  c.height = d;
  const ctx = c.getContext('2d')!;
  const cx = d / 2;
  const cy = d / 2;
  const grad = ctx.createRadialGradient(
    cx - r * 0.38, cy - r * 0.42, r * 0.1,
    cx, cy, r,
  );
  grad.addColorStop(0, shade(color, 95));
  grad.addColorStop(0.35, shade(color, 38));
  grad.addColorStop(0.78, shade(color, -18));
  grad.addColorStop(1, shade(color, -52));
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.20)';
  ctx.lineWidth = 1;
  ctx.stroke();
  // glossy specular highlight
  ctx.beginPath();
  ctx.ellipse(cx - r * 0.36, cy - r * 0.44, r * 0.30, r * 0.17, -0.6, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  ctx.fill();
  return c;
}

export default function Ballpit({
  count = 18,
  gravity = 0.008,
  friction = 1,
  wallBounce = 0.92,
  followCursor = false,
  colors = [0x454c58, 0xd8dde3, 0xc9a86a],
}: BallpitProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  // Keep latest props without re-running the whole effect on identity change
  const propsRef = useRef({ count, gravity, friction, wallBounce, followCursor, colors });
  propsRef.current = { count, gravity, friction, wallBounce, followCursor, colors };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let w = 0;
    let h = 0;
    let balls: Ball[] = [];
    const spriteCache = new Map<string, HTMLCanvasElement>();
    const spriteFor = (color: number, r: number) => {
      const key = `${color}:${Math.round(r)}`;
      let s = spriteCache.get(key);
      if (!s) {
        s = makeSprite(color, Math.round(r));
        spriteCache.set(key, s);
      }
      return s;
    };

    const seed = () => {
      const p = propsRef.current;
      const cap = w < 480 ? 12 : 20;
      const n = Math.max(0, Math.min(p.count, cap));
      const palette = p.colors.length ? p.colors : [0x454c58, 0xd8dde3, 0xc9a86a];
      balls = Array.from({ length: n }, (_, i) => {
        const r = 13 + Math.random() * Math.min(30, Math.min(w, h) * 0.055);
        return {
          x: r + Math.random() * Math.max(1, w - r * 2),
          y: r + Math.random() * Math.max(1, h * 0.55),
          vx: (Math.random() - 0.5) * 1.6,
          vy: Math.random() * 1.2,
          r,
          sprite: spriteFor(palette[i % palette.length], r),
        };
      });
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const b of balls) {
        ctx.drawImage(b.sprite, b.x - b.r - 1, b.y - b.r - 1);
      }
    };

    const step = (dtSteps: number) => {
      const p = propsRef.current;
      const g = p.gravity * 30 * dtSteps; // gentle fall at 30fps, lively bounce
      const air = Math.pow(0.999, dtSteps);
      for (const b of balls) {
        b.vy += g;
        b.vx *= air;
        b.vy *= air;
        b.x += b.vx * dtSteps;
        b.y += b.vy * dtSteps;
        if (b.x < b.r) { b.x = b.r; b.vx = Math.abs(b.vx) * p.wallBounce; }
        if (b.x > w - b.r) { b.x = w - b.r; b.vx = -Math.abs(b.vx) * p.wallBounce; }
        if (b.y < b.r) { b.y = b.r; b.vy = Math.abs(b.vy) * p.wallBounce; }
        if (b.y > h - b.r) {
          b.y = h - b.r;
          b.vy = -Math.abs(b.vy) * p.wallBounce;
          b.vx *= Math.min(1, p.friction) * 0.995;
          // tiny floor jitter so the pile never looks frozen solid
          if (Math.abs(b.vy) < 0.55) b.vy = -(0.55 + Math.random() * 0.9);
        }
      }
      // ball-ball separation (n <= 20, trivial cost)
      for (let i = 0; i < balls.length; i++) {
        for (let j = i + 1; j < balls.length; j++) {
          const a = balls[i];
          const b = balls[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const min = a.r + b.r;
          const d2 = dx * dx + dy * dy;
          if (d2 >= min * min || d2 === 0) continue;
          const d = Math.sqrt(d2);
          const nx = dx / d;
          const ny = dy / d;
          const push = (min - d) / 2;
          a.x -= nx * push; a.y -= ny * push;
          b.x += nx * push; b.y += ny * push;
          const rvx = b.vx - a.vx;
          const rvy = b.vy - a.vy;
          const rel = rvx * nx + rvy * ny;
          if (rel < 0) {
            const impulse = (-(1 + 0.82) * rel) / 2;
            a.vx -= impulse * nx; a.vy -= impulse * ny;
            b.vx += impulse * nx; b.vy += impulse * ny;
          }
        }
      }
    };

    let raf = 0;
    let running = false;
    let visible = true;
    let last = 0;
    const tick = (now: number) => {
      if (!running) return;
      raf = requestAnimationFrame(tick);
      if (now - last < 33) return; // ~30fps cap
      const dtSteps = Math.min((now - last) / 33.3, 2.5);
      last = now;
      step(dtSteps);
      draw();
    };
    const start = () => {
      if (running || reduced || !visible || document.hidden || w === 0) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    let resizeTimer = 0;
    const resize = (initial = false) => {
      const rect = canvas.getBoundingClientRect();
      const nw = Math.round(rect.width);
      const nh = Math.round(rect.height);
      if (nw === 0 || nh === 0) return;
      const first = w === 0;
      w = nw;
      h = nh;
      canvas.width = w; // DPR = 1 on purpose
      canvas.height = h;
      if (first || balls.length === 0) seed();
      else {
        for (const b of balls) {
          b.x = Math.max(b.r, Math.min(w - b.r, b.x));
          b.y = Math.max(b.r, Math.min(h - b.r, b.y));
        }
      }
      if (reduced || initial) draw();
      start();
    };
    resize(true);

    const ro = new ResizeObserver(() => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => resize(), 120);
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
        if (visible) start();
        else stop();
      },
      { threshold: 0.02 },
    );
    io.observe(canvas);

    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener('visibilitychange', onVisibility);

    // followCursor is false at every current call site; if ever enabled,
    // gently repel balls from the pointer (passive, no layout reads/frame).
    let onMove: ((e: PointerEvent) => void) | null = null;
    if (followCursor && !reduced) {
      onMove = (e: PointerEvent) => {
        const rect = canvas.getBoundingClientRect();
        const mx = e.clientX - rect.left;
        const my = e.clientY - rect.top;
        for (const b of balls) {
          const dx = b.x - mx;
          const dy = b.y - my;
          const d2 = dx * dx + dy * dy;
          if (d2 < 120 * 120 && d2 > 1) {
            const d = Math.sqrt(d2);
            b.vx += (dx / d) * 0.35;
            b.vy += (dy / d) * 0.35;
          }
        }
        start();
      };
      window.addEventListener('pointermove', onMove, { passive: true });
    }

    return () => {
      stop();
      window.clearTimeout(resizeTimer);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      if (onMove) window.removeEventListener('pointermove', onMove);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 block h-full w-full"
    />
  );
}
