import { Navbar } from "@/components/Navbar/Navbar";
import { Hero } from "@/components/Hero/Hero";
import { ExperienceSection } from "@/components/ExperienceSection/ExperienceSection";
import { ProjectsSection } from "@/components/ProjectsSection/ProjectsSection";
import { SkillsMatrix } from "@/components/SkillsMatrix/SkillsMatrix";
import { ContactSection } from "@/components/ContactSection/ContactSection";
import { RagAssistant } from "@/components/RagAssistant/RagAssistant";
import { Footer } from "@/components/Footer/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsMatrix />
        <ContactSection />
        <RagAssistant />
      </main>
      <Footer />
    </div>
  );
}
