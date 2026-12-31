"use client";
import { FormEvent, useState } from "react";
import { uploadImage } from "@/components/operator/BatchForm";
import { authClient } from "@/lib/auth-client";
import { api, btn, card, useApi } from "@/lib/operator";

type Profile = {
  name: string;
  email: string;
  image?: string;
  role?: string;
  phone?: string;
  district?: string;
  address?: string;
};

const input = "mt-1 w-full rounded-md border border-line bg-white p-2";

export default function UserProfilePage() {
  const { data, error, reload } = useApi<Profile>("/api/v1/user/profile");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [failed, setFailed] = useState("");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const text = (key: string) => String(form.get(key) ?? "").trim();
    setBusy(true);
    setMessage("");
    setFailed("");
    try {
      const file = form.get("imageFile") as File;
      const image = file.size ? await uploadImage(file) : data?.image;

      await api("/api/v1/user/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phone: text("phone"),
          district: text("district"),
          address: text("address"),
        }),
      });

      // BetterAuth updates the session, so the navbar changes without logging out
      const { error: authError } = await authClient.updateUser({
        name: text("name"),
        image,
      });
      if (authError)
        throw new Error(authError.message ?? "Could not save name and photo");

      setMessage("Profile saved");
      reload();
    } catch (err) {
      setFailed((err as Error).message);
    }
    setBusy(false);
  }

  if (error) return <p className="text-red-700">{error}</p>;
  if (!data) return <p>Loading…</p>;

  return (
    <>
      <h1 className="mb-4 font-display text-3xl">Profile</h1>
      <form
        onSubmit={submit}
        className={`${card} grid max-w-3xl gap-4 sm:grid-cols-2`}
      >
        <div className="sm:col-span-2">
          {data.image ? (
            <img
              src={data.image}
              alt=""
              className="h-20 w-20 rounded-full object-cover"
            />
          ) : (
            <div className="h-20 w-20 rounded-full bg-line" />
          )}
        </div>
        <label className="block text-sm font-semibold">
          Name
          <input
            name="name"
            required
            defaultValue={data.name}
            className={input}
          />
        </label>
        <label className="block text-sm font-semibold">
          Photo
          <input
            type="file"
            name="imageFile"
            accept="image/*"
            className={input}
          />
        </label>
        <label className="block text-sm font-semibold">
          Email
          <input
            readOnly
            value={data.email}
            className={`${input} !bg-mist text-slate`}
          />
        </label>
        <label className="block text-sm font-semibold">
          Role
          <input
            readOnly
            value={data.role ?? "user"}
            className={`${input} !bg-mist capitalize text-slate`}
          />
        </label>
        <label className="block text-sm font-semibold">
          Phone
          <input
            type="tel"
            name="phone"
            required
            defaultValue={data.phone ?? ""}
            className={input}
          />
        </label>
        <label className="block text-sm font-semibold">
          District
          <input
            name="district"
            required
            defaultValue={data.district ?? ""}
            className={input}
          />
        </label>
        <label className="block text-sm font-semibold sm:col-span-2">
          Address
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
