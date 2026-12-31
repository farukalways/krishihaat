"use client";
import { FormEvent, useState } from "react";
import { uploadImage } from "@/components/operator/BatchForm";
import { api, btn, card, useApi } from "@/lib/operator";

type Profile = {
  name: string;
  email: string;
  image?: string;
  phone?: string;
  district?: string;
  address?: string;
  farmName?: string;
  isVerified: boolean;
};

const input = "mt-1 w-full rounded-md border border-line bg-white p-2";

export default function ProfilePage() {
  const { data, error, reload } = useApi<Profile>("/api/v1/operator/profile");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [failed, setFailed] = useState("");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setBusy(true);
    setMessage("");
    setFailed("");
    try {
      const { imageFile, ...values } = Object.fromEntries(form);
      const file = imageFile as File;
      const image = file.size ? await uploadImage(file) : data?.image;
      await api("/api/v1/operator/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, image }),
      });
      setMessage("Profile saved");
      reload();
    } catch (err) {
      setFailed((err as Error).message);
    }
    setBusy(false);
  }

  if (error) return <p className="text-red-700">{error}</p>;
  if (!data) return <p>Loading…</p>;

  const field = (
    label: string,
    name: "name" | "farmName" | "phone" | "district",
    type = "text",
  ) => (
    <label className="block text-sm font-semibold">
      {label}
      <input
        className={input}
        type={type}
        name={name}
        required
        defaultValue={data[name] ?? ""}
      />
    </label>
  );

  return (
    <>
      <h1 className="mb-4 font-display text-3xl">Profile</h1>
      <form
        onSubmit={submit}
        className={`${card} grid max-w-3xl gap-4 sm:grid-cols-2`}
      >
        <div className="flex items-center gap-4 sm:col-span-2">
          {data.image ? (
            <img
              src={data.image}
              alt=""
              className="h-20 w-20 rounded-full object-cover"
            />
          ) : (
            <div className="h-20 w-20 rounded-full bg-line" />
          )}
          <div>
            <p className="font-display text-xl">{data.name}</p>
            <span
              className={`rounded-full px-2 py-1 text-sm ${data.isVerified ? "bg-pg text-white" : "bg-gold/15"}`}
            >
              {data.isVerified ? "Verified" : "Not verified"}
            </span>
          </div>
        </div>
        {field("Name", "name")}
        <label className="block text-sm font-semibold">
          Email
          <input
            readOnly
            value={data.email}
            className={`${input} !bg-mist text-slate`}
          />
        </label>
        {field("Farm name", "farmName")}
        {field("Phone", "phone", "tel")}
        {field("District", "district")}
        <label className="block text-sm font-semibold">
          Photo
          <input
            type="file"
            name="imageFile"
            accept="image/*"
            className={input}
          />
        </label>
        <label className="block text-sm font-semibold sm:col-span-2">
          Farm address
          <textarea
            name="address"
            required
            rows={3}
            defaultValue={data.address ?? ""}
            className={input}
          />
        </label>
        <div className="sm:col-span-2">
          {failed && <p className="mb-2 text-red-700">{failed}</p>}
          {message && (
            <p role="status" className="mb-2 text-pg">
              {message}
            </p>
          )}
          <button className={btn} disabled={busy}>
            {busy ? "Saving…" : "Save changes"}
          </button>
        </div>
      </form>
    </>
  );
}
