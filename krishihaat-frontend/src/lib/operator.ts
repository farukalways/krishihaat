"use client";
import { useCallback, useEffect, useState } from "react";

const BASE = process.env.NEXT_PUBLIC_API_URL ?? "";

export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(BASE + path, {
    credentials: "include",
    ...init,
  });
  const body = await res.json().catch(() => null);
  if (!res.ok)
    throw new Error(body?.message ?? `Request failed (${res.status})`);
  return body as T;
}

export function useApi<T>(path: string) {
  const [data, setData] = useState<T>();
  const [error, setError] = useState("");
  const reload = useCallback(() => {
    setError("");
    api<T>(path)
      .then(setData)
      .catch((e) => setError(e.message));
  }, [path]);
  useEffect(reload, [reload]);
  return { data, error, reload };
}

export type Me = {
  name: string;
  email: string;
  farmName: string;
  isVerified: boolean;
};
export type Batch = {
  _id: string;
  title: string;
  description: string;
  cropId: string;
  cropName: string;
  image: string;
  district: string;
  harvestDate: string;
  totalKg: number;
  availableKg: number;
  pricePerKg: number;
  minOrderKg: number;
  deliveryCharge: number;
  status: "open" | "dispatched" | "delivered" | "cancelled";
  canDelete: boolean;
};

export const taka = (n: number) => `৳${n.toLocaleString("en-BD")}`;
export const card = "rounded-lg border border-line bg-white p-4";
export const btn =
  "rounded-md bg-pg px-4 py-2 text-sm font-semibold text-white disabled:opacity-50";
export const ghost =
  "rounded-md border border-line px-3 py-1.5 text-sm font-semibold text-ink";
