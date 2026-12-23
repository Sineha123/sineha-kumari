import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import Ballpit from './Ballpit';

export interface SectionMeta {
  id: string;
  label: string;
  title: string;
  children?: React.ReactNode;
}

interface ExpandedViewProps {
  section: SectionMeta;
  originRect: DOMRect;
  borderRadius: number;
  onClose: () => void;
  onExpandComplete: () => void;
  onCloseComplete: () => void;
}

const ease = [0.32, 0.72, 0, 1] as const;

const GOLD_DUST = [
  { left: '6%', top: '14%', size: 3, delay: '0s' },
  { left: '14%', top: '62%', size: 2, delay: '1.2s' },
  { left: '22%', top: '30%', size: 2, delay: '2.1s' },
  { left: '34%', top: '78%', size: 3, delay: '0.6s' },
  { left: '46%', top: '18%', size: 2, delay: '1.7s' },
  { left: '58%', top: '66%', size: 3, delay: '2.6s' },
  { left: '68%', top: '26%', size: 2, delay: '0.9s' },
  { left: '78%', top: '74%', size: 2, delay: '1.4s' },
  { left: '86%', top: '38%', size: 3, delay: '2.3s' },
  { left: '93%', top: '58%', size: 2, delay: '0.3s' },
  { left: '40%', top: '46%', size: 2, delay: '3s' },
  { left: '74%', top: '10%', size: 2, delay: '1.9s' },
];

