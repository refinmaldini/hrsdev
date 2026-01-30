import { useEffect, useState, ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface ParallaxBackgroundProps {
  children: ReactNode;
  className?: string;
  speed?: number;
  bgClassName?: string;
  overlayClassName?: string;
  decorations?: boolean;
}

const ParallaxBackground = ({
  children,
  className,
  speed = 0.15,
  bgClassName,
  overlayClassName,
  decorations = true,
}: ParallaxBackgroundProps) => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={cn('relative overflow-hidden', className)}>
      {/* Parallax Background Layer */}
      <div
        className={cn(
          'absolute inset-0 -z-10',
          bgClassName
        )}
        style={{
          transform: `translateY(${scrollY * speed}px)`,
          willChange: 'transform',
        }}
      />

      {/* Decorative Parallax Elements */}
      {decorations && (
        <>
          <motion.div
            className="absolute top-20 left-[10%] w-64 h-64 rounded-full bg-accent/5 blur-3xl -z-5 pointer-events-none"
            style={{
              transform: `translateY(${scrollY * speed * 0.5}px)`,
            }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          />
          <motion.div
            className="absolute bottom-20 right-[10%] w-80 h-80 rounded-full bg-primary/5 blur-3xl -z-5 pointer-events-none"
            style={{
              transform: `translateY(${scrollY * speed * -0.3}px)`,
            }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
          />
        </>
      )}

      {/* Optional Overlay */}
      {overlayClassName && (
        <div className={cn('absolute inset-0 -z-5', overlayClassName)} />
      )}

      {/* Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
};

export { ParallaxBackground };
