import Link from "next/link";
import { cn } from "@/lib/cn";
import { SITE } from "@/lib/constants";
import { Icon } from "./Icon";

/** Logo + wordmark. `tone` picks the wordmark colour for light or dark backgrounds. */
export function Brand({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label={`${SITE.name} home`}>
      <Icon name="logo" className="h-9 w-9" />
      <span
        className={cn(
          "font-display text-xl font-bold",
          tone === "dark" ? "tracking-tight text-pg" : "text-white",
        )}
      >
        {SITE.name}
      </span>
    </Link>
  );
}
