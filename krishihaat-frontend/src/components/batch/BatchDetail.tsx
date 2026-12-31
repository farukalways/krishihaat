import { ApiError } from "@/api/client";
import { getBatch } from "@/api/cached";
import { BackButton } from "@/components/ui/BackButton";
import { BatchBreadcrumb } from "./BatchBreadcrumb";
import { BatchNotFound } from "./BatchNotFound";
import { BatchOverview } from "./BatchOverview";
import { BatchTrust } from "./BatchTrust";
import { PurchasePanel } from "./PurchasePanel";

/** Fetches one batch on the server and lays out the whole detail view. */
export async function BatchDetail({ id }: { id: string }) {
  try {
    const { data: batch } = await getBatch(id);
    return (
      <>
        <BatchBreadcrumb title={batch.title} />
        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-start">
          <div>
            <BatchOverview batch={batch} />
          </div>
          <PurchasePanel batch={batch} />
        </div>
        <BatchTrust batch={batch} />
      </>
    );
  } catch (e) {
    if (e instanceof ApiError && e.status === 404)
      return (
        <>
          <div className="mb-6">
            <BackButton fallback="/batches" className="-ml-2" />
          </div>
          <BatchNotFound id={id} />
        </>
      );
    throw e;
  }
}
