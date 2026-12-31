import { cn } from "@/lib/cn";

/** Thin "booked share" bar used on batch cards. */
export function ProgressBar({ percent, className }: { percent: number; className?: string }) {
  return (
    <div
      className={cn("h-1.5 overflow-hidden rounded-full bg-line", className)}
      role="progressbar"
      aria-valuenow={percent}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="Booked share"
    >
      <div className="bar h-full rounded-full bg-gold" style={{ width: `${percent}%` }} />
    </div>
  );
}

/** Tall "tube" gauge used in the purchase box. */
export function TubeProgress({ booked, total, percent }: { booked: number; total: number; percent: number }) {
  return (
    <div
      className="relative mt-2 h-5 overflow-hidden rounded-full border border-pg/20 bg-mist shadow-inner"
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={booked}
      aria-label="Booked kilograms"
    >
      <div
        className="tube-fill relative h-full overflow-hidden rounded-full bg-gradient-to-r from-pg to-gold"
        style={{ width: `${percent}%` }}
      />
      <span className="pointer-events-none absolute inset-x-2 top-0.5 h-1.5 rounded-full bg-white/50" />
    </div>
  );
}
