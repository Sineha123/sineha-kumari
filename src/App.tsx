import { useState, useCallback, useRef } from 'react'
import { LayoutGroup, motion } from 'framer-motion'
import {
  Bot, Brain, Eye, Zap, BookOpen, Code2, ShoppingBag, Lock,
  Gamepad2, Bitcoin, Users, CalendarCheck, Video,
  ExternalLink, Mail, Phone, MapPin,
  Award, Trophy, Briefcase, GraduationCap, Globe, Cpu, Activity,
  Sparkles, BadgeCheck, BookOpenCheck, Target, Layers,
} from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import LenisProvider from './LenisProvider'
import BentoLayout from './BentoLayout'
import LightPillar from './components/LightPillar'
import ExpandedView from './components/ExpandedView'
import SplashScreen from './components/SplashScreen'
import CursorGlow from './components/CursorGlow'
import LiquidBackground from './components/LiquidBackground'
import type { SectionMeta } from './components/ExpandedView'
import './index.css'

/* ─── Shared premium liquid-glass card with side slider reveal ─── */
function slideProps(index: number) {
  const fromLeft = index % 2 === 0;
  return {
    initial: { opacity: 0, x: fromLeft ? -72 : 72, rotateY: fromLeft ? 7 : -7, scale: 0.965 },
    whileInView: { opacity: 1, x: 0, rotateY: 0, scale: 1 },
    viewport: { once: false, amount: 0.12 },
    transition: {
      type: 'spring' as const,
      stiffness: 68,
      damping: 16,
      mass: 0.9,
      delay: (index % 3) * 0.07,
    },
  };
}

function GlassCard({
  children,
  className = '',
  slide = 0,
  featured = false,
}: {
  children: React.ReactNode;
  className?: string;
  slide?: number;
  featured?: boolean;
}) {
  return (
    <motion.div {...slideProps(slide)} className="h-full" style={{ transformPerspective: 1200 }}>
      <div className={`sk-glass sk-glass-lift ${featured ? 'sk-glass-auto ' : ''}h-full rounded-3xl p-6 md:p-10 ${className}`}>
        {children}
      </div>
    </motion.div>
  );
}

function SectionHeading({ icon: Icon, title, sub }: { icon: React.ElementType; title: string; sub?: string }) {
  return (
    <div className="mb-6">
      <div className="flex items-center gap-3">
        <span className="sk-icon-pop flex h-10 w-10 items-center justify-center rounded-2xl border border-[#c9a86a]/40 bg-[#c9a86a]/12 shadow-[0_0_20px_rgba(201,168,106,0.18)]">
          <Icon size={18} className="text-[#c9a86a]" />
        </span>
        <h3 className="sk-title-shine text-xl font-semibold md:text-2xl">{title}</h3>
      </div>
      {sub && <p className="mt-2 pl-[52px] text-sm leading-relaxed text-white/45">{sub}</p>}
      <div className="sk-gold-divider mt-4" aria-hidden="true" />
    </div>
  );
}

