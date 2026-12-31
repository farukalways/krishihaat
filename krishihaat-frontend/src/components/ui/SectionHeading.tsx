import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Reveal } from "./Reveal";

interface Props {
  title: ReactNode;
  description?: ReactNode;
  eyebrow?: string;
  className?: string;
}

export function SectionHeading({ title, description, eyebrow, className }: Props) {
  const gap = eyebrow ? "mt-3" : "mt-2";
  return (
    <Reveal className={cn("max-w-2xl", className)}>
      {eyebrow && <p className="text-sm font-bold uppercase tracking-[.18em] text-gold">{eyebrow}</p>}
      <h2 className={cn("font-display text-3xl font-semibold tracking-tight text-pg sm:text-4xl", eyebrow && "mt-3")}>
        {title}
      </h2>
      {description && <p className={cn(gap, "text-slate")}>{description}</p>}
    </Reveal>
  );
}
