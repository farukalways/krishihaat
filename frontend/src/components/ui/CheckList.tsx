import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

interface Props {
  items: ReactNode[];
  /** "tight" for short bullet lists inside cards, "roomy" for longer sentences. */
  spacing?: "tight" | "roomy";
  className?: string;
}

export function CheckList({ items, spacing = "tight", className }: Props) {
  return (
    <ul className={cn(spacing === "tight" ? "space-y-2 text-sm" : "space-y-3 text-sm text-slate", className)}>
      {items.map((item, i) => (
        <li key={i} className={cn("flex", spacing === "tight" ? "gap-2" : "gap-2.5")}>
          <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
