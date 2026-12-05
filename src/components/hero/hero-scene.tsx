"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";

const NeuralScene = dynamic(() => import("./neural-scene"), {
  ssr: false,
  loading: () => <CoreFallback label="Loading neural core…" />,
});

function CoreFallback({ label }: { label: string }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center" role="presentation">
      <div className="relative flex size-[min(78vw,420px)] items-center justify-center">
        <div className="absolute inset-0 rounded-full border border-cyan/20" />
        <div className="absolute inset-[12%] rounded-full border border-accent/30" />
        <div className="absolute inset-[26%] rounded-full border border-cyan/15" />
        <div className="absolute inset-[20%] rounded-full bg-[radial-gradient(circle,rgba(47,123,255,0.28),transparent_68%)] blur-xl" />
        <div className="relative flex size-28 items-center justify-center rounded-full border border-cyan/30 bg-[radial-gradient(circle,rgba(46,230,214,0.22),rgba(4,6,12,0.9))] font-mono text-[0.65rem] uppercase tracking-[0.18em] text-cyan/80">
          AI core
        </div>
      </div>
      <span className="sr-only">{label}</span>
    </div>
  );
}

class SceneBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    // The static fallback remains available; nothing is logged with user data.
  }

  render() {
    if (this.state.failed) return this.props.fallback;
    return this.props.children;
  }
}

export function HeroScene() {
  const reduced = useReducedMotion();
  const hostRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);
  const [lowPower, setLowPower] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const query = window.matchMedia("(max-width: 768px), (pointer: coarse)");
    const update = () => setLowPower(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const node = hostRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => setInView(entries.some((entry) => entry.isIntersecting)),
      { threshold: 0.05 }
    );
    observer.observe(node);
    const onVisibility = () => setPageVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const animate = !reduced && inView && pageVisible;

  return (
    <div ref={hostRef} className="absolute inset-0">
      {mounted ? (
        <SceneBoundary fallback={<CoreFallback label="Static neural core illustration" />}>
          <NeuralScene animate={animate} lowPower={lowPower} />
        </SceneBoundary>
      ) : (
        <CoreFallback label="Static neural core illustration" />
      )}
    </div>
  );
}
