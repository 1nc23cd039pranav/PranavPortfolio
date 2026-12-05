import { ArrowUpRight, Github, Linkedin } from "lucide-react";
import { ModelViewer } from "@/components/ui/model-viewer";
import { AvatarCard } from "./avatar-card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { about, profile } from "@/data/profile";

export function About() {
  return (
    <section id="about" className="relative border-b border-line py-24 md:py-32">
      <div className="shell">
        <SectionHeading
          index="01"
          eyebrow="About"
          title={
            <>
              A model is one component.
              <br />
              <span className="text-muted">The system around it is the work.</span>
            </>
          }
          description={about.intro}
        />

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14">
          <div className="space-y-10">
            <div className="space-y-5 text-[0.95rem] leading-[1.85] text-muted">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {about.principles.map((principle, index) => (
                <Reveal key={principle.title} delay={index * 0.06}>
                  <div className="h-full rounded-xl border border-line bg-white/[0.02] p-5">
                    <span className="font-mono text-[0.65rem] text-cyan/80">
                      0{index + 1}
                    </span>
                    <h3 className="mt-3 font-display text-[0.95rem] font-semibold text-cream">
                      {principle.title}
                    </h3>
                    <p className="mt-2 text-[0.83rem] leading-relaxed text-muted">
                      {principle.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-4 py-2 text-[0.8rem] font-medium text-muted transition hover:border-cyan/50 hover:text-cream"
              >
                <Github className="size-3.5" aria-hidden /> GitHub
                <ArrowUpRight className="size-3 opacity-60" aria-hidden />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-4 py-2 text-[0.8rem] font-medium text-muted transition hover:border-cyan/50 hover:text-cream"
              >
                <Linkedin className="size-3.5" aria-hidden /> LinkedIn
                <ArrowUpRight className="size-3 opacity-60" aria-hidden />
              </a>
              <a
                href={profile.resumePath}
                download={profile.resumeFileName}
                className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-4 py-2 text-[0.8rem] font-medium text-muted transition hover:border-cyan/50 hover:text-cream"
              >
                Résumé (PDF)
                <ArrowUpRight className="size-3 opacity-60" aria-hidden />
              </a>
            </div>
          </div>

          <div className="min-w-0 space-y-4">
            <Reveal delay={0.08}>
              <AvatarCard />
            </Reveal>

            <Reveal delay={0.14}>
              <div className="panel overflow-hidden">
                <div className="flex items-center justify-between border-b border-line px-5 py-3">
                  <p className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-muted">
                    3D asset · ai-core.glb
                  </p>
                  <span className="rounded-full border border-line px-2 py-0.5 font-mono text-[0.6rem] text-cyan/80">
                    drag · zoom · keys
                  </span>
                </div>
                <ModelViewer
                  modelUrl="/models/ai-core.glb"
                  className="h-[300px] w-full cursor-grab bg-[radial-gradient(ellipse_at_center,rgba(47,123,255,0.16),transparent_70%)] [&:active]:cursor-grabbing sm:h-[340px]"
                />
                <div className="border-t border-line px-5 py-4">
                  <p className="text-[0.8rem] leading-relaxed text-muted">
                    A low-poly core rendered from a GLB authored for this site. Use the arrow keys
                    to rotate it, or drag with a pointer.
                  </p>
                  <dl className="mt-4 grid grid-cols-2 gap-3 text-[0.75rem]">
                    <div>
                      <dt className="font-mono text-[0.6rem] uppercase tracking-[0.12em] text-muted">
                        Focus
                      </dt>
                      <dd className="mt-1 text-cream">Applied ML</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[0.6rem] uppercase tracking-[0.12em] text-muted">
                        Base
                      </dt>
                      <dd className="mt-1 text-cream">{profile.location}</dd>
                    </div>
                  </dl>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
