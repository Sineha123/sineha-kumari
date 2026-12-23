import { useState } from 'react';

interface ProcessFlowProps {
  borderRadius: number;
}

const stages = [
  {
    number: '01',
    title: 'Design',
    subtitle: 'Strategy & Vision',
    description: 'User research, wireframes, and pixel-perfect design systems. Every journey mapped before a single line of code.',
    tags: ['Figma', 'UX Research', 'Systems'],
    color: '#c9a86a',
    gradient: 'linear-gradient(135deg, #c9a86a, #8a6d3f)',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 20h9" /><path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Develop',
    subtitle: 'Architecture & Code',
    description: 'Typed, tested, and built to scale. Clean abstractions and zero tech debt — engineered for longevity.',
    tags: ['React', 'TypeScript', 'APIs'],
    color: '#e8e2d5',
    gradient: 'linear-gradient(135deg, #e8e2d5, #6b7280)',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Ship',
    subtitle: 'Deploy & Iterate',
    description: 'Automated pipelines, real-user monitoring, and zero-downtime releases. Ship fast, iterate with data.',
    tags: ['CI/CD', 'Testing', 'Analytics'],
    color: '#d8dde3',
    gradient: 'linear-gradient(135deg, #d8dde3, #a8a29a)',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
  },
];

/* Connector between cards — glowing line + traveling orb + chevron */
function Connector() {
  return (
    <div className="flex flex-col items-center py-0.5" style={{ minHeight: '1rem' }}>
      {/* Glowing line segment */}
      <div className="relative w-[3px] flex-1 min-h-[0.5rem] rounded-full overflow-hidden">
        {/* Base glow */}
        <div className="absolute inset-0 rounded-full" style={{ background: 'linear-gradient(180deg, #c9a86a44, #e8e2d533, #d8dde344)' }} />
        {/* Bright center */}
        <div className="absolute inset-0 rounded-full" style={{ background: 'linear-gradient(180deg, #c9a86a, #d8dde3)', opacity: 0.5 }} />
        {/* Traveling orb */}
        <div className="absolute w-full rounded-full overflow-hidden" style={{ inset: 0 }}>
          <div
            className="absolute w-full rounded-full"
            style={{
              height: '50%',
              background: 'linear-gradient(180deg, transparent 0%, #fff 40%, #fff 60%, transparent 100%)',
              opacity: 0.6,
              animation: 'flowPulse 2s ease-in-out infinite',
            }}
          />
        </div>
        {/* Outer glow aura */}
        <div
          className="absolute rounded-full pointer-events-none"
          style={{
            inset: '-6px -8px',
            background: 'linear-gradient(180deg, rgba(201,168,106,0.3), rgba(154,163,174,0.2), rgba(216,221,227,0.3))',
            filter: 'blur(6px)',
          }}
        />
      </div>
      {/* Chevron arrow */}
      <svg width="14" height="10" viewBox="0 0 14 10" fill="none" className="mt-0.5 flex-shrink-0">
        <path d="M2 2l5 5 5-5" stroke="url(#connGrad)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <defs><linearGradient id="connGrad" x1="0" y1="0" x2="14" y2="0"><stop offset="0%" stopColor="#c9a86a" /><stop offset="100%" stopColor="#d8dde3" /></linearGradient></defs>
      </svg>
    </div>
  );
}

export default function ProcessFlow({ borderRadius }: ProcessFlowProps) {
  const [hovered, setHovered] = useState<number | null>(null);
  const cardRadius = Math.min(borderRadius, 18);

  return (
    <div className="relative flex flex-col h-full p-4 md:p-6 justify-center">
      <div className="flex flex-col items-stretch">
        {stages.map((stage, i) => {
          const active = hovered === i;
          return (
            <div key={stage.number}>
              {/* Card */}
              <div
                className="relative overflow-hidden transition-all duration-300 cursor-default"
                style={{
                  borderRadius: `${cardRadius}px`,
                  transform: active ? 'translateY(-2px) scale(1.01)' : 'translateY(0) scale(1)',
                }}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                onTouchStart={() => setHovered(i)}
                onTouchEnd={() => setHovered(null)}
              >
                {/* Gradient top accent */}
                <div
                  className="absolute top-0 left-0 right-0 h-[2px] rounded-t-[inherit] transition-opacity duration-300"
                  style={{ background: stage.gradient, opacity: active ? 1 : 0.15 }}
                />

                {/* Glass background */}
                <div
                  className="absolute inset-0 rounded-[inherit] backdrop-blur-2xl transition-all duration-300"
                  style={{ backgroundColor: active ? 'rgba(14,16,19,0.8)' : 'rgba(14,16,19,0.6)' }}
                />

                {/* Inner glow */}
                <div
                  className="absolute inset-0 rounded-[inherit] transition-opacity duration-500"
                  style={{ background: `radial-gradient(ellipse at top, ${stage.color}15, transparent 60%)`, opacity: active ? 1 : 0 }}
                />

                {/* Border */}
                <div
                  className="absolute inset-0 rounded-[inherit] border transition-all duration-300"
                  style={{
                    borderColor: active ? `${stage.color}45` : 'rgba(255,255,255,0.07)',
                    boxShadow: active ? `0 8px 32px -8px ${stage.color}25, 0 0 0 1px ${stage.color}10` : 'none',
                  }}
                />

                {/* Content */}
                <div className="relative z-10 p-4 md:p-5">
                  <div className="flex items-center gap-2.5 mb-2">
                    <div
                      className="flex items-center justify-center w-8 h-8 rounded-xl transition-all duration-300 flex-shrink-0"
                      style={{
                        background: active ? stage.gradient : 'rgba(255,255,255,0.06)',
                        color: active ? '#fff' : 'rgba(255,255,255,0.35)',
                        boxShadow: active ? `0 4px 12px -2px ${stage.color}40` : 'none',
                      }}
                    >
                      {stage.icon}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-[14px] md:text-[15px] font-bold tracking-tight transition-colors duration-300 leading-snug" style={{ color: active ? '#fff' : 'rgba(255,255,255,0.75)' }}>{stage.title}</div>
                      <div className="text-[10px] md:text-[11px] font-mono tracking-wide leading-none transition-colors duration-300" style={{ color: active ? `${stage.color}99` : 'rgba(255,255,255,0.18)' }}>{stage.subtitle}</div>
                    </div>
                    <span className="text-[18px] md:text-[20px] font-black tabular-nums transition-colors duration-300 flex-shrink-0" style={{ color: active ? `${stage.color}40` : 'rgba(255,255,255,0.04)' }}>{stage.number}</span>
                  </div>
                  <p className="text-[12px] md:text-[13px] leading-[1.6] mb-2.5 transition-colors duration-300" style={{ color: active ? 'rgba(255,255,255,0.55)' : 'rgba(255,255,255,0.25)' }}>{stage.description}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {stage.tags.map((tag) => (
                      <span key={tag} className="text-[9px] md:text-[10px] font-mono tracking-wider uppercase px-2.5 py-[3px] rounded-full transition-all duration-300 border" style={{ color: active ? stage.color : 'rgba(255,255,255,0.2)', borderColor: active ? `${stage.color}35` : 'rgba(255,255,255,0.06)', backgroundColor: active ? `${stage.color}12` : 'rgba(255,255,255,0.02)' }}>{tag}</span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Connector between cards (not after last) */}
              {i < stages.length - 1 && <Connector />}
            </div>
          );
        })}
      </div>

      <style>{`
        @keyframes flowPulse {
          0% { top: -60%; }
          100% { top: 110%; }
        }
      `}</style>
    </div>
  );
}
