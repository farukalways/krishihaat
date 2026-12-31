"use client";

import { createElement, useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/cn";

interface Props {
  as?: "div" | "figure";
  id?: string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

/** Animations inside only run while the element is on screen (adds/removes the .paused class). */
export function PauseOnHidden({ as = "div", id, className, style, children }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => el.classList.toggle("paused", !e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // "paused" is part of the first render so nothing animates before the observer reports in.
  return createElement(as, { ref, id, className: cn(className, "paused"), style }, children);
}
