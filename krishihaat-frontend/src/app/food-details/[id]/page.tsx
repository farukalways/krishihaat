import type { Metadata } from "next";
import { Suspense } from "react";
import { getBatch } from "@/api/cached";
import { BatchDetail } from "@/components/batch/BatchDetail";
import { BatchDetailSkeleton } from "@/components/batch/BatchDetailSkeleton";
import { BatchSwitcherLoader } from "@/components/batch/BatchSwitcherLoader";
import { PageShell } from "@/components/layout/PageShell";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  try {
    const { data } = await getBatch(id);
    return { title: data.title, description: data.description };
  } catch {
    return { title: "Batch not found" };
  }
}

export default async function FoodDetailsPage({ params }: Props) {
  const { id } = await params;

  return (
    <PageShell
      tone="mist"
      skip={{ href: "#view", label: "Skip to content" }}
      toolbar={
        <Suspense fallback={null}>
          <BatchSwitcherLoader currentId={id} />
        </Suspense>
      }
    >
      <main id="view" className="mx-auto min-h-[70vh] max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Suspense fallback={<BatchDetailSkeleton />}>
          <BatchDetail id={id} />
        </Suspense>
      </main>
    </PageShell>
  );
}
