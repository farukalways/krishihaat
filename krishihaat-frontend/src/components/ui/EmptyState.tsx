import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

function BasketArt({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="48" r="46" fill="#F7F8F5"/><path d="M22 54h52l-5 22H27z" fill="#E5E7E0"/><path d="M32 54c0-18 32-18 32 0" fill="none" stroke="#C48C08" strokeWidth="5"/><path d="M40 34c3-8 13-8 16 0" stroke="#1A3518" strokeWidth="3.500" fill="none" strokeLinecap="round"/></svg>
  );
}

interface Props {
  title: ReactNode;
  description: ReactNode;
  action: ReactNode;
  /** Dashed box for "no results"; solid for "not found". */
  variant?: "dashed" | "solid";
  /** The not-found card is narrower and larger. */
  compact?: boolean;
  as?: "h1" | "h2";
}

/** The basket illustration with a heading, a sentence and one action. */
export function EmptyState({ title, description, action, variant = "dashed", compact, as: Heading = "h2" }: Props) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-line bg-white px-6 py-16 text-center",
        variant === "dashed" && "border-dashed",
        compact && "enter mx-auto max-w-xl",
      )}
    >
      <BasketArt className={cn("mx-auto", compact ? "h-24 w-24" : "h-20 w-20")} />
      <Heading className={cn("font-display font-semibold text-pg", compact ? "mt-5 text-3xl" : "mt-4 text-2xl")}>
        {title}
      </Heading>
      <p className={cn("mx-auto mt-2 text-slate", compact ? "max-w-sm" : "max-w-md")}>{description}</p>
      <div className={compact ? "mt-7" : "mt-6"}>{action}</div>
    </div>
  );
}
