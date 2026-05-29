declare module './components/RippleGrid' {
  import { ComponentType } from 'react';
  interface RippleGridProps {
    enableRainbow?: boolean;
    gridColor?: string;
    rippleIntensity?: number;
    gridSize?: number;
    gridThickness?: number;
    fadeDistance?: number;
    vignetteStrength?: number;
    glowIntensity?: number;
    opacity?: number;
    gridRotation?: number;
    mouseInteraction?: boolean;
    mouseInteractionRadius?: number;
  }
  const RippleGrid: ComponentType<RippleGridProps>;
  export default RippleGrid;
}

declare module './components/Carousel' {
  import { ComponentType, ReactNode } from 'react';
  interface CarouselItem {
    title: string;
    description: string;
    id: number;
    icon: ReactNode;
  }
  interface CarouselProps {
    items?: CarouselItem[];
    baseWidth?: number;
    autoplay?: boolean;
    autoplayDelay?: number;
    pauseOnHover?: boolean;
    loop?: boolean;
    round?: boolean;
  }
  const Carousel: ComponentType<CarouselProps>;
  export default Carousel;
}