export default function ExpandedView({
  section,
  originRect,
  borderRadius,
  onClose,
  onExpandComplete,
  onCloseComplete,
}: ExpandedViewProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isClosing, setIsClosing] = useState(false);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isClosing) handleCloseClick();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isClosing]);

  const handleCloseClick = () => {
    setShowContent(false);
    setIsClosing(true);
    onClose();
  };

  const collapsedState = {
    top: originRect.top,
    left: originRect.left,
    width: originRect.width,
    height: originRect.height,
    borderRadius: borderRadius,
  };

  const expandedState = {
    top: 0,
    left: 0,
    width: typeof window !== 'undefined' ? window.innerWidth : 1920,
    height: typeof window !== 'undefined' ? window.innerHeight : 1080,
    borderRadius: 0,
  };

  const isProfile = section.id === 'profile';

  return (
    <div className="fixed inset-0 z-[100]" style={{ pointerEvents: isClosing ? 'none' : 'auto' }}>
      {/* Expanding container */}
      <motion.div
        className="absolute overflow-hidden"
        style={{ background: 'radial-gradient(1100px 620px at 82% -10%, rgba(201,168,106,0.14), transparent 58%), radial-gradient(900px 560px at 8% 108%, rgba(69,76,88,0.42), transparent 60%), linear-gradient(160deg, #171b21 0%, #0e1013 46%, #0a0c0f 100%)' }}
        initial={collapsedState}
        animate={isClosing ? collapsedState : expandedState}
        transition={{ duration: 0.5, ease }}
        onAnimationComplete={() => {
          if (!isClosing) {
            onExpandComplete();
            setTimeout(() => setShowContent(true), 150);
          } else {
            onCloseComplete();
          }
        }}
      >
        {/* Premium inner background — gradient mesh, grid, orbs, dust, waves */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <div className="sk-inner-grid absolute inset-0" />
          <div className="sk-inner-orb sk-inner-orb-gold" />
          <div className="sk-inner-orb sk-inner-orb-grey" />
          <div className="sk-inner-orb sk-inner-orb-cream" />
          {GOLD_DUST.map((dust, i) => (
            <span
              key={i}
              className="sk-inner-dust"
              style={{
                left: dust.left,
                top: dust.top,
                width: dust.size,
                height: dust.size,
                animationDelay: dust.delay,
              }}
            />
          ))}
          <svg
            className="sk-inner-waves absolute bottom-0 left-0 h-[240px] w-[200%] md:h-[320px]"
            viewBox="0 0 2880 320"
            preserveAspectRatio="none"
          >
            <path
              className="sk-wave-path sk-wave-path-back"
              d="M0,190 C240,120 480,250 720,190 C960,130 1200,250 1440,190 C1680,130 1920,250 2160,190 C2400,130 2640,250 2880,190 L2880,320 L0,320 Z"
              fill="rgba(69,76,88,0.20)"
            />
            <path
              className="sk-wave-path sk-wave-path-mid"
              d="M0,230 C240,165 480,285 720,230 C960,175 1200,285 1440,230 C1680,175 1920,285 2160,230 C2400,175 2640,285 2880,230 L2880,320 L0,320 Z"
              fill="rgba(201,168,106,0.10)"
            />
            <path
              className="sk-wave-path sk-wave-path-front"
              d="M0,268 C240,220 480,305 720,268 C960,232 1200,305 1440,268 C1680,232 1920,305 2160,268 C2400,232 2640,305 2880,268 L2880,320 L0,320 Z"
              fill="rgba(216,221,227,0.07)"
            />
            <path
              className="sk-wave-crest"
              d="M0,268 C240,220 480,305 720,268 C960,232 1200,305 1440,268 C1680,232 1920,305 2160,268 C2400,232 2640,305 2880,268"
              fill="none"
              stroke="rgba(232,226,213,0.35)"
              strokeWidth="1.6"
            />
          </svg>
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/45 to-transparent" />
        </div>

        {/* Fixed Ballpit background — does NOT scroll */}
        {isProfile && (
          <div className="absolute inset-0 z-[1] overflow-hidden opacity-70">
            <Ballpit
              count={80}
              gravity={0.01}
              friction={1}
              wallBounce={0.94}
              followCursor={false}
              colors={[0x454c58, 0xd8dde3, 0xc9a86a]}
            />
          </div>
        )}

        {/* Scrollable content layer — on top of fixed Ballpit */}
        <div
          ref={scrollRef}
          className="sk-scroll relative z-10 h-full w-full overflow-y-auto" style={{ perspective: 1400 }}
        >
          {/* Hero area */}
          <div className="min-h-screen flex flex-col justify-between p-8 md:p-16 lg:p-24">
            {/* Top row: label morphs in + close button */}
            <div className="flex items-center justify-between">
              <motion.span
                layoutId={`label-${section.id}`}
                className="w-fit rounded-full border border-[#c9a86a]/35 bg-[#c9a86a]/10 px-4 py-1.5 font-mono text-sm uppercase tracking-[0.24em] text-[#e8e2d5] backdrop-blur-md"
                transition={{ duration: 0.5, ease }}
              >
                {section.label}
              </motion.span>

            </div>

            {/* Title card — morphs from box position */}
            <motion.div
              layoutId={`card-${section.id}`}
              className="sk-glass sk-glass-auto mt-auto w-fit max-w-3xl p-6 md:p-10"
              style={{ borderRadius: `${borderRadius}px` }}
              transition={{ duration: 0.5, ease }}
            >
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.32em] text-[#c9a86a]">
                ◆ Sineha Kumari · Portfolio
              </p>
              <h1 className="sk-shine-name text-3xl font-semibold leading-tight tracking-tight md:text-5xl lg:text-6xl">
                {section.title}
              </h1>
              <div className="sk-gold-divider mt-6" aria-hidden="true" />
              <p className="mt-4 flex items-center gap-2 text-xs font-mono uppercase tracking-[0.24em] text-white/35">
                <span className="sk-bounce-soft inline-block text-[#c9a86a]">↓</span> Scroll to explore
              </p>
            </motion.div>
          </div>

          {/* Extra content below — scroll to see, all in glassmorphic cards */}
          {showContent && section.children && (
            <motion.div
              className="px-8 md:px-16 lg:px-24 pb-24"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            >
              {section.children}
            </motion.div>
          )}
        </div>

              {/* Close button */}
              <motion.button
                onClick={handleCloseClick}
                className="sk-btn-glow absolute right-5 top-5 z-30 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#c9a86a]/40 bg-[#14171c]/70 text-white/60 backdrop-blur-md hover:text-white md:right-10 md:top-10"
                aria-label="Close"
                initial={{ opacity: 0 }}
                animate={{ opacity: showContent ? 1 : 0 }}
                style={{ pointerEvents: showContent ? 'auto' : 'none' }}
                transition={{ duration: 0.3 }}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M4 4l8 8M12 4l-8 8" />
                </svg>
              </motion.button>
      </motion.div>
    </div>
  );
}
