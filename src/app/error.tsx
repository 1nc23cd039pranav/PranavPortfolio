"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, RotateCcw } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Surface the digest for local debugging without exposing any user data.
    console.error("Portfolio route error", error.digest ?? error.message);
  }, [error]);

  return (
    <div className="relative flex min-h-[80svh] items-center py-24">
      <div className="absolute inset-0 grid-backdrop opacity-40" aria-hidden />
      <div className="shell relative">
        <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-warn">
          Something failed to render
        </p>
        <h1 className="mt-4 font-display text-[clamp(1.8rem,4.5vw,3rem)] font-semibold leading-[1.05]">
          This section could not load.
        </h1>
        <p className="mt-4 max-w-lg text-[0.95rem] leading-relaxed text-muted">
          The rest of the portfolio is still available. Try the section again, or return to the
          home page.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-2 rounded-full bg-cream px-4 py-2.5 text-[0.82rem] font-semibold text-ink transition hover:bg-cyan"
          >
            <RotateCcw className="size-3.5" aria-hidden />
            Try again
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2.5 text-[0.82rem] font-medium text-cream transition hover:border-cyan/50 hover:text-cyan"
          >
            <ArrowLeft className="size-3.5" aria-hidden />
            Back home
          </Link>
        </div>
      </div>
    </div>
  );
}
