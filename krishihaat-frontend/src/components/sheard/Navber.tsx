"use client";
import Link from "next/link";
import { ChangeEvent, useState } from "react";
import { authClient } from "@/lib/auth-client";

async function uploadImage(file: File) {
  if (!file.type.startsWith("image/") || file.size > 5 * 1024 * 1024)
    throw new Error("Choose an image up to 5 MB");
  const form = new FormData();
  form.append("image", file);
  const res = await fetch(
    `https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_API_KEY}`,
    { method: "POST", body: form },
  );
  const body = await res.json().catch(() => null);
  if (!res.ok) throw new Error("Image upload failed. Try again.");
  return body.data.url as string;
}

export default function UserNavbar() {
  const { data, isPending } = authClient.useSession();
  const user = data?.user as
    | { name: string; email: string; role?: string; image?: string | null }
    | undefined;
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  async function changeImage(e: ChangeEvent<HTMLInputElement>) {
    const input = e.currentTarget;
    const file = input.files?.[0];
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const image = await uploadImage(file);
      const { error } = await authClient.updateUser({ image });
      if (error) throw new Error(error.message ?? "Could not save image");
    } catch (err) {
      setError((err as Error).message);
    }
    input.value = ""; // একই ফাইল আবার বেছে নেওয়া যাবে
    setUploading(false);
  }

  return (
    <header className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 border-b border-line bg-white px-4 py-3 md:px-8">
      <Link href="/" className="font-semibold text-pg hover:text-gold">
        Home
      </Link>

      {isPending && <span className="text-sm text-slate">Loading…</span>}

      {user && (
        <div className="flex min-w-0 items-center gap-3">
          {error && (
            <p role="alert" className="text-xs text-red-700">
              {error}
            </p>
          )}
          <label
            title="Change photo"
            className="relative flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-line bg-mist text-sm font-semibold uppercase text-pg focus-within:ring-2 focus-within:ring-pg"
          >
            {user.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={user.image}
                alt={user.name}
                className="h-full w-full object-cover"
              />
            ) : (
              user.name.charAt(0)
            )}
            {uploading && (
              <span className="absolute inset-0 flex items-center justify-center bg-white/80 text-xs">
                …
              </span>
            )}
            <input
              type="file"
              accept="image/*"
              aria-label="Upload profile image"
              onChange={changeImage}
              disabled={uploading}
              className="sr-only"
            />
          </label>
          <div className="min-w-0 text-right">
            <p className="truncate text-sm font-semibold text-ink">
              {user.name}
            </p>
            <p className="truncate text-xs text-slate">{user.email}</p>
          </div>
          <span className="rounded-full bg-gold/15 px-2 py-1 text-xs font-semibold capitalize text-pg">
            {user.role ?? "user"}
          </span>
          <Link
            href={`/dashboard/${user.role ?? "user"}/profile`}
            className="rounded-md bg-pg px-3 py-1.5 text-sm font-semibold text-white"
          >
            Profile
          </Link>
        </div>
      )}
    </header>
  );
}
