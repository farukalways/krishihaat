"use client";
import { FormEvent, useState } from "react";
import { input, Table } from "@/components/admin/ui";
import { uploadImage } from "@/components/operator/BatchForm";
import { api, btn, card, ghost, useApi } from "@/lib/operator";

type Crop = {
  _id: string;
  name: string;
  category: string;
  image: string;
  season: string;
  description: string;
  isActive: boolean;
};
const categories = [
  "Fruit",
  "Vegetable",
  "Rice & Grain",
  "Fish",
  "Honey & Dairy",
  "Spice",
];
const json = (method: string, body: object) => ({
  method,
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(body),
});

export default function Crops() {
  const { data, error, reload } = useApi<Crop[]>("/api/v1/admin/crops");
  const [editing, setEditing] = useState<Partial<Crop>>();
  const [toast, setToast] = useState({ text: "", bad: false });
  const [busy, setBusy] = useState(false);

  async function run(work: () => Promise<unknown>, done: string) {
    setBusy(true);
    try {
      await work();
      setToast({ text: done, bad: false });
      setEditing(undefined);
      reload();
    } catch (e) {
      setToast({ text: (e as Error).message, bad: true });
    }
    setBusy(false);
    setTimeout(() => setToast({ text: "", bad: false }), 4000);
  }

  function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const { imageFile, ...values } = Object.fromEntries(
      new FormData(e.currentTarget),
    );
    run(async () => {
      const file = imageFile as File;
      const image = file.size ? await uploadImage(file) : editing?.image;
      const id = editing?._id;
      await api(
        `/api/v1/admin/crops${id ? `/${id}` : ""}`,
        json(id ? "PATCH" : "POST", { ...values, image }),
      );
    }, "Crop saved");
  }

  return (
    <>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="font-display text-3xl">Manage crops</h1>
        <button className={btn} onClick={() => setEditing({})}>
          Add crop
        </button>
      </div>
      {error && <p className="text-red-700">{error}</p>}
      {!data && !error && <p>Loading…</p>}
      {data && (
        <Table
          head={["Image", "Name", "Category", "Season", "Status", "Actions"]}
          rows={data.map((c) => ({
            id: c._id,
            cells: [
              <img
                key="i"
                src={c.image}
                alt=""
                className="h-12 w-12 rounded object-cover"
              />,
              c.name,
              c.category,
              c.season,
              c.isActive ? "Active" : "Inactive",
              <div key="a" className="flex gap-2">
                <button className={ghost} onClick={() => setEditing(c)}>
                  Edit
                </button>
                <button
                  className={ghost}
                  disabled={busy}
                  onClick={() =>
                    run(
                      () =>
                        api(
                          `/api/v1/admin/crops/${c._id}`,
                          json("PATCH", { isActive: !c.isActive }),
                        ),
                      "Status updated",
                    )
                  }
                >
                  {c.isActive ? "Deactivate" : "Activate"}
                </button>
                <button
                  className={`${ghost} text-red-700`}
                  disabled={busy}
                  onClick={() =>
                    window.confirm(`Delete ${c.name}?`) &&
                    run(
                      () =>
                        api(`/api/v1/admin/crops/${c._id}`, {
                          method: "DELETE",
                        }),
                      "Crop deleted",
                    )
                  }
                >
                  Delete
                </button>
              </div>,
            ],
          }))}
        />
      )}
      {editing && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-20 grid place-items-center overflow-y-auto bg-black/50 p-4"
        >
          <form
            onSubmit={save}
            className={`${card} grid w-full max-w-md gap-3`}
          >
            <label>
              Name
              <input
                name="name"
                required
                defaultValue={editing.name}
                className={input}
              />
            </label>
            <label>
              Category
              <select
                name="category"
                required
                defaultValue={editing.category ?? ""}
                className={input}
              >
                <option value="" disabled>
                  Select
                </option>
                {categories.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </label>
            <label>
              Season
              <input
                name="season"
                required
                defaultValue={editing.season}
                className={input}
              />
            </label>
            <label>
              Description
              <textarea
                name="description"
                required
                defaultValue={editing.description}
                className={input}
              />
            </label>
            <label>
              Image
              <input
                type="file"
                name="imageFile"
                accept="image/*"
                required={!editing._id}
                className={input}
              />
            </label>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                className={ghost}
                onClick={() => setEditing(undefined)}
              >
                Close
              </button>
              <button className={btn} disabled={busy}>
                {busy ? "Saving…" : "Save"}
              </button>
            </div>
          </form>
        </div>
      )}
      {toast.text && (
        <div
          role="status"
          className={`fixed bottom-4 right-4 z-30 rounded-md px-4 py-3 text-white ${toast.bad ? "bg-red-700" : "bg-pg"}`}
        >
          {toast.text}
        </div>
      )}
    </>
  );
}
