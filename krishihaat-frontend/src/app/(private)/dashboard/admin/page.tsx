"use client";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { card, taka, useApi } from "@/lib/operator";

type Stats = {
  totalUsers: number; totalOperators: number; pendingOperators: number; totalBatches: number;
  totalRevenue: number; revenueByCategory: { category: string; revenue: number }[];
};

export default function Overview() {
  const { data, error } = useApi<Stats>("/api/v1/admin/stats");
  if (error) return <p className="text-red-700">{error}</p>;
  if (!data) return <p>Loading…</p>;
  return (
    <>
      <h1 className="mb-4 font-display text-3xl">Overview</h1>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[["Total Users", data.totalUsers, ""], ["Total Operators", data.totalOperators, `${data.pendingOperators} waiting for verification`],
          ["Total Batches", data.totalBatches, ""], ["Total Revenue (BDT)", taka(data.totalRevenue), ""]].map(([l, v, note]) => (
          <div key={l} className={card}>
            <p className="text-sm text-slate">{l}</p>
            <p className="font-display text-3xl text-pg">{v}</p>
            <p className="text-xs text-gold">{note}</p>
          </div>
        ))}
      </div>
      <div className={`${card} mt-4`}>
        <h2 className="mb-3 font-display text-xl">Revenue by crop category</h2>
        {!data.revenueByCategory.length ? <p>No revenue yet.</p> : (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data.revenueByCategory}>
              <XAxis dataKey="category" fontSize={12} /><YAxis fontSize={12} />
              <Tooltip formatter={(v) => taka(Number(v))} />
              <Bar dataKey="revenue" fill="#1A3518" />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </>
  );
}
