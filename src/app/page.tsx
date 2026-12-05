import { Hero } from "@/components/hero/hero";
import { About } from "@/components/about/about";
import { SkillsSection } from "@/components/skills/skills-section";
import { ProjectsSection } from "@/components/projects/projects-section";
import { AiLabSection } from "@/components/ai-lab/ai-lab-section";
import { ExperienceSection } from "@/components/experience/timeline";
import { ContactSection } from "@/components/contact/contact-section";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <SkillsSection />
      <ProjectsSection />
      <AiLabSection />
      <ExperienceSection />
      <ContactSection />
    </>
  );
}
