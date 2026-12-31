// "use client";
// import { FormEvent, useState } from "react";
// import { api, Batch, btn, card, Me, useApi } from "@/lib/operator";

// const FALLBACK_CROPS = [
//   { _id: "c01", name: "Himsagar Mango (Fruit)" },
//   { _id: "c02", name: "Langra Mango (Fruit)" },
//   { _id: "c03", name: "Bombai Lychee (Fruit)" },
//   { _id: "c04", name: "Chinigura Rice (Rice & Grain)" },
//   { _id: "c05", name: "Katarivog Rice (Rice & Grain)" },
//   { _id: "c06", name: "Padma Hilsa (Fish)" },
//   { _id: "c07", name: "Sundarbans Khalisha Honey (Honey & Dairy)" },
//   { _id: "c08", name: "Khejur Gur (Honey & Dairy)" },
//   { _id: "c09", name: "Bogura Red Chili (Spice)" },
//   { _id: "c10", name: "Winter Vegetable Box (Vegetable)" },
//   { _id: "c11", name: "Diamond Potato (Vegetable)" },
// ];

// const tomorrow = () =>
//   new Date(Date.now() + 86400000).toLocaleDateString("en-CA", {
//     timeZone: "Asia/Dhaka",
//   });
// export async function uploadImage(file: File) {
//   if (!file.type.startsWith("image/") || file.size > 5 * 1024 * 1024)
//     throw new Error("Choose an image up to 5 MB");
//   const form = new FormData();
//   form.append("image", file);
//   const res = await fetch(
//     `https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_API_KEY}`,
//     {
//       method: "POST",
//       body: form,
//     },
//   );
//   const body = await res.json().catch(() => null);
//   if (!res.ok) throw new Error("Image upload failed. Try again.");
//   return body.data.url as string;
// }

// const input = "mt-1 w-full rounded-md border border-line bg-white p-2";

// export default function BatchForm({
//   me,
//   batch,
//   onSaved,
// }: {
//   me: Me;
//   batch?: Batch;
//   onSaved?: () => void;
// }) {
//   const crops = useApi<{ _id: string; name: string }[]>("/crops?active=true");
//   const cropOptions = crops.data?.length ? crops.data : FALLBACK_CROPS;
//   const [busy, setBusy] = useState(false);
//   const [error, setError] = useState("");
//   const [toast, setToast] = useState("");
//   const sold = batch ? batch.totalKg - batch.availableKg : 0;

//   async function submit(e: FormEvent<HTMLFormElement>) {
//     e.preventDefault();
//     const form = e.currentTarget;
//     setBusy(true);
//     setError("");
//     setToast("");
//     try {
//       // The server sets owner, status and availableKg.
//       const { imageFile, ...values } = Object.fromEntries(new FormData(form));
//       const file = imageFile as File;
//       const image = file.size ? await uploadImage(file) : batch?.image;
//       await api(
//         batch
//           ? `/api/v1/operator/batches/${batch._id}`
//           : "/api/v1/operator/batches",
//         {
//           method: batch ? "PATCH" : "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({ ...values, image }),
//         },
//       );
//       if (!batch) form.reset();
//       setToast(batch ? "Batch updated" : "Batch added");
//       setTimeout(() => {
//         setToast("");
//         onSaved?.();
//       }, 2000);
//     } catch (err) {
//       setError((err as Error).message);
//     }
//     setBusy(false);
//   }

//   const field = (
//     label: string,
//     name: keyof Batch,
//     props: React.InputHTMLAttributes<HTMLInputElement>,
//   ) => (
//     <label className="block text-sm font-semibold">
//       {label}
//       <input
//         className={input}
//         name={name}
//         required
//         defaultValue={batch?.[name] as string}
//         {...props}
//       />
//     </label>
//   );
//   const num = { type: "number", step: "any", min: 0.01 };

