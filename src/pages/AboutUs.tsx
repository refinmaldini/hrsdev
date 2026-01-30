import TopBar from '@/components/TopBar';
import Navbar from '@/components/Navbar';
import AboutSection from '@/components/AboutSection';
import CompanyStructureSection from '@/components/CompanyStructureSection';
import VisionMissionSection from '@/components/VisionMissionSection';
import StatsSection from '@/components/StatsSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import TrustedBySection from '@/components/TrustedBySection';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ScrollToTop';

const AboutUs = () => {
  return (
    <div className="min-h-screen">
      <TopBar />
      <Navbar />
      
      {/* Page Header */}
      <section className="pt-40 pb-20 bg-primary text-primary-foreground">
        <div className="container-wide text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-4">
            About Us
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto">
            Learn more about HRS Development and our commitment to human resource excellence
          </p>
        </div>
      </section>

      <AboutSection />
      <CompanyStructureSection />
      <VisionMissionSection />
      <StatsSection />
      <TestimonialsSection />
      <TrustedBySection />
      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default AboutUs;
