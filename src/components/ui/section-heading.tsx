import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: {
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <p className="eyebrow flex items-center gap-2 justify-start">
        <span className="inline-block h-px w-6 bg-cyan/60" aria-hidden />
        {index} / {eyebrow}
      </p>
      <h2 className="mt-4 font-display text-[clamp(1.75rem,3.6vw,2.6rem)] font-semibold leading-[1.12]">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 max-w-2xl text-[0.95rem] leading-relaxed text-muted">{description}</p>
      ) : null}
    </div>
  );
}
