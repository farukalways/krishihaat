import { cn } from "@/lib/cn";
import type { Batch } from "@/types";
import { BatchCard } from "./BatchCard";

const GRID = "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3";

export function BatchGrid({
  batches,
  className,
}: {
  batches: Batch[];
  className?: string;
}) {
  return (
    <ul className={cn(GRID, className)}>
      {batches.map((b, i) => (
        <BatchCard key={b._id} batchId={b._id} index={i} />
      ))}
    </ul>
  );
}

/** Placeholder cards shown while the API call is in flight. */
export function BatchGridSkeleton({
  count = 6,
  className,
}: {
  count?: number;
  className?: string;
}) {
  return (
    <ul
      className={cn(GRID, className)}
      aria-busy="true"
      aria-label="Loading batches"
    >
      {Array.from({ length: count }, (_, i) => (
        <li
          key={i}
          className="skeleton overflow-hidden rounded-xl border border-line bg-white"
        >
          <div className="aspect-[4/3] bg-line/70" />
          <div className="space-y-3 p-5">
            <div className="flex justify-between">
              <div className="h-5 w-16 rounded-full bg-line" />
              <div className="h-5 w-24 rounded-full bg-line" />
            </div>
            <div className="h-5 w-3/4 rounded bg-line" />
            <div className="h-4 w-1/3 rounded bg-line" />
            <div className="h-7 w-1/4 rounded bg-line" />
            <div className="h-1.5 rounded-full bg-line" />
            <div className="h-10 rounded-lg bg-line" />
          </div>
        </li>
      ))}
    </ul>
  );
}
