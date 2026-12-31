"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Brand } from "@/components/ui/Brand";
import { Container } from "@/components/ui/Container";
import { useAuth } from "@/context/AuthContext";
import { NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/cn";
import { AuthButtons } from "./AuthButtons";
import { ProfileMenu } from "./ProfileMenu";

export function Navbar() {
  const pathname = usePathname();
  const { isLoggedIn } = useAuth();

  const isActive = (link: (typeof NAV_LINKS)[number]) =>
    link.href === "/" ? pathname === "/" : [link.href, ...link.also].some((p) => pathname.startsWith(p));

  /* ----- mobile drawer ----- */
  const [expanded, setExpanded] = useState(false);
  const [hidden, setHidden] = useState(true);
  const [height, setHeight] = useState(0);
  const drawer = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const openDrawer = () => {
    clearTimeout(timer.current);
    setHidden(false);
    requestAnimationFrame(() => {
      setHeight(drawer.current?.scrollHeight ?? 0);
      setExpanded(true);
    });
  };
  const closeDrawer = () => {
    setExpanded(false);
    setHeight(0);
    timer.current = setTimeout(() => setHidden(true), 350);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && expanded && closeDrawer();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [expanded]);

  const renderLinks = (mode: "desktop" | "mobile") =>
    NAV_LINKS.map((link) => (
      <Link
        key={link.href}
        href={link.href}
        onClick={closeDrawer}
        aria-current={isActive(link) ? "page" : undefined}
        className={cn(
          "nav-link font-semibold text-slate",
          mode === "desktop"
            ? "px-3 py-5 text-sm transition-colors hover:text-pg"
            : "rounded-lg px-3 py-3",
        )}
      >
        {link.label}
      </Link>
    ));

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/85 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between">
        <Brand />

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {renderLinks("desktop")}
        </nav>

        <div className="flex items-center gap-2">
          {isLoggedIn ? <ProfileMenu /> : <AuthButtons variant="bar" />}
          <button
            onClick={() => (expanded ? closeDrawer() : openDrawer())}
            className="grid h-10 w-10 place-items-center rounded-lg border border-line md:hidden"
            aria-label={expanded ? "Close menu" : "Open menu"}
            aria-expanded={expanded}
            aria-controls="drawer"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
              <path
                d={expanded ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"}
                stroke="#1A3518"
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
          </button>
        </div>
      </Container>

      <div
        id="drawer"
        ref={drawer}
        hidden={hidden}
        className="drawer overflow-hidden border-t border-line bg-white md:hidden"
        style={{ maxHeight: height, opacity: expanded ? 1 : 0 }}
      >
        <nav className="flex flex-col px-4 py-3" aria-label="Mobile">
          {renderLinks("mobile")}
          {!isLoggedIn && <AuthButtons variant="drawer" onNavigate={closeDrawer} />}
        </nav>
      </div>
    </header>
  );
}
