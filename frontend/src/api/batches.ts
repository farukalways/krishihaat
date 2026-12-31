import type { ApiListResponse, Batch, BatchQuery } from "@/types";
import { ApiError } from "@/api/client";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export interface BatchesResponse {
  success: boolean;
  count: number;
  message: string;
  data: Batch[];
}

export interface BatchResponse {
  success: boolean;
  message: string;
  data: Batch;
}
interface RawBatchList {
  success: boolean;
  count: number;
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  filters: { categories: string[]; districts: string[] };
  message: string;
  data: Batch[];
}

// const getApiBaseUrl = (): string => {
//   const baseUrl = process.env.API_BASE_URL || process.env.NEXT_PUBLIC_API_URL;
//   if (!baseUrl) {
//     throw new Error("Missing API_BASE_URL environment variable");
//   }
//   return baseUrl.replace(/\/+$/, "");
// };

export async function getBatches(
  query: Partial<BatchQuery> & { limit?: number } = {},
): Promise<ApiListResponse<Batch>> {
  const params = new URLSearchParams();

  // The URL uses `q`, but the backend reads `search`.
  const { q, ...rest } = query;

  Object.entries({ ...rest, search: q }).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      params.set(key, String(value));
    }
  });

  const res = await fetch(`${API_URL}/api/v1/batches?${params}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new ApiError(`Failed to fetch batches: ${res.status}`, res.status);
  }

  const json: RawBatchList = await res.json();
  const { total, page, limit, totalPages } = json;

  return { ...json, meta: { total, page, limit, totalPages } };
}

export async function getHomeBatches(): Promise<BatchesResponse> {
  const res = await fetch(`${API_URL}/api/v1/batches/open`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch batches: ${res.status}`);
  }

  return res.json();
}

/** A single batch for the details page. Returns null when it doesn't exist. */
export async function getBatchById(id: string): Promise<Batch | null> {
  const res = await fetch(
    `${API_URL}/api/v1/batches/${encodeURIComponent(id)}`,
    { cache: "no-store" },
  );

  if (res.status === 404) return null;

  if (!res.ok) {
    throw new Error(`Failed to fetch batch: ${res.status}`);
  }

  const json: BatchResponse = await res.json();
  return json.data;
}
