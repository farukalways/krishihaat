"use client";

import { useRouter } from "next/navigation";

const MISSING = "x";

interface Props {
  currentId: string;
  options: Array<{ id: string; label: string }>;
}

/** Preview-only: jump between batches (including a missing one) to see every state of the page. */
export function BatchSwitcher({ currentId, options }: Props) {
  const router = useRouter();
  const known = options.some((o) => o.id === currentId);

  return (
    <>
      <label className="sr-only" htmlFor="batchSel">
        Batch
      </label>
      <select
        id="batchSel"
        value={known ? currentId : MISSING}
        onChange={(e) => router.push(`/food-details/${e.target.value === MISSING ? "999" : e.target.value}`)}
        className="max-w-[9rem] rounded-full border border-line bg-white px-2 py-1.5 font-semibold text-pg"
      >
        {options.map((o) => (
          <option key={o.id} value={o.id}>
            {o.label}
          </option>
        ))}
        <option value={MISSING}>#999 Missing batch</option>
      </select>
    </>
  );
}
