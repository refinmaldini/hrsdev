import { useCallback, useRef, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { Button } from './ui/button';
import { motion } from 'framer-motion';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { ImageWithSkeleton } from './ui/image-skeleton';

const testimonials = [
  {
    name: 'Ahmad Syafiq',
    role: 'Corporate Training Manager',
    content: 'HRS Development memberikan pengalaman pelatihan yang luar biasa. Tim mereka sangat profesional dan program yang disusun sangat relevan dengan kebutuhan kami.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
  },
  {
    name: 'Siti Nurhaliza',
    role: 'School Principal',
    content: 'Program Kids Development dari HRS sangat membantu siswa kami dalam mengembangkan karakter dan keterampilan sosial. Highly recommended!',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
  },
  {
    name: 'Budi Santoso',
    role: 'HR Director',
    content: 'Capacity building yang diselenggarakan HRS sangat efektif. Karyawan kami menunjukkan peningkatan performa yang signifikan setelah mengikuti program.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
  },
  {
    name: 'Dewi Lestari',
    role: 'Parent',
    content: 'Anak saya mengikuti Teen Development Program dan hasilnya sangat positif. Dia menjadi lebih percaya diri dan bertanggung jawab.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
  },
];

const TestimonialsSection = () => {
  const autoplayPlugin = useRef(
    Autoplay({ delay: 5000, stopOnInteraction: false, stopOnMouseEnter: true })
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: 'center' },
    [autoplayPlugin.current]
  );

  const [currentIndex, setCurrentIndex] = useState(0);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const scrollTo = useCallback((index: number) => {
    if (emblaApi) emblaApi.scrollTo(index);
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    
    const onSelect = () => {
      setCurrentIndex(emblaApi.selectedScrollSnap());
    };
    
    emblaApi.on('select', onSelect);
    onSelect();
    
    return () => {
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi]);

  return (
    <section className="section-padding bg-background">
      <div className="container-wide">
        <motion.div 
          className="text-center space-y-4 mb-12"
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
            Testimonials
          </motion.div>
          <motion.h2 
            className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Apa Kata <span className="text-accent">Klien Kami</span>
          </motion.h2>
          <motion.p 
            className="text-muted-foreground text-lg max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Pengalaman nyata dari klien yang telah mengikuti program kami.
          </motion.p>
        </motion.div>

        <motion.div 
          className="relative max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {/* Navigation Buttons */}
          <Button
            variant="outline"
            size="icon"
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 z-10 rounded-full hover:scale-110 active:scale-95 transition-transform"
            onClick={scrollPrev}
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>

          <Button
            variant="outline"
            size="icon"
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 z-10 rounded-full hover:scale-110 active:scale-95 transition-transform"
            onClick={scrollNext}
          >
            <ChevronRight className="w-5 h-5" />
          </Button>

          {/* Testimonial Carousel */}
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="flex-[0_0_100%] min-w-0">
                  <div className="bg-card rounded-2xl shadow-card p-8 md:p-12 text-center relative overflow-hidden border border-border mx-2">
                    {/* Quote Icon */}
                    <div className="absolute top-6 left-6 text-accent/20">
                      <Quote className="w-16 h-16" />
                    </div>

                    <div className="relative z-10 space-y-6">
                      {/* Avatar */}
                      <div className="flex justify-center">
                        <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-accent/20">
                          <ImageWithSkeleton
                            src={testimonial.image}
                            alt={testimonial.name}
                            className="w-full h-full"
                            aspectRatio="square"
                          />
                        </div>
                      </div>

                      {/* Content */}
                      <p className="text-lg md:text-xl text-foreground leading-relaxed italic">
                        "{testimonial.content}"
                      </p>

                      {/* Author */}
                      <div>
                        <h4 className="font-heading font-bold text-foreground text-lg">
                          {testimonial.name}
                        </h4>
                        <p className="text-muted-foreground">
                          {testimonial.role}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => scrollTo(index)}
                className={`w-3 h-3 rounded-full transition-all hover:scale-125 ${
                  index === currentIndex ? 'bg-accent' : 'bg-muted-foreground/30'
                }`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;