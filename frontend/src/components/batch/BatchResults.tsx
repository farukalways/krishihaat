import { ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import type { ApiListResponse, Batch, BatchQuery } from "@/types";
import { BatchGrid } from "./BatchGrid";
import { Pagination } from "./Pagination";

interface Props {
  /** The in-flight API call, shared with the hero counter so the API is only hit once. */
  request: Promise<ApiListResponse<Batch>>;
  query: BatchQuery;
}

export async function BatchResults({ request, query }: Props) {
  const { data, meta } = await request;
  const start = (meta.page - 1) * meta.limit;

  return (
    <>
      <p className="num mb-6 text-sm text-slate" aria-live="polite">
        {meta.total
          ? `Showing ${start + 1}-${Math.min(start + data.length, meta.total)} of ${meta.total} batches`
          : "Showing 0 of 0 batches"}
      </p>

      {meta.total ? (
        <BatchGrid batches={data} />
      ) : (
        <EmptyState
          title="No batches match your search"
          description="Try a different crop or district, check the spelling, or remove a filter to see more harvests."
          action={
            <ButtonLink href="/batches#toolbar" scroll={false}>
              Reset All Filters
            </ButtonLink>
          }
        />
      )}

      <Pagination query={query} page={meta.page} totalPages={meta.totalPages} />
    </>
  );
}

export async function MatchCount({ request }: { request: Props["request"] }) {
  const { meta } = await request;
  return <>{meta.total}</>;
}
