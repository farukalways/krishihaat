"use client";
import { card } from "@/lib/operator";

export const input = "mt-1 w-full rounded-md border border-line bg-white p-2";
export const date = (d?: string) => d ? new Date(d).toLocaleDateString("en-GB", { timeZone: "Asia/Dhaka" }) : "—";

export function Table({ head, rows }: { head: string[]; rows: { id: string; cells: React.ReactNode[] }[] }) {
  if (!rows.length) return <p>Nothing to show.</p>;
  return (
    <div className={`${card} overflow-x-auto`}>
      <table className="w-full text-left text-sm">
        <thead><tr>{head.map((h) => <th key={h} className="p-2">{h}</th>)}</tr></thead>
        <tbody>{rows.map((r) => (
          <tr key={r.id} className="border-t border-line">{r.cells.map((c, i) => <td key={i} className="p-2">{c}</td>)}</tr>
        ))}</tbody>
      </table>
    </div>
  );
}

export function Filter({ options, value, onChange }: { options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="mb-4 flex flex-wrap gap-2">
      {options.map((o) => (
        <button key={o} aria-pressed={o === value} onClick={() => onChange(o)}
          className={`rounded-md border px-3 py-1.5 text-sm font-semibold capitalize ${o === value ? "border-pg bg-pg text-white" : "border-line bg-white"}`}>
          {o.toLowerCase()}
        </button>
      ))}
    </div>
  );
}
