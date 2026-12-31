import type { Batch } from "@/types";

const nf = new Intl.NumberFormat("en-US");

export const formatNumber = (n: number) => nf.format(n);
export const taka = (n: number) => "৳" + nf.format(n);

/** ISO date string -> "28 May 2027". Always UTC so server and browser agree. */
export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

export const bookedKg = (b: Pick<Batch, "totalKg" | "availableKg">) =>
  b.totalKg - b.availableKg;

export const percentBooked = (b: Pick<Batch, "totalKg" | "availableKg">) =>
  Math.round((bookedKg(b) / b.totalKg) * 100);

export const isSoldOut = (b: Pick<Batch, "availableKg" | "status">) =>
  b.availableKg === 0 || b.status !== "open";
