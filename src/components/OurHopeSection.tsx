import { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Quote, GraduationCap, Plane, Users, Briefcase, Heart, LucideIcon } from 'lucide-react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from '@/components/ui/carousel';
import Autoplay from 'embla-carousel-autoplay';
import { useBackgroundParallax } from '@/hooks/use-parallax';

const hopes: { hope: string; event: string; icon: LucideIcon }[] = [
  {
    hope: 'Semoga setiap peserta mendapatkan pengalaman yang berharga dan dapat mengaplikasikan ilmu yang didapat dalam kehidupan sehari-hari.',
    event: 'Training Leadership Development',
    icon: GraduationCap,
  },
  {
    hope: 'Harapan kami adalah jamaah pulang dengan hati yang bersih, ibadah yang mabrur, dan semangat baru untuk berkontribusi kepada masyarakat.',
    event: 'Program Haji & Umroh',
    icon: Plane,
  },
  {
    hope: 'Kami berharap para remaja dapat menemukan jati diri mereka dan tumbuh menjadi generasi yang tangguh dan berkarakter positif.',
    event: 'Youth Empowerment Camp',
    icon: Users,
  },
  {
    hope: 'Semoga workshop ini menjadi langkah awal bagi peserta untuk membangun karir yang sukses dan bermakna.',
    event: 'Career Development Workshop',
    icon: Briefcase,
  },
  {
    hope: 'Harapan kami adalah terciptanya komunitas yang saling mendukung dan terus berkembang bersama.',
    event: 'Community Building Program',
    icon: Heart,
  },
];

const OurHopeSection = () => {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const { scrollY } = useBackgroundParallax();
  const autoplayPlugin = useRef(
    Autoplay({ 
      delay: 5000, 
      stopOnInteraction: true,
      stopOnMouseEnter: true,
      stopOnFocusIn: true,
    })
  );

  useEffect(() => {
    if (!api) return;

    setCurrent(api.selectedScrollSnap());

    api.on('select', () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  return (
    <section className="section-padding bg-secondary/50 relative overflow-hidden">
      {/* Background Decorations with Parallax */}
      <motion.div
        className="absolute top-10 left-10 w-32 h-32 bg-accent/5 rounded-full blur-3xl"
        style={{ transform: `translateY(${scrollY * 0.08}px)` }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      />
      <motion.div
        className="absolute bottom-10 right-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl"
        style={{ transform: `translateY(${scrollY * -0.05}px)` }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.3 }}
      />

      <div className="container-wide relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-accent/10 text-accent rounded-full text-sm font-semibold mb-4"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <Sparkles className="w-4 h-4" />
            Our Hope
          </motion.div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-4">
            Harapan <span className="text-accent">Kami</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Setiap program yang kami selenggarakan membawa harapan untuk masa depan yang lebih baik
          </p>
        </motion.div>

        {/* Hope Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Carousel
            opts={{
              align: 'center',
              loop: true,
              dragFree: false,
              containScroll: 'trimSnaps',
              skipSnaps: false,
            }}
            plugins={[autoplayPlugin.current]}
            setApi={setApi}
            className="w-full max-w-4xl mx-auto"
          >
            <CarouselContent>
              {hopes.map((item, index) => (
                <CarouselItem key={index}>
                  <motion.div
                    className="p-2"
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="bg-card rounded-2xl p-8 md:p-12 shadow-soft border border-border relative overflow-hidden">
                      {/* Quote Icon */}
                      <div className="absolute top-6 left-6 w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                        <Quote className="w-6 h-6 text-accent" />
                      </div>

                      {/* Hope Content */}
                      <div className="pt-12 md:pt-8 md:pl-16 text-center md:text-left">
                        <AnimatePresence mode="wait">
                          <motion.p
                            key={current === index ? `quote-active-${index}` : `quote-inactive-${index}`}
                            className="text-xl md:text-2xl text-foreground font-medium leading-relaxed mb-6"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.4, ease: "easeOut" }}
                          >
                            "{item.hope}"
                          </motion.p>
                        </AnimatePresence>
                        <div className="flex items-center justify-center md:justify-start gap-3">
                          <AnimatePresence mode="wait">
                            <motion.div
                              key={current === index ? `active-${index}` : `inactive-${index}`}
                              className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center"
                              initial={{ scale: 0, rotate: -180 }}
                              animate={{ scale: 1, rotate: 0 }}
                              exit={{ scale: 0, rotate: 180 }}
                              transition={{ 
                                type: "spring", 
                                stiffness: 260, 
                                damping: 20,
                                duration: 0.5 
                              }}
                            >
                              <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.2 }}
                              >
                                <item.icon className="w-5 h-5 text-accent" />
                              </motion.div>
                            </motion.div>
                          </AnimatePresence>
                          <div className="w-10 h-1 bg-accent rounded-full" />
                          <span className="text-muted-foreground font-medium">
                            {item.event}
                          </span>
                        </div>
                      </div>

                      {/* Decorative Element */}
                      <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-accent/5 rounded-full" />
                    </div>
                  </motion.div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex -left-12 bg-card border-border hover:bg-accent hover:text-accent-foreground" />
            <CarouselNext className="hidden md:flex -right-12 bg-card border-border hover:bg-accent hover:text-accent-foreground" />
          </Carousel>

          {/* Carousel Dots Indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {hopes.map((_, index) => (
              <button
                key={index}
                onClick={() => api?.scrollTo(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  current === index
                    ? 'bg-accent w-6'
                    : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default OurHopeSection;
