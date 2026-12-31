"use client";
import { useState } from "react";
import { date, Filter, Table } from "@/components/admin/ui";
import { card, taka, useApi } from "@/lib/operator";

type Data = {
  totalRevenue: number;
  transactions: {
    _id: string;
    tranId: string;
    buyerEmail: string;
    operatorEmail: string;
    cropName: string;
    amount: number;
    cardType?: string;
    status: string;
    createdAt: string;
  }[];
};

function List({ status }: { status: string }) {
  const { data, error } = useApi<Data>(
    `/api/v1/admin/transactions?status=${status}`,
  );
  if (error) return <p className="text-red-700">{error}</p>;
  if (!data) return <p>Loading…</p>;
  return (
    <>
      <div className={`${card} mb-4`}>
        <p className="text-sm text-slate">Total valid revenue</p>
        <p className="font-display text-3xl text-pg">
          {taka(data.totalRevenue)}
        </p>
      </div>
      <Table
        head={[
          "Transaction ID",
          "Buyer",
          "Operator",
          "Crop",
          "Amount",
          "Method",
          "Status",
          "Date",
        ]}
        rows={data.transactions.map((t) => ({
          id: t._id,
          cells: [
            t.tranId,
            t.buyerEmail,
            t.operatorEmail,
            t.cropName,
            taka(t.amount),
            t.cardType || "—",
            t.status,
            date(t.createdAt),
          ],
        }))}
      />
    </>
  );
}

export default function Transactions() {
  const [status, setStatus] = useState("all");
  return (
    <>
      <h1 className="mb-4 font-display text-3xl">Transactions</h1>
      <Filter
        options={["all", "VALID", "FAILED", "CANCELLED"]}
        value={status}
        onChange={setStatus}
      />
      <List key={status} status={status} />
    </>
  );
}
