import { motion } from 'framer-motion';
import { useState } from 'react';
import { FiDatabase, FiServer, FiGlobe, FiShield, FiLayers } from 'react-icons/fi';

const NODES = [
  { id: 'client', icon: FiGlobe, label: 'Web Client', top: '15%', left: '15%', color: '#38BDF8', delay: 0 },
  { id: 'auth', icon: FiShield, label: 'OAuth 2.0', top: '20%', left: '85%', color: '#FF9FFC', delay: 0.3 },
  { id: 'database', icon: FiDatabase, label: 'PostgreSQL', top: '85%', left: '20%', color: '#68A063', delay: 0.7 },
  { id: 'cache', icon: FiLayers, label: 'Redis Cache', top: '80%', left: '80%', color: '#F59E0B', delay: 1.1 },
];

export default function InteractiveArchitecture() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <div className="relative w-full h-full min-h-[200px] flex-1 rounded-2xl overflow-hidden flex items-center justify-center border border-white/[0.06] bg-black/20 backdrop-blur-sm z-10" style={{ boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)' }}>
      {/* Geometric background grid lines inside the block */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{ 
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
          maskImage: 'radial-gradient(ellipse at center, black 10%, transparent 70%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 10%, transparent 70%)'
        }} 
      />

      {/* SVG Connections & Data Packets */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
        {NODES.map((node) => {
          const x1 = parseFloat(node.left);
          const y1 = parseFloat(node.top);
          return (
            <g key={`connection-${node.id}`}>
              <motion.path
                d={`M 50 50 L ${x1} ${y1}`}
                stroke={node.color}
                strokeWidth="0.3"
                strokeOpacity="0.4"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.5, delay: node.delay, ease: 'easeInOut' }}
              />
              <motion.circle r="1" fill={node.color} filter={`drop-shadow(0 0 3px ${node.color})`}>
                <animateMotion
                  dur="3s"
                  repeatCount="indefinite"
                  path={`M ${x1} ${y1} L 50 50`}
                  begin={`${node.delay}s`}
                />
              </motion.circle>
              {/* Reverse packet for two-way comms */}
              <motion.circle r="0.6" fill="#ffffff" opacity="0.8">
                <animateMotion
                  dur="4s"
                  repeatCount="indefinite"
                  path={`M 50 50 L ${x1} ${y1}`}
                  begin={`${node.delay + 1.5}s`}
                />
              </motion.circle>
            </g>
          );
        })}
      </svg>

      {/* Orbiting Satellite Nodes */}
      {NODES.map((node) => (
        <motion.div
          key={node.id}
          className="absolute flex flex-col items-center justify-center z-10"
          style={{ top: node.top, left: node.left, x: '-50%', y: '-50%' }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1, y: ['-50%', '-60%', '-50%'] }}
          transition={{
            opacity: { duration: 0.5, delay: node.delay },
            scale: { type: 'spring', delay: node.delay },
            y: { duration: 4, repeat: Infinity, delay: node.delay, ease: 'easeInOut' }
          }}
          onMouseEnter={() => setHovered(node.id)}
          onMouseLeave={() => setHovered(null)}
        >
          <div 
            className="group relative w-8 md:w-10 h-8 md:h-10 rounded-full flex items-center justify-center border border-white/10 bg-black/60 backdrop-blur-md cursor-pointer transition-all duration-300 shadow-xl"
            style={{ 
              boxShadow: hovered === node.id ? `0 0 25px ${node.color}80, inset 0 0 10px ${node.color}40` : `0 0 10px ${node.color}30`,
              borderColor: hovered === node.id ? `${node.color}80` : 'rgba(255,255,255,0.1)'
            }}
          >
            <node.icon className="w-3 h-3 md:w-4 md:h-4 transition-transform duration-300 group-hover:scale-110" style={{ color: node.color }} />
            
            {/* Tooltip */}
            {hovered === node.id && (
              <motion.div 
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute -bottom-8 whitespace-nowrap text-[9px] md:text-[10px] font-mono px-2 py-1 rounded bg-black/90 border border-white/10 text-white/90 z-50 tracking-wider shadow-xl"
              >
                {node.label}
              </motion.div>
            )}
          </div>
        </motion.div>
      ))}

      {/* Central API Gateway Node */}
      <motion.div 
        className="relative z-20 flex flex-col items-center justify-center cursor-pointer group"
        onMouseEnter={() => setHovered('server')}
        onMouseLeave={() => setHovered(null)}
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
      >
        <div 
          className="w-14 md:w-16 h-14 md:h-16 rounded-full flex items-center justify-center border border-purple-500/40 bg-purple-900/50 backdrop-blur-xl transition-all duration-300" 
          style={{ 
            boxShadow: hovered === 'server' ? '0 0 40px rgba(139, 92, 246, 0.6), inset 0 0 20px rgba(139, 92, 246, 0.5)' : '0 0 30px rgba(139, 92, 246, 0.3), inset 0 0 15px rgba(139, 92, 246, 0.4)' 
          }}
        >
          <FiServer className="w-6 md:w-7 h-6 md:h-7 text-purple-300 transition-transform duration-300 group-hover:scale-110" />
          
          {/* Animated Pulsing Rings */}
          <motion.div className="absolute inset-0 rounded-full border border-purple-400/40 pointer-events-none"
            initial={{ scale: 1, opacity: 1 }}
            animate={{ scale: 2, opacity: 0 }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeOut' }}
          />
          <motion.div className="absolute inset-0 rounded-full border border-[var(--color-pink-500)]/30 pointer-events-none"
            initial={{ scale: 1, opacity: 1 }}
            animate={{ scale: 2.2, opacity: 0 }}
            transition={{ duration: 2.5, repeat: Infinity, delay: 0.8, ease: 'easeOut' }}
          />
        </div>
        
        {/* Gateway Label */}
        <div className="absolute -bottom-7 whitespace-nowrap text-[9px] md:text-[10px] font-mono text-purple-200/90 uppercase tracking-[0.2em] bg-black/60 px-2.5 py-1 rounded-full backdrop-blur-md border border-purple-500/30 shadow-lg">
          API Gateway
        </div>
      </motion.div>
    </div>
  );
}
