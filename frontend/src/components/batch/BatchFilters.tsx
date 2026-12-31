"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Input, Select } from "@/components/ui/Field";
import { CATEGORIES, DISTRICTS, SORT_OPTIONS } from "@/lib/constants";
import {
  hasActiveFilters,
  parseBatchQuery,
  toSearchString,
} from "@/lib/batch-query";
import { cn } from "@/lib/cn";
import type { BatchQuery } from "@/types";

/**
 * Search, category, district and sort. The URL is the source of truth: every change rewrites the
 * query string, and the server page re-fetches from the API with those same params.
 */
export function BatchFilters() {
  const router = useRouter();
  const params = useSearchParams();
  const [pending, startTransition] = useTransition();
  const urlQuery = parseBatchQuery(Object.fromEntries(params));

  const [draft, setDraft] = useState(urlQuery);
  const urlKey = toSearchString(urlQuery);
  useEffect(
    () => setDraft(parseBatchQuery(Object.fromEntries(params))),
    [urlKey],
  );

  const debounce = useRef<ReturnType<typeof setTimeout>>(undefined);

  const apply = (patch: Partial<BatchQuery>, immediate = true) => {
    const next = { ...draft, ...patch, page: 1 };
    setDraft(next);
    const go = () =>
      startTransition(() =>
        router.replace(`/batches${toSearchString(next)}`, { scroll: false }),
      );
    clearTimeout(debounce.current);
    if (immediate) go();
    else debounce.current = setTimeout(go, 180);
  };

  const active = hasActiveFilters(draft);

  return (
    <section
      id="toolbar"
      className="scroll-mt-16 border-b border-line bg-white"
      aria-label="Search and filters"
    >
      <Container className="py-5">
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div className="relative">
            <label htmlFor="q" className="sr-only">
              Search by title, crop or farm
            </label>
            <Icon
              name="search"
              className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate"
            />
            <Input
              id="q"
              type="search"
              tone="mist"
              placeholder="Search title, crop or farm"
              autoComplete="off"
              value={draft.q ?? ""}
              onChange={(e) => apply({ q: e.target.value || undefined }, false)}
              className="pl-10 pr-3 placeholder:text-slate/70 focus:bg-white"
            />
          </div>

          <div>
            <label htmlFor="cat" className="sr-only">
              Crop category
            </label>
            <Select
              id="cat"
              tone="mist"
              value={draft.category ?? ""}
              onChange={(e) =>
                apply({
                  category: (e.target.value ||
                    undefined) as BatchQuery["category"],
                })
              }
            >
              <option value="">All crop categories</option>
              {CATEGORIES.map((c) => (
                <option key={c.name}>{c.name}</option>
              ))}
            </Select>
          </div>

          <div>
            <label htmlFor="dist" className="sr-only">
              District
            </label>
            <Select
              id="dist"
              tone="mist"
              value={draft.district ?? ""}
              onChange={(e) => apply({ district: e.target.value || undefined })}
            >
              <option value="">All 64 districts</option>
              {DISTRICTS.map((d) => (
                <option key={d}>{d}</option>
              ))}
            </Select>
          </div>

          <div>
            <label htmlFor="sort" className="sr-only">
              Sort by
            </label>
            <Select
              id="sort"
              tone="mist"
              value={draft.sort ?? "latest"}
              onChange={(e) =>
                apply({ sort: e.target.value as BatchQuery["sort"] })
              }
            >
              {SORT_OPTIONS.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </Select>
          </div>
        </div>

        <div
          className={cn(
            "mt-4 flex flex-wrap items-center gap-2",
            pending && "opacity-80",
          )}
        >
          <span className="mr-1 text-sm font-semibold text-slate">
            In season:
          </span>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c.name}
                className="pill rounded-full border border-line bg-white px-3 py-1.5 text-sm font-semibold text-ink transition hover:border-gold"
                aria-pressed={draft.category === c.name}
                onClick={() =>
                  apply({
                    category: draft.category === c.name ? undefined : c.name,
                  })
                }
              >
                {c.name}{" "}
                <span className="num text-xs opacity-70">{c.shortSeason}</span>
              </button>
            ))}
          </div>
          <button
            disabled={!active}
            onClick={() =>
              apply({
                q: undefined,
                category: undefined,
                district: undefined,
                sort: undefined,
              })
            }
            className="ml-auto rounded-lg px-3 py-1.5 text-sm font-semibold text-pg underline-offset-4 hover:underline disabled:cursor-not-allowed disabled:text-slate/50 disabled:no-underline"
          >
            Clear Filters
          </button>
        </div>
      </Container>
    </section>
  );
}
