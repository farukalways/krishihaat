import { Suspense } from "react";
import { BatchGridSkeleton } from "@/components/batch/BatchGrid";
import { AssistantTeaser } from "@/components/home/AssistantTeaser";
import { CropCategories } from "@/components/home/CropCategories";
import { FeaturedBatches } from "@/components/home/FeaturedBatches";
import { HomeHero } from "@/components/home/HomeHero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { PageShell } from "@/components/layout/PageShell";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Rendered per request so the featured batches always come fresh from the API. */
export const dynamic = "force-dynamic";

export default function HomePage() {
  return (
    <PageShell tone="white" className="[font-feature-settings:'tnum']">
      <main id="main">
        <HomeHero />

        <Section id="batches" tone="mist">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              title="Open harvest batches"
              description="Reserve your kilos now. Delivery follows the harvest date."
            />
            <p className="text-sm text-slate">
              Showing the 6 latest batches with{" "}
              <code className="rounded bg-white px-1.5 py-0.5 text-xs text-pg">
                status = open
              </code>{" "}
              and{" "}
              <code className="rounded bg-white px-1.5 py-0.5 text-xs text-pg">
                availableKg &gt; 0
              </code>
            </p>
          </div>
          <Suspense
            fallback={<BatchGridSkeleton count={6} className="mt-10" />}
          >
            <FeaturedBatches />
          </Suspense>
        </Section>

        <HowItWorks />
        <AssistantTeaser />
        <CropCategories />
      </main>
    </PageShell>
  );
}
