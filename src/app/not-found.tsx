import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="relative flex min-h-[80svh] items-center overflow-hidden py-24">
      <div className="absolute inset-0 grid-backdrop opacity-40" aria-hidden />
      <div className="shell relative">
        <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-cyan">404 · route not found</p>
        <h1 className="mt-4 font-display text-[clamp(2rem,5vw,3.4rem)] font-semibold leading-[1.05]">
          This node is not in the graph.
        </h1>
        <p className="mt-4 max-w-lg text-[0.95rem] leading-relaxed text-muted">
          The page you tried to open does not exist. The portfolio itself is one page, with three
          project case studies.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-cream px-4 py-2.5 text-[0.82rem] font-semibold text-ink transition hover:bg-cyan"
          >
            <ArrowLeft className="size-3.5" aria-hidden />
            Back to the portfolio
          </Link>
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2.5 text-[0.82rem] font-medium text-cream transition hover:border-cyan/50 hover:text-cyan"
          >
            Browse projects
            <ArrowUpRight className="size-3.5" aria-hidden />
          </Link>
        </div>
      </div>
    </div>
  );
}
