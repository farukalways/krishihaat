import type { Metadata } from "next";
import { Suspense } from "react";
import { getBatches } from "@/api/batches";
import { BatchFilters } from "@/components/batch/BatchFilters";
import { BatchGridSkeleton } from "@/components/batch/BatchGrid";
import { BatchResults, MatchCount } from "@/components/batch/BatchResults";
import { BatchesHero } from "@/components/batch/BatchesHero";
import { PageShell } from "@/components/layout/PageShell";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { parseBatchQuery, toSearchString } from "@/lib/batch-query";

export const metadata: Metadata = {
  title: "Harvest Batches",
  description:
    "Browse open harvest batches by crop, district and harvest date, and pre-order by the kilo.",
};

const ASSURANCES = [
  { text: "Pre-orders protected by SSLCommerz", badge: "bg-gold text-ds" },
  { text: "Verified farmer cooperatives", badge: "bg-pg text-white" },
  { text: "Refund pending if harvest fails", badge: "bg-gold text-ds" },
];

export default async function BatchesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = parseBatchQuery(await searchParams);
  // One call to the API, awaited by both the hero counter and the results list.
  const request = getBatches(query);
  const key = toSearchString(query);

  return (
    <PageShell
      tone="mist"
      skip={{ href: "#results", label: "Skip to batches" }}
    >
      <main>
        <BatchesHero
          count={
            <Suspense key={key} fallback="…">
              <MatchCount request={request} />
            </Suspense>
          }
        />

        <Suspense>
          <BatchFilters />
        </Suspense>

        <section
          id="results"
          className="mx-auto max-w-7xl scroll-mt-20 px-4 py-10 sm:px-6 lg:px-8"
        >
          <Suspense key={key} fallback={<BatchGridSkeleton count={9} />}>
            <BatchResults request={request} query={query} />
          </Suspense>
        </section>

        <section
          className="border-y border-line bg-white"
          aria-label="Buyer protection"
        >
          <Container className="grid gap-3 py-5 text-sm sm:grid-cols-3">
            {ASSURANCES.map((a) => (
              <p
                key={a.text}
                className="flex items-center gap-2.5 font-semibold"
              >
                <span
                  className={`grid h-8 w-8 shrink-0 place-items-center rounded-full ${a.badge}`}
                >
                  <Icon name="check" className="h-4 w-4" />
                </span>
                {a.text}
              </p>
            ))}
          </Container>
        </section>
      </main>
    </PageShell>
  );
}
