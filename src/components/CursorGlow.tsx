import { useEffect, useRef } from 'react';

/**
 * CursorGlow — golden radial glow trailing the cursor (lerp) with a
 * bright core. Smooth v2: sparkle canvas removed entirely (a full-screen
 * canvas repainting every frame was pure lag cost); only two small
 * transform-only divs remain. RAF stops completely once the glow
 * settles, pauses while the tab is hidden, and the whole effect is
 * disabled on touch devices and for prefers-reduced-motion.
 */
export default function CursorGlow() {
  const glowRef = useRef<HTMLDivElement | null>(null);
  const coreRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;

    const glow = glowRef.current;
    const core = coreRef.current;
    if (!glow || !core) return;

    let tx = window.innerWidth / 2;
    let ty = window.innerHeight / 2;
    let gx = tx;
    let gy = ty;
    let cx = tx;
    let cy = ty;
    let visible = false;
    let raf = 0;
    let running = false;

    const tick = () => {
      gx += (tx - gx) * 0.12;
      gy += (ty - gy) * 0.12;
      cx += (tx - cx) * 0.38;
      cy += (ty - cy) * 0.38;
      glow.style.transform = `translate3d(${gx - 120}px, ${gy - 120}px, 0)`;
      core.style.transform = `translate3d(${cx - 24}px, ${cy - 24}px, 0)`;

      // Idle stop: settled glow = zero ongoing cost.
      const settled =
        Math.abs(tx - gx) < 0.5 &&
        Math.abs(ty - gy) < 0.5 &&
        Math.abs(tx - cx) < 0.5 &&
        Math.abs(ty - cy) < 0.5;
      if (settled) {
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

    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      stop();
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <>
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[90] h-[240px] w-[240px] rounded-full opacity-0 transition-opacity duration-500"
        style={{
          background:
            'radial-gradient(circle, rgba(201,168,106,0.20) 0%, rgba(201,168,106,0.08) 38%, transparent 68%)',
          mixBlendMode: 'screen',
        }}
      />
      <div
        ref={coreRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[91] h-[48px] w-[48px] rounded-full opacity-0 transition-opacity duration-300"
        style={{
          background:
            'radial-gradient(circle, rgba(255,244,214,0.34) 0%, rgba(201,168,106,0.16) 42%, transparent 70%)',
          mixBlendMode: 'screen',
        }}
      />
    </>
  );
}
