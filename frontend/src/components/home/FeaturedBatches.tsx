import { getHomeBatches } from "@/api/batches";
import { BatchGrid } from "@/components/batch/BatchGrid";

/** The six newest open batches that still have kilos left. Fetched on the server. */
export async function FeaturedBatches() {
  const { data } = await getHomeBatches();
  return <BatchGrid batches={data} className="mt-10" />;
}
