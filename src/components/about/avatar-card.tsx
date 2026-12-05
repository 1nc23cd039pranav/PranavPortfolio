"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { MapPin, Sparkles } from "lucide-react";
import { profile } from "@/data/profile";

export function AvatarCard() {
  const frameRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  function handleMove(event: React.PointerEvent<HTMLDivElement>) {
    const node = frameRef.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = node.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: py * -8, y: px * 10 });
  }

  return (
    <div className="panel overflow-hidden">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <p className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-muted">
          3D avatar · stylized
        </p>
        <span className="inline-flex items-center gap-1 rounded-full border border-cyan/30 bg-cyan/[0.07] px-2 py-0.5 font-mono text-[0.58rem] uppercase tracking-[0.1em] text-cyan">
          <Sparkles className="size-2.5" aria-hidden />
          Realtime tilt
        </span>
      </div>

      <div
        ref={frameRef}
        onPointerMove={handleMove}
        onPointerLeave={() => setTilt({ x: 0, y: 0 })}
        className="relative bg-[radial-gradient(ellipse_at_50%_30%,rgba(47,123,255,0.22),transparent_65%)] px-4 pt-4"
        style={{ perspective: "900px" }}
      >
        <div
          className="relative overflow-hidden rounded-xl border border-line-strong shadow-[0_30px_60px_-30px_rgba(0,0,0,0.9)] transition-transform duration-200 ease-out"
          style={{
            transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
            transformStyle: "preserve-3d",
          }}
        >
          <Image
            src="/images/avatar-3d.jpg"
            alt="Stylized 3D avatar of Pranav Sharma"
            width={880}
            height={1184}
            priority={false}
            className="h-auto w-full object-cover"
            sizes="(min-width: 1024px) 420px, 90vw"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04060c] via-transparent to-transparent opacity-90" />
          <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10" />

          <div className="absolute inset-x-0 bottom-0 p-4">
            <p className="font-display text-lg font-semibold leading-tight text-cream">
              {profile.name}
            </p>
            <p className="mt-0.5 inline-flex items-center gap-1.5 text-[0.72rem] text-cyan">
              <span className="size-1.5 rounded-full bg-cyan soft-pulse" aria-hidden />
              AI Engineer · Building intelligent systems
            </p>
            <p className="mt-1.5 inline-flex items-center gap-1 text-[0.68rem] text-muted">
              <MapPin className="size-3" aria-hidden />
              {profile.location}
            </p>
          </div>
        </div>
      </div>

      <p className="px-5 py-3 text-[0.72rem] leading-relaxed text-muted">
        A stylized 3D render created for this site from a portrait photo, not a scanned or
        rigged character model. Move your pointer across it to tilt the frame.
      </p>
    </div>
  );
}
