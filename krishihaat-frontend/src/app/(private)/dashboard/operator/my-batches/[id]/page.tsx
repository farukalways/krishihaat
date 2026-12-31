"use client";
import { useParams } from "next/navigation";
import { card, taka, useApi } from "@/lib/operator";

type Data = {
  summary: {
    totalOrders: number;
    kgSold: number;
    kgLeft: number;
    revenue: number;
  };
  orders: {
    _id: string;
    buyerName: string;
    phone: string;
    district: string;
    address: string;
    quantityKg: number;
    amount: number;
    status: string;
    paymentStatus: string;
  }[];
};

export default function BatchOrders() {
  const { id } = useParams<{ id: string }>();
  const { data, error } = useApi<Data>(`/api/v1/operator/batches/${id}/orders`);
  if (error) return <p className="text-red-700">{error}</p>;
  if (!data) return <p>Loading…</p>;
  const s = data.summary;
  return (
    <>
      <h1 className="mb-4 font-display text-3xl">Batch orders</h1>
      <div className="mb-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          ["Total orders", s.totalOrders],
          ["Kg sold", s.kgSold],
          ["Kg left", s.kgLeft],
          ["Revenue", taka(s.revenue)],
        ].map(([l, v]) => (
          <div key={l} className={card}>
            <p className="text-sm text-slate">{l}</p>
            <p className="font-display text-2xl">{v}</p>
          </div>
        ))}
      </div>
      {!data.orders.length ? (
        <p>No orders for this batch yet.</p>
      ) : (
        <div className={`${card} overflow-x-auto`}>
          <table className="w-full text-left text-sm">
            <thead>
              <tr>
                {[
                  "Buyer",
                  "Phone",
                  "District",
                  "Address",
                  "Kg",
                  "Amount",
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
              {data.orders.map((o) => (
                <tr key={o._id} className="border-t border-line">
                  {[
                    o.buyerName,
                    o.phone,
                    o.district,
                    o.address,
                    o.quantityKg,
                    taka(o.amount),
                    o.status,
                    o.paymentStatus,
                  ].map((v, i) => (
                    <td key={i} className="p-2">
                      {v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
