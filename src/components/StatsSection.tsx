import { useState, useEffect, useRef } from 'react';
import { Plane, Globe, Mountain, Users } from 'lucide-react';
import { motion } from 'framer-motion';

interface StatItemProps {
  icon: React.ElementType;
  value: number;
  suffix: string;
  label: string;
  isVisible: boolean;
}

const StatItem = ({ icon: Icon, value, suffix, label, isVisible }: StatItemProps) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    const duration = 2000;
    const steps = 60;
    const stepValue = value / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += stepValue;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [isVisible, value]);

  return (
    <div className="text-center p-6 bg-card rounded-2xl shadow-soft hover:shadow-card transition-shadow duration-300">
      <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 text-accent rounded-full mb-4">
        <Icon className="w-8 h-8" />
      </div>
      <div className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-2">
        {count}{suffix}
      </div>
      <div className="text-muted-foreground font-medium uppercase tracking-wide text-sm">
        {label}
      </div>
    </div>
  );
};

const StatsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const stats = [
    { icon: Plane, value: 150, suffix: '+', label: 'Trips and Tours' },
    { icon: Globe, value: 10, suffix: '+', label: 'Countries' },
    { icon: Mountain, value: 200, suffix: '+', label: 'Outdoor Activities' },
    { icon: Users, value: 5, suffix: 'K+', label: 'Happy Clients' },
  ];

  return (
    <section ref={sectionRef} className="section-padding bg-primary text-primary-foreground relative overflow-hidden">
      {/* Parallax Background Decorations */}
      <motion.div
        className="absolute top-0 left-0 w-96 h-96 rounded-full bg-accent/10 blur-3xl pointer-events-none"
        style={{ transform: `translateY(${scrollY * 0.1}px)` }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ duration: 1 }}
      />
      <motion.div
        className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-primary-foreground/5 blur-3xl pointer-events-none"
        style={{ transform: `translateY(${scrollY * -0.08}px)` }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ duration: 1, delay: 0.2 }}
      />

      <div className="container-wide relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <StatItem
              key={index}
              icon={stat.icon}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              isVisible={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
