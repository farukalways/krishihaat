import Link from "next/link";
import { BackButton } from "@/components/ui/BackButton";

/** Back button plus "Harvest Batches / <title>", spanning the full width above the two columns. */
export function BatchBreadcrumb({ title }: { title: string }) {
  return (
    <div className="mb-6 flex flex-wrap items-center gap-x-3">
      <BackButton fallback="/batches" className="-ml-2" />
      <nav className="enter text-sm text-slate" aria-label="Breadcrumb">
        <Link className="hover:text-pg hover:underline" href="/batches">
          Harvest Batches
        </Link>{" "}
        <span aria-hidden="true">/</span> <span className="font-semibold text-ink">{title}</span>
      </nav>
    </div>
  );
}
