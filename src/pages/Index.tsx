import Navbar from "@/components/Navbar";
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
    <footer className="py-8 text-center text-sm text-muted-foreground border-t border-border">
      © 2026 AI Solutions Egypt. Engineered for Growth by Mohamed Ali. All Rights Reserved.
    </footer>
  </div>
);

export default Index;