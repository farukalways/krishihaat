"use client";
import { card, taka, useApi } from "@/lib/operator";

type Payment = {
  _id: string;
  batchTitle?: string;
  cropName: string;
  amount: number;
  tranId: string;
  cardType?: string;
  status: "VALID" | "FAILED" | "CANCELLED";
  createdAt: string;
};
const colors = {
  VALID: "bg-green-100 text-green-800",
  FAILED: "bg-red-100 text-red-800",
  CANCELLED: "bg-gray-100 text-gray-700",
};

export default function Payments() {
  const { data, error } = useApi<Payment[]>("/api/v1/user/payments");
  return (
    <>
      <h1 className="mb-4 font-display text-3xl">Payment history</h1>
      {error && <p className="text-red-700">{error}</p>}
      {!data && !error && <p>Loading…</p>}
      {data?.length === 0 && <p>No payments yet.</p>}
      {!!data?.length && (
        <div className={`${card} overflow-x-auto`}>
          <table className="w-full text-left text-sm">
            <thead>
              <tr>
                {[
                  "Batch / crop",
                  "Amount",
                  "Transaction ID",
                  "Method",
                  "Status",
                  "Date",
                ].map((h) => (
                  <th key={h} className="p-2">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.map((p) => (
                <tr key={p._id} className="border-t border-line">
                  <td className="p-2">
                    <p className="font-semibold">
                      {p.batchTitle ?? p.cropName}
                    </p>
                    <p className="text-slate">{p.cropName}</p>
                  </td>
                  <td className="p-2">{taka(p.amount)}</td>
                  <td className="p-2">{p.tranId}</td>
                  <td className="p-2">{p.cardType || "—"}</td>
                  <td className="p-2">
                    <span
                      className={`rounded-full px-2 py-1 text-xs font-semibold ${colors[p.status]}`}
                    >
                      {p.status}
                    </span>
                  </td>
                  <td className="p-2">
                    {new Date(p.createdAt).toLocaleDateString("en-GB", {
                      timeZone: "Asia/Dhaka",
                    })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
