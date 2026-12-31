"use client";
import { FormEvent, useState } from "react";
import { input } from "@/components/admin/ui";
import { uploadImage } from "@/components/operator/BatchForm";
import { authClient } from "@/lib/auth-client";
import { api, btn, card, useApi } from "@/lib/operator";

type Profile = {
  name: string;
  email: string;
  image?: string;
  phone?: string;
  district?: string;
  address?: string;
};

export default function AdminProfile() {
  const { data, error } = useApi<Profile>("/api/v1/admin/profile");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const { imageFile, name, ...rest } = Object.fromEntries(
      new FormData(e.currentTarget),
    );
    setBusy(true);
    setMessage("");
    try {
      const file = imageFile as File;
      const image = file.size ? await uploadImage(file) : data?.image;
      // updateUser refreshes the session, so the top bar changes at once
      const { error: authError } = await authClient.updateUser({
        name: String(name),
        image,
      });
      if (authError) throw new Error(authError.message);
      const filled = Object.fromEntries(
        Object.entries(rest).filter(([, v]) => String(v).trim()),
      );
      if (Object.keys(filled).length)
        await api("/api/v1/admin/profile", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(filled),
        });
      setMessage("Profile saved");
    } catch (err) {
      setMessage((err as Error).message);
    }
    setBusy(false);
  }

  if (error) return <p className="text-red-700">{error}</p>;
  if (!data) return <p>Loading…</p>;
  return (
    <>
      <h1 className="mb-4 font-display text-3xl">Profile</h1>
      <form onSubmit={submit} className={`${card} grid max-w-xl gap-3`}>
        {data.image && (
          <img
            src={data.image}
            alt=""
            className="h-20 w-20 rounded-full object-cover"
          />
        )}
        <label>
          Name
          <input
            name="name"
            required
            defaultValue={data.name}
            className={input}
          />
        </label>
        <label>
          Email
          <input readOnly value={data.email} className={`${input} !bg-mist`} />
        </label>
        <label>
          Phone
          <input name="phone" defaultValue={data.phone} className={input} />
        </label>
        <label>
          District
          <input
            name="district"
            defaultValue={data.district}
            className={input}
          />
        </label>
        <label>
          Address
          <textarea
            name="address"
            defaultValue={data.address}
            className={input}
          />
        </label>
        <label>
          Photo
          <input
            type="file"
            name="imageFile"
            accept="image/*"
            className={input}
          />
        </label>
        {message && <p role="status">{message}</p>}
        <button className={btn} disabled={busy}>
          {busy ? "Saving…" : "Save changes"}
        </button>
      </form>
    </>
  );
}
