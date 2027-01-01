import Navbar from "@/components/Navbar";
import SiteFooter from "@/components/SiteFooter";
import HeroSection from "@/components/HeroSection";
import AiStack from "@/components/AiStack";
import ClientStrip from "@/components/ClientStrip";
import GeometricBackground from "@/components/GeometricBackground";

import SkillsSection from "@/components/SkillsSection";
import N8nProjectsSection from "@/components/N8nProjectsSection";
import VibeCodingSection from "@/components/VibeCodingSection";
import AboutSection from "@/components/AboutSection";
import ProcessSection from "@/components/ProcessSection";
import ContactSection from "@/components/ContactSection";
import EventsPortal from "@/components/EventsPortal";
import FAQSection from "@/components/FAQSection";

const Index = () => (
  <div className="min-h-screen">
    <GeometricBackground />
    <Navbar />
    <main id="main">
      <HeroSection />
      <ClientStrip locale="en" />
      <SkillsSection />
      <AiStack locale="en" />
      <N8nProjectsSection />
      <VibeCodingSection />
      <AboutSection />
      <ProcessSection />
      <EventsPortal locale="en" />
      <FAQSection />
      <ContactSection />
    </main>
    <SiteFooter />
  </div>
);

export default Index;