//   return (
//     <form
//       onSubmit={submit}
//       className={`${card} grid max-w-3xl gap-4 sm:grid-cols-2`}
//     >
//       <label className="block text-sm font-semibold">
//         Crop
//         {/* key re-applies the saved value once crops load */}
//         <select
//           key={cropOptions.length}
//           name="cropId"
//           required
//           defaultValue={batch?.cropId ?? ""}
//           className={input}
//         >
//           <option value="" disabled>
//             Select a crop
//           </option>
//           {cropOptions.map((c) => (
//             <option key={c._id} value={c._id}>
//               {c.name}
//             </option>
//           ))}
//         </select>
//       </label>
//       {field("Title", "title", {})}
//       <label className="block text-sm font-semibold sm:col-span-2">
//         Description
//         <textarea
//           name="description"
//           required
//           rows={4}
//           defaultValue={batch?.description}
//           className={input}
//         />
//       </label>
//       <label className="block text-sm font-semibold">
//         Image
//         <input
//           type="file"
//           name="imageFile"
//           accept="image/*"
//           required={!batch}
//           className={input}
//         />
//       </label>
//       {field("District", "district", {})}
//       {field("Harvest Date", "harvestDate", {
//         type: "date",
//         min: tomorrow(),
//         defaultValue: batch?.harvestDate.slice(0, 10),
//       })}
//       {field("Total Kg", "totalKg", { ...num, min: Math.max(sold, 0.01) })}
//       {field("Price per Kg", "pricePerKg", num)}
//       {field("Minimum Order (kg)", "minOrderKg", num)}
//       {field("Delivery Charge", "deliveryCharge", num)}
//       {[
//         ["Operator name", me.name],
//         ["Email", me.email],
//         ["Farm name", me.farmName],
//       ].map(([l, v]) => (
//         <label key={l} className="block text-sm font-semibold">
//           {l}
//           <input
//             readOnly
//             value={v}
//             className={`${input} !bg-mist text-slate`}
//           />
//         </label>
//       ))}
//       <div className="sm:col-span-2">
//         {(error || crops.error) && (
//           <p className="mb-2 text-red-700">{error || crops.error}</p>
//         )}
//         <button className={btn} disabled={busy}>
//           {busy ? "Saving…" : batch ? "Save changes" : "Add batch"}
//         </button>
//       </div>
//       {toast && (
//         <div
//           role="status"
//           className="fixed bottom-4 right-4 rounded-md bg-pg px-4 py-3 text-white"
//         >
//           {toast}
//         </div>
//       )}
//     </form>
//   );
// }

"use client";
import { FormEvent, useState } from "react";
import { api, Batch, btn, card, Me, useApi } from "@/lib/operator";

const tomorrow = () =>
  new Date(Date.now() + 86400000).toLocaleDateString("en-CA", {
    timeZone: "Asia/Dhaka",
  });
export async function uploadImage(file: File) {
  if (!file.type.startsWith("image/") || file.size > 5 * 1024 * 1024)
    throw new Error("Choose an image up to 5 MB");
  const form = new FormData();
  form.append("image", file);
  const res = await fetch(
    `https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_API_KEY}`,
    {
      method: "POST",
      body: form,
    },
  );
  const body = await res.json().catch(() => null);
  if (!res.ok) throw new Error("Image upload failed. Try again.");
  return body.data.url as string;
}

const input = "mt-1 w-full rounded-md border border-line bg-white p-2";

