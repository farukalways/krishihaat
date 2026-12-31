import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Icon, type IconName } from "./Icon";

const TONES = {
  green: "bg-pg text-white",
  dark: "bg-ds text-white",
  brown: "bg-[#8A6204] text-white",
  gold: "bg-gold text-ds",
  goldSoft: "bg-gold/15 text-[#8A6204]",
  outline: "border border-pg text-pg",
  outlineSoft: "border border-pg/30 bg-white text-pg",
} as const;

const SIZES = { sm: "px-2.5 py-0.5", md: "px-3 py-1" } as const;

interface Props {
  tone: keyof typeof TONES;
  size?: keyof typeof SIZES;
  bold?: boolean;
  /** Slightly larger icon and gap. */
  roomy?: boolean;
  icon?: IconName;
  className?: string;
  children: ReactNode;
}

export function Badge({ tone, size = "sm", bold, roomy, icon, className, children }: Props) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full text-xs",
        roomy ? "gap-1.5" : "gap-1",
        bold ? "font-bold" : "font-semibold",
        TONES[tone],
        SIZES[size],
        className,
      )}
    >
      {icon && <Icon name={icon} className={roomy ? "h-3.5 w-3.5" : "h-3 w-3"} />}
      {children}
    </span>
  );
}