/* ════════════════════════════════════════════
   PROFILE
════════════════════════════════════════════ */
function ProfileContent() {
  return (
    <div className="space-y-6">
      <GlassCard slide={1}>
        <h3 className="sk-title-shine text-xl md:text-2xl font-semibold mb-4">About Me</h3>
        <p className="text-white/60 text-base md:text-lg leading-relaxed">
          Full-stack developer and AI automation enthusiast with hands-on experience building intelligent web applications,
          AI agents, and workflow automation systems. Proficient in Node.js, React, Python, and modern AI tooling including
          LLMs, RAG pipelines, and n8n.
        </p>
        <p className="text-white/50 text-base leading-relaxed mt-3">
          Passionate about merging software engineering with real-world AI to build solutions that actually matter.
          Currently pursuing <span className="text-[#d8c9a3]">BS Software Engineering</span> at SZABIST University (Expected Jan 2027). Also doing remote project work since 2024.
        </p>
      </GlassCard>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: 'Location', value: 'Hyderabad, Sindh, Pakistan', icon: MapPin },
          { label: 'Email', value: 'sneharani817@gmail.com', icon: Mail },
          { label: 'Phone', value: '+92 333 1368255', icon: Phone },
        ].map((item, itemIndex) => (
          <GlassCard key={item.label} className="!p-5" slide={itemIndex + 1}>
            <item.icon size={20} className="text-[#c9a86a] mb-2" />
            <div className="text-white/40 text-xs font-mono uppercase tracking-widest mb-1">{item.label}</div>
            <div className="text-white/80 text-sm font-medium">{item.value}</div>
          </GlassCard>
        ))}
      </div>

      <GlassCard slide={2}>
        <div className="flex items-center gap-3 mb-5">
          <Award size={20} className="text-[#c9a86a]" />
          <h3 className="sk-title-shine text-xl font-semibold">Certifications &amp; Awards</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {[
            { title: 'Prompt Engineering AI Certification', org: 'Certification', year: '2025', color: '#c9a86a' },
            { title: 'Google AI Essentials', org: 'Google', year: '2025', color: '#d8dde3' },
            { title: 'How to Make AI Agents', org: 'AI Agents Course', year: '2026', color: '#e8e2d5' },
            { title: 'Web Development & Designing', org: 'NAVTTC · Best Performance Award', year: '2024', color: '#c7ccd4' },
            { title: 'Python Programming & Web Designing', org: 'Digital Sindh Institute', year: '2023', color: '#9aa3ae' },
          ].map((cert) => (
            <div key={cert.title} className="flex items-start gap-3 p-4 rounded-2xl border border-white/[0.06] bg-white/[0.02]">
              <div className="w-2 h-2 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: cert.color, boxShadow: `0 0 8px ${cert.color}` }}></div>
              <div>
                <div className="text-white/80 text-sm font-medium">{cert.title}</div>
                <div className="text-white/35 text-xs mt-0.5">{cert.org} · {cert.year}</div>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>

      <GlassCard slide={3}>
        <div className="flex items-center gap-3 mb-5">
          <Trophy size={20} className="text-[#c9a86a]" />
          <h3 className="sk-title-shine text-xl font-semibold">Activities &amp; Achievements</h3>
        </div>
        <div className="space-y-3">
          {[
            { title: 'Winner — Output Prediction Game Competition', year: '2025' },
            { title: 'Participant — Tensor AI Hackathon (IEEE SZABIST)', year: '2025' },
            { title: 'Volunteer — SZABIST Convocation & Events', year: '2025' },
            { title: 'Logistics Secretary — Microsoft Society, SZABIST', year: 'Ongoing' },
            { title: 'Participant — MS Hackathon, Microsoft Society', year: '2024' },
          ].map((act) => (
            <div key={act.title} className="flex items-center justify-between py-2 border-b border-white/[0.05] last:border-0">
              <span className="text-white/65 text-sm">{act.title}</span>
              <span className="text-white/30 text-xs font-mono shrink-0 ml-4">{act.year}</span>
            </div>
          ))}
        </div>
      </GlassCard>

    </div>
  );
}

/* ════════════════════════════════════════════
   STACK
════════════════════════════════════════════ */
function StackContent() {
  const categories = [
    {
      title: 'Languages',
      color: '#b8bec7',
      icon: Code2,
      items: ['Python', 'JavaScript', 'TypeScript', 'PHP', 'Java', 'SQL'],
    },
    {
      title: 'Frontend',
      color: '#c9a86a',
      icon: Globe,
      items: ['React.js', 'Vite', 'Tailwind CSS', 'Bootstrap', 'HTML5', 'CSS3', 'Monaco Editor'],
    },
    {
      title: 'Backend & Databases',
      color: '#d8dde3',
      icon: Cpu,
      items: ['Node.js', 'Express', 'FastAPI', 'REST APIs', 'WebSockets', 'Socket.IO', 'MongoDB', 'MySQL', 'PostgreSQL', 'SQLite'],
    },
    {
      title: 'AI / Automation',
      color: '#9aa3ae',
      icon: Brain,
      items: ['LLM Integrations', 'RAG', 'n8n', 'Groq', 'Gemini', 'AI Agents', 'Browser Automation', 'OpenCV', 'Pandas', 'NumPy'],
    },
    {
      title: 'DevOps & Tools',
      color: '#e8e2d5',
      icon: Briefcase,
      items: ['Docker', 'Git', 'GitHub', 'Playwright', 'Selenium'],
    },
  ];

  return (
    <div className="space-y-6">
      <GlassCard slide={4}>
        <p className="text-white/55 text-base md:text-lg leading-relaxed">
          A versatile toolkit spanning frontend elegance, backend power, AI intelligence, and DevOps efficiency —
          everything needed to ship complete, production-ready products.
        </p>
      </GlassCard>
      {categories.map((cat, catIndex) => (
        <GlassCard key={cat.title} slide={catIndex + 1}>
          <div className="flex items-center gap-3 mb-5">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: cat.color, boxShadow: `0 0 12px ${cat.color}` }}></div>
            <cat.icon size={16} style={{ color: cat.color }} />
            <h3 className="sk-title-shine text-lg md:text-xl font-semibold">{cat.title}</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {cat.items.map((item) => (
              <span
                key={item}
                className="sk-pill-pop px-3 py-1.5 rounded-full text-sm border font-medium"
                style={{ borderColor: `${cat.color}30`, backgroundColor: `${cat.color}10`, color: `${cat.color}dd` }}
              >
                {item}
              </span>
            ))}
          </div>
        </GlassCard>
      ))}
    </div>
  );
}

