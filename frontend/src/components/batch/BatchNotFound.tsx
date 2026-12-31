import { ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";

export function BatchNotFound({ id }: { id: string }) {
  return (
    <EmptyState
      as="h1"
      variant="solid"
      compact
      title="Batch not found"
      description={
        <>
          We couldn&apos;t find a batch with ID <span className="num font-semibold text-ink">{id.replace(/[^\w-]/g, "")}</span>. It may
          have been removed or the link may be wrong.
        </>
      }
      action={
        <ButtonLink href="/batches" size="lg" className="inline-flex">
          Back to Harvest Batches
        </ButtonLink>
      }
    />
  );
}
