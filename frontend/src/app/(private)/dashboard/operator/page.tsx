"use client";
import { card, Me, taka, useApi } from "@/lib/operator";

type Stats = {
  totalBatches: number;
  openBatches: number;
  totalKgSold: number;
  totalRevenue: number;
};

export default function Overview() {
  const me = useApi<Me>("/api/v1/operator/profile");
  const stats = useApi<Stats>("/api/v1/operator/stats");
  const s = stats.data;
  const cards = s && [
    ["Total Batches", s.totalBatches],
    ["Open Batches", s.openBatches],
    ["Total Kg Sold", s.totalKgSold],
    ["Total Revenue (BDT)", taka(s.totalRevenue)],
  ];
  return (
    <>
      {me.data && !me.data.isVerified && (
        <p
          role="status"
          className="mb-6 rounded-lg border border-gold bg-gold/10 p-4"
        >
          Your account is not verified yet. You can add batches after
          verification.
        </p>
      )}
      <h1 className="mb-4 font-display text-3xl">Overview</h1>
      {(me.error || stats.error) && (
        <p className="text-red-700">{me.error || stats.error}</p>
      )}
      {!cards && !stats.error && <p>Loading…</p>}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards?.map(([label, value]) => (
          <div key={label} className={card}>
            <p className="text-sm text-slate">{label}</p>
            <p className="font-display text-3xl text-pg">{value}</p>
          </div>
        ))}
      </div>
    </>
  );
}
