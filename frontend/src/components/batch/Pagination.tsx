import Link from "next/link";
import { toSearchString } from "@/lib/batch-query";
import { cn } from "@/lib/cn";
import type { BatchQuery } from "@/types";

const item = "num h-10 min-w-10 rounded-lg border px-3 text-sm font-semibold transition inline-flex items-center justify-center";

interface Props {
  query: BatchQuery;
  page: number;
  totalPages: number;
}

/** Plain links: each page is its own URL, so it works without client JavaScript. */
export function Pagination({ query, page, totalPages }: Props) {
  if (totalPages < 2) return null;

  const href = (p: number) => `/batches${toSearchString({ ...query, page: p })}#toolbar`;
  const step = (label: string, target: number, disabled: boolean) =>
    disabled ? (
      <span aria-disabled="true" className={cn(item, "cursor-not-allowed border-line bg-white opacity-40")}>
        {label}
      </span>
    ) : (
      <Link href={href(target)} replace className={cn(item, "border-line bg-white hover:border-gold")}>
        {label}
      </Link>
    );

  return (
    <nav className="mt-10 flex flex-wrap items-center justify-center gap-2" aria-label="Pagination">
      {step("Previous", page - 1, page === 1)}
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
        <Link
          key={p}
          href={href(p)}
          replace
          aria-label={`Page ${p}`}
          aria-current={p === page ? "page" : undefined}
          className={cn(item, p === page ? "border-gold bg-gold text-ds" : "border-line bg-white hover:border-gold")}
        >
          {p}
        </Link>
      ))}
      {step("Next", page + 1, page === totalPages)}
    </nav>
  );
}
