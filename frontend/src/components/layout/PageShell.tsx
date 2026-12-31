import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";

interface Props {
  tone: "white" | "mist";
  skip?: { href: string; label: string };
  toolbar?: ReactNode;
  className?: string;
  children: ReactNode;
}

/** The chrome every page shares: skip link, navbar, footer and the preview toolbar. */
export function PageShell({
  tone,
  skip = { href: "#main", label: "Skip to content" },
  className,
  children,
}: Props) {
  return (
    <div
      className={cn(
        "min-h-screen",
        tone === "mist" ? "bg-mist" : "bg-white",
        className,
      )}
    >
      <a
        href={skip.href}
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded focus:bg-gold focus:px-3 focus:py-2 focus:text-ds"
      >
        {skip.label}
      </a>
      <Navbar />
      {children}
      <Footer />
    </div>
  );
}
