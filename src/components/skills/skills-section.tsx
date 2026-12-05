import Image from "next/image";
import { SectionHeading } from "@/components/ui/section-heading";
import { SolarSystem, type OrbitConfig, type SolarSystemItem } from "@/components/ui/solar-system";
import { SkillIcon } from "./skill-icon";
import { skillGroups, type SkillGroup } from "@/data/skills";

function toItem(group: SkillGroup): SolarSystemItem {
  const primaryProject = group.relatedProjects[0];
  return {
    id: group.id,
    label: group.short,
    type: group.label,
    badge: `${group.skills.length} skills`,
    desc: group.description,
    color: group.accent,
    icon: group.icon,
    meta: group.skills,
    code: primaryProject ? `projects/${primaryProject}` : undefined,
    href: primaryProject ? `/projects/${primaryProject}` : undefined,
    hrefLabel: "Related case study",
  };
}

function groupOf(id: SkillGroup["id"]): SkillGroup {
  const group = skillGroups.find((entry) => entry.id === id);
  if (!group) throw new Error(`Unknown skill group: ${id}`);
  return group;
}

const orbits: OrbitConfig[] = [
  {
    id: "intelligence",
    name: "Intelligence",
    radiusPx: 118,
    speed: 36,
    items: [toItem(groupOf("ai-ml")), toItem(groupOf("gen-ai"))],
  },
  {
    id: "engineering",
    name: "Engineering",
    radiusPx: 184,
    speed: 52,
    items: [
      toItem(groupOf("programming")),
      toItem(groupOf("backend")),
      toItem(groupOf("data-bi")),
    ],
  },
  {
    id: "platform",
    name: "Platform",
    radiusPx: 250,
    speed: 68,
    items: [toItem(groupOf("cloud-devops")), toItem(groupOf("tools"))],
  },
];

const totalSkills = skillGroups.reduce((total, group) => total + group.skills.length, 0);

export function SkillsSection() {
  return (
    <section id="skills" className="relative border-b border-line py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 grid-backdrop opacity-40" aria-hidden />
      <div className="shell relative">
        <SectionHeading
          index="02"
          eyebrow="Skills"
          title={
            <>
              A technology solar system,
              <br />
              <span className="text-muted">not a list of percentages.</span>
            </>
          }
          description="Seven skill groups orbit the centre of the stack I actually build with. Select a planet to inspect its technologies and the project it appears in; every skill also has its own 3D icon tile below. No proficiency scores — the projects are the evidence."
        />

        <div className="mt-12">
          <SolarSystem
            title="The stack in orbit"
            description="Three orbits: intelligence, engineering and platform. Drag-free and pointer-friendly — select a planet, filter an orbit, or pause the motion."
            centerLogo={
              <span className="relative block size-full">
                <Image
                  src="/images/avatar-3d.jpg"
                  alt="Pranav Sharma, 3D avatar"
                  fill
                  sizes="120px"
                  className="object-cover"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-[#04060c]/70 to-transparent" />
              </span>
            }
            centerLogoAlt="Pranav Sharma — AI Engineer"
            orbits={orbits}
            footer={
              <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[0.62rem] uppercase tracking-[0.1em] text-muted">
                <span>
                  {totalSkills} skills · {skillGroups.length} orbits
                </span>
                <span className="text-cyan/70">3D group icons generated for this site</span>
              </div>
            }
          />
        </div>

        <div className="mt-14 border-t border-line pt-10">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h3 className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-muted">
              All skills — 3D icon view
            </h3>
            <p className="font-mono text-[0.6rem] uppercase tracking-[0.1em] text-muted/70">
              Hover a card to tilt its tiles
            </p>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {skillGroups.map((group) => (
              <div
                key={group.id}
                className="group rounded-xl border border-line bg-white/[0.02] p-4 transition hover:border-line-strong"
              >
                <div className="flex items-center gap-3">
                  <span className="relative size-9 shrink-0 overflow-hidden rounded-full border border-white/15 bg-ink">
                    <Image
                      src={group.icon}
                      alt=""
                      aria-hidden
                      fill
                      sizes="36px"
                      className="object-cover mix-blend-screen"
                    />
                  </span>
                  <div className="min-w-0">
                    <h4 className="truncate text-[0.85rem] font-semibold text-cream">
                      {group.label}
                    </h4>
                    <p className="font-mono text-[0.58rem] uppercase tracking-[0.1em] text-muted">
                      {group.skills.length} skills
                    </p>
                  </div>
                  <span
                    className="ml-auto size-1.5 shrink-0 rounded-full"
                    style={{ background: group.accent }}
                    aria-hidden
                  />
                </div>

                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="group/chip inline-flex items-center gap-1.5 rounded-md border border-line bg-white/[0.03] py-1 pl-1 pr-2 text-[0.72rem] text-cream/85"
                    >
                      <SkillIcon skill={skill} accent={group.accent} size="sm" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
