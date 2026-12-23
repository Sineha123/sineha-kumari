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
        style={{ backgroundColor: '#0f0f11' }}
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
        {/* Fixed Ballpit background — does NOT scroll */}
        {isProfile && (
          <div className="absolute inset-0 z-0 overflow-hidden">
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
          className="relative z-10 w-full h-full overflow-y-auto"
        >
          {/* Hero area */}
          <div className="min-h-screen flex flex-col justify-between p-8 md:p-16 lg:p-24">
            {/* Top row: label morphs in + close button */}
            <div className="flex items-center justify-between">
              <motion.span
                layoutId={`label-${section.id}`}
                className="text-white/30 text-sm font-mono tracking-widest uppercase bg-white/5 w-fit px-3 py-1 rounded-full backdrop-blur-sm"
                transition={{ duration: 0.5, ease }}
              >
                {section.label}
              </motion.span>

              {/* Close button */}
              <motion.button
                onClick={handleCloseClick}
                className="text-white/40 hover:text-white/80 transition-colors duration-200 bg-white/5 hover:bg-white/10 backdrop-blur-sm rounded-full w-10 h-10 flex items-center justify-center border border-white/10 cursor-pointer"
                aria-label="Close"
                initial={{ opacity: 0 }}
                animate={{ opacity: showContent ? 1 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M4 4l8 8M12 4l-8 8" />
                </svg>
              </motion.button>
            </div>

            {/* Title card — morphs from box position */}
            <motion.div
              layoutId={`card-${section.id}`}
              className="bg-white/5 backdrop-blur-md border border-white/10 p-6 md:p-10 w-fit max-w-3xl mt-auto"
              style={{ borderRadius: `${borderRadius}px` }}
              transition={{ duration: 0.5, ease }}
            >
              <h1 className="text-2xl md:text-5xl lg:text-6xl font-medium tracking-tight text-white/90">
                {section.title}
              </h1>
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
      </motion.div>
    </div>
  );
}
