import { useEffect, useRef, useState } from 'react';

/**
 * SplashScreen — brief charcoal/gold intro overlay.
 * Failsafe timers guarantee it always unmounts; click skips;
 * prefers-reduced-motion shortens it to a blink.
 */
export default function SplashScreen() {
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);
  const timers = useRef<number[]>([]);

  const dismiss = () => {
    setLeaving(true);
    timers.current.push(window.setTimeout(() => setGone(true), 480));
  };

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const holdMs = reduced ? 250 : 1650;
    timers.current.push(window.setTimeout(() => setLeaving(true), holdMs));
    timers.current.push(window.setTimeout(() => setGone(true), holdMs + 520));
    // Absolute failsafe: never trap the user behind the splash.
    timers.current.push(window.setTimeout(() => setGone(true), 3200));
    const list = timers.current;
    return () => list.forEach((t) => window.clearTimeout(t));
  }, []);

  if (gone) return null;

  return (
    <div
      aria-hidden="true"
      onClick={dismiss}
      className="fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center overflow-hidden"
      style={{
        background:
          'radial-gradient(ellipse 70% 55% at 50% 42%, rgba(201,168,106,0.13), transparent 60%), radial-gradient(ellipse 90% 80% at 50% 110%, rgba(69,76,88,0.35), transparent 65%), #0b0d10',
        opacity: leaving ? 0 : 1,
        transform: leaving ? 'translateY(-24px)' : 'translateY(0)',
        transition: 'opacity 0.48s ease, transform 0.48s ease',
        pointerEvents: leaving ? 'none' : 'auto',
      }}
    >
      {/* moving light sweep */}
      <div className="sk-splash-sweep" />

      {/* SK diamond monogram with rotating gold ring */}
      <div className="relative mb-8 flex h-28 w-28 items-center justify-center">
        <div className="sk-splash-ring" />
        <div
          className="flex h-16 w-16 rotate-45 items-center justify-center rounded-[14px] border border-[#c9a86a]/70"
          style={{
            background: 'linear-gradient(145deg, rgba(255,255,255,0.09), rgba(255,255,255,0.02))',
            boxShadow: '0 0 42px rgba(201,168,106,0.28), inset 0 1px 0 rgba(255,255,255,0.25)',
            backdropFilter: 'blur(6px)',
          }}
        >
          <span className="-rotate-45 text-xl font-bold tracking-[0.18em] text-white">
            S<span className="text-[#c9a86a]">K</span>
          </span>
        </div>
      </div>

      <div className="flex gap-3 text-3xl font-bold tracking-tight text-white md:text-5xl">
        <span className="sk-splash-word" style={{ animationDelay: '0.15s' }}>Sineha</span>
        <span className="sk-splash-word sk-shine-name" style={{ animationDelay: '0.38s' }}>Kumari</span>
      </div>
      <p
        className="sk-splash-word mt-3 text-[11px] font-mono uppercase tracking-[0.42em] text-[#c9a86a] md:text-xs"
        style={{ animationDelay: '0.62s' }}
      >
        Full-Stack · AI &amp; Automation
      </p>

      {/* gold progress line */}
      <div className="mt-9 h-[3px] w-52 overflow-hidden rounded-full bg-white/10 md:w-64">
        <div className="sk-splash-progress h-full rounded-full" />
      </div>
      <p className="mt-4 text-[10px] font-mono uppercase tracking-[0.3em] text-white/30">
        Loading experience
      </p>
    </div>
  );
}
