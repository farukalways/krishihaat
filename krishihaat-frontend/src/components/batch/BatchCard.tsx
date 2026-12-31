"use client";

import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";
import { formatDate, formatNumber, percentBooked, taka } from "@/lib/format";
import type { Batch } from "@/types";
import { BatchImage } from "./BatchImage";

export function BatchCard({
  batchId,
  index,
}: {
  batchId: string;
  index: number;
}) {
  const [batch, setBatch] = useState<Batch | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    const baseUrl = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/+$/, "");

    async function loadBatch() {
      try {
        setLoading(true);
        const res = await fetch(`${baseUrl}/api/v1/batches/${batchId}`, {
          signal: controller.signal,
          cache: "no-store",
        });
        if (!res.ok) throw new Error(`Failed to load batch: ${res.status}`);
        const json = await res.json();
        setBatch(json.data ?? json);
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          setBatch(null);
        }
      } finally {
        setLoading(false);
      }
    }

    loadBatch();
    return () => controller.abort();
  }, [batchId]);

  if (loading) {
    return (
      <li className="h-96 animate-pulse rounded-xl border border-line bg-mist" />
    );
  }

  if (!batch) {
    return null;
  }

  const b = batch;
  const soldOut = b.availableKg === 0;
  const pct = percentBooked(b);

  return (
    <Reveal as="li" delay={(index % 3) * 80}>
      <article
        className={cn(
          "card flex h-full flex-col overflow-hidden rounded-xl border border-line bg-white transition duration-300 hover:-translate-y-1 hover:shadow-lg",
          soldOut && "opacity-95",
        )}
      >
        <div
          className={cn(
            "card-art relative aspect-[4/3] overflow-hidden bg-mist",
            soldOut && "grayscale-[.6]",
          )}
        >
          <BatchImage src={b.image} alt={`${b.cropName} illustration`} />
          {soldOut && (
            <span className="absolute inset-0 grid place-items-center bg-ds/45">
              <span className="-rotate-6 rounded-md border-2 border-white bg-ds px-4 py-1.5 text-lg font-bold tracking-wide text-white shadow-lg">
                Sold Out
              </span>
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-center justify-between gap-2">
            <Badge tone="green">{b.category}</Badge>
            <Badge tone="goldSoft" bold className="num">
              <Icon name="cal" className="h-3.5 w-3.5" />
              {formatDate(b.harvestDate)}
            </Badge>
          </div>

          <h3 className="mt-3 text-lg font-bold leading-snug">{b.title}</h3>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-slate">
            <Icon name="pin" className="h-4 w-4 text-gold" />
            {b.district}
          </p>

          <p className="mt-4 flex items-baseline gap-1">
            <span className="num text-2xl font-bold text-pg">
              {taka(b.pricePerKg)}
            </span>
            <span className="text-sm text-slate">/ kg</span>
          </p>

          <div className="mt-4">
            <div className="flex justify-between text-xs text-slate">
              <span className="num">
                <b className="text-ink">{formatNumber(b.availableKg)} kg</b>{" "}
                {soldOut ? "left" : "available"}
              </span>
              <span className="num">{pct}% booked</span>
            </div>
            <ProgressBar percent={pct} className="mt-1.5" />
          </div>

          <p className="mt-4 flex items-center gap-1.5 text-sm text-slate">
            <Icon name="check" className="h-4 w-4 text-pg" />
            {b.farmName}
          </p>

          <div className="mt-auto pt-5">
            {soldOut ? (
              <Button
                variant="muted"
                size="card"
                disabled
                aria-disabled="true"
                className="w-full"
              >
                Sold Out
              </Button>
            ) : (
              <ButtonLink
                variant="outline"
                size="card"
                href={`/food-details/${b._id}`}
              >
                View Details
              </ButtonLink>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  );
}
