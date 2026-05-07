import Navbar from "@/components/nav/Navbar";
import HeroSection from "@/components/hero/HeroSection";
import ServicesSection from "@/components/services/ServicesSection";
import FeatureShowcase from "@/components/features/FeatureShowcase";
import TechMarquee from "@/components/marquee/TechMarquee";
import CTABanner from "@/components/cta/CTABanner";
import Footer from "@/components/footer/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-void">
      <Navbar />
      <HeroSection />
      <TechMarquee />
      <ServicesSection />
      <FeatureShowcase />
      <CTABanner />
      <Footer />
    </main>
  );
}