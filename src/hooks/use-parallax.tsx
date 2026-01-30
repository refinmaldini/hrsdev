import { useState, useEffect, useRef, RefObject } from 'react';

interface UseParallaxOptions {
  speed?: number;
  direction?: 'up' | 'down';
  disabled?: boolean;
}

interface ParallaxResult {
  ref: RefObject<HTMLDivElement>;
  offset: number;
  style: React.CSSProperties;
}

export const useParallax = ({
  speed = 0.3,
  direction = 'up',
  disabled = false,
}: UseParallaxOptions = {}): ParallaxResult => {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    if (disabled) return;

    const handleScroll = () => {
      if (!ref.current) return;

      const rect = ref.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Calculate how far the element is from center of viewport
      const elementCenter = rect.top + rect.height / 2;
      const viewportCenter = windowHeight / 2;
      const distanceFromCenter = elementCenter - viewportCenter;
      
      // Apply parallax effect based on distance from center
      const parallaxOffset = distanceFromCenter * speed * (direction === 'up' ? -1 : 1);
      
      setOffset(parallaxOffset);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial calculation

    return () => window.removeEventListener('scroll', handleScroll);
  }, [speed, direction, disabled]);

  const style: React.CSSProperties = {
    transform: `translateY(${offset}px)`,
    willChange: 'transform',
  };

  return { ref, offset, style };
};

// Hook for background parallax with scale effect
export const useBackgroundParallax = (speed = 0.15) => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return {
    backgroundStyle: {
      transform: `translateY(${scrollY * speed}px)`,
      willChange: 'transform',
    },
    scrollY,
  };
};
