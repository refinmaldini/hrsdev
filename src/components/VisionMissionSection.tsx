import { useEffect, useState } from 'react';
import { Target, Compass, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
const missions = [
  'Mendorong potensi individu melalui pelatihan inovatif untuk menciptakan SDM yang kompeten.',
  'Menyediakan layanan haji dan umroh berkualitas, fokus pada kenyamanan jamaah.',
  'Program pengembangan diri bagi remaja dan dewasa untuk keterampilan dan karakter positif.',
  'Meningkatkan kualitas SDM untuk mendukung kemajuan dan daya saing Indonesia.',
  'Membangun komunitas saling mendukung dan berbagi pengetahuan untuk pertumbuhan bersama.',
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const missionVariants = {
  hidden: { opacity: 0, x: 30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.4,
    },
  },
};

const VisionMissionSection = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="vision" className="section-padding bg-primary text-primary-foreground relative overflow-hidden">
      {/* Background Pattern with Parallax */}
      <motion.div 
        className="absolute inset-0 opacity-5"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.05 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        style={{
          transform: `translateY(${scrollY * 0.1}px)`,
          willChange: 'transform',
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 50%, hsl(var(--gold)) 0%, transparent 40%),
                             radial-gradient(circle at 80% 50%, hsl(var(--gold)) 0%, transparent 40%)`,
          }}
        />
      </motion.div>

      {/* Floating Parallax Decorations */}
      <motion.div
        className="absolute top-10 left-10 w-48 h-48 rounded-full bg-accent/10 blur-3xl pointer-events-none"
        style={{
          transform: `translateY(${scrollY * 0.08}px)`,
        }}
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      />
      <motion.div
        className="absolute bottom-10 right-10 w-64 h-64 rounded-full bg-primary-foreground/5 blur-3xl pointer-events-none"
        style={{
          transform: `translateY(${scrollY * -0.05}px)`,
        }}
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.2 }}
      />

      <div className="container-wide relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Vision */}
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
          >
            <motion.div 
              className="inline-flex items-center gap-2 px-4 py-1.5 bg-accent/20 text-accent rounded-full text-sm font-semibold"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            >
              <Target className="w-4 h-4" />
              Vision
            </motion.div>

            <motion.h2 
              className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Our <span className="text-accent">Vision</span>
            </motion.h2>

            <motion.div 
              className="bg-primary-foreground/5 backdrop-blur-sm rounded-2xl p-8 border border-primary-foreground/10"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              whileHover={{ scale: 1.02 }}
            >
              <p className="text-lg md:text-xl leading-relaxed text-primary-foreground/90">
                Mewujudkan masyarakat Indonesia yang berdaya dan berkompeten melalui pengembangan SDM inovatif, pelayanan haji dan umroh berkualitas, serta program yang memberdayakan remaja dan dewasa, demi kemajuan dan keberlanjutan bangsa.
              </p>
            </motion.div>
          </motion.div>

          {/* Mission */}
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <motion.div 
              className="inline-flex items-center gap-2 px-4 py-1.5 bg-accent/20 text-accent rounded-full text-sm font-semibold"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            >
              <Compass className="w-4 h-4" />
              Mission
            </motion.div>

            <motion.h2 
              className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Our <span className="text-accent">Mission</span>
            </motion.h2>

            <motion.div 
              className="space-y-4"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {missions.map((mission, index) => (
                <motion.div
                  key={index}
                  className="flex gap-4 p-4 bg-primary-foreground/5 backdrop-blur-sm rounded-xl border border-primary-foreground/10"
                  variants={missionVariants}
                  whileHover={{ 
                    backgroundColor: 'rgba(255,255,255,0.1)',
                    x: 8 
                  }}
                  transition={{ duration: 0.2 }}
                >
                  <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" />
                  <p className="text-primary-foreground/90 leading-relaxed">{mission}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default VisionMissionSection;