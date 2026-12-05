import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin } from "lucide-react";
import { HeroScene } from "./hero-scene";
import { AnimatedNumber } from "@/components/ui/animated-number";
import { profile } from "@/data/profile";

function Stat({ label, value, suffix }: { label: string; value: number; suffix?: string }) {
  return (
    <div>
      <dt className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-muted">{label}</dt>
      <dd className="font-display text-lg font-semibold text-cream">
        <span aria-hidden>
          <AnimatedNumber value={value} />
          {suffix ? <span className="text-cyan">{suffix}</span> : null}
        </span>
        <span className="sr-only">
          {value}
          {suffix ?? ""}
        </span>
      </dd>
    </div>
  );
}

export function Hero() {
  return (
    <section id="hero" className="relative isolate overflow-hidden border-b border-line">
      <div className="absolute inset-0 -z-10">
        <HeroScene />
      </div>
      <div
        className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,#04060c_12%,rgba(4,6,12,0.92)_38%,rgba(4,6,12,0.45)_62%,rgba(4,6,12,0.1)_100%)]"
        aria-hidden
      />
      <div className="absolute inset-0 -z-10 grid-backdrop opacity-70" aria-hidden />

      <div className="shell flex min-h-[100svh] flex-col justify-center pb-16 pt-28 md:pb-20 md:pt-32">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-cyan/25 bg-cyan/[0.06] px-3 py-1 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-cyan">
            <span className="size-1.5 rounded-full bg-cyan soft-pulse" aria-hidden />
            {profile.availability}
          </p>

          <h1 className="mt-7 font-display text-[clamp(2.6rem,6.4vw,4.7rem)] font-semibold leading-[0.98] tracking-[-0.035em]">
            Pranav Sharma
          </h1>

          <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 font-display text-[clamp(1.05rem,2.4vw,1.5rem)] text-cream/90">
            <span>AI Engineer</span>
            <span className="h-4 w-px bg-line-strong" aria-hidden />
            <span className="text-cyan">Building intelligent systems</span>
          </p>

          <p className="mt-6 max-w-xl text-[0.98rem] leading-relaxed text-muted">
            I build machine-learning systems end to end — computer-vision pipelines, retrieval-augmented
            assistants, and the APIs, data stores and interfaces that make them usable. Currently
            in my final year of Computer Science &amp; Engineering (Data Science) in Bengaluru.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-[#1fb8ff] px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_36px_-12px_rgba(47,123,255,0.9)] transition hover:brightness-110"
            >
              Explore projects
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </Link>
            <a
              href={profile.resumePath}
              download={profile.resumeFileName}
              className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-white/[0.03] px-5 py-3 text-sm font-semibold text-cream transition hover:border-cyan/60 hover:text-cyan"
            >
              Download résumé
              <ArrowDown className="size-4" aria-hidden />
            </a>
            <Link
              href="#ai-lab"
              className="inline-flex items-center gap-2 rounded-full px-2 py-3 text-sm font-medium text-muted transition hover:text-cream"
            >
              Open the AI Lab
              <ArrowUpRight className="size-4" aria-hidden />
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-4 text-sm text-muted">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition hover:text-cream"
              >
                <Github className="size-4" aria-hidden /> GitHub
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition hover:text-cream"
              >
                <Linkedin className="size-4" aria-hidden /> LinkedIn
              </a>
            </div>
            <div className="hidden h-4 w-px bg-line-strong sm:block" aria-hidden />
            <dl className="flex items-center gap-6">
              <Stat label="Case studies" value={3} />
              <Stat label="RAG stages" value={7} />
              <Stat label="DSA problems" value={200} suffix="+" />
            </dl>
          </div>
        </div>

        <div className="mt-auto hidden items-center gap-3 pt-16 text-[0.7rem] font-mono uppercase tracking-[0.16em] text-muted md:flex">
          <span className="inline-block h-px w-8 bg-line-strong" aria-hidden />
          Scroll to explore
          <span className="text-cyan" aria-hidden>
            ↓
          </span>
        </div>
      </div>
    </section>
  );
}
