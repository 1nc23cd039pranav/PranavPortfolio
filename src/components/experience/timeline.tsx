import { Award, BadgeCheck, Briefcase, GraduationCap } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { timeline } from "@/data/experience";
import { cn } from "@/lib/utils";

const kindMeta = {
  work: { icon: Briefcase, label: "Experience", color: "text-cyan border-cyan/40 bg-cyan/[0.08]" },
  education: {
    icon: GraduationCap,
    label: "Education",
    color: "text-accent border-accent/40 bg-accent/[0.08]",
  },
  credential: {
    icon: BadgeCheck,
    label: "Certification",
    color: "text-[#9b8cff] border-[#9b8cff]/40 bg-[#9b8cff]/[0.08]",
  },
  achievement: {
    icon: Award,
    label: "Achievement",
    color: "text-warn border-warn/40 bg-warn/[0.08]",
  },
} as const;

export function ExperienceSection() {
  return (
    <section id="experience" className="relative border-b border-line py-24 md:py-32">
      <div className="shell">
        <SectionHeading
          index="05"
          eyebrow="Experience & Education"
          title={
            <>
              The path so far.
              <br />
              <span className="text-muted">Dates and claims from the résumé.</span>
            </>
          }
          description="Work, study, certifications and one research credit. Quantified impact carried over from the résumé is marked as reported rather than independently verified."
        />

        <ol className="relative mt-14 space-y-6 before:absolute before:left-[7px] before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-line md:before:left-[15px]">
          {timeline.map((entry, index) => {
            const meta = kindMeta[entry.kind];
            const Icon = meta.icon;
            return (
              <li key={entry.id} className="relative pl-8 md:pl-12">
                <span
                  className={cn(
                    "absolute left-0 top-5 flex size-4 items-center justify-center rounded-full border md:size-8",
                    meta.color
                  )}
                  aria-hidden
                >
                  <Icon className="hidden size-3.5 md:block" />
                  <span className="size-1.5 rounded-full bg-current md:hidden" />
                </span>

                <Reveal delay={Math.min(index * 0.04, 0.16)}>
                  <article className="panel p-5 sm:p-6">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.12em]",
                          meta.color
                        )}
                      >
                        {meta.label}
                      </span>
                      <span className="font-mono text-[0.68rem] text-muted">{entry.period}</span>
                      {entry.status ? (
                        <span className="rounded-full border border-line px-2 py-0.5 font-mono text-[0.58rem] uppercase tracking-[0.1em] text-muted">
                          {entry.status}
                        </span>
                      ) : null}
                    </div>

                    <h3 className="mt-3 font-display text-lg font-semibold leading-snug">
                      {entry.title}
                    </h3>
                    <p className="mt-1 text-[0.82rem] text-cream/80">
                      {entry.org}
                      {entry.location ? <span className="text-muted"> · {entry.location}</span> : null}
                    </p>
                    <p className="mt-3 text-[0.86rem] leading-relaxed text-muted">{entry.summary}</p>

                    {entry.points.length ? (
                      <ul className="mt-3 space-y-1.5">
                        {entry.points.map((point) => (
                          <li
                            key={point}
                            className="flex gap-2 text-[0.82rem] leading-relaxed text-muted"
                          >
                            <span className="mt-[0.55rem] size-1 shrink-0 rounded-full bg-cyan/60" aria-hidden />
                            {point}
                          </li>
                        ))}
                      </ul>
                    ) : null}

                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {entry.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded border border-line px-2 py-0.5 font-mono text-[0.62rem] text-muted"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
