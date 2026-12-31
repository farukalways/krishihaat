"use client";
import Link from "next/link";
import { useState } from "react";
import BatchForm from "@/components/operator/BatchForm";
import { api, Batch, btn, card, ghost, Me, taka, useApi } from "@/lib/operator";

type Confirm = { text: string; path: string; method: string; body?: object };

export default function MyBatches() {
  const me = useApi<Me>("/api/v1/operator/me");
  const { data, error, reload } = useApi<Batch[]>("/api/v1/operator/batches");
  const [editing, setEditing] = useState<Batch>();
  const [confirm, setConfirm] = useState<Confirm>();
  const [failed, setFailed] = useState("");
  const [busy, setBusy] = useState(false);

  async function run(a: Omit<Confirm, "text">) {
    setBusy(true);
    setFailed("");
    try {
      await api(a.path, {
        method: a.method,
        headers: { "Content-Type": "application/json" },
        body: a.body && JSON.stringify(a.body),
      });
      reload();
    } catch (e) {
      setFailed((e as Error).message);
    }
    setBusy(false);
    setConfirm(undefined);
  }
  const status = (b: Batch, to: string) => ({
    path: `/operator/batches/${b._id}/status`,
    method: "PATCH",
    body: { status: to },
  });

  if (editing && me.data)
    return (
      <>
        <button
          className={`${ghost} mb-4`}
          onClick={() => setEditing(undefined)}
        >
          Back to my batches
        </button>
        <BatchForm
          me={me.data}
          batch={editing}
          onSaved={() => {
            setEditing(undefined);
            reload();
          }}
        />
      </>
    );

  return (
    <>
      <h1 className="mb-4 font-display text-3xl">My batches</h1>
      {(error || failed || me.error) && (
        <p className="mb-2 text-red-700">{error || failed || me.error}</p>
      )}
      {!data && !error && <p>Loading…</p>}
      {data?.length === 0 && <p>No batches yet. Add your first batch.</p>}
      {!!data?.length && (
        <div className={`${card} overflow-x-auto`}>
          <table className="w-full text-left text-sm">
            <thead>
              <tr>
                {[
                  "Image",
                  "Title",
                  "Crop",
                  "Harvest",
                  "Sold / total kg",
                  "Price/kg",
                  "Status",
                  "Actions",
                ].map((h) => (
                  <th key={h} className="p-2">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.map((b) => (
                <tr key={b._id} className="border-t border-line">
                  <td className="p-2">
                    <img
                      src={b.image}
                      alt=""
                      className="h-12 w-12 rounded object-cover"
                    />
                  </td>
                  <td className="p-2 font-semibold">{b.title}</td>
                  <td className="p-2">{b.cropName}</td>
                  <td className="p-2">
                    {new Date(b.harvestDate).toLocaleDateString("en-GB", {
                      timeZone: "Asia/Dhaka",
                    })}
                  </td>
                  <td className="p-2">
                    {b.totalKg - b.availableKg} / {b.totalKg}
                  </td>
                  <td className="p-2">{taka(b.pricePerKg)}</td>
                  <td className="p-2">
                    <span className="rounded-full bg-gold/15 px-2 py-1">
                      {b.status}
                    </span>
                  </td>
                  <td className="p-2">
                    <div className="flex flex-wrap gap-2">
                      <Link
                        className={ghost}
                        href={`/dashboard/operator/my-batches/${b._id}`}
                      >
                        View orders
                      </Link>
                      {b.status === "open" && (
                        <>
                          <button
                            className={ghost}
                            onClick={() => setEditing(b)}
                          >
                            Edit
                          </button>
                          <button
                            className={ghost}
                            disabled={busy}
                            onClick={() => run(status(b, "dispatched"))}
                          >
                            Mark Dispatched
                          </button>
                          <button
                            className={ghost}
                            onClick={() =>
                              setConfirm({
                                ...status(b, "cancelled"),
                                text: `Cancel "${b.title}"? Paid orders become Refund Pending.`,
                              })
                            }
                          >
                            Cancel batch
                          </button>
                        </>
                      )}
                      {b.status === "dispatched" && (
                        <button
                          className={ghost}
                          disabled={busy}
                          onClick={() => run(status(b, "delivered"))}
                        >
                          Mark Delivered
                        </button>
                      )}
                      {b.canDelete && (
                        <button
                          className={`${ghost} text-red-700`}
                          onClick={() =>
                            setConfirm({
                              path: `/operator/batches/${b._id}`,
                              method: "DELETE",
                              text: `Delete "${b.title}"? This cannot be undone.`,
                            })
                          }
                        >
                          Delete
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {confirm && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 grid place-items-center bg-black/50 p-4"
        >
          <div className={`${card} max-w-sm`}>
            <p className="mb-4">{confirm.text}</p>
            <div className="flex justify-end gap-2">
              <button
                autoFocus
                className={ghost}
                onClick={() => setConfirm(undefined)}
              >
                Go back
              </button>
              <button
                className={btn}
                disabled={busy}
                onClick={() => run(confirm)}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
