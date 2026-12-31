import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

const VARIANTS = {
  gold: "bg-gold text-ds hover:brightness-110",
  green: "bg-pg text-white hover:bg-ds",
  outline: "border border-pg text-pg hover:bg-pg hover:text-white",
  line: "border border-line bg-white text-pg hover:border-gold",
  ghost: "text-pg hover:bg-mist",
  glass: "border border-white/40 bg-white/10 text-white backdrop-blur hover:bg-white hover:text-pg",
  muted: "cursor-not-allowed bg-line text-slate",
} as const;

const SIZES = {
  sm: "px-3.5 py-2 text-sm",
  md: "px-5 py-3",
  lg: "px-6 py-3.5 text-base",
  /** Full-width card button. */
  card: "block py-2.5 text-center text-sm",
  /** Full-width call to action. */
  block: "w-full py-3.5 text-base",
} as const;

export interface ButtonStyle {
  variant?: keyof typeof VARIANTS;
  size?: keyof typeof SIZES;
  weight?: "semibold" | "bold";
  /** Adds a lift on hover and a soft shadow (hero and purchase buttons). */
  raised?: boolean;
  className?: string;
}

export function buttonClass({ variant = "gold", size = "md", weight = "bold", raised, className }: ButtonStyle) {
  return cn(
    "rounded-lg transition",
    VARIANTS[variant],
    SIZES[size],
    weight === "bold" ? "font-bold" : "font-semibold",
    raised && "hover:-translate-y-0.5",
    className,
  );
}

type LinkProps = ButtonStyle & Omit<ComponentProps<typeof Link>, "className"> & { children: ReactNode };

export function ButtonLink({ variant, size, weight, raised, className, ...props }: LinkProps) {
  return <Link {...props} className={buttonClass({ variant, size, weight, raised, className })} />;
}

type ButtonProps = ButtonStyle & Omit<ComponentProps<"button">, "className">;

export function Button({ variant, size, weight, raised, className, type = "button", ...props }: ButtonProps) {
  return <button type={type} {...props} className={buttonClass({ variant, size, weight, raised, className })} />;
}
