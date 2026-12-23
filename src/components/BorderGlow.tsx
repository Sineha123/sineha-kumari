import type { CSSProperties, ReactNode } from 'react';

export interface BorderGlowProps {
  children?: ReactNode;
  className?: string;
  edgeSensitivity?: number;
  glowColor?: string;
  backgroundColor?: string;
  borderRadius?: number;
  glowRadius?: number;
  glowIntensity?: number;
  coneSpread?: number;
  animated?: boolean;
  colors?: string[];
}

/**
 * BorderGlow — pure CSS/div replacement for the old pointer-tracking
 * glow component (which ran pointer listeners + per-frame style writes
 * on every bento box). Same props API; the tracking-only props
 * (edgeSensitivity, glowRadius, glowIntensity, coneSpread, animated,
 * glowColor) are accepted and ignored. The premium look is kept with a
 * static gold/grey gradient border, inner highlight and a CSS-only
 * hover shadow (see .sk-border-glow in index.css). Zero JS per frame.
 */
export default function BorderGlow({
  children,
  className = '',
  backgroundColor = '#0e1013',
  borderRadius = 32,
  colors = ['#3a4048', '#c9a86a', '#e8e2d5'],
}: BorderGlowProps) {
  const [a = '#3a4048', b = '#c9a86a', c = '#e8e2d5'] = colors;
  const style = {
    borderRadius: `${borderRadius}px`,
    backgroundColor,
    '--sk-glow-a': a,
    '--sk-glow-b': b,
    '--sk-glow-c': c,
  } as CSSProperties;

  return (
    <div className={`sk-border-glow ${className}`} style={style}>
      {children}
    </div>
  );
}
