"use client";
import BatchForm from "@/components/operator/BatchForm";
import { Me, useApi } from "@/lib/operator";

export default function AddBatch() {
  const { data: me, error } = useApi<Me>("/api/v1/operator/me");
  return (
    <>
      <h1 className="mb-4 font-display text-3xl">Add a batch</h1>
      {error ? (
        <p className="text-red-700">{error}</p>
      ) : !me ? (
        <p>Loading…</p>
      ) : me.isVerified ? (
        <BatchForm me={me} />
      ) : (
        <p>Only verified operators can add batches.</p>
      )}
    </>
  );
}
