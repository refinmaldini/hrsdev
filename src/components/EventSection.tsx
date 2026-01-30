import { Calendar, MapPin, Clock, ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { useCallback, useRef, useState } from 'react';
import { motion } from 'framer-motion';
const events = [
  {
    id: 1,
    type: 'Workshop',
    title: 'Implementasi Deep Learning pada Pijakan dalam bermain bersama Himpaudi Kota Bekasi',
    date: '15 Februari 2025',
    location: 'Kota Bekasi',
    duration: 'Full Day Workshop',
    description: 'Workshop intensif untuk implementasi metode Deep Learning dalam kegiatan bermain anak. Bersama Himpaudi Kota Bekasi.',
    image: 'https://hrsdevelopment.com/wp-content/uploads/2025/02/WhatsApp-Image-2025-01-31-at-09.45.50_092ec259.jpg',
  },
  {
    id: 2,
    type: 'Seminar',
    title: 'Parenting Workshop: Membangun Generasi Emas Indonesia',
    date: '22 Februari 2025',
    location: 'Jakarta Selatan',
    duration: 'Half Day Seminar',
    description: 'Seminar parenting untuk orang tua dalam mendukung tumbuh kembang anak dengan pendekatan modern dan efektif.',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80',
  },
  {
    id: 3,
    type: 'Training',
    title: 'Teacher Capacity Building: Experiential Learning Methods',
    date: '1 Maret 2025',
    location: 'Bandung',
    duration: '2 Days Training',
    description: 'Pelatihan intensif bagi guru untuk meningkatkan kompetensi mengajar dengan metode experiential learning.',
    image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=80',
  },
  {
    id: 4,
    type: 'Camping',
    title: 'Teen Leadership Camp: Building Future Leaders',
    date: '8-10 Maret 2025',
    location: 'Puncak, Bogor',
    duration: '3 Days 2 Nights',
    description: 'Program camping untuk remaja mengembangkan jiwa kepemimpinan, teamwork, dan karakter positif.',
    image: 'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=800&q=80',
  },
  {
    id: 5,
    type: 'Workshop',
    title: 'Community Development: Membangun Desa Mandiri',
    date: '15 Maret 2025',
    location: 'Surabaya',
    duration: 'Full Day Workshop',
    description: 'Workshop pengembangan komunitas untuk membangun desa mandiri dan berdaya saing.',
    image: 'https://images.unsplash.com/photo-1531545514256-b1400bc00f31?w=800&q=80',
  },
];

const EventSection = () => {
  const [selectedEvent, setSelectedEvent] = useState<typeof events[0] | null>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  
  const autoplayPlugin = useRef(
    Autoplay({ delay: 4000, stopOnInteraction: false, stopOnMouseEnter: true })
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { 
      loop: true,
      align: 'start',
      skipSnaps: false,
    },
    [autoplayPlugin.current]
  );

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  return (
    <section id="events" className="section-padding bg-background">
      <div className="container-wide">
        {/* Section Header */}
        <motion.div 
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <div className="space-y-4">
            <motion.div 
              className="inline-block px-4 py-1.5 bg-accent/10 text-accent rounded-full text-sm font-semibold"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            >
              Upcoming Events
            </motion.div>
            <motion.h2 
              className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Next <span className="text-accent">Events</span>
            </motion.h2>
            <motion.p 
              className="text-lg text-muted-foreground max-w-xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Bergabunglah dalam berbagai program pengembangan SDM kami yang dirancang untuk meningkatkan kompetensi Anda.
            </motion.p>
          </div>

          {/* Navigation Arrows */}
          <motion.div 
            className="flex gap-3"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <motion.button
              onClick={scrollPrev}
              className="w-12 h-12 rounded-full border-2 border-border bg-card flex items-center justify-center hover:bg-accent hover:border-accent hover:text-accent-foreground transition-all duration-300 shadow-soft"
              aria-label="Previous event"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <ChevronLeft className="w-5 h-5" />
            </motion.button>
            <motion.button
              onClick={scrollNext}
              className="w-12 h-12 rounded-full border-2 border-border bg-card flex items-center justify-center hover:bg-accent hover:border-accent hover:text-accent-foreground transition-all duration-300 shadow-soft"
              aria-label="Next event"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Events Carousel */}
        <motion.div 
          className="overflow-hidden" 
          ref={emblaRef}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="flex gap-6">
            {events.map((event) => (
              <div
                key={event.id}
                className="flex-[0_0_100%] md:flex-[0_0_calc(50%-12px)] lg:flex-[0_0_calc(33.333%-16px)] min-w-0"
              >
                <motion.div 
                  className="group bg-card rounded-2xl shadow-card hover:shadow-hover transition-all duration-300 overflow-hidden border border-border h-full flex flex-col"
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                >
                  {/* Image */}
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 px-3 py-1.5 bg-accent text-accent-foreground rounded-full font-bold text-xs uppercase tracking-wide">
                      {event.type}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-lg font-heading font-bold text-foreground leading-snug mb-4 line-clamp-2 group-hover:text-accent transition-colors">
                      {event.title}
                    </h3>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="w-4 h-4 text-accent flex-shrink-0" />
                        <span>{event.date}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="w-4 h-4 text-accent flex-shrink-0" />
                        <span>{event.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="w-4 h-4 text-accent flex-shrink-0" />
                        <span>{event.duration}</span>
                      </div>
                    </div>

                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2 flex-grow">
                      {event.description}
                    </p>

                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full gap-2 mt-auto"
                      onClick={() => setSelectedEvent(event)}
                    >
                      View Details
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* View All Button */}
        <motion.div 
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
            <Button variant="accent" size="lg" className="gap-2">
              View All Events
              <ArrowRight className="w-4 h-4" />
            </Button>
          </motion.div>
        </motion.div>
      </div>

      {/* Event Detail Modal */}
      <Dialog open={!!selectedEvent} onOpenChange={() => setSelectedEvent(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          {selectedEvent && (
            <>
              <DialogHeader>
                <div className="inline-block px-3 py-1 bg-accent/10 text-accent rounded-full text-xs font-semibold uppercase tracking-wide w-fit mb-2">
                  {selectedEvent.type}
                </div>
                <DialogTitle className="text-xl font-heading font-bold text-foreground leading-snug">
                  {selectedEvent.title}
                </DialogTitle>
              </DialogHeader>
              
              <div className="space-y-4">
                {/* Event Image - Click to open lightbox */}
                <div 
                  className="relative rounded-xl overflow-hidden cursor-zoom-in group"
                  onClick={() => setLightboxOpen(true)}
                >
                  <img
                    src={selectedEvent.image}
                    alt={selectedEvent.title}
                    className="w-full h-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/60 text-white px-3 py-1.5 rounded-full text-sm font-medium">
                      Click to enlarge
                    </span>
                  </div>
                </div>

                {/* Event Details */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 bg-muted/50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                      <Calendar className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Date</p>
                      <p className="text-sm font-semibold text-foreground">{selectedEvent.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Location</p>
                      <p className="text-sm font-semibold text-foreground">{selectedEvent.location}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                      <Clock className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Duration</p>
                      <p className="text-sm font-semibold text-foreground">{selectedEvent.duration}</p>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <h4 className="text-sm font-semibold text-foreground mb-2">About This Event</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {selectedEvent.description}
                  </p>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
      {/* Lightbox Modal */}
      <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
        <DialogContent className="max-w-[95vw] max-h-[95vh] p-0 bg-transparent border-none shadow-none">
          {selectedEvent && (
            <div className="relative flex items-center justify-center">
              <img
                src={selectedEvent.image}
                alt={selectedEvent.title}
                className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
              />
              <button
                onClick={() => setLightboxOpen(false)}
                className="absolute top-2 right-2 w-10 h-10 rounded-full bg-black/70 hover:bg-black/90 text-white flex items-center justify-center transition-colors"
                aria-label="Close lightbox"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default EventSection;