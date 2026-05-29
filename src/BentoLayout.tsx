import { useEffect, useState, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import BorderGlow from './components/BorderGlow';
import Ballpit from './components/Ballpit';
import GradientText from './components/GradientText';
import ProcessFlow from './components/ProcessFlow';
import RippleGrid from './components/RippleGrid';
import InteractiveArchitecture from './components/InteractiveArchitecture';
import { FiActivity, FiZap, FiDatabase } from 'react-icons/fi';
import type { SectionMeta } from './components/ExpandedView';

const TECH_PILLS = [
  { name: 'React', color: '#61DAFB' },
  { name: 'TypeScript', color: '#3178C6' },
  { name: 'Next.js', color: '#ffffff' },
  { name: 'Node', color: '#68A063' },
  { name: 'Vite', color: '#646CFF' },
  { name: 'Tailwind', color: '#38BDF8' },
];

const CODE_LINES = [
  { prefix: 'const', text: ' app = createEngine({', color: '#c792ea' },
  { prefix: '  mode:', text: ' "production",', color: '#82aaff' },
  { prefix: '  render:', text: ' "server",', color: '#82aaff' },
  { prefix: '  perf:', text: ' "optimized"', color: '#c3e88d' },
  { prefix: '});', text: '', color: '#89ddff' },
];

function useResponsiveRadius() {
  const [radius, setRadius] = useState(32);
  useEffect(() => {
    const checkRadius = () => {
      if (window.innerWidth < 640) setRadius(24);
      else if (window.innerWidth < 1024) setRadius(32);
      else setRadius(44);
    };
    checkRadius();
    window.addEventListener('resize', checkRadius);
    return () => window.removeEventListener('resize', checkRadius);
  }, []);
  return radius;
}

const SECTIONS: SectionMeta[] = [
  { id: 'profile', label: '01 / Profile', title: 'Crafting seamless digital experiences through clean code & bold design.' },
  { id: 'stack', label: '02 / Stack', title: 'React, Typescript & Next.' },
  { id: 'info', label: '03 / Info', title: 'Available' },
  { id: 'experience', label: '04 / Experience', title: 'Leading Frontend Architecture.' },
  { id: 'projects', label: '05 / Projects', title: 'Featured Works' },
  { id: 'contact', label: '06 / Contact', title: 'Get in Touch' },
];

interface BentoLayoutProps {
  onBoxClick?: (section: SectionMeta, rect: DOMRect) => void;
}

export default function BentoLayout({ onBoxClick }: BentoLayoutProps) {
  const rad = useResponsiveRadius();
  const boxRefs = useRef<(HTMLDivElement | null)[]>([]);

  const glowConfig = {
    edgeSensitivity: 30,
    glowColor: '290 80 60',
    backgroundColor: '#0f0f11',
    borderRadius: rad,
    glowRadius: rad + 12,
    glowIntensity: 3.2,
    coneSpread: 45,
    animated: false,
    colors: ['#4f46e5', '#ec4899', '#8b5cf6']
  };

  const handleClick = useCallback((index: number) => {
    const el = boxRefs.current[index];
    if (!el || !onBoxClick) return;
    const rect = el.getBoundingClientRect();
    onBoxClick(SECTIONS[index], rect);
  }, [onBoxClick]);

  const setRef = useCallback((index: number) => (el: HTMLDivElement | null) => {
    boxRefs.current[index] = el;
  }, []);

  return (
    <div className="w-full max-w-[1600px] mx-auto px-1 md:px-2 lg:px-3 py-4 md:py-8 min-h-[150vh] text-white">
      <header className="mb-12 mt-8 md:mt-16 px-4">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white mix-blend-plus-lighter">Showcase.</h1>
        <p className="text-white/60 mt-4 text-xl">Interactive squircle layout powered by golden ratios.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6 auto-rows-[200px] md:auto-rows-[250px]">
        
        {/* 1. Hero Section — 3 rows tall */}
        <div ref={setRef(0)} className="col-span-1 md:col-span-4 lg:col-span-4 row-span-4 md:row-span-3 cursor-pointer" onClick={() => handleClick(0)}>
          <BorderGlow className="w-full h-full" {...glowConfig}>
            <div className="relative h-full overflow-hidden" style={{ borderRadius: `${rad}px` }}>
              <div className="absolute inset-0 z-0 overflow-hidden" style={{ borderRadius: `${rad}px` }}>
                <Ballpit count={50} gravity={0.01} friction={1} wallBounce={0.94} followCursor={false} colors={[0x3300ff, 0xf0c7ff]} />
              </div>
              <div className="relative z-10 h-full flex flex-col md:flex-row">
                {/* Left — editorial text */}
                <div className="p-6 md:p-10 lg:p-12 flex flex-col justify-between md:w-1/2 h-auto md:h-full relative z-10">
                  <motion.span layoutId="label-profile" className="text-white/25 text-xs md:text-sm font-mono tracking-[0.25em] uppercase w-fit px-3 py-1.5 rounded-full border border-white/10">Showcase-Grade Software Presence</motion.span>
                  <motion.div layoutId="card-profile" className="flex flex-col gap-4 mt-4 md:mt-0">
                    <h2 className="text-[2.2rem] md:text-[3.5rem] lg:text-[4.5rem] xl:text-[5rem] font-bold tracking-tighter leading-[1]">
                      <span className="text-white">Digital craft that feels closer to an </span>
                      <GradientText
                        colors={["#7B5EFF", "#FF9FFC", "#C4B5FD", "#7B5EFF"]}
                        animationSpeed={6}
                        showBorder={false}
                        className="inline"
                      >
                        experience
                      </GradientText>
                      <span className="text-white"> than a website.</span>
                    </h2>
                    <div className="backdrop-blur-2xl border border-white/[0.07] rounded-2xl px-5 py-3.5 w-fit max-w-md" style={{ backgroundColor: 'rgba(15,15,20,0.6)' }}>
                      <p className="text-white/50 text-sm md:text-base lg:text-lg font-light leading-relaxed">Engineered for founders, studios &amp; technical brands that want more atmosphere, more trust, and more intent.</p>
                    </div>
                  </motion.div>
                </div>
                {/* Right — process flow cards */}
                <div className="md:w-1/2 h-auto md:h-full pointer-events-auto relative z-0">
                  <ProcessFlow borderRadius={rad} />
                </div>
              </div>
            </div>
          </BorderGlow>
        </div>

        {/* 2. Stack / Tech — auto height on mobile, fixed grid rows on desktop */}
        <div ref={setRef(1)} className="col-span-1 md:col-span-2 lg:col-span-2 !row-span-4 md:!row-span-3 lg:!row-span-3" style={{ minHeight: 'auto' }}>
          <BorderGlow className="w-full h-full" {...glowConfig}>
            <div className="relative h-full overflow-hidden" style={{ borderRadius: `${rad}px` }}>
              {/* RippleGrid background — rainbow glow matching theme */}
              <div className="absolute inset-0 z-0 overflow-hidden" style={{ borderRadius: `${rad}px` }}>
                <RippleGrid
                  enableRainbow={true}
                  gridColor="#8b5cf6"
                  rippleIntensity={0.06}
                  gridSize={10}
                  gridThickness={12}
                  mouseInteraction={true}
                  mouseInteractionRadius={1.2}
                  glowIntensity={0.35}
                  opacity={0.85}
                  fadeDistance={1.8}
                  vignetteStrength={1.6}
                />
              </div>
              {/* Foreground content */}
              <div className="relative z-10 h-full flex flex-col gap-4 md:gap-5 p-5 md:p-7 lg:p-8">
                
                {/* Header with label + title */}
                <div className="shrink-0">
                  <motion.span layoutId="label-stack" className="text-white/30 text-xs md:text-sm font-mono tracking-[0.25em] uppercase w-fit px-3 py-1.5 rounded-full border border-white/10 inline-block">02 / Stack</motion.span>
                  <h2 className="text-lg md:text-xl lg:text-2xl font-semibold text-white/80 mt-3 tracking-tight">Engineering Toolkit</h2>
                  <p className="text-white/30 text-xs md:text-sm mt-1 leading-relaxed">Production-grade stack for modern web.</p>
                </div>

                {/* Terminal-style code block */}
                <div className="rounded-2xl border border-white/[0.08] overflow-hidden shrink-0" style={{ backgroundColor: 'rgba(8,8,14,0.75)', boxShadow: '0 4px 24px rgba(139, 92, 246, 0.06)' }}>
                  <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-white/[0.06]">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/80"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500/80"></div>
                    <span className="ml-3 text-[10px] md:text-xs text-white/25 font-mono">engine.config.ts</span>
                  </div>
                  <div className="px-4 py-3 font-mono text-[11px] md:text-xs leading-[1.8]">
                    {CODE_LINES.map((line, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + i * 0.12, duration: 0.4 }}
                        className="flex"
                      >
                        <span style={{ color: line.color }}>{line.prefix}</span>
                        <span className="text-white/50">{line.text}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Tech stack pills */}
                <div className="flex flex-wrap gap-2 shrink-0">
                  {TECH_PILLS.map((pill, i) => (
                    <motion.div
                      key={pill.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.5 + i * 0.08, type: 'spring', stiffness: 300 }}
                      className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/[0.08] text-xs md:text-sm font-medium backdrop-blur-md"
                      style={{ backgroundColor: 'rgba(15,15,20,0.55)' }}
                    >
                      <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: pill.color, boxShadow: `0 0 8px ${pill.color}50` }}></div>
                      <span className="text-white/65">{pill.name}</span>
                    </motion.div>
                  ))}
                </div>

                {/* Core Architecture Flow section */}
                <motion.div layoutId="card-stack" className="flex-1 flex flex-col items-center justify-center min-h-0 relative z-20 mt-3 mb-2">
                  <InteractiveArchitecture />
                </motion.div>

                {/* Bottom stats strip */}
                <div className="flex items-center justify-between shrink-0 px-1 py-1">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <FiActivity className="w-3.5 h-3.5 text-green-400/80" />
                      <span className="text-xs text-white/35 font-mono">99.9%</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FiZap className="w-3.5 h-3.5 text-yellow-400/80" />
                      <span className="text-xs text-white/35 font-mono">&lt;50ms</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <FiDatabase className="w-3.5 h-3.5 text-purple-400/80" />
                    <span className="text-xs text-white/35 font-mono">12 APIs</span>
                  </div>
                </div>
              </div>
            </div>
          </BorderGlow>
        </div>
        
        {/* 3. Small Box */}
        <div ref={setRef(2)} className="col-span-1 md:col-span-2 lg:col-span-2 row-span-1">
          <BorderGlow className="w-full h-full" {...glowConfig}>
            <div className="p-8 h-full flex flex-col justify-between">
              <motion.span layoutId="label-info" className="text-white/30 text-sm font-mono tracking-widest uppercase bg-white/5 w-fit px-3 py-1 rounded-full backdrop-blur-sm">03 / Info</motion.span>
              <motion.div layoutId="card-info">
                <h2 className="text-xl font-medium text-white/50">Available</h2>
              </motion.div>
            </div>
          </BorderGlow>
        </div>

        {/* 4. Wide Horizontal Box */}
        <div ref={setRef(3)} className="col-span-1 md:col-span-2 lg:col-span-4 row-span-1">
          <BorderGlow className="w-full h-full" {...glowConfig}>
            <div className="p-8 h-full flex flex-col justify-between">
              <motion.span layoutId="label-experience" className="text-white/30 text-sm font-mono tracking-widest uppercase bg-white/5 w-fit px-3 py-1 rounded-full backdrop-blur-sm">04 / Experience</motion.span>
              <motion.div layoutId="card-experience">
                <h2 className="text-xl md:text-3xl font-medium text-white/50">Leading Frontend Architecture.</h2>
              </motion.div>
            </div>
          </BorderGlow>
        </div>

        {/* 5. Projects Wide */}
        <div ref={setRef(4)} className="col-span-1 md:col-span-4 lg:col-span-3 row-span-1">
          <BorderGlow className="w-full h-full" {...glowConfig}>
            <div className="p-8 h-full flex flex-col justify-between">
              <motion.span layoutId="label-projects" className="text-white/30 text-sm font-mono tracking-widest uppercase bg-white/5 w-fit px-3 py-1 rounded-full backdrop-blur-sm">05 / Projects</motion.span>
              <motion.div layoutId="card-projects">
                <h2 className="text-xl font-medium text-white/50">Featured Works</h2>
              </motion.div>
            </div>
          </BorderGlow>
        </div>

        {/* 6. Contact Box */}
        <div ref={setRef(5)} className="col-span-1 md:col-span-4 lg:col-span-3 row-span-1">
          <BorderGlow className="w-full h-full" {...glowConfig}>
            <div className="p-8 h-full flex flex-col justify-between">
              <motion.span layoutId="label-contact" className="text-white/30 text-sm font-mono tracking-widest uppercase bg-white/5 w-fit px-3 py-1 rounded-full backdrop-blur-sm">06 / Contact</motion.span>
              <motion.div layoutId="card-contact">
                <h2 className="text-xl font-medium text-white/50">Get in Touch</h2>
              </motion.div>
            </div>
          </BorderGlow>
        </div>
      </div>
    </div>
  );
}
