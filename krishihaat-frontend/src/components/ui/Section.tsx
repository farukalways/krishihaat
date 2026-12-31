import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Container } from "./Container";

const TONES = { white: "bg-white", mist: "bg-mist" } as const;

interface Props {
  id?: string;
  tone: keyof typeof TONES;
  className?: string;
  containerClassName?: string;
  children: ReactNode;
}

/** A full-width band with the standard vertical rhythm and a centred container. */
export function Section({ id, tone, className, containerClassName, children }: Props) {
  return (
    <section id={id} className={cn("py-20 sm:py-24", TONES[tone], className)}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
