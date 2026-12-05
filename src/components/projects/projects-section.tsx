import { SectionHeading } from "@/components/ui/section-heading";
import { ProjectGallery } from "./project-gallery";

export function ProjectsSection() {
  return (
    <section id="projects" className="relative border-b border-line py-24 md:py-32">
      <div className="shell">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            index="03"
            eyebrow="Projects"
            title={
              <>
                Systems, with the
                <br />
                <span className="text-muted">reasoning shown.</span>
              </>
            }
            description="Three projects with full case studies: the problem, the architecture, what was measured, and what still does not work. Repository links are verified; no live demo is claimed where none is deployed."
          />
          <p className="shrink-0 rounded-full border border-line px-3 py-1.5 font-mono text-[0.63rem] uppercase tracking-[0.12em] text-muted">
            {3} featured · 3 case studies
          </p>
        </div>

        <div className="mt-12">
          <ProjectGallery />
        </div>
      </div>
    </section>
  );
}
