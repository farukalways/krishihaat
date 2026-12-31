"use client";

import { createElement, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/cn";

interface Props {
  as?: "div" | "li" | "article" | "section" | "ol" | "ul" | "p";
  /** Stagger in ms. */
  delay?: number;
  threshold?: number;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

/** Fades its children in the first time they scroll into view. */
export function Reveal({ as = "div", delay, threshold = 0.12, className, style, children }: Props) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return createElement(
    as,
    {
      ref,
      className: cn("reveal", shown && "in", className),
      style: delay ? ({ ...style, "--d": `${delay}ms` } as CSSProperties) : style,
    },
    children,
  );
}
