"use client";
import { useState } from "react";
import { card, useApi, taka } from "@/lib/operator";

type Order = {
  _id: string;
  image: string;
  batchTitle: string;
  farmName: string;
  quantityKg: number;
  totalAmount: number;
  harvestDate: string;
  status: string;
  paymentStatus: string;
};

const colors: Record<string, string> = {
  pending: "bg-gray-100 text-gray-700",
  confirmed: "bg-blue-100 text-blue-800",
  dispatched: "bg-purple-100 text-purple-800",
  delivered: "bg-green-100 text-green-800",
  cancelled: "bg-red-100 text-red-800",
  failed: "bg-rose-200 text-rose-900",
  unpaid: "bg-orange-100 text-orange-800",
  paid: "bg-emerald-100 text-emerald-800",
  refund_pending: "bg-yellow-100 text-yellow-800",
};
const filters = [
  "all",
  "confirmed",
  "dispatched",
  "delivered",
  "cancelled",
  "failed",
];
const label = (s: string) =>
  s.replace("_", " ").replace(/^./, (c) => c.toUpperCase());
const Badge = ({ value }: { value: string }) => (
  <span
    className={`inline-block rounded-full px-2 py-1 text-xs font-semibold ${colors[value]}`}
  >
    {label(value)}
  </span>
);
const date = (d: string) =>
  new Date(d).toLocaleDateString("en-GB", { timeZone: "Asia/Dhaka" });

function List({ status }: { status: string }) {
  const { data, error } = useApi<Order[]>(
    `/api/v1/user/orders?status=${status}`,
  );
  if (error) return <p className="text-red-700">{error}</p>;
  if (!data) return <p>Loading…</p>;
  if (!data.length) return <p>No orders found.</p>;
  return (
    <>
      <div className="grid gap-3 md:hidden">
        {data.map((o) => (
          <div key={o._id} className={`${card} flex gap-3`}>
            <img
              src={o.image}
              alt=""
              className="h-16 w-16 rounded object-cover"
            />
            <div className="min-w-0 text-sm">
              <p className="font-semibold">{o.batchTitle}</p>
              <p className="text-slate">{o.farmName}</p>
              <p>
                {o.quantityKg} kg · {taka(o.totalAmount)}
              </p>
              <p>Harvest: {date(o.harvestDate)}</p>
              <div className="mt-1 flex flex-wrap gap-2">
                <Badge value={o.status} />
                <Badge value={o.paymentStatus} />
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className={`${card} hidden overflow-x-auto md:block`}>
        <table className="w-full text-left text-sm">
          <thead>
            <tr>
              {[
                "Image",
                "Batch",
                "Farm",
                "Kg",
                "Total",
                "Harvest",
                "Order",
                "Payment",
              ].map((h) => (
                <th key={h} className="p-2">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((o) => (
              <tr key={o._id} className="border-t border-line">
                <td className="p-2">
                  <img
                    src={o.image}
                    alt=""
                    className="h-12 w-12 rounded object-cover"
                  />
                </td>
                <td className="p-2 font-semibold">{o.batchTitle}</td>
                <td className="p-2">{o.farmName}</td>
                <td className="p-2">{o.quantityKg}</td>
                <td className="p-2">{taka(o.totalAmount)}</td>
                <td className="p-2">{date(o.harvestDate)}</td>
                <td className="p-2">
                  <Badge value={o.status} />
                </td>
                <td className="p-2">
                  <Badge value={o.paymentStatus} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default function MyOrders() {
  const [status, setStatus] = useState("all");
  return (
    <>
      <h1 className="mb-4 font-display text-3xl">My orders</h1>
      <div className="mb-4 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            aria-pressed={status === f}
            onClick={() => setStatus(f)}
            className={`rounded-md border px-3 py-1.5 text-sm font-semibold ${status === f ? "border-pg bg-pg text-white" : "border-line bg-white"}`}
          >
            {label(f)}
          </button>
        ))}
      </div>
      {/* key clears the old list while the new filter loads */}
      <List key={status} status={status} />
    </>
  );
}
