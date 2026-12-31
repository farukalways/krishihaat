import type { CSSProperties } from "react";

/** Sets the --d custom property used by .enter and .reveal for staggered motion. */
export const delay = (ms: number): CSSProperties =>
  ({ "--d": `${ms}ms` }) as CSSProperties;
