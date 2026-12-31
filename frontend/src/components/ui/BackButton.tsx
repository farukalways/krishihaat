"use client";

import { useRouter } from "next/navigation";
import { useNavigation } from "@/context/NavigationContext";
import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

interface Props {
  /** Where to go when there is no earlier page in this visit (a directly opened link). */
  fallback: string;
  /** "light" for dark backgrounds. */
  tone?: "dark" | "light";
  className?: string;
}

/** Steps back through the pages the visitor came from, one at a time. */
export function BackButton({ fallback, tone = "dark", className }: Props) {
  const router = useRouter();
  const { canGoBack } = useNavigation();

  return (
    <button
      type="button"
      onClick={() => (canGoBack ? router.back() : router.push(fallback))}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-sm font-semibold transition-colors",
        tone === "dark" ? "text-pg hover:bg-white/70" : "text-white/90 hover:bg-white/10",
        className,
      )}
    >
      <Icon name="arrow" className="h-4 w-4 rotate-180" />
      Back
    </button>
  );
}
