import { Navbar } from "@/app/components/Navbar";
import { HeroSection } from "@/app/components/HeroSection";
import { SkillsStrip } from "@/app/components/SkillsStrip";
import { AboutSection } from "@/app/components/AboutSection";
import { ServicesSection } from "@/app/components/ServicesSection";
import { ProjectsSection } from "@/app/components/ProjectsSection";
import { ContactSection } from "@/app/components/ContactSection";
import { Footer } from "@/app/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0b1220] overflow-hidden">
      <Navbar />
      <HeroSection />
      <SkillsStrip />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
