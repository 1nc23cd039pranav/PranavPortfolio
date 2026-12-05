"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { PerspectiveCarousel } from "@/components/ui/perspective-carousel";
import { Reveal } from "@/components/ui/reveal";
import { projects } from "@/data/projects";

export function ProjectGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProject = projects[activeIndex] ?? projects[0];

  return (
    <div>
      {/* 3D perspective gallery */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="relative h-[360px] overflow-hidden rounded-2xl border border-line bg-[radial-gradient(ellipse_at_50%_20%,rgba(47,123,255,0.16),rgba(5,8,15,0.9)_65%)] sm:h-[420px]">
          <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between p-4">
            <span className="rounded-full border border-line bg-ink/70 px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-cyan/80 backdrop-blur">
              3D gallery
            </span>
            <span className="font-mono text-[0.6rem] text-muted">
              0{activeIndex + 1} / 0{projects.length}
            </span>
          </div>
          <PerspectiveCarousel
            items={projects.map((project) => ({
              src: project.image,
              title: project.shortTitle,
              alt: project.imageAlt,
            }))}
            activeIndex={activeIndex}
            onActiveIndexChange={setActiveIndex}
            slideWidth={236}
            rotationStep={38}
            inactiveScale={0.84}
            showDots
            aria-label="Project visual gallery"
            className="h-full [&_button]:rounded-xl [&_img]:rounded-xl"
            imageClassName="rounded-xl border border-white/10 object-cover"
            labelClassName="text-cream"
            controlsClassName="border-white/10 bg-ink/80 text-cream"
          />
        </div>

        <div className="panel flex h-full flex-col justify-between p-6 sm:p-8">
          <div>
            <p className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-cyan/80">
              {activeProject.category}
            </p>
            <h3 className="mt-3 font-display text-2xl font-semibold leading-tight">
              {activeProject.title}
            </h3>
            <p className="mt-3 text-[0.9rem] leading-relaxed text-muted">{activeProject.summary}</p>
            <ul className="mt-5 flex flex-wrap gap-1.5">
              {activeProject.stack.slice(0, 6).map((tech) => (
                <li
                  key={tech}
                  className="rounded border border-line bg-white/[0.03] px-2 py-0.5 font-mono text-[0.65rem] text-muted"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href={`/projects/${activeProject.slug}`}
              className="inline-flex items-center gap-2 rounded-full bg-cream px-4 py-2.5 text-[0.8rem] font-semibold text-ink transition hover:bg-cyan"
            >
              View case study
              <ArrowRight className="size-3.5" aria-hidden />
            </Link>
            <a
              href={activeProject.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2.5 text-[0.8rem] font-medium text-muted transition hover:border-cyan/50 hover:text-cream"
            >
              <Github className="size-3.5" aria-hidden /> Repository
            </a>
          </div>
        </div>
      </div>

      {/* Cards */}
      <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project, index) => (
          <Reveal key={project.slug} delay={index * 0.05}>
            <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface/60 transition hover:border-line-strong">
              <div className="relative aspect-[16/10] overflow-hidden border-b border-line">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(min-width: 1280px) 380px, (min-width: 768px) 45vw, 90vw"
                  className="object-cover transition duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#04060c] via-transparent to-transparent opacity-80" />
                <span className="absolute left-4 top-4 rounded-full border border-white/10 bg-ink/75 px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-cyan/90 backdrop-blur">
                  {project.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="font-display text-lg font-semibold leading-snug">
                  <Link href={`/projects/${project.slug}`} className="hover:text-cyan">
                    {project.title}
                  </Link>
                </h3>
                <p className="mt-2 text-[0.84rem] leading-relaxed text-muted">{project.tagline}</p>

                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 4).map((tech) => (
                    <li
                      key={tech}
                      className="rounded border border-line px-2 py-0.5 font-mono text-[0.63rem] text-muted"
                    >
                      {tech}
                    </li>
                  ))}
                  {project.stack.length > 4 ? (
                    <li className="rounded border border-line px-2 py-0.5 font-mono text-[0.63rem] text-muted">
                      +{project.stack.length - 4}
                    </li>
                  ) : null}
                </ul>

                <div className="mt-auto flex items-center gap-4 pt-6 text-[0.78rem]">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 font-semibold text-cream transition hover:text-cyan"
                  >
                    Case study
                    <ArrowRight className="size-3.5" aria-hidden />
                  </Link>
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-muted transition hover:text-cream"
                  >
                    Code
                    <ArrowUpRight className="size-3" aria-hidden />
                  </a>
                  {project.demo ? (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-muted transition hover:text-cream"
                    >
                      Live demo
                      <ArrowUpRight className="size-3" aria-hidden />
                    </a>
                  ) : (
                    <span className="ml-auto font-mono text-[0.6rem] uppercase tracking-[0.1em] text-muted/70">
                      No live demo
                    </span>
                  )}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
