import { cache } from "react";
import { notFound } from "next/navigation";
import { getBatchById } from "@/api/batches";

/** Deduped per request, so generateMetadata and the page share one fetch. */
export const getBatch = cache(async (id: string) => {
  const batch = await getBatchById(id);
  if (!batch) notFound();
  return { data: batch };
});