export default function BatchForm({
  me,
  batch,
  onSaved,
}: {
  me: Me;
  batch?: Batch;
  onSaved?: () => void;
}) {
  const crops = useApi<{ _id: string; name: string }[]>(
    "/api/v1/operator/crops?active=true",
  );
  const cropOptions = crops.data ?? [];
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");
  const sold = batch ? batch.totalKg - batch.availableKg : 0;

  function showToast(message: string) {
    setToast(message);
    setTimeout(() => {
      setToast("");
      onSaved?.();
    }, 2000);
  }

  // POST: নতুন batch তৈরি
  async function createBatch(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setBusy(true);
    setError("");
    setToast("");
    try {
      // The server sets owner, status and availableKg.
      const { imageFile, ...values } = Object.fromEntries(new FormData(form));
      const image = await uploadImage(imageFile as File);
      await api("/api/v1/operator/batches", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, image }),
      });
      form.reset();
      showToast("Batch added");
    } catch (err) {
      setError((err as Error).message);
    }
    setBusy(false);
  }

  // PATCH: পুরনো batch আপডেট
  async function updateBatch(e: FormEvent<HTMLFormElement>, current: Batch) {
    e.preventDefault();
    const form = e.currentTarget;
    setBusy(true);
    setError("");
    setToast("");
    try {
      const { imageFile, ...values } = Object.fromEntries(new FormData(form));
      const file = imageFile as File;
      // নতুন ছবি না দিলে আগের ছবিই থাকবে
      const image = file.size ? await uploadImage(file) : current.image;
      await api(`/api/v1/operator/batches/${current._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, image }),
      });
      showToast("Batch updated");
    } catch (err) {
      setError((err as Error).message);
    }
    setBusy(false);
  }

  const field = (
    label: string,
    name: keyof Batch,
    props: React.InputHTMLAttributes<HTMLInputElement>,
  ) => (
    <label className="block text-sm font-semibold">
      {label}
      <input
        className={input}
        name={name}
        required
        defaultValue={batch?.[name] as string}
        {...props}
      />
    </label>
  );
  const num = { type: "number", step: "any", min: 0.01 };

  return (
    <form
      onSubmit={batch ? (e) => updateBatch(e, batch) : createBatch}
      className={`${card} grid max-w-3xl gap-4 sm:grid-cols-2`}
    >
      <label className="block text-sm font-semibold">
        Crop
        {/* key re-applies the saved value once crops load */}
        <select
          key={cropOptions.length}
          name="cropId"
          required
          defaultValue={batch?.cropId ?? ""}
          className={input}
        >
          <option value="" disabled>
            Select a crop
          </option>
          {cropOptions.map((c) => (
            <option key={c._id} value={c._id}>
              {c.name}
            </option>
          ))}
        </select>
      </label>
      {field("Title", "title", {})}
      <label className="block text-sm font-semibold sm:col-span-2">
        Description
        <textarea
          name="description"
          required
          rows={4}
          defaultValue={batch?.description}
          className={input}
        />
      </label>
      <label className="block text-sm font-semibold">
        Image
        <input
          type="file"
          name="imageFile"
          accept="image/*"
          required={!batch}
          className={input}
        />
      </label>
      {field("District", "district", {})}
      {field("Harvest Date", "harvestDate", {
        type: "date",
        min: tomorrow(),
        defaultValue: batch?.harvestDate.slice(0, 10),
      })}
      {field("Total Kg", "totalKg", { ...num, min: Math.max(sold, 0.01) })}
      {field("Price per Kg", "pricePerKg", num)}
      {field("Minimum Order (kg)", "minOrderKg", num)}
      {field("Delivery Charge", "deliveryCharge", num)}
      {[
        ["Operator name", me.name],
        ["Email", me.email],
        ["Farm name", me.farmName],
      ].map(([l, v]) => (
        <label key={l} className="block text-sm font-semibold">
          {l}
          <input
            readOnly
            value={v}
            className={`${input} !bg-mist text-slate`}
          />
        </label>
      ))}
      <div className="sm:col-span-2">
        {(error || crops.error) && (
          <p className="mb-2 text-red-700">{error || crops.error}</p>
        )}
        <button className={btn} disabled={busy}>
          {busy ? "Saving…" : batch ? "Save changes" : "Add batch"}
        </button>
      </div>
      {toast && (
        <div
          role="status"
          className="fixed bottom-4 right-4 rounded-md bg-pg px-4 py-3 text-white"
        >
          {toast}
        </div>
      )}
    </form>
  );
}
