import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/data/profile";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-ink-soft">
      <div className="shell py-12">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-sm">
            <p className="font-display text-lg font-semibold">
              PRANAV<span className="text-cyan">.AI</span>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              AI engineer building machine-learning systems, computer-vision pipelines and
              retrieval-augmented applications. Based in {profile.location}.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-3 py-1 font-mono text-[0.68rem] text-muted">
              <span className="size-1.5 rounded-full bg-cyan" aria-hidden />
              {profile.availability}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <div>
              <h2 className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-muted">
                Explore
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {[
                  { label: "About", href: "/#about" },
                  { label: "Skills", href: "/#skills" },
                  { label: "Projects", href: "/#projects" },
                  { label: "AI Lab", href: "/#ai-lab" },
                ].map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="text-muted transition hover:text-cream">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-muted">
                Case studies
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {[
                  { label: "Pothole Detection", href: "/projects/pothole-detection" },
                  { label: "TraceBloom", href: "/projects/tracebloom" },
                  { label: "Knowledge Assistant", href: "/projects/knowledge-assistant" },
                ].map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="text-muted transition hover:text-cream">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-muted">
                Elsewhere
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-muted transition hover:text-cream"
                  >
                    <Github className="size-3.5" aria-hidden /> GitHub
                  </a>
                </li>
                <li>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-muted transition hover:text-cream"
                  >
                    <Linkedin className="size-3.5" aria-hidden /> LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-2 text-muted transition hover:text-cream"
                  >
                    <Mail className="size-3.5" aria-hidden /> Email
                  </a>
                </li>
                <li>
                  <a
                    href={profile.resumePath}
                    download={profile.resumeFileName}
                    className="text-muted transition hover:text-cream"
                  >
                    Résumé (PDF)
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-[0.75rem] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {profile.name}. Built with Next.js, React Three Fiber and
            Tailwind CSS.
          </p>
          <p>
            3D interaction components by{" "}
            <a
              href="https://www.vengenceui.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan/80 underline decoration-cyan/30 underline-offset-2 hover:text-cyan"
            >
              Vengeance UI
            </a>
            . Illustrations generated for this site — see{" "}
            <span className="font-mono text-cream/70">docs/ASSETS.md</span>.
          </p>
        </div>
      </div>
    </footer>
  );
}
