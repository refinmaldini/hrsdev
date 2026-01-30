import { Users, GraduationCap, Baby, UserCheck, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const programs = [
  {
    id: 'parent',
    icon: Users,
    title: 'Parent Development',
    description: 'Program pengembangan untuk orang tua dalam mendukung tumbuh kembang anak dengan metode parenting yang efektif dan modern.',
    color: 'bg-blue-500/10 text-blue-600',
    iconBg: 'bg-blue-500',
  },
  {
    id: 'teacher',
    icon: GraduationCap,
    title: 'Teacher Development',
    description: 'Pelatihan komprehensif bagi guru untuk meningkatkan kompetensi mengajar dan implementasi deep learning dalam pendidikan.',
    color: 'bg-green-500/10 text-green-600',
    iconBg: 'bg-green-500',
  },
  {
    id: 'kids',
    icon: Baby,
    title: 'Kids Development',
    description: 'Program pengembangan potensi anak usia dini melalui kegiatan edukatif yang menyenangkan dan berdampak positif.',
    color: 'bg-pink-500/10 text-pink-600',
    iconBg: 'bg-pink-500',
  },
  {
    id: 'teen',
    icon: UserCheck,
    title: 'Teen Development',
    description: 'Program pemberdayaan remaja untuk mengembangkan soft skills, kepemimpinan, dan karakter positif menghadapi masa depan.',
    color: 'bg-purple-500/10 text-purple-600',
    iconBg: 'bg-purple-500',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

const ProgramsSection = () => {
  return (
    <section id="programs" className="section-padding bg-muted/30">
      <div className="container-wide">
        {/* Section Header */}
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <motion.div 
            className="inline-block px-4 py-1.5 bg-accent/10 text-accent rounded-full text-sm font-semibold"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            Development Programs
          </motion.div>
          <motion.h2 
            className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Comprehensive <span className="text-accent">Development</span> Programs
          </motion.h2>
          <motion.p 
            className="text-lg text-muted-foreground"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Program pengembangan SDM yang dirancang secara terencana melalui metode Experiential Learning dan Contextual Learning.
          </motion.p>
        </motion.div>

        {/* Programs Grid */}
        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {programs.map((program, index) => (
            <motion.div
              key={index}
              className="group bg-card rounded-2xl p-6 shadow-card hover:shadow-hover transition-all duration-300 border border-border"
              variants={cardVariants}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
            >
              {/* Icon */}
              <motion.div
                className={`w-14 h-14 rounded-xl ${program.iconBg} flex items-center justify-center mb-5`}
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <program.icon className="w-7 h-7 text-white" />
              </motion.div>

              {/* Content */}
              <h3 className="text-xl font-heading font-bold text-foreground mb-3">
                {program.title}
              </h3>
              <p className="text-muted-foreground mb-5 leading-relaxed">
                {program.description}
              </p>

              {/* Link */}
              <Link to={`/programs#${program.id}`}>
                <motion.span
                  className="inline-flex items-center gap-2 text-accent font-semibold"
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.2 }}
                >
                  Detail
                  <ArrowRight className="w-4 h-4" />
                </motion.span>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* More Programs */}
        <motion.div 
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
            <Link to="/programs">
              <Button variant="outline" size="lg" className="gap-2">
                View All Programs
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProgramsSection;