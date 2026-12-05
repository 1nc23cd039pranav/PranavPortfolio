import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, Info } from "lucide-react";
import { projects, getProject } from "@/data/projects";
import { profile } from "@/data/profile";

type Params = { slug: string };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found" };

  return {
    title: project.shortTitle,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.title} — case study`,
      description: project.summary,
      url: `${profile.siteUrl}/projects/${project.slug}`,
      images: [{ url: project.image, alt: project.imageAlt }],
      type: "article",
    },
  };
}

function FlowMap({ steps }: { steps: { label: string; detail: string }[] }) {
  return (
    <ol className="relative space-y-2">
      {steps.map((step, index) => (
        <li key={step.label} className="relative flex gap-4">
          <div className="flex flex-col items-center">
            <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-cyan/35 bg-cyan/[0.07] font-mono text-[0.6rem] text-cyan">
              {String(index + 1).padStart(2, "0")}
            </span>
            {index < steps.length - 1 ? (
              <span className="my-1 w-px flex-1 bg-gradient-to-b from-cyan/30 to-line" aria-hidden />
            ) : null}
          </div>
          <div className="flex-1 rounded-lg border border-line bg-white/[0.02] px-3.5 py-2.5">
            <p className="text-[0.85rem] font-semibold text-cream">{step.label}</p>
            <p className="mt-0.5 text-[0.78rem] leading-relaxed text-muted">{step.detail}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

function SectionBlock({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-24">
      <div className="flex items-baseline gap-3">
        <span className="font-mono text-[0.62rem] text-cyan/70">{index}</span>
        <h2 id={`${id}-title`} className="font-display text-xl font-semibold sm:text-2xl">
          {title}
        </h2>
      </div>
      <div className="mt-4">{children}</div>
    </section>
  );
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const otherProjects = projects.filter((entry) => entry.slug !== project.slug);

  return (
    <article className="pb-24 pt-24">
      <div className="shell">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted transition hover:text-cyan"
        >
          <ArrowLeft className="size-3.5" aria-hidden />
          All projects
        </Link>

        <header className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-cyan/80">
              {project.category} · {project.year}
            </p>
            <h1 className="mt-4 font-display text-[clamp(1.9rem,4.4vw,3rem)] font-semibold leading-[1.05]">
              {project.title}
            </h1>
            <p className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-muted">
              {project.summary}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-cream px-4 py-2.5 text-[0.8rem] font-semibold text-ink transition hover:bg-cyan"
              >
                <Github className="size-3.5" aria-hidden />
                Repository
                <ArrowUpRight className="size-3" aria-hidden />
              </a>
              {project.demo ? (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2.5 text-[0.8rem] font-medium text-cream transition hover:border-cyan/50 hover:text-cyan"
                >
                  Live demo
                  <ArrowUpRight className="size-3" aria-hidden />
                </a>
              ) : (
                <span className="rounded-full border border-line px-4 py-2.5 font-mono text-[0.68rem] uppercase tracking-[0.1em] text-muted">
                  No live demo deployed
                </span>
              )}
            </div>
          </div>

          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line">
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              priority
              sizes="(min-width: 1024px) 520px, 92vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
            <span className="absolute bottom-3 left-3 rounded-full border border-white/10 bg-ink/75 px-2.5 py-1 font-mono text-[0.58rem] uppercase tracking-[0.12em] text-muted backdrop-blur">
              Illustration · not a screenshot
            </span>
          </div>
        </header>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_280px]">
          <div className="space-y-12">
            <SectionBlock id="problem" index="01" title="Problem">
              <p className="text-[0.92rem] leading-[1.85] text-muted">{project.problem}</p>
            </SectionBlock>

            <SectionBlock id="goals" index="02" title="Goal and intended users">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <h3 className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted">
                    Goals
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {project.goals.map((goal) => (
                      <li key={goal} className="flex gap-2 text-[0.86rem] leading-relaxed text-muted">
                        <span className="mt-[0.55rem] size-1 shrink-0 rounded-full bg-cyan/70" aria-hidden />
                        {goal}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted">
                    Users
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {project.users.map((user) => (
                      <li key={user} className="flex gap-2 text-[0.86rem] leading-relaxed text-muted">
                        <span className="mt-[0.55rem] size-1 shrink-0 rounded-full bg-accent/80" aria-hidden />
                        {user}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </SectionBlock>

            <SectionBlock id="solution" index="03" title="Solution overview">
              <ol className="space-y-3">
                {project.solution.map((step, index) => (
                  <li key={step} className="flex gap-3 rounded-lg border border-line bg-white/[0.02] p-3.5">
                    <span className="font-mono text-[0.62rem] text-cyan/70">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="text-[0.87rem] leading-relaxed text-muted">{step}</p>
                  </li>
                ))}
              </ol>
            </SectionBlock>

            <SectionBlock id="architecture" index="04" title="Architecture">
              <FlowMap steps={project.architecture} />
            </SectionBlock>

            <SectionBlock id="implementation" index="05" title="Implementation details">
              <div className="space-y-6">
                {project.implementation.map((item) => (
                  <div key={item.title}>
                    <h3 className="font-display text-[1rem] font-semibold text-cream">{item.title}</h3>
                    <p className="mt-1.5 text-[0.88rem] leading-[1.8] text-muted">{item.body}</p>
                  </div>
                ))}
              </div>
            </SectionBlock>

            <SectionBlock id="rationale" index="06" title="Technology choices">
              <dl className="divide-y divide-line overflow-hidden rounded-xl border border-line">
                {project.rationale.map((row) => (
                  <div key={row.tech} className="grid gap-1 px-4 py-3 sm:grid-cols-[150px_1fr] sm:gap-4">
                    <dt className="font-mono text-[0.75rem] text-cyan/80">{row.tech}</dt>
                    <dd className="text-[0.85rem] leading-relaxed text-muted">{row.why}</dd>
                  </div>
                ))}
              </dl>
            </SectionBlock>

            <SectionBlock id="results" index="07" title="Results and evaluation">
              <ul className="space-y-2">
                {project.results.map((result) => (
                  <li
                    key={result}
                    className="flex gap-2.5 rounded-lg border border-line bg-white/[0.02] px-3.5 py-2.5 text-[0.86rem] leading-relaxed text-cream/85"
                  >
                    <span className="mt-[0.55rem] size-1 shrink-0 rounded-full bg-cyan" aria-hidden />
                    {result}
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex gap-3 rounded-xl border border-warn/30 bg-warn/[0.06] p-4">
                <Info className="mt-0.5 size-4 shrink-0 text-warn" aria-hidden />
                <p className="text-[0.82rem] leading-relaxed text-warn/90">
                  <span className="font-semibold">How to read these numbers. </span>
                  {project.resultsNote}
                </p>
              </div>
            </SectionBlock>

            <SectionBlock id="limitations" index="08" title="Known limitations">
              <ul className="space-y-2">
                {project.limitations.map((limitation) => (
                  <li key={limitation} className="flex gap-2 text-[0.86rem] leading-relaxed text-muted">
                    <span className="mt-[0.55rem] size-1 shrink-0 rounded-full bg-warn/60" aria-hidden />
                    {limitation}
                  </li>
                ))}
              </ul>
            </SectionBlock>

            <SectionBlock id="future" index="09" title="What comes next">
              <ul className="grid gap-2 sm:grid-cols-2">
                {project.future.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-line bg-white/[0.02] px-3.5 py-3 text-[0.84rem] leading-relaxed text-muted"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </SectionBlock>
          </div>

          <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
            <div className="panel p-5">
              <h2 className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted">
                At a glance
              </h2>
              <dl className="mt-4 space-y-3 text-[0.82rem]">
                <div>
                  <dt className="text-muted">Role</dt>
                  <dd className="mt-0.5 text-cream">{project.role}</dd>
                </div>
                <div>
                  <dt className="text-muted">Year</dt>
                  <dd className="mt-0.5 text-cream">{project.year}</dd>
                </div>
                <div>
                  <dt className="text-muted">Category</dt>
                  <dd className="mt-0.5 text-cream">{project.category}</dd>
                </div>
                <div>
                  <dt className="text-muted">Stack</dt>
                  <dd className="mt-1 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-line px-1.5 py-0.5 font-mono text-[0.62rem] text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="panel p-5">
              <h2 className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted">
                Links
              </h2>
              <div className="mt-3 space-y-2">
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-lg border border-line px-3 py-2 text-[0.8rem] text-cream transition hover:border-cyan/40 hover:text-cyan"
                >
                  <span className="inline-flex items-center gap-2">
                    <Github className="size-3.5" aria-hidden /> Repository
                  </span>
                  <ArrowUpRight className="size-3" aria-hidden />
                </a>
                {project.demo ? (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-lg border border-line px-3 py-2 text-[0.8rem] text-cream transition hover:border-cyan/40 hover:text-cyan"
                  >
                    Live demo
                    <ArrowUpRight className="size-3" aria-hidden />
                  </a>
                ) : null}
              </div>
              {project.demoNote ? (
                <p className="mt-3 text-[0.72rem] leading-relaxed text-muted">{project.demoNote}</p>
              ) : null}
            </div>

            <div className="rounded-xl border border-line bg-white/[0.02] p-5">
              <h2 className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted">
                Other case studies
              </h2>
              <ul className="mt-3 space-y-2">
                {otherProjects.map((entry) => (
                  <li key={entry.slug}>
                    <Link
                      href={`/projects/${entry.slug}`}
                      className="group flex items-center justify-between gap-2 text-[0.82rem] text-muted transition hover:text-cream"
                    >
                      {entry.shortTitle}
                      <ArrowRight className="size-3 opacity-50 transition group-hover:opacity-100" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        <div className="mt-16 flex flex-col gap-4 rounded-2xl border border-line bg-surface/50 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-lg font-semibold">Want the full picture?</p>
            <p className="mt-1 text-[0.85rem] text-muted">
              The résumé has the summary; the case studies have the trade-offs.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={profile.resumePath}
              download={profile.resumeFileName}
              className="inline-flex items-center gap-2 rounded-full bg-cream px-4 py-2.5 text-[0.8rem] font-semibold text-ink transition hover:bg-cyan"
            >
              Download résumé
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2.5 text-[0.8rem] font-medium text-cream transition hover:border-cyan/50 hover:text-cyan"
            >
              Email Pranav
              <ArrowUpRight className="size-3" aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
