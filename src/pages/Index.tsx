import TopBar from '@/components/TopBar';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ProgramsSection from '@/components/ProgramsSection';
import EventSection from '@/components/EventSection';
import OurHopeSection from '@/components/OurHopeSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import VisionMissionSection from '@/components/VisionMissionSection';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ScrollToTop';

const Index = () => {
  return (
    <div className="min-h-screen">
      <TopBar />
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ProgramsSection />
      <TestimonialsSection />
      <EventSection />
      <OurHopeSection />
      <VisionMissionSection />
      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default Index;
