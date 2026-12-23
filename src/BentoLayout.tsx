import { useEffect, useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import BorderGlow from './components/BorderGlow';
import Ballpit from './components/Ballpit';
import GradientText from './components/GradientText';
import ProcessFlow from './components/ProcessFlow';
import RippleGrid from './components/RippleGrid';
import InteractiveArchitecture from './components/InteractiveArchitecture';
import { FiActivity, FiZap, FiDatabase, FiMail, FiArrowDown } from 'react-icons/fi';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import type { SectionMeta } from './components/ExpandedView';

const TECH_PILLS = [
  { name: 'React.js', color: '#c9a86a' },
  { name: 'Node.js', color: '#d8dde3' },
  { name: 'TypeScript', color: '#9aa3ae' },
  { name: 'OpenCV', color: '#e8e2d5' },
  { name: 'Python', color: '#c7ccd4' },
  { name: 'FastAPI', color: '#b8bec7' },
  { name: 'MongoDB', color: '#c9a86a' },
  { name: 'MySQL', color: '#d8dde3' },
  { name: 'Docker', color: '#9aa3ae' },
  { name: 'Tailwind CSS', color: '#e8e2d5' },
  { name: 'Express.js', color: '#c7ccd4' },
  { name: 'Socket.IO', color: '#b8bec7' },
  { name: 'JWT Auth', color: '#c9a86a' },
  { name: 'n8n', color: '#d8dde3' },
  { name: 'Playwright', color: '#9aa3ae' },
  { name: 'PostgreSQL', color: '#e8e2d5' },
  { name: 'Vite', color: '#c7ccd4' },
  { name: 'PHP', color: '#b8bec7' },
  { name: 'REST APIs', color: '#c9a86a' },
  { name: 'Git & GitHub', color: '#d8dde3' },
  { name: 'LLM / RAG', color: '#9aa3ae' },
  { name: 'WebSocket', color: '#e8e2d5' },
];

const CODE_LINES = [
  { prefix: 'const', text: ' dev = {', color: '#c7ccd4' },
  { prefix: '  name:', text: ' "Sineha Kumari",', color: '#b8bec7' },
  { prefix: '  role:', text: ' "Full-Stack & AI Dev",', color: '#c9a86a' },
  { prefix: '  passion:', text: ' "Building smart apps",', color: '#d8dde3' },
  { prefix: '};', text: '', color: '#9aa3ae' },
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
  { id: 'profile', label: '01 / Profile', title: 'Full-Stack Developer & AI Automation Engineer.' },
  { id: 'stack', label: '02 / Stack', title: 'React · Node.js · Python · AI & more.' },
  { id: 'info', label: '03 / Info', title: 'Open to Opportunities' },
  { id: 'experience', label: '04 / Experience', title: 'Internships in data, AI & web development.' },
  { id: 'projects', label: '05 / Projects', title: 'AI-Powered & Full-Stack Projects' },
  { id: 'contact', label: '06 / Contact', title: 'Get in Touch' },
];

interface BentoLayoutProps {
  onBoxClick?: (section: SectionMeta, rect: DOMRect) => void;
}

const ROLES = [
  'Full-Stack Developer',
  'AI Automation Engineer',
  'React + Node.js + FastAPI',
  'LLM & RAG Builder',
];

export default function BentoLayout({ onBoxClick }: BentoLayoutProps) {
  const rad = useResponsiveRadius();
  const boxRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [roleIndex, setRoleIndex] = useState(0);
  const spotlightRaf = useRef(0);
  const spotlightAt = useRef(0);

  useEffect(() => {
    const id = window.setInterval(
      () => setRoleIndex((i) => (i + 1) % ROLES.length),
      2600,
    );
    return () => window.clearInterval(id);
  }, []);

  /* Cursor spotlight: writes --mx/--my on the hovered bento box (rAF-throttled) */
  const handleSpotlight = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const now = performance.now();
    if (now - spotlightAt.current < 50) return;
    spotlightAt.current = now;
    const target = (e.target as HTMLElement).closest<HTMLElement>('.sk-bento-box');
    if (!target) return;
    const { clientX, clientY } = e;
    cancelAnimationFrame(spotlightRaf.current);
    spotlightRaf.current = requestAnimationFrame(() => {
      const rect = target.getBoundingClientRect();
      target.style.setProperty('--mx', `${clientX - rect.left}px`);
      target.style.setProperty('--my', `${clientY - rect.top}px`);
    });
  }, []);

  const glowConfig = {
    edgeSensitivity: 30,
    glowColor: '40 40 62',
    backgroundColor: '#0e1013',
    borderRadius: rad,
    glowRadius: rad + 6,
    glowIntensity: 2.2,
    coneSpread: 35,
    animated: false,
    colors: ['#3a4048', '#c9a86a', '#e8e2d5']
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
      {/* Showcase header — centered, animated, name prominent */}
      <header className="sk-reveal relative mb-12 mt-8 md:mt-16 px-4 text-center" style={{ animationDelay: '0.05s' }}>
        {/* floating gold/grey orbs */}
        <span aria-hidden="true" className="sk-float-orb left-[12%] top-6 hidden h-3 w-3 bg-[#c9a86a]/70 shadow-[0_0_18px_rgba(201,168,106,0.8)] md:block" />
        <span aria-hidden="true" className="sk-float-orb right-[14%] top-16 hidden h-2 w-2 bg-white/60 shadow-[0_0_14px_rgba(255,255,255,0.7)] md:block" style={{ animationDelay: '1.4s' }} />
        <span aria-hidden="true" className="sk-float-orb left-[22%] bottom-10 hidden h-2 w-2 bg-[#9aa3ae]/70 shadow-[0_0_12px_rgba(154,163,174,0.7)] lg:block" style={{ animationDelay: '2.6s' }} />
        <span aria-hidden="true" className="sk-float-orb right-[24%] bottom-16 hidden h-3.5 w-3.5 bg-[#c9a86a]/50 shadow-[0_0_20px_rgba(201,168,106,0.65)] lg:block" style={{ animationDelay: '0.8s' }} />

        {/* photo with rotating conic gold ring */}
        <div className="relative mx-auto mb-6 h-28 w-28 md:h-32 md:w-32">
          <div aria-hidden="true" className="sk-conic-ring absolute -inset-1.5 rounded-full" />
          <img
            src="/profile.jpg"
            alt="Sineha Kumari"
            width={128}
            height={128}
            decoding="async"
            className="h-full w-full rounded-full object-cover ring-1 ring-white/25 shadow-[0_0_44px_rgba(201,168,106,0.32)]"
          />
          <span aria-hidden="true" className="sk-pulse-dot absolute bottom-1.5 right-1.5 h-3.5 w-3.5 rounded-full border-2 border-[#0e1013] bg-[#c9a86a]" />
        </div>

        <div className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-[#c9a86a]/40 bg-[#c9a86a]/10 px-4 py-1.5 backdrop-blur-sm">
          <span aria-hidden="true" className="sk-pulse-dot h-2 w-2 rounded-full bg-[#c9a86a]" />
          <span className="text-[11px] font-mono uppercase tracking-[0.28em] text-[#e8e2d5]">Open to Remote Roles</span>
        </div>

        <h1 className="sk-shine-name text-5xl font-bold tracking-tight md:text-7xl lg:text-8xl">
          Sineha Kumari
        </h1>

        {/* rotating role words */}
        <div className="mt-4 flex h-8 items-center justify-center overflow-hidden md:h-9" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.p
              key={ROLES[roleIndex]}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="text-lg font-light tracking-wide text-white/70 md:text-2xl"
            >
              {ROLES[roleIndex]}
            </motion.p>
          </AnimatePresence>
        </div>

        <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-white/35 md:text-base">
          Building intelligent web applications, AI agents &amp; automation systems that actually matter.
        </p>

        {/* quick actions */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); handleClick(4); }}
            className="sk-btn-glow rounded-full border border-[#c9a86a]/70 bg-[#c9a86a] px-6 py-2.5 text-sm font-semibold text-[#14171c] shadow-[0_0_26px_rgba(201,168,106,0.35)]"
          >
            View Projects
          </button>
          <a href="https://github.com/Sineha123" target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} className="sk-btn-glow inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-white/80 backdrop-blur-sm">
            <FaGithub size={15} /> GitHub
          </a>
          <a href="https://www.linkedin.com/in/sineha-kumari-050a63265/" target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} className="sk-btn-glow inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-white/80 backdrop-blur-sm">
            <FaLinkedin size={15} /> LinkedIn
          </a>
          <a href="mailto:sneharani817@gmail.com" onClick={(e) => e.stopPropagation()} className="sk-btn-glow inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-white/80 backdrop-blur-sm">
            <FiMail size={15} /> Email
          </a>
        </div>

        {/* truthful stats pills */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
          {['16+ Projects', '4 Internships', "SZABIST '27", 'Hyderabad · Remote-ready'].map((stat) => (
            <span key={stat} className="sk-pill-pop rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-xs font-mono text-white/55 backdrop-blur-sm">
              {stat}
            </span>
          ))}
        </div>

        {/* scroll hint */}
        <button
          type="button"
          aria-label="Scroll to explore"
          onClick={(e) => { e.stopPropagation(); window.scrollBy({ top: window.innerHeight * 0.72, behavior: 'smooth' }); }}
          className="group mx-auto mt-9 flex flex-col items-center gap-2 text-white/35 transition-colors hover:text-[#c9a86a]"
        >
          <span className="flex h-9 w-6 items-start justify-center rounded-full border border-white/20 p-1.5 group-hover:border-[#c9a86a]/60">
            <span className="sk-scroll-dot h-2 w-1 rounded-full bg-[#c9a86a]" />
          </span>
          <span className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-[0.3em]">
            Scroll <FiArrowDown size={11} className="sk-bounce-soft" />
          </span>
        </button>
      </header>

      {/* Premium animated wave divider */}
      <div aria-hidden="true" className="relative mx-auto mb-10 h-14 max-w-5xl overflow-hidden md:mb-14 md:h-20">
        <svg className="sk-header-wave absolute left-0 top-0 h-full w-[200%]" viewBox="0 0 2880 120" preserveAspectRatio="none">
          <path d="M0,62 C240,18 480,104 720,62 C960,20 1200,104 1440,62 C1680,20 1920,104 2160,62 C2400,20 2640,104 2880,62" fill="none" stroke="rgba(201,168,106,0.55)" strokeWidth="2" />
          <path d="M0,78 C240,38 480,116 720,78 C960,40 1200,116 1440,78 C1680,40 1920,116 2160,78 C2400,40 2640,116 2880,78" fill="none" stroke="rgba(216,221,227,0.28)" strokeWidth="1.4" />
          <path d="M0,46 C240,8 480,86 720,46 C960,8 1200,86 1440,46 C1680,8 1920,86 2160,46 C2400,8 2640,86 2880,46" fill="none" stroke="rgba(154,163,174,0.22)" strokeWidth="1.2" />
        </svg>
        <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[#c9a86a] drop-shadow-[0_0_10px_rgba(201,168,106,0.8)]">◆</span>
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#0f0f11] to-transparent" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#0f0f11] to-transparent" />
      </div>

      <div onMouseMove={handleSpotlight} className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6 auto-rows-[200px] md:auto-rows-[250px]">
        
        {/* 1. Hero Section — 3 rows tall */}
        <div ref={setRef(0)} className="sk-bento-box sk-reveal col-span-1 md:col-span-4 lg:col-span-4 row-span-4 md:row-span-3 cursor-pointer" style={{ animationDelay: '0.18s' }} onClick={() => handleClick(0)}>
          <BorderGlow className="w-full h-full" {...glowConfig}>
            <div className="relative h-full overflow-hidden" style={{ borderRadius: `${rad}px` }}>
              <div className="absolute inset-0 z-0 overflow-hidden" style={{ borderRadius: `${rad}px` }}>
                <Ballpit count={23} gravity={0.008} friction={1} wallBounce={0.92} followCursor={false} colors={[0x454c58, 0xd8dde3, 0xc9a86a]} />
              </div>
              <div className="relative z-10 h-full flex flex-col md:flex-row">
                {/* Left — editorial text */}
                <div className="p-6 md:p-10 lg:p-12 flex flex-col justify-between md:w-1/2 h-auto md:h-full relative z-10">
                  <motion.span layoutId="label-profile" className="text-white/25 text-xs md:text-sm font-mono tracking-[0.25em] uppercase w-fit px-3 py-1.5 rounded-full border border-white/10">Showcase-Grade Software Presence</motion.span>
                  <motion.div layoutId="card-profile" className="flex flex-col gap-4 mt-4 md:mt-0">
                    <h2 className="text-[2.2rem] md:text-[3.5rem] lg:text-[4.5rem] xl:text-[5rem] font-bold tracking-tighter leading-[1]">
                      <span className="text-white">Digital craft that feels closer to an </span>
                      <GradientText
                        colors={["#ffffff", "#9aa3ae", "#c9a86a", "#ffffff"]}
                        animationSpeed={10}
                        showBorder={false}
                        className="inline"
                      >
                        experience
                      </GradientText>
                      <span className="text-white"> than a website.</span>
                    </h2>
                    <div className="backdrop-blur-sm border border-white/[0.07] rounded-2xl px-5 py-3.5 w-fit max-w-md" style={{ backgroundColor: 'rgba(14,16,19,0.6)' }}>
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

        {/* 2. Stack / Tech — full tech from CV */}
        <div ref={setRef(1)} className="sk-bento-box sk-reveal col-span-1 md:col-span-2 lg:col-span-2 !row-span-4 md:!row-span-3 lg:!row-span-3" style={{ minHeight: 'auto', animationDelay: '0.3s' }}>
          <BorderGlow className="w-full h-full" {...glowConfig}>
            <div className="relative h-full overflow-hidden" style={{ borderRadius: `${rad}px` }}>
              {/* RippleGrid background */}
              <div className="absolute inset-0 z-0 overflow-hidden" style={{ borderRadius: `${rad}px` }}>
                <RippleGrid
                  enableRainbow={false}
                  gridColor="#7d8590"
                  rippleIntensity={0.04}
                  gridSize={16}
                  gridThickness={8}
                  mouseInteraction={true}
                  mouseInteractionRadius={0.7}
                  glowIntensity={0.2}
                  opacity={0.65}
                  fadeDistance={1.8}
                  vignetteStrength={1.6}
                />
              </div>
              {/* Foreground content */}
              <div className="relative z-10 h-full flex flex-col gap-3 md:gap-4 p-5 md:p-7 lg:p-8 overflow-hidden">
                
                {/* Header */}
                <div className="shrink-0">
                  <motion.span layoutId="label-stack" className="text-white/30 text-xs md:text-sm font-mono tracking-[0.25em] uppercase w-fit px-3 py-1.5 rounded-full border border-white/10 inline-block">02 / Stack</motion.span>
                  <h2 className="text-lg md:text-xl lg:text-2xl font-semibold text-white/80 mt-3 tracking-tight">Full Engineering Toolkit</h2>
                  <p className="text-white/30 text-xs md:text-sm mt-1 leading-relaxed">Production-ready stack for web, AI &amp; automation.</p>
                </div>

                {/* Terminal-style code block */}
                <div className="rounded-2xl border border-white/[0.08] overflow-hidden shrink-0" style={{ backgroundColor: 'rgba(10,11,13,0.75)', boxShadow: '0 4px 24px rgba(201, 168, 106, 0.06)' }}>
                  <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-white/[0.06]">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#454c58]"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-[#9aa3ae]"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-[#c9a86a]"></div>
                    <span className="ml-3 text-[10px] md:text-xs text-white/25 font-mono">developer.config.ts</span>
                  </div>
                  <div className="px-4 py-3 font-mono text-[11px] md:text-xs leading-[1.8]">
                    {CODE_LINES.map((line, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + i * 0.1, duration: 0.35, ease: 'easeOut' }}
                        className="flex"
                      >
                        <span style={{ color: line.color }}>{line.prefix}</span>
                        <span className="text-white/50">{line.text}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Tech stack pills — all from CV */}
                <div className="flex flex-wrap gap-1.5 shrink-0">
                  {TECH_PILLS.map((pill, i) => (
                    <motion.div
                      key={pill.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.4 + i * 0.04, type: 'spring', stiffness: 280, damping: 20 }}
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className="sk-pill-pop flex cursor-default items-center gap-1.5 px-2.5 py-1 rounded-full border border-white/[0.08] text-[10px] md:text-xs font-medium backdrop-blur-sm"
                      style={{ backgroundColor: 'rgba(14,16,19,0.55)' }}
                    >
                      <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: pill.color, boxShadow: `0 0 6px ${pill.color}60` }}></div>
                      <span className="text-white/65">{pill.name}</span>
                    </motion.div>
                  ))}
                </div>

                {/* Core Architecture Flow */}
                <motion.div layoutId="card-stack" className="flex-1 flex flex-col items-center justify-center min-h-0 relative z-20 mt-1 mb-1">
                  <InteractiveArchitecture />
                </motion.div>

                {/* Bottom stats strip */}
                <div className="flex items-center justify-between shrink-0 px-1 py-1">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <FiActivity className="w-3.5 h-3.5 text-[#c9a86a]/80" />
                      <span className="text-xs text-white/35 font-mono">Since 2024</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FiZap className="w-3.5 h-3.5 text-[#c9a86a]/80" />
                      <span className="text-xs text-white/35 font-mono">AI-native</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <FiDatabase className="w-3.5 h-3.5 text-[#c9a86a]/80" />
                    <span className="text-xs text-white/35 font-mono">16+ Projects</span>
                  </div>
                </div>
              </div>
            </div>
          </BorderGlow>
        </div>
        
        {/* 3. Info / Availability */}
        <div ref={setRef(2)} className="sk-bento-box sk-reveal col-span-1 md:col-span-2 lg:col-span-2 row-span-1" style={{ animationDelay: '0.42s' }}>
          <BorderGlow className="w-full h-full" {...glowConfig}>
            <div className="flex h-full cursor-pointer flex-col justify-between p-6 md:p-7" onClick={() => handleClick(2)}>
              <motion.span layoutId="label-info" className="text-white/30 text-sm font-mono tracking-widest uppercase bg-white/5 w-fit px-3 py-1 rounded-full backdrop-blur-sm">03 / Info</motion.span>
              <motion.div layoutId="card-info" className="flex flex-col gap-2">
                <h2 className="text-xl font-medium text-white/85">Open to Remote Roles</h2>
                <p className="text-white/35 text-sm">Education · Courses · Certificates · Achievements</p>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  {["SZABIST '27", '5 Certifications', 'Hyderabad'].map((chip) => (
                    <span key={chip} className="sk-pill-pop rounded-full border border-[#c9a86a]/35 bg-[#c9a86a]/10 px-2.5 py-1 text-[11px] font-mono text-[#e8e2d5]">
                      {chip}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>
          </BorderGlow>
        </div>

        {/* 4. Experience — wide horizontal */}
        <div ref={setRef(3)} className="sk-bento-box sk-reveal col-span-1 md:col-span-2 lg:col-span-4 row-span-1 cursor-pointer" style={{ animationDelay: '0.52s' }} onClick={() => handleClick(3)}>
          <BorderGlow className="w-full h-full" {...glowConfig}>
            <div className="p-6 md:p-8 h-full flex flex-col justify-between">
              <motion.span layoutId="label-experience" className="text-white/30 text-sm font-mono tracking-widest uppercase bg-white/5 w-fit px-3 py-1 rounded-full backdrop-blur-sm">04 / Experience</motion.span>
              <motion.div layoutId="card-experience" className="flex flex-col gap-1">
                <h2 className="text-xl md:text-3xl font-medium text-white/70">RadixTech · DecodeLabs · GAO Tek · iTeck</h2>
                <p className="text-white/30 text-sm hidden md:block">Web Dev → Full-Stack → AI → Automation. Click to explore.</p>
              </motion.div>
            </div>
          </BorderGlow>
        </div>

        {/* 5. Projects Wide */}
        <div ref={setRef(4)} className="sk-bento-box sk-reveal col-span-1 md:col-span-4 lg:col-span-3 row-span-1 cursor-pointer" style={{ animationDelay: '0.62s' }} onClick={() => handleClick(4)}>
          <BorderGlow className="w-full h-full" {...glowConfig}>
            <div className="p-6 md:p-8 h-full flex flex-col justify-between">
              <motion.span layoutId="label-projects" className="text-white/30 text-sm font-mono tracking-widest uppercase bg-white/5 w-fit px-3 py-1 rounded-full backdrop-blur-sm">05 / Projects</motion.span>
              <motion.div layoutId="card-projects" className="flex flex-col gap-1">
                <h2 className="text-xl font-medium text-white/70">MEGAN AI · MindScribe · Green Code · NVIAM IDE</h2>
                <p className="text-white/30 text-sm hidden md:block">16 AI &amp; full-stack projects with GitHub repos. Click to explore.</p>
              </motion.div>
            </div>
          </BorderGlow>
        </div>

        {/* 6. Contact Box */}
        <div ref={setRef(5)} className="sk-bento-box sk-reveal col-span-1 md:col-span-4 lg:col-span-3 row-span-1 cursor-pointer" style={{ animationDelay: '0.72s' }} onClick={() => handleClick(5)}>
          <BorderGlow className="w-full h-full" {...glowConfig}>
            <div className="p-6 md:p-8 h-full flex flex-col justify-between">
              <motion.span layoutId="label-contact" className="text-white/30 text-sm font-mono tracking-widest uppercase bg-white/5 w-fit px-3 py-1 rounded-full backdrop-blur-sm">06 / Contact</motion.span>
              <motion.div layoutId="card-contact" className="flex flex-col gap-1">
                <h2 className="text-xl font-medium text-white/70">sneharani817@gmail.com</h2>
                <p className="text-white/30 text-sm hidden md:block">+92 333 1368255 · LinkedIn · GitHub</p>
              </motion.div>
            </div>
          </BorderGlow>
        </div>
      </div>
    </div>
  );
}
