"use client";

import Image from "next/image";
import { useState } from "react";
import { ScanEye } from "lucide-react";
import { cn } from "@/lib/utils";

interface Detection {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  confidence: number;
  severity: "Low" | "Medium" | "High";
}

// Positions and scores are illustrative and exist only to demonstrate how the
// pothole detector's output would be presented. No model runs in the browser.
const detections: Detection[] = [
  { id: "d1", x: 12, y: 60, w: 22, h: 24, confidence: 0.94, severity: "High" },
  { id: "d2", x: 43, y: 52, w: 16, h: 16, confidence: 0.87, severity: "Medium" },
  { id: "d3", x: 66, y: 66, w: 19, h: 18, confidence: 0.72, severity: "Low" },
  { id: "d4", x: 82, y: 46, w: 11, h: 11, confidence: 0.58, severity: "Low" },
];

const severityStyles: Record<Detection["severity"], string> = {
  High: "border-rose-400/70 text-rose-300",
  Medium: "border-warn/70 text-warn",
  Low: "border-cyan/70 text-cyan",
};

export function VisionDemo() {
  const [threshold, setThreshold] = useState(0.6);
  const [showBoxes, setShowBoxes] = useState(true);
  const visible = detections.filter((detection) => detection.confidence >= threshold);

  return (
    <div className="panel overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4">
        <div>
          <h3 className="font-display text-lg font-semibold">Computer-vision demo</h3>
          <p className="mt-0.5 text-[0.78rem] text-muted">
            Pothole detection &amp; severity presentation
          </p>
        </div>
        <p className="inline-flex items-center gap-2 rounded-full border border-warn/30 bg-warn/[0.07] px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-warn">
          <ScanEye className="size-3" aria-hidden />
          Simulation
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 p-5 sm:p-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <div className="relative overflow-hidden rounded-xl border border-line bg-ink">
            <Image
              src="/images/pothole-sample.jpg"
              alt="Illustrative road photograph used to demonstrate bounding-box output."
              width={1248}
              height={832}
              className="h-auto w-full object-cover"
              sizes="(min-width: 1024px) 620px, 92vw"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(4,6,12,0.05),rgba(4,6,12,0.25))]"
              aria-hidden
            />
            {showBoxes
              ? visible.map((detection) => (
                  <div
                    key={detection.id}
                    className={cn(
                      "pointer-events-none absolute rounded border-2 transition-all duration-300",
                      severityStyles[detection.severity]
                    )}
                    style={{
                      left: `${detection.x}%`,
                      top: `${detection.y}%`,
                      width: `${detection.w}%`,
                      height: `${detection.h}%`,
                    }}
                  >
                    <span className="absolute -top-[1.35rem] left-0 whitespace-nowrap rounded-sm bg-ink/90 px-1.5 py-0.5 font-mono text-[0.58rem] leading-none">
                      pothole {detection.confidence.toFixed(2)}
                    </span>
                  </div>
                ))
              : null}
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-ink/80 px-3 py-2 font-mono text-[0.58rem] uppercase tracking-[0.1em] text-muted backdrop-blur">
              <span>sample_frame.jpg</span>
              <span>{visible.length} boxes above threshold</span>
            </div>
          </div>

          <p className="mt-3 text-[0.76rem] leading-relaxed text-muted">
            No image is uploaded and no model runs here. The boxes, scores and severities are
            authored sample output that mirrors the presentation layer of the pothole detector —
            a real inference endpoint is not deployed for this portfolio.
          </p>
        </div>

        <div className="space-y-5">
          <div className="flex items-center justify-between gap-4 rounded-lg border border-line bg-white/[0.02] px-3 py-2.5">
            <label htmlFor="boxes-toggle" className="text-[0.8rem] font-medium text-cream">
              Show detections
            </label>
            <button
              id="boxes-toggle"
              type="button"
              role="switch"
              aria-checked={showBoxes}
              onClick={() => setShowBoxes((value) => !value)}
              className={cn(
                "relative h-6 w-11 shrink-0 rounded-full border transition",
                showBoxes ? "border-cyan/60 bg-cyan/25" : "border-line bg-white/[0.06]"
              )}
            >
              <span className="sr-only">Toggle detection boxes</span>
              <span
                className={cn(
                  "absolute top-0.5 size-4 rounded-full transition-all",
                  showBoxes ? "left-[1.45rem] bg-cyan" : "left-0.5 bg-muted"
                )}
                aria-hidden
              />
            </button>
          </div>

          <div className="rounded-lg border border-line bg-white/[0.02] px-3 py-3">
            <div className="flex items-center justify-between">
              <label htmlFor="confidence" className="text-[0.8rem] font-medium text-cream">
                Confidence threshold
              </label>
              <span className="font-mono text-[0.72rem] text-cyan">{threshold.toFixed(2)}</span>
            </div>
            <input
              id="confidence"
              type="range"
              min={0.5}
              max={0.99}
              step={0.01}
              value={threshold}
              onChange={(event) => setThreshold(Number(event.target.value))}
              className="mt-3 w-full accent-[#2ee6d6]"
            />
          </div>

          <div>
            <p className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-muted">
              Output rows
            </p>
            <ul className="mt-2 space-y-1.5">
              {visible.length ? (
                visible.map((detection) => (
                  <li
                    key={detection.id}
                    className="flex items-center justify-between rounded-md border border-line px-2.5 py-1.5 text-[0.72rem]"
                  >
                    <span className="font-mono text-muted">{detection.id.toUpperCase()}</span>
                    <span className="flex items-center gap-2">
                      <span className="font-mono text-cream/80">
                        {detection.confidence.toFixed(2)}
                      </span>
                      <span
                        className={cn(
                          "rounded-full border px-1.5 py-0.5 font-mono text-[0.58rem]",
                          severityStyles[detection.severity]
                        )}
                      >
                        {detection.severity}
                      </span>
                    </span>
                  </li>
                ))
              ) : (
                <li className="rounded-md border border-line px-2.5 py-3 text-[0.72rem] text-muted">
                  No detections above this threshold. Lower the confidence filter to see the sample
                  rows.
                </li>
              )}
            </ul>
          </div>

          <p className="rounded-lg border border-line bg-ink/60 px-3 py-2.5 font-mono text-[0.62rem] leading-relaxed text-muted">
            A real deployment would validate the image server-side, run the model behind an
            authenticated endpoint and return measured confidences only.
          </p>
        </div>
      </div>
    </div>
  );
}
