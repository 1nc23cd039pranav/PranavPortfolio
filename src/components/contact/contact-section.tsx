import Image from "next/image";
import { ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { GlowBorderCard } from "@/components/ui/glow-border-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { CopyEmail } from "./copy-email";
import { profile } from "@/data/profile";

const links = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: Mail,
  },
  {
    label: "LinkedIn",
    value: "in/pranav-sharma039",
    href: profile.linkedin,
    icon: Linkedin,
  },
  {
    label: "GitHub",
    value: "1nc23cd039pranav",
    href: profile.github,
    icon: Github,
  },
  {
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phone.replace(/\s/g, "")}`,
    icon: Phone,
  },
];

export function ContactSection() {
  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="shell">
        <SectionHeading
          index="06"
          eyebrow="Contact"
          title={
            <>
              Building something that needs
              <br />
              <span className="text-muted">a working system, not a slide deck?</span>
            </>
          }
          description="I am looking for AI/ML internships and entry-level engineering roles where I can take a problem from data through model, API and interface. Direct email is the fastest route."
        />

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-stretch">
          <GlowBorderCard
            width="100%"
            height="auto"
            borderRadius="1.25rem"
            colorPreset="ocean"
            animationDuration={9}
            borderWidth="0.8em"
            blurAmount="1.1em"
            inset="-0.7em"
            className="bg-[#060c16]/90"
          >
            <div className="w-full px-2 py-6 sm:px-6 sm:py-8">
              <div className="flex items-center gap-3">
                <span className="relative size-11 shrink-0 overflow-hidden rounded-full border border-cyan/30">
                  <Image
                    src={profile.avatarPath}
                    alt="Pranav Sharma, 3D avatar"
                    fill
                    sizes="44px"
                    className="object-cover"
                  />
                </span>
                <p className="font-mono text-[0.62rem] uppercase leading-relaxed tracking-[0.16em] text-cyan/80">
                  Available · {profile.availability}
                </p>
              </div>
              <h3 className="mt-3 font-display text-2xl font-semibold sm:text-3xl">
                Let&apos;s talk about the system you need.
              </h3>
              <p className="mt-3 max-w-md text-[0.9rem] leading-relaxed text-muted">
                Send a short note about the problem, the data you have and what a useful outcome
                looks like. I reply from Bengaluru, usually within a day.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${profile.email}?subject=AI%20engineering%20opportunity`}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-[#1fb8ff] px-5 py-2.5 text-[0.82rem] font-semibold text-white shadow-[0_12px_30px_-14px_rgba(47,123,255,0.9)] transition hover:brightness-110"
                >
                  <Mail className="size-3.5" aria-hidden />
                  Email Pranav
                </a>
                <a
                  href={profile.resumePath}
                  download={profile.resumeFileName}
                  className="inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-2.5 text-[0.82rem] font-medium text-cream transition hover:border-cyan/50 hover:text-cyan"
                >
                  Download résumé
                  <ArrowUpRight className="size-3.5" aria-hidden />
                </a>
              </div>

              <div className="mt-5">
                <CopyEmail />
              </div>
            </div>
          </GlowBorderCard>

          <div className="panel p-6 sm:p-8">
            <h3 className="font-display text-lg font-semibold">Direct channels</h3>
            <ul className="mt-5 divide-y divide-line">
              {links.map((link) => {
                const Icon = link.icon;
                const external = link.href.startsWith("http");
                return (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="group flex items-center justify-between gap-4 py-3.5"
                    >
                      <span className="flex items-center gap-3">
                        <span className="flex size-8 items-center justify-center rounded-lg border border-line bg-white/[0.03] text-muted transition group-hover:border-cyan/40 group-hover:text-cyan">
                          <Icon className="size-3.5" aria-hidden />
                        </span>
                        <span>
                          <span className="block text-[0.78rem] text-muted">{link.label}</span>
                          <span className="block text-[0.86rem] text-cream">{link.value}</span>
                        </span>
                      </span>
                      <ArrowUpRight
                        className="size-3.5 text-muted transition group-hover:text-cyan"
                        aria-hidden
                      />
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="mt-6 flex items-start gap-2 rounded-lg border border-line bg-white/[0.02] px-3 py-2.5 text-[0.78rem] text-muted">
              <MapPin className="mt-0.5 size-3.5 shrink-0 text-cyan/70" aria-hidden />
              <p>
                {profile.location}. Open to remote and Bengaluru-based roles. Phone number is
                public by choice; the email form is intentionally omitted so nothing pretends to
                deliver a message.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
