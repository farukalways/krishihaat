"use client";
import { card, taka, useApi } from "@/lib/operator";

type Stats = {
  totalOrders: number;
  activeOrders: number;
  totalKg: number;
  totalSpent: number;
};

export default function Overview() {
  const { data, error } = useApi<Stats>("/api/v1/user/stats");
  return (
    <>
      <h1 className="mb-4 font-display text-3xl">Overview</h1>
      {error && <p className="text-red-700">{error}</p>}
      {!data && !error && <p>Loading…</p>}
      {data && (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            ["Total Orders", data.totalOrders],
            ["Active Orders", data.activeOrders],
            ["Total Kg Purchased", data.totalKg],
            ["Total Spent (BDT)", taka(data.totalSpent)],
          ].map(([label, value]) => (
            <div key={label} className={card}>
              <p className="text-sm text-slate">{label}</p>
              <p className="font-display text-3xl text-pg">{value}</p>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
