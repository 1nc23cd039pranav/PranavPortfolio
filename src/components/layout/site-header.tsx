"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowDownToLine, Menu, X } from "lucide-react";
import { navItems } from "@/lib/nav";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") {
      setActive("");
      return;
    }
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((element): element is HTMLElement => Boolean(element));

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0.01, 0.25, 0.5] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled || open
          ? "border-b border-line bg-ink/85 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <div className="shell flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="group flex items-center gap-2.5 font-display text-[0.95rem] font-semibold tracking-tight"
          aria-label={`${profile.name} — home`}
        >
          <span className="relative flex size-8 items-center justify-center rounded-lg border border-cyan/40 bg-cyan/10 font-mono text-[0.7rem] text-cyan">
            PS
            <span className="absolute -right-0.5 -top-0.5 size-1.5 rounded-full bg-cyan soft-pulse" />
          </span>
          <span className="hidden sm:inline">
            PRANAV<span className="text-cyan">.AI</span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.id}>
                <Link
                  href={item.href}
                  aria-current={pathname === "/" && active === item.id ? "true" : undefined}
                  className={cn(
                    "rounded-full px-3 py-2 text-[0.82rem] font-medium transition-colors",
                    pathname === "/" && active === item.id
                      ? "bg-white/[0.06] text-cream"
                      : "text-muted hover:text-cream"
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={profile.resumePath}
            download={profile.resumeFileName}
            className="hidden items-center gap-2 rounded-full border border-line-strong bg-white/[0.03] px-4 py-2 text-[0.8rem] font-semibold text-cream transition hover:border-cyan/60 hover:text-cyan sm:inline-flex"
          >
            <ArrowDownToLine className="size-3.5" aria-hidden />
            Résumé
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex size-10 items-center justify-center rounded-lg border border-line bg-white/[0.03] text-cream transition hover:border-cyan/50 lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        hidden={!open}
        className="border-t border-line bg-ink/95 backdrop-blur-xl lg:hidden"
      >
        <nav aria-label="Mobile" className="shell py-4">
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => (
              <li key={item.id}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-lg px-3 py-3 text-sm font-medium text-muted transition hover:bg-white/[0.04] hover:text-cream"
                >
                  {item.label}
                  <span aria-hidden className="font-mono text-[0.65rem] text-cyan/70">
                    0{navItems.findIndex((entry) => entry.id === item.id) + 1}
                  </span>
                </Link>
              </li>
            ))}
            <li className="pt-1">
              <a
                href={profile.resumePath}
                download={profile.resumeFileName}
                className="flex items-center justify-between rounded-lg border border-cyan/30 bg-cyan/10 px-3 py-3 text-sm font-semibold text-cyan"
              >
                Download résumé
                <ArrowDownToLine className="size-4" aria-hidden />
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
