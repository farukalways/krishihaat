"use client";
import { useState } from "react";
import { date, Filter, Table } from "@/components/admin/ui";
import { useApi } from "@/lib/operator";

type Batch = {
  _id: string;
  title: string;
  operatorName: string;
  cropName: string;
  harvestDate: string;
  totalKg: number;
  availableKg: number;
  status: string;
};

function List({ status }: { status: string }) {
  const { data, error } = useApi<Batch[]>(
    `/api/v1/admin/batches?status=${status}`,
  );
  if (error) return <p className="text-red-700">{error}</p>;
  if (!data) return <p>Loading…</p>;
  return (
    <Table
      head={[
        "Batch",
        "Operator",
        "Crop",
        "Harvest",
        "Sold / total kg",
        "Status",
      ]}
      rows={data.map((b) => ({
        id: b._id,
        cells: [
          b.title,
          b.operatorName,
          b.cropName,
          date(b.harvestDate),
          `${b.totalKg - b.availableKg} / ${b.totalKg}`,
          b.status,
        ],
      }))}
    />
  );
}

export default function Batches() {
  const [status, setStatus] = useState("all");
  return (
    <>
      <h1 className="mb-4 font-display text-3xl">All batches</h1>
      <Filter
        options={["all", "open", "dispatched", "delivered", "cancelled"]}
        value={status}
        onChange={setStatus}
      />
      <List key={status} status={status} />
    </>
  );
}
