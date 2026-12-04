import { AmbientGrid } from "@/components/AmbientGrid";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ExpertiseSection } from "@/components/ExpertiseSection";
import { TechStackVisualSection } from "@/components/TechStackVisualSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { GitHubSection } from "@/components/GitHubSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-[#080813] text-[#F2F5FA]">
      <AmbientGrid />
      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          <HeroSection />
          <AboutSection />
          <ExpertiseSection />
          <TechStackVisualSection />
          <ProjectsSection />
          <GitHubSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </div>
  );
}
