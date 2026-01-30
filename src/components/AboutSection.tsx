import { CheckCircle, Users, Award, Globe } from 'lucide-react';
import { motion } from 'framer-motion';
import { ImageWithSkeleton } from './ui/image-skeleton';

const AboutSection = () => {
  const features = [
    { icon: Users, text: 'Expert Training Team' },
    { icon: Award, text: 'Certified Programs' },
    { icon: Globe, text: 'Nationwide Coverage' },
    { icon: CheckCircle, text: 'Proven Results' },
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

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <section id="about" className="section-padding bg-background">
      <div className="container-wide">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Side */}
          <motion.div 
            className="relative"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
          >
            <motion.div 
              className="relative z-10 rounded-2xl overflow-hidden shadow-card"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <ImageWithSkeleton
                src="https://hrsdevelopment.com/wp-content/uploads/2025/02/IMG_1131-768x811.jpeg"
                alt="HRS Development Team"
                className="w-full h-auto"
                skeletonClassName="min-h-[400px]"
              />
            </motion.div>
            {/* Decorative element */}
            <motion.div 
              className="absolute -bottom-6 -right-6 w-48 h-48 bg-accent/20 rounded-2xl -z-0"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            />
            <motion.div 
              className="absolute -top-6 -left-6 w-32 h-32 bg-primary/10 rounded-2xl -z-0"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
            />
          </motion.div>

          {/* Content Side */}
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <motion.div 
              className="inline-block px-4 py-1.5 bg-accent/10 text-accent rounded-full text-sm font-semibold"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            >
              About HRS Development
            </motion.div>

            <motion.h2 
              className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Human Resonance{' '}
              <span className="text-accent">Strategy</span>
            </motion.h2>

            <motion.p 
              className="text-lg text-muted-foreground leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              HRS Development adalah penyedia jasa profesional yang berpengalaman dalam penyelenggaraan pelatihan, <em>workshop</em>, diklat, <em>capacity building</em>, <em>gathering</em>, <em>camping</em>, <em>tour and travel</em>, Haji dan umroh, serta berbagai acara formal dan non-formal lainnya yang fokus pada peningkatan dan pengembangan sumber daya manusia.
            </motion.p>

            <motion.p 
              className="text-muted-foreground leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              Kami berdedikasi untuk menjadi mitra terpercaya bagi klien melalui program seperti <em>Kids Development Program</em>, <em>Parents Developments Program</em>, <em>Teen Development Program</em>, <em>Teacher Development</em> serta program pemberdayaan lainnya yang dikemas melalui <em>Experiential Learning</em>.
            </motion.p>

            <motion.p 
              className="text-muted-foreground leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              InsyaAllah, dengan tim yang berkomitmen dan berpengalaman, kami berupaya menghadirkan layanan terbaik, menciptakan pengalaman yang berkesan, dan mendukung pengembangan keahlian serta perjalanan religi yang nyaman dan membahagiakan.
            </motion.p>

            {/* Feature Grid */}
            <motion.div 
              className="grid grid-cols-2 gap-4 pt-4"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  className="flex items-center gap-3 p-3 rounded-lg bg-muted/50"
                  variants={itemVariants}
                  whileHover={{ scale: 1.03, backgroundColor: 'hsl(var(--muted))' }}
                  transition={{ duration: 0.2 }}
                >
                  <feature.icon className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="font-medium text-foreground text-sm">
                    {feature.text}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;