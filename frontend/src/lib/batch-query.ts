import type { BatchQuery, BatchSort } from "@/types";
import { BATCHES_PER_PAGE, CATEGORY_NAMES, SORT_OPTIONS } from "./constants";

type RawParams = Record<string, string | string[] | undefined>;

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

/** URL search params -> a validated BatchQuery (the same object the API receives). */
export function parseBatchQuery(raw: RawParams): BatchQuery {
  const category = first(raw.category);
  const sort = first(raw.sort);
  const page = Number(first(raw.page));
  return {
    q: first(raw.q)?.trim() || undefined,
    category: CATEGORY_NAMES.find((c) => c === category),
    district: first(raw.district) || undefined,
    sort: SORT_OPTIONS.find((s) => s.value === sort)?.value as BatchSort | undefined,
    page: Number.isInteger(page) && page > 0 ? page : 1,
    limit: BATCHES_PER_PAGE,
    status: "open",
  };
}

/** BatchQuery -> "?category=Fruit&page=2". Defaults are left out to keep URLs clean. */
export function toSearchString(query: BatchQuery) {
  const sp = new URLSearchParams();
  if (query.q) sp.set("q", query.q);
  if (query.category) sp.set("category", query.category);
  if (query.district) sp.set("district", query.district);
  if (query.sort && query.sort !== "latest") sp.set("sort", query.sort);
  if (query.page && query.page > 1) sp.set("page", String(query.page));
  const s = sp.toString();
  return s ? `?${s}` : "";
}

export const hasActiveFilters = (q: BatchQuery) =>
  Boolean(q.q || q.category || q.district || (q.sort && q.sort !== "latest"));
