import Navbar from "@/components/Navbar";
import SiteFooter from "@/components/SiteFooter";
import HeroSection from "@/components/HeroSection";
import GeometricBackground from "@/components/GeometricBackground";

import SkillsSection from "@/components/SkillsSection";
import VibeCodingSection from "@/components/VibeCodingSection";
import AboutSection from "@/components/AboutSection";
import ProcessSection from "@/components/ProcessSection";
import ContactSection from "@/components/ContactSection";
import TalksSection from "@/components/TalksSection";
import FAQSection from "@/components/FAQSection";

const Index = () => (
  <div className="min-h-screen">
    <GeometricBackground />
    <Navbar />
    <main>
      <HeroSection />
      <SkillsSection />
      <VibeCodingSection />
      <AboutSection />
      <ProcessSection />
      <TalksSection />
      <FAQSection />
      <ContactSection />
    </main>
    <SiteFooter />
  </div>
);

export default Index;