
import type { ReactNode } from 'react';
import BorderGlow from './BorderGlow';
import { ParticleCard } from './MagicBento';

interface MagicGlowCardProps {
  children?: ReactNode;
  className?: string;
  enableStars?: boolean;
  enableTilt?: boolean;
  enableMagnetism?: boolean;
  clickEffect?: boolean;
  particleCount?: number;
  glowColor?: string; // RGB format for stars/ripple, e.g. "139, 92, 246"
  [key: string]: any; // Allows spreading BorderGlow props
}

export default function MagicGlowCard({
  children,
  className = '',
  enableStars = true,
  enableTilt = false,
  enableMagnetism = true,
  clickEffect = true,
  particleCount = 12,
  // Match the primary violet/indigo of the brand: #8b5cf6 -> 139, 92, 246
  glowColor = '139, 92, 246', 
  ...borderGlowProps
}: MagicGlowCardProps) {

  // We add 'card' class so GlobalSpotlight tracks it. 
  // It gives us the floating spotlight aura across the cards.
  return (
    <BorderGlow className={`${className} card transition-all duration-300`} {...borderGlowProps}>
       <ParticleCard 
         className="w-full h-full"
         enableTilt={enableTilt}
         enableMagnetism={enableMagnetism}
         clickEffect={clickEffect}
         particleCount={enableStars ? particleCount : 0}
         glowColor={glowColor}
       >
          {children}
       </ParticleCard>
    </BorderGlow>
  );
}