/* ════════════════════════════════════════════
   INFO
════════════════════════════════════════════ */
function InfoContent() {
  const education = [
    {
      degree: 'BS Software Engineering',
      school: 'SZABIST University, Hyderabad',
      period: 'Aug 2023 — Jan 2027 (expected)',
      note: 'Final-year software engineering student focused on full-stack development, AI automation, and building products that solve real problems.',
      badge: "SZABIST '27",
    },
    {
      degree: 'Pre-Engineering',
      school: 'Degree Girls College',
      period: '2022',
      note: 'Pre-engineering foundation before starting the BS Software Engineering journey.',
      badge: '2022',
    },
  ];

  const courses: Array<{
    title: string;
    issuer: string;
    year: string;
    icon: React.ElementType;
    award?: string;
  }> = [
    { title: 'Prompt Engineering AI Certification', issuer: 'Certification', year: '2025', icon: Sparkles },
    { title: 'Google AI Essentials', issuer: 'Google', year: '2025', icon: Brain },
    { title: 'How to Make AI Agents', issuer: 'AI Agents Course', year: '2026', icon: Bot },
    { title: 'Web Development & Designing', issuer: 'NAVTTC', year: '2024', icon: Code2, award: 'Best Performance Award' },
    { title: 'Python Programming & Web Designing', issuer: 'Digital Sindh Institute', year: '2023', icon: BookOpenCheck },
  ];

  const achievements = [
    { title: 'Winner — Output Prediction Game Competition', year: '2025', icon: Trophy },
    { title: 'Participant — Tensor AI Hackathon, IEEE SZABIST', year: '2025', icon: Zap },
    { title: 'Best Performance Award — NAVTTC', year: '2024', icon: Award },
  ];

  const quickFacts = [
    { label: 'Location', value: 'Hyderabad, Sindh, Pakistan', icon: MapPin },
    { label: 'Degree', value: 'BS Software Engineering · Expected Jan 2027', icon: GraduationCap },
    { label: 'Focus', value: 'Full-Stack + AI Automation', icon: Target },
    { label: 'Availability', value: 'Open to Remote Roles', icon: Globe },
  ];

  const topSkills = [
    'React.js', 'Node.js', 'FastAPI', 'Python', 'JavaScript', 'TypeScript',
    'Tailwind CSS', 'Express', 'MongoDB', 'MySQL', 'PostgreSQL', 'REST APIs',
    'WebSockets', 'LLM / RAG', 'n8n', 'Groq', 'Gemini', 'Docker',
    'Git / GitHub', 'Playwright', 'Selenium', 'OpenCV', 'Pandas', 'NumPy',
  ];

  return (
    <div className="space-y-6">
      {/* About / availability hero */}
      <GlassCard slide={0} featured>
        <div className="flex flex-wrap items-center gap-3">
          <span className="sk-pulse-dot inline-block h-2.5 w-2.5 rounded-full bg-[#c9a86a]" />
          <h3 className="sk-title-shine text-2xl font-semibold md:text-3xl">Sineha Kumari</h3>
          <span className="rounded-full border border-[#c9a86a]/45 bg-[#c9a86a]/12 px-3 py-1 text-[11px] font-mono uppercase tracking-[0.18em] text-[#e8e2d5]">
            Open to Remote Roles
          </span>
        </div>
        <p className="mt-4 text-base leading-relaxed text-white/60 md:text-lg">
          Full-stack developer and AI automation builder from Hyderabad, Pakistan. I build intelligent
          web applications with React, Node.js and FastAPI, and connect them with LLM, RAG and n8n
          automation workflows that turn repetitive work into smooth product experiences.
        </p>
        <p className="mt-3 text-base leading-relaxed text-white/50">
          Final-year BS Software Engineering student at SZABIST University Hyderabad, expected Jan 2027,
          with internship experience across data, AI and web development — plus remote project work since 2024.
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          {['Hyderabad, Sindh, Pakistan', "SZABIST '27", '5 Certifications', 'Full-Stack · AI & Automation'].map((pill) => (
            <span key={pill} className="sk-pill-pop rounded-full border border-[#c9a86a]/30 bg-[#c9a86a]/10 px-3 py-1.5 text-xs font-mono text-[#e8e2d5]">
              {pill}
            </span>
          ))}
        </div>
      </GlassCard>

      {/* Quick facts */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {quickFacts.map((fact, i) => (
          <GlassCard key={fact.label} slide={i + 1} className="!p-6">
            <div className="flex items-start gap-4">
              <span className="sk-icon-pop flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#c9a86a]/35 bg-[#c9a86a]/10">
                <fact.icon size={19} className="text-[#c9a86a]" />
              </span>
              <div>
                <div className="text-[11px] font-mono uppercase tracking-[0.22em] text-white/35">{fact.label}</div>
                <div className="mt-1 font-medium leading-snug text-white/85">{fact.value}</div>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Education timeline */}
      <GlassCard slide={1}>
        <SectionHeading icon={GraduationCap} title="Education" sub="Academic journey — from pre-engineering to software engineering at SZABIST." />
        <div className="sk-timeline relative ml-2 space-y-5 pl-8 md:ml-4">
          {education.map((edu, i) => (
            <motion.div
              key={edu.degree}
              {...slideProps(i)}
              style={{ transformPerspective: 1200 }}
              className="sk-glass relative rounded-3xl p-5 md:p-6"
            >
              <span className="sk-timeline-dot" aria-hidden="true" />
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h4 className="text-lg font-semibold text-white/90">{edu.degree}</h4>
                  <p className="mt-1 text-sm text-[#d8c9a3]">{edu.school}</p>
                </div>
                <span className="rounded-full border border-[#c9a86a]/45 bg-[#c9a86a]/12 px-3 py-1 text-xs font-mono text-[#e8e2d5]">
                  {edu.badge}
                </span>
              </div>
              <p className="mt-2 text-xs font-mono uppercase tracking-[0.18em] text-white/35">{edu.period}</p>
              <p className="mt-3 text-sm leading-relaxed text-white/55">{edu.note}</p>
            </motion.div>
          ))}
        </div>
      </GlassCard>

      {/* Courses & certifications */}
      <GlassCard slide={2}>
        <SectionHeading icon={BadgeCheck} title="Courses & Certifications" sub="Verified learning across AI, prompt engineering, agents, Python and web development." />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {courses.map((course, i) => (
            <motion.div
              key={course.title}
              {...slideProps(i + 1)}
              style={{ transformPerspective: 1200 }}
              className={`sk-glass group rounded-3xl p-5 ${i === courses.length - 1 ? 'md:col-span-2' : ''}`}
            >
              <div className="flex items-start gap-4">
                <span className="sk-icon-pop flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#c9a86a]/40 bg-gradient-to-br from-[#c9a86a]/25 to-white/[0.04] shadow-[0_0_22px_rgba(201,168,106,0.16)]">
                  <course.icon size={20} className="text-[#e8e2d5]" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h4 className="font-semibold leading-snug text-white/90">{course.title}</h4>
                    <span className="shrink-0 rounded-full border border-[#c9a86a]/50 bg-[#c9a86a]/15 px-2.5 py-0.5 text-[11px] font-mono text-[#e8e2d5]">
                      {course.year}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-white/45">{course.issuer}</p>
                  {course.award && (
                    <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#c9a86a]/45 bg-[#c9a86a]/12 px-3 py-1 text-xs font-medium text-[#e8e2d5]">
                      <Award size={13} className="text-[#c9a86a]" /> {course.award}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </GlassCard>

      {/* Achievements */}
      <GlassCard slide={3}>
        <SectionHeading icon={Trophy} title="Achievements" sub="Competitions, hackathons and awards along the way." />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {achievements.map((item, i) => (
            <motion.div
              key={item.title}
              {...slideProps(i)}
              style={{ transformPerspective: 1200 }}
              className="sk-glass rounded-3xl p-5 text-center"
            >
              <span className="sk-icon-pop mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#c9a86a]/45 bg-[#c9a86a]/12 shadow-[0_0_24px_rgba(201,168,106,0.20)]">
                <item.icon size={20} className="text-[#c9a86a]" />
              </span>
              <p className="mt-4 text-sm font-medium leading-relaxed text-white/80">{item.title}</p>
              <span className="mt-3 inline-block rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-mono text-white/45">
                {item.year}
              </span>
            </motion.div>
          ))}
        </div>
      </GlassCard>

      {/* Top skills */}
      <GlassCard slide={4}>
        <SectionHeading icon={Layers} title="Top Skills" sub="The stack I reach for when building full-stack and AI-powered products." />
        <div className="flex flex-wrap gap-2.5">
          {topSkills.map((skill) => (
            <span
              key={skill}
              className="sk-pill-pop rounded-full border border-[#c9a86a]/25 bg-gradient-to-br from-white/[0.07] to-[#c9a86a]/[0.06] px-3.5 py-1.5 text-sm font-medium text-white/75"
            >
              {skill}
            </span>
          ))}
        </div>
      </GlassCard>

      {/* Links */}
      <GlassCard slide={5} featured>
        <SectionHeading icon={Globe} title="Connect" sub="Portfolio, code and professional profile — all in one place." />
        <div className="flex flex-wrap gap-3">
          {[
            { label: 'Portfolio', href: 'https://sineha-kumari.vercel.app', Icon: Globe },
            { label: 'GitHub', href: 'https://github.com/Sineha123', Icon: FaGithub },
            { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sineha-kumari-050a63265/', Icon: FaLinkedin },
            { label: 'Email', href: 'mailto:sneharani817@gmail.com', Icon: Mail },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="sk-btn-glow flex items-center gap-2 rounded-full border border-[#c9a86a]/35 bg-[#c9a86a]/[0.08] px-5 py-2.5 text-sm font-medium text-white/80 hover:text-white"
            >
              <link.Icon size={15} className="text-[#c9a86a]" />
              <span>{link.label}</span>
              <ExternalLink size={13} className="text-white/35" />
            </a>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}

/* ════════════════════════════════════════════
   EXPERIENCE
════════════════════════════════════════════ */
function ExperienceContent() {
  const jobs = [
    {
      company: 'RadixTech',
      role: 'Data Analyst & AI Solutions Intern',
      period: 'Jun 2026 — Jul 2026 · Hyderabad',
      color: '#c9a86a',
      active: false,
      bullets: [
        'Data analysis and AI solutions internship based in Hyderabad, Sindh.',
        'Applied Python and AI tooling to practical data problems in a professional team setting.',
      ],
    },
    {
      company: 'DecodeLabs',
      role: 'Artificial Intelligence Intern',
      period: 'May 2026 — Jun 2026 · Remote',
      color: '#d8dde3',
      active: false,
      bullets: [
        'Remote Artificial Intelligence internship.',
        'Built and explored AI-powered tools and workflows.',
      ],
    },
    {
      company: 'GAO Tek Inc.',
      role: 'Web Development Intern',
      period: 'Feb 2026 — May 2026 · Remote',
      color: '#9aa3ae',
      active: false,
      bullets: [
        'Remote web development internship.',
        'Built and maintained web pages and development workflows.',
      ],
    },
    {
      company: 'iTeck Solution',
      role: 'Web Developer Trainee',
      period: 'Jan 2024 — May 2024',
      color: '#e8e2d5',
      active: false,
      bullets: [
        'Developed modular HTML, CSS, and JavaScript components.',
        'Standardized the design system and cut code redundancy significantly.',
        'Ensured cross-device compatibility and responsive design across all deliverables.',
      ],
    },
  ];

  return (
    <div className="space-y-6">
      <GlassCard slide={5}>
        <p className="text-white/55 text-base md:text-lg leading-relaxed">
          From early frontend training to AI-powered full-stack internships — a consistent journey of
          growth, real-world problem solving, and building things that work. Alongside internships, I have also been doing remote project work since 2024.
        </p>
      </GlassCard>

      {jobs.map((job, jobIndex) => (
        <motion.div
          key={job.company}
          {...slideProps(jobIndex + 1)}
          className="sk-glass rounded-3xl p-6 md:p-10"
          style={{ transformPerspective: 1200, borderLeft: `3px solid ${job.color}60` }}
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-4">
            <div>
              <h3 className="text-lg md:text-xl font-semibold" style={{ color: job.color }}>{job.company}</h3>
              <p className="text-white/70 text-base font-medium">{job.role}</p>
            </div>
            <span className="text-white/35 text-sm font-mono shrink-0">{job.period}</span>
          </div>
          <ul className="space-y-2">
            {job.bullets.map((b, j) => (
              <li key={j} className="flex items-start gap-3 text-white/55 text-sm leading-relaxed">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: job.color }}></span>
                {b}
              </li>
            ))}
          </ul>
          {job.active && (
            <div className="mt-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#c9a86a]/10 border border-[#c9a86a]/25">
              <span className="w-1.5 h-1.5 rounded-full bg-[#c9a86a] animate-pulse"></span>
              <span className="text-[#c9a86a] text-xs font-mono">Currently Active</span>
            </div>
          )}
        </motion.div>
      ))}
    </div>
  );
}

/* ════════════════════════════════════════════
   PROJECTS
════════════════════════════════════════════ */
const PROJECT_ICON_MAP: Record<string, React.ElementType> = {
  bot: Bot,
  brain: Brain,
  eye: Eye,
  zap: Zap,
  book: BookOpen,
  code: Code2,
  bag: ShoppingBag,
  lock: Lock,
  game: Gamepad2,
  bitcoin: Bitcoin,
  users: Users,
  calendar: CalendarCheck,
  video: Video,
  pulse: Activity,
  echo: Globe,
  portfolio: Code2,
};

interface Project {
  name: string;
  color: string;
  iconKey: keyof typeof PROJECT_ICON_MAP;
  desc: string;
  tags: string[];
  github: string | null;
  live: string | null;
}

function ProjectsContent() {
  const projects: Project[] = [
    {
      name: 'NVIAM Pulse',
      color: '#c9a86a',
      iconKey: 'pulse',
      desc: 'A full-stack platform project with a clean dashboard-style interface, responsive layouts, and a modern web stack — built to present data and workflows in a fast, polished UI.',
      tags: ['Full-Stack', 'Web App', 'Dashboard', 'Responsive UI'],
      github: null,
      live: null,
    },
    {
      name: 'Hyderabad Citizen Echo',
      color: '#d8dde3',
      iconKey: 'echo',
      desc: 'A civic-tech web platform for Hyderabad citizens to share local issues and community updates through a clean, accessible interface — designed around real neighbourhood problems.',
      tags: ['Civic Tech', 'Web Platform', 'Community', 'Hyderabad'],
      github: null,
      live: null,
    },
    {
      name: 'This Portfolio — Bento + Ballpit',
      color: '#e8e2d5',
      iconKey: 'portfolio',
      desc: 'The site you are looking at: a bento-grid portfolio with an animated Ballpit physics background, liquid ripple effects, golden cursor glow, splash screen, and expanded section views. React + TypeScript + Framer Motion.',
      tags: ['React', 'TypeScript', 'Framer Motion', 'Canvas', 'Tailwind'],
      github: 'https://github.com/Sineha123/sineha-kumari',
      live: 'https://sineha-kumari.vercel.app',
    },
    {
      name: 'MEGAN AI Assistant',
      color: '#c7ccd4',
      iconKey: 'bot',
      desc: 'A JARVIS-style desktop AI assistant built with FastAPI + Python. Supports voice I/O, browser automation (Playwright/Selenium), file management, WhatsApp messaging, system control, and memory-based learning using LLM orchestration.',
      tags: ['FastAPI', 'Python', 'Playwright', 'Selenium', 'LLM', 'Voice I/O'],
      github: 'https://github.com/Sineha123/Megan-assistant-',
      live: null,
    },
    {
      name: 'MindScribe',
      color: '#b8bec7',
      iconKey: 'brain',
      desc: 'An AI-powered learning and knowledge workspace that combines LLMs with a BM25-based RAG pipeline to transform documents into structured notes, personalized insights, and interactive study visuals.',
      tags: ['LLM', 'RAG', 'BM25', 'Node.js', 'React'],
      github: 'https://github.com/Sineha123/MindScribe',
      live: null,
    },
    {
      name: 'AI Vision Proctor',
      color: '#c9a86a',
      iconKey: 'eye',
      desc: 'Browser-first exam proctoring system using Socket.IO, YOLO ONNX, and MediaPipe WebAssembly. Detects gaze deviation, banned objects, and face anomalies in real time with a live admin dashboard.',
      tags: ['YOLO ONNX', 'Socket.IO', 'MediaPipe', 'WebAssembly', 'Real-time'],
      github: 'https://github.com/Sineha123/online-cheat-detection',
      live: null,
    },
    {
      name: 'Green Code — AI Code Optimizer',
      color: '#d8dde3',
      iconKey: 'zap',
      desc: 'Full-stack web app (React + Node.js/Express) that executes code, measures CPU/memory/energy metrics, and uses Gemini/Groq AI to generate optimized versions — with analytics dashboard and execution history.',
      tags: ['React', 'Node.js', 'Express', 'Gemini AI', 'Groq', 'Analytics'],
      github: 'https://github.com/Sineha123/ai-code-optimizer',
      live: null,
    },
    {
      name: 'StudyFlow AI',
      color: '#9aa3ae',
      iconKey: 'book',
      desc: 'An n8n automation workflow that detects incoming assignments via Gmail/Telegram, uses Gemini AI to extract topics and generate study plans and quizzes, stores data in Supabase, and sends reminders to Google Calendar and Telegram.',
      tags: ['n8n', 'Gemini AI', 'Supabase', 'Gmail API', 'Telegram', 'Automation'],
      github: 'https://github.com/Sineha123/StudyFlow-AI-',
      live: null,
    },
    {
      name: 'NVIAM Code — Cloud IDE',
      color: '#e8e2d5',
      iconKey: 'code',
      desc: 'A browser-based cloud IDE built with React (Monaco Editor, WebContainer API) and a Node.js/Express/MongoDB backend. Features real-time Socket.IO collaboration, JWT auth, and Google Gemini AI code assistance.',
      tags: ['Monaco Editor', 'WebContainer', 'Socket.IO', 'JWT', 'MongoDB', 'Gemini AI'],
      github: 'https://github.com/NVIAM37/NVIAM-Code',
      live: null,
    },
    {
      name: 'SOLE. — Premium Sneaker Store',
      color: '#c7ccd4',
      iconKey: 'bag',
      desc: 'A premium e-commerce frontend for a thrift sneaker store based in Karachi. Features GSAP scroll-linked animations, Framer Motion page transitions, Zustand cart/favorites state, interactive 3D product drops via Sketchfab API, and a glassmorphism design system.',
      tags: ['React 18', 'Vite', 'GSAP', 'Framer Motion', 'Zustand', 'Sketchfab API'],
      github: 'https://github.com/Sineha123/sole',
      live: 'https://sole-three.vercel.app/',
    },
    {
      name: 'DES Feistel Cipher Visualizer',
      color: '#b8bec7',
      iconKey: 'lock',
      desc: 'A cinematic educational tool that visualizes the full 16-round Feistel network of DES encryption in-browser — including E-table expansion, XOR merge, S-Box matrix navigation, and P-Box swaps. Fully functional FIPS 46-3 PKCS#7 multi-block engine.',
      tags: ['HTML', 'React (CDN)', 'Babel', 'Cryptography', 'DES', 'FIPS 46-3'],
      github: 'https://github.com/Sineha123/feistel-cipher',
      live: 'https://feistel-cipher.vercel.app/',
    },
    {
      name: 'Gaming Website',
      color: '#c9a86a',
      iconKey: 'game',
      desc: 'A visually immersive gaming-themed website featuring dynamic layouts, animated hero sections, and rich interactive UI elements designed to capture the energy of modern gaming culture.',
      tags: ['HTML', 'CSS', 'JavaScript', 'Animations', 'UI Design'],
      github: 'https://github.com/Sineha123/gaming',
      live: 'https://gaming-coral.vercel.app/',
    },
    {
      name: 'Crypto Atlas App',
      color: '#d8dde3',
      iconKey: 'bitcoin',
      desc: 'A multi-page cryptocurrency tracking web app using the CoinGecko API. Supports real-time price bars, historical charts via Chart.js, portfolio tracker, favorites, alert targets, a crypto converter, and multiple visual themes.',
      tags: ['HTML5', 'CSS3', 'Vanilla JS', 'CoinGecko API', 'Chart.js', 'LocalStorage'],
      github: 'https://github.com/Sineha123/crypto-atlas-app',
      live: 'https://crypto-atlas-app.vercel.app/',
    },
    {
      name: 'VolBank — Volunteer Management',
      color: '#9aa3ae',
      iconKey: 'users',
      desc: 'A web platform to manage volunteers, track participation, and organize community events. Built to simplify the coordination of volunteer activities for organizations and event managers.',
      tags: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
      github: 'https://github.com/Sineha123/volbank',
      live: null,
    },
    {
      name: 'Appointment Booking System',
      color: '#e8e2d5',
      iconKey: 'calendar',
      desc: 'A full-stack appointment booking system with a React frontend and a Node.js/Express backend. Allows users to browse available time slots, book appointments, and manage their schedules.',
      tags: ['React', 'Node.js', 'Express', 'REST API', 'Full-Stack'],
      github: 'https://github.com/Sineha123/appointment-frontend',
      live: null,
    },
    {
      name: 'OpenCV Computer Vision Collection',
      color: '#c7ccd4',
      iconKey: 'video',
      desc: 'A collection of Computer Vision projects built with Python and OpenCV — including Face Mask Detection, Hand Finger Detection, Write-in-Air gesture control, and Blue Color Detection from live video using HSV colorspace.',
      tags: ['Python', 'OpenCV', 'Computer Vision', 'Face Detection', 'Gesture Control'],
      github: 'https://github.com/Sineha123/opencv',
      live: null,
    },
  ];

  return (
    <div className="space-y-6">
      <GlassCard slide={6}>
        <p className="text-white/55 text-base md:text-lg leading-relaxed">
          A portfolio built across AI assistants, full-stack applications, computer vision, cryptography, e-commerce, and automation — each project driven by real-world problems and shipped with production-quality code.
        </p>
      </GlassCard>
      <a
        href="https://github.com/Sineha123?tab=repositories"
        target="_blank"
        rel="noopener noreferrer"
        className="sk-glass sk-glass-auto sk-project-card group flex items-center gap-4 rounded-3xl p-6 md:p-7"
      >
        <div className="sk-project-icon flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#c9a86a]/40 bg-[#c9a86a]/15">
          <FaGithub size={22} className="text-[#e8e2d5]" />
        </div>
        <div className="flex-1">
          <h3 className="text-base font-semibold text-white md:text-lg">More on GitHub</h3>
          <p className="mt-0.5 text-sm leading-relaxed text-white/50">
            Browse all my repositories — AI tools, full-stack apps, automation workflows and experiments.
          </p>
        </div>
        <ExternalLink size={18} className="shrink-0 text-[#c9a86a] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
      </a>
      {projects.map((proj, projIndex) => {
        const Icon = PROJECT_ICON_MAP[proj.iconKey];
        return (
          <motion.div
            key={proj.name}
            {...slideProps(projIndex)}
            style={{ transformPerspective: 1200, borderLeft: `3px solid ${proj.color}50` }}
            className="sk-glass sk-project-card rounded-3xl p-6 md:p-8"
          >
            <div className="flex items-start gap-4 mb-3">
              <div
                className="sk-project-icon w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5"
                style={{ backgroundColor: `${proj.color}18`, border: `1px solid ${proj.color}30` }}
              >
                <Icon size={18} style={{ color: proj.color }} />
              </div>
              <div className="flex-1">
                <h3 className="text-base md:text-lg font-semibold" style={{ color: proj.color }}>{proj.name}</h3>
                <p className="text-white/50 text-sm leading-relaxed mt-1">{proj.desc}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 mt-4 pl-0 md:pl-14">
              {proj.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-full text-xs border font-mono"
                  style={{ borderColor: `${proj.color}30`, backgroundColor: `${proj.color}10`, color: `${proj.color}cc` }}
                >
                  {tag}
                </span>
              ))}
            </div>
            {(proj.github || proj.live) && (
              <div className="flex gap-3 mt-4 pl-0 md:pl-14">
                {proj.github && (
                  <a
                    href={proj.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sk-btn-glow flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-white/55 hover:text-white/90 text-xs font-mono"
                  >
                    <FaGithub size={12} />
                    GitHub
                  </a>
                )}
                {proj.live && (
                  <a
                    href={proj.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sk-btn-glow flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-xs font-mono hover:opacity-90"
                    style={{ borderColor: `${proj.color}40`, backgroundColor: `${proj.color}15`, color: proj.color }}
                  >
                    <ExternalLink size={12} />
                    Live Demo
                  </a>
                )}
              </div>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}

/* ════════════════════════════════════════════
   CONTACT
════════════════════════════════════════════ */
function ContactContent() {
  return (
    <div className="space-y-6">
      <GlassCard slide={7}>
        <p className="text-white/55 text-base md:text-lg leading-relaxed">
          Have a project in mind? Looking for a full-stack developer with AI expertise?
          Let's connect — I'm always open to exciting opportunities and collaborations.
        </p>
      </GlassCard>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          {
            label: 'Email',
            value: 'sneharani817@gmail.com',
            href: 'mailto:sneharani817@gmail.com',
            Icon: Mail,
            color: '#b8bec7',
          },
          {
            label: 'Phone',
            value: '+92 333 1368255',
            href: 'tel:+923331368255',
            Icon: Phone,
            color: '#c9a86a',
          },
          {
            label: 'LinkedIn',
            value: 'Sineha Kumari',
            href: 'https://www.linkedin.com/in/sineha-kumari-050a63265/',
            Icon: FaLinkedin,
            color: '#d8dde3',
          },
          {
            label: 'GitHub',
            value: 'github.com/Sineha123',
            href: 'https://github.com/Sineha123',
            Icon: FaGithub,
            color: '#9aa3ae',
          },
        ].map((contact, contactIndex) => (
          <motion.a
            key={contact.label}
            {...slideProps(contactIndex + 1)}
            href={contact.href}
            target="_blank"
            rel="noopener noreferrer"
            className="sk-glass sk-btn-glow flex items-center gap-4 p-5 rounded-3xl group"
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
              style={{ backgroundColor: `${contact.color}18`, border: `1px solid ${contact.color}35` }}
            >
              <contact.Icon size={18} style={{ color: contact.color }} />
            </div>
            <div>
              <div className="text-white/35 text-xs font-mono uppercase tracking-widest">{contact.label}</div>
              <div className="text-white/80 text-sm font-medium group-hover:text-white transition-colors">{contact.value}</div>
            </div>
          </motion.a>
        ))}
      </div>

      <GlassCard slide={8}>
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="flex items-center gap-2.5">
            <FaGithub size={19} className="text-[#c9a86a]" />
            <h3 className="text-base font-semibold text-white md:text-lg">Explore My GitHub</h3>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-white/50">
            All project code, experiments and this portfolio's source live on GitHub.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href="https://github.com/Sineha123?tab=repositories" target="_blank" rel="noopener noreferrer" className="sk-btn-glow rounded-full border border-[#c9a86a]/60 bg-[#c9a86a]/12 px-5 py-2 text-sm font-medium text-[#e8e2d5]">
              All Repositories
            </a>
            <a href="https://github.com/Sineha123/sineha-kumari" target="_blank" rel="noopener noreferrer" className="sk-btn-glow rounded-full border border-white/15 bg-white/5 px-5 py-2 text-sm font-medium text-white/80">
              Portfolio Repo
            </a>
            <a href="https://github.com/Sineha123" target="_blank" rel="noopener noreferrer" className="sk-btn-glow rounded-full border border-white/15 bg-white/5 px-5 py-2 text-sm font-medium text-white/80">
              GitHub Profile
            </a>
          </div>
        </div>
      </GlassCard>

      <GlassCard slide={9}>
        <div className="text-center">
          <div className="flex justify-center mb-3">
            <MapPin size={18} className="text-white/40" />
          </div>
          <div className="text-white/40 text-sm mb-1">Location</div>
          <div className="text-white/80 text-lg font-medium">Hyderabad, Sindh, Pakistan</div>
          <div className="text-white/35 text-sm mt-1">Remote-friendly · Open to Remote Roles</div>
        </div>
      </GlassCard>
    </div>
  );
}

/* ════════════════════════════════════════════
   CONTENT MAP
════════════════════════════════════════════ */
const SECTION_CONTENT: Record<string, React.ReactNode> = {
  profile: <ProfileContent />,
  stack: <StackContent />,
  info: <InfoContent />,
  experience: <ExperienceContent />,
  projects: <ProjectsContent />,
  contact: <ContactContent />,
};

/* ════════════════════════════════════════════
   APP ROOT
════════════════════════════════════════════ */
function App() {
  const [expandedSection, setExpandedSection] = useState<SectionMeta | null>(null)
  const [expandedRect, setExpandedRect] = useState<DOMRect | null>(null)
  const [showOverlay, setShowOverlay] = useState(false)
  const [backgroundAlive, setBackgroundAlive] = useState(true)
  const scrollPosRef = useRef(0)

  const handleBoxClick = useCallback((section: SectionMeta, rect: DOMRect) => {
    scrollPosRef.current = window.scrollY

    const sectionWithContent: SectionMeta = {
      ...section,
      children: SECTION_CONTENT[section.id] ?? (
        <div className="space-y-8">
          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 md:p-12">
            <h3 className="text-2xl md:text-3xl font-medium text-white/90 mb-6">{section.label}</h3>
            <p className="text-white/60 text-lg leading-relaxed">Content coming soon.</p>
          </div>
        </div>
      ),
    }

    setExpandedSection(sectionWithContent)
    setExpandedRect(rect)
    setShowOverlay(true)
  }, [])

  const handleExpandComplete = useCallback(() => {
    setBackgroundAlive(false)
  }, [])

  const handleClose = useCallback(() => {
    setBackgroundAlive(true)
    setTimeout(() => {
      window.scrollTo(0, scrollPosRef.current)
    }, 50)
  }, [])

  const handleCloseComplete = useCallback(() => {
    setShowOverlay(false)
    setExpandedSection(null)
    setExpandedRect(null)
  }, [])

  return (
    <LayoutGroup>
      <SplashScreen />
      <CursorGlow />
      <LiquidBackground />
      {backgroundAlive && (
        <div className="fixed inset-0 z-[-1] pointer-events-none w-screen h-screen">
          <LightPillar
            topColor="#2f353d"
            bottomColor="#c9a86a"
            intensity={0.4}
            rotationSpeed={0.4}
            glowAmount={0.002}
            pillarWidth={6.9}
            pillarHeight={0.7}
            noiseIntensity={0.3}
            pillarRotation={64}
            interactive={false}
            mixBlendMode="screen"
            quality="low"
          />
        </div>
      )}

      {backgroundAlive && (
        <div className="relative z-10">
          <LenisProvider>
            <BentoLayout onBoxClick={handleBoxClick} />
          </LenisProvider>
        </div>
      )}

      {showOverlay && expandedSection && expandedRect && (
        <ExpandedView
          section={expandedSection}
          originRect={expandedRect}
          borderRadius={44}
          onClose={handleClose}
          onExpandComplete={handleExpandComplete}
          onCloseComplete={handleCloseComplete}
        />
      )}
    </LayoutGroup>
  )
}

export default App
