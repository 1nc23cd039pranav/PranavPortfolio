"use client";

import { useEffect, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { ragStages } from "@/data/rag";
import { cn } from "@/lib/utils";

export function RagVisualizer() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const active = ragStages[activeIndex];

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setActiveIndex((index) => {
        if (index >= ragStages.length - 1) {
          setPlaying(false);
          return index;
        }
        return index + 1;
      });
    }, 1800);
    return () => window.clearInterval(timer);
  }, [playing]);

  return (
    <div className="panel overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4">
        <div>
          <h3 className="font-display text-lg font-semibold">RAG pipeline</h3>
          <p className="mt-0.5 text-[0.78rem] text-muted">
            Document → chunks → vectors → grounded answer
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              if (activeIndex === ragStages.length - 1) setActiveIndex(0);
              setPlaying((value) => !value);
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-cyan/30 bg-cyan/[0.08] px-3 py-1.5 text-[0.72rem] font-semibold text-cyan transition hover:bg-cyan/[0.14]"
          >
            {playing ? <Pause className="size-3" aria-hidden /> : <Play className="size-3" aria-hidden />}
            {playing ? "Pause" : "Auto-play"}
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setActiveIndex(0);
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-[0.72rem] text-muted transition hover:text-cream"
          >
            <RotateCcw className="size-3" aria-hidden />
            Reset
          </button>
        </div>
      </div>

      <div className="border-b border-line px-5 py-5">
        <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-warn/30 bg-warn/[0.07] px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-warn">
          <span className="size-1.5 rounded-full bg-warn" aria-hidden />
          Simulation · illustrative data, nothing is uploaded
        </p>

        <ol className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:thin]">
          {ragStages.map((stage, index) => {
            const isActive = index === activeIndex;
            const isComplete = index < activeIndex;
            return (
              <li key={stage.id} className="shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setPlaying(false);
                    setActiveIndex(index);
                  }}
                  aria-current={isActive ? "step" : undefined}
                  className={cn(
                    "group flex min-w-[104px] flex-col gap-1.5 rounded-lg border px-3 py-2.5 text-left transition",
                    isActive
                      ? "border-cyan/50 bg-cyan/[0.08]"
                      : "border-line bg-white/[0.02] hover:border-line-strong"
                  )}
                >
                  <span
                    className={cn(
                      "font-mono text-[0.6rem]",
                      isActive ? "text-cyan" : isComplete ? "text-cyan/60" : "text-muted"
                    )}
                  >
                    {String(stage.index).padStart(2, "0")}
                  </span>
                  <span
                    className={cn(
                      "text-[0.76rem] font-semibold",
                      isActive ? "text-cream" : "text-muted group-hover:text-cream"
                    )}
                  >
                    {stage.shortTitle}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        <div className="mt-4 h-[3px] w-full overflow-hidden rounded-full bg-white/[0.06]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-accent to-cyan transition-[width] duration-500"
            style={{ width: `${((activeIndex + 1) / ragStages.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 p-5 sm:p-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div aria-live="polite">
          <p className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-cyan/80">
            Stage {active.index} of {ragStages.length}
          </p>
          <h4 className="mt-2 font-display text-xl font-semibold">{active.title}</h4>
          <p className="mt-1 text-[0.88rem] text-cream/85">{active.summary}</p>
          <p className="mt-3 text-[0.86rem] leading-relaxed text-muted">{active.detail}</p>
        </div>

        <div className="rounded-xl border border-line bg-ink/60 p-4">
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-muted">
            Sample payload · simulated
          </p>
          <dl className="mt-3 space-y-2.5">
            {active.sample.map((row) => (
              <div key={row.label} className="flex flex-col gap-0.5 border-b border-line/60 pb-2 last:border-0 last:pb-0">
                <dt className="text-[0.7rem] text-muted">{row.label}</dt>
                <dd
                  className={cn(
                    "break-words text-[0.78rem] text-cream/90",
                    row.mono !== false && "font-mono text-[0.72rem]"
                  )}
                >
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
