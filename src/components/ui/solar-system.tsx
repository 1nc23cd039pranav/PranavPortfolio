"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Interactive 3D solar-system orbit component.
 *
 * Implements the public API of the Vengeance UI "Solar System" component
 * (https://www.vengenceui.com/components/solar-system). The upstream registry
 * entry currently returns 404, so this implementation follows the documented
 * `orbits` / `SolarSystemItem` contract directly.
 */

export interface SolarSystemItem {
  id: string;
  label: string;
  type: string;
  badge?: string;
  desc: string;
  color: string;
  /** Image or icon path rendered inside the planet. */
  icon?: string;
  /** Inline SVG / node alternative to `icon`. */
  svg?: ReactNode;
  code?: string;
  meta?: string[];
  href?: string;
  hrefLabel?: string;
}

export interface OrbitConfig {
  id: string;
  name: string;
  radiusPx: number;
  speed: number;
  items: SolarSystemItem[];
}

export interface SolarSystemProps {
  title?: string;
  description?: string;
  centerLogo?: ReactNode;
  centerLogoAlt?: string;
  orbits: OrbitConfig[];
  className?: string;
  footer?: ReactNode;
}

const BASE_STAGE = 560;
const ELLIPSE = 0.56;

function pointOnOrbit(radius: number, angleDeg: number) {
  const angle = (angleDeg * Math.PI) / 180;
  return { x: Math.cos(angle) * radius, y: Math.sin(angle) * radius * ELLIPSE };
}

export function SolarSystem({
  title = "Compatible with your stack",
  description,
  centerLogo,
  centerLogoAlt = "Core",
  orbits,
  className,
  footer,
}: SolarSystemProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const planetRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const timeRef = useRef(0);
  const hoverRef = useRef(false);

  const [scale, setScale] = useState(1);
  const [paused, setPaused] = useState(false);
  const [activeOrbit, setActiveOrbit] = useState<string>("all");
  const [selectedId, setSelectedId] = useState(() => orbits[0]?.items[0]?.id ?? "");

  const orbitsRef = useRef(orbits);
  const scaleRef = useRef(scale);
  const pausedRef = useRef(paused);
  orbitsRef.current = orbits;
  scaleRef.current = scale;
  pausedRef.current = paused;

  useEffect(() => {
    const node = stageRef.current;
    if (!node) return;
    const observer = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect.width ?? BASE_STAGE;
      // Leave room for the planets' own diameter so the outer orbit never clips.
      setScale(Math.min(1, Math.max(180, width - 56) / BASE_STAGE));
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let last: number | null = null;

    const tick = (now: number) => {
      const delta = last === null ? 0 : Math.min(64, now - last);
      last = now;

      const shouldAnimate =
        !pausedRef.current &&
        !hoverRef.current &&
        !reduced.matches &&
        document.visibilityState === "visible";

      if (shouldAnimate) timeRef.current += delta;
      const seconds = timeRef.current / 1000;

      orbitsRef.current.forEach((orbit, orbitIndex) => {
        const radius = orbit.radiusPx * scaleRef.current;
        orbit.items.forEach((item, itemIndex) => {
          const startAngle = (itemIndex / orbit.items.length) * 360 + orbitIndex * 26;
          const angle = startAngle + (seconds * 360) / orbit.speed;
          const { x, y } = pointOnOrbit(radius, angle);
          const element = planetRefs.current[item.id];
          if (element) {
            element.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
          }
        });
      });

      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  const allItems = useMemo(
    () => orbits.flatMap((orbit) => orbit.items.map((item) => ({ ...item, orbit: orbit.name }))),
    [orbits]
  );
  const selected = allItems.find((item) => item.id === selectedId) ?? allItems[0];

  return (
    <div className={cn("panel overflow-hidden", className)}>
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line px-5 py-5 sm:px-6">
        <div className="max-w-md">
          <p className="eyebrow">Tech ecosystem</p>
          <h3 className="mt-2 font-display text-xl font-semibold sm:text-2xl">{title}</h3>
          {description ? (
            <p className="mt-2 text-[0.82rem] leading-relaxed text-muted">{description}</p>
          ) : null}
        </div>
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white/[0.03] px-3 py-1.5 font-mono text-[0.65rem] uppercase tracking-[0.1em] text-muted transition hover:border-cyan/40 hover:text-cyan"
          aria-pressed={paused}
        >
          {paused ? <Play className="size-3" aria-hidden /> : <Pause className="size-3" aria-hidden />}
          {paused ? "Resume orbits" : "Pause orbits"}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 p-5 sm:p-6 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
        <div className="min-w-0">
          <div className="mb-4 flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setActiveOrbit("all")}
              aria-pressed={activeOrbit === "all"}
              className={cn(
                "rounded-full border px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.1em] transition",
                activeOrbit === "all"
                  ? "border-cyan/50 bg-cyan/[0.08] text-cyan"
                  : "border-line text-muted hover:text-cream"
              )}
            >
              All orbits
            </button>
            {orbits.map((orbit) => (
              <button
                key={orbit.id}
                type="button"
                onClick={() => setActiveOrbit(orbit.id)}
                aria-pressed={activeOrbit === orbit.id}
                className={cn(
                  "rounded-full border px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.1em] transition",
                  activeOrbit === orbit.id
                    ? "border-cyan/50 bg-cyan/[0.08] text-cyan"
                    : "border-line text-muted hover:text-cream"
                )}
              >
                {orbit.name}
              </button>
            ))}
          </div>

          <div ref={stageRef} className="relative mx-auto aspect-square w-full max-w-[560px]">
            <div
              className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(47,123,255,0.2),transparent_62%)] blur-2xl"
              aria-hidden
            />

            {orbits.map((orbit) => {
              const radius = orbit.radiusPx * scale;
              const dimmed = activeOrbit !== "all" && activeOrbit !== orbit.id;
              return (
                <div
                  key={orbit.id}
                  className="absolute left-1/2 top-1/2 rounded-full border"
                  style={{
                    width: radius * 2,
                    height: radius * 2,
                    transform: "translate(-50%, -50%) scaleY(0.56)",
                    borderColor: dimmed ? "rgba(140,170,210,0.07)" : "rgba(140,170,210,0.2)",
                    background: dimmed
                      ? "transparent"
                      : "radial-gradient(circle, rgba(47,123,255,0.03), transparent 70%)",
                  }}
                  aria-hidden
                />
              );
            })}

            {orbits.map((orbit, orbitIndex) => {
              const radius = orbit.radiusPx * scale;
              const dimmed = activeOrbit !== "all" && activeOrbit !== orbit.id;
              return orbit.items.map((item, itemIndex) => {
                const startAngle = (itemIndex / orbit.items.length) * 360 + orbitIndex * 26;
                const { x, y } = pointOnOrbit(radius, startAngle);
                const isSelected = item.id === selectedId;
                return (
                  <div
                    key={item.id}
                    ref={(node) => {
                      planetRefs.current[item.id] = node;
                    }}
                    className="absolute left-1/2 top-1/2"
                    style={{
                      transform: `translate(-50%, -50%) translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`,
                      willChange: "transform",
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedId(item.id)}
                      onPointerEnter={() => {
                        hoverRef.current = true;
                      }}
                      onPointerLeave={() => {
                        hoverRef.current = false;
                      }}
                      onFocus={() => {
                        hoverRef.current = true;
                      }}
                      onBlur={() => {
                        hoverRef.current = false;
                      }}
                      aria-pressed={isSelected}
                      aria-label={`${item.label} — ${item.type}`}
                      title={item.label}
                      className={cn(
                        "group relative flex size-10 items-center justify-center rounded-full border transition sm:size-12",
                        isSelected
                          ? "border-transparent ring-2 ring-cyan/70"
                          : "border-white/15 hover:border-white/40",
                        dimmed ? "opacity-25" : "opacity-100"
                      )}
                      style={{
                        background: `radial-gradient(circle at 30% 25%, ${item.color}40, rgba(5,8,15,0.95) 70%)`,
                        boxShadow: isSelected
                          ? `0 0 26px -6px ${item.color}`
                          : `0 0 14px -8px ${item.color}`,
                      }}
                    >
                      {item.icon ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={item.icon}
                          alt=""
                          aria-hidden
                          className="size-full rounded-full object-cover mix-blend-screen"
                          draggable={false}
                        />
                      ) : (
                        <span className="flex size-full items-center justify-center text-cream">
                          {item.svg}
                        </span>
                      )}
                      <span
                        className="pointer-events-none absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded border border-line bg-ink/90 px-1.5 py-0.5 text-[0.58rem] text-cream opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100"
                        aria-hidden
                      >
                        {item.label}
                      </span>
                    </button>
                  </div>
                );
              });
            })}

            {/* centre */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="relative flex size-[104px] items-center justify-center sm:size-[120px]">
                <span className="absolute inset-0 rounded-full border border-cyan/30" aria-hidden />
                <span className="absolute -inset-2 rounded-full bg-cyan/10 blur-xl" aria-hidden />
                <div className="relative size-[86px] overflow-hidden rounded-full border border-cyan/40 bg-surface sm:size-[100px]">
                  {centerLogo ?? (
                    <span className="flex size-full items-center justify-center font-display text-lg text-cyan">
                      AI
                    </span>
                  )}
                </div>
                <span className="sr-only">{centerLogoAlt}</span>
              </div>
            </div>
          </div>

          <p className="mt-3 text-center font-mono text-[0.6rem] uppercase tracking-[0.14em] text-muted">
            Select a planet to inspect · {allItems.length} skill groups in orbit
          </p>
        </div>

        {/* detail panel */}
        <div className="min-w-0 rounded-xl border border-line bg-ink/50 p-4 sm:p-5" aria-live="polite">
          {selected ? (
            <>
              <div className="flex items-center gap-2">
                <span
                  className="size-2 rounded-full"
                  style={{ background: selected.color }}
                  aria-hidden
                />
                <p className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted">
                  {selected.type}
                  {selected.badge ? ` · ${selected.badge}` : ""}
                </p>
              </div>
              <h4 className="mt-2 font-display text-xl font-semibold">{selected.label}</h4>
              <p className="mt-2 text-[0.85rem] leading-relaxed text-muted">{selected.desc}</p>

              {selected.meta?.length ? (
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {selected.meta.map((entry) => (
                    <li
                      key={entry}
                      className="rounded-md border border-line bg-white/[0.03] px-2 py-0.5 font-mono text-[0.65rem] text-cream/85"
                    >
                      {entry}
                    </li>
                  ))}
                </ul>
              ) : null}

              {selected.code ? (
                <pre className="mt-4 overflow-x-auto rounded-lg border border-line bg-[#05080f] p-3 font-mono text-[0.68rem] leading-relaxed text-cyan/80">
                  <code>{selected.code}</code>
                </pre>
              ) : null}

              <div className="mt-4 flex items-center justify-between gap-3 border-t border-line pt-3">
                <span className="font-mono text-[0.6rem] uppercase tracking-[0.1em] text-muted">
                  Orbit · {selected.orbit}
                </span>
                {selected.href ? (
                  <Link
                    href={selected.href}
                    className="inline-flex items-center gap-1.5 text-[0.78rem] font-semibold text-cream transition hover:text-cyan"
                  >
                    {selected.hrefLabel ?? "Explore"}
                    <ArrowUpRight className="size-3.5" aria-hidden />
                  </Link>
                ) : null}
              </div>
            </>
          ) : null}
        </div>
      </div>

      {footer ? <div className="border-t border-line px-5 py-4 sm:px-6">{footer}</div> : null}
    </div>
  );
}

export default SolarSystem;
