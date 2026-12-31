import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";

const POINTS: Array<{ title: string; text: string; icon: ReactNode }> = [
  { title: "Zero middlemen", text: "Your payment goes to the farm. No wholesaler or arotdar takes a cut.", icon: (
    <svg className="h-10 w-10" viewBox="0 0 40 40" aria-hidden="true">                   <circle cx="20" cy="20" r="19" fill="#C48C08" />                   <path                     d="M11 20h18M24 14l6 6-6 6"                     stroke="#1E2A1B"                     strokeWidth="2.500"                     fill="none"                     strokeLinecap="round"                     strokeLinejoin="round"                   />                 </svg>
  ) },
  { title: "Verified farmer cooperatives", text: "Every farm is checked on the ground by our field operators before listing.", icon: (
    <svg className="h-10 w-10" viewBox="0 0 40 40" aria-hidden="true">                   <circle cx="20" cy="20" r="19" fill="#C48C08" />                   <path                     d="M12 29c0-6 3-9 8-9s8 3 8 9M20 20a5 5 0 1 0 0-10 5 5 0 0 0 0 10z"                     stroke="#1E2A1B"                     strokeWidth="2.500"                     fill="none"                     strokeLinecap="round"                   />                 </svg>
  ) },
  { title: "Refund if harvest fails", text: "If flood, drought or pests ruin a batch, you get a full refund.", icon: (
    <svg className="h-10 w-10" viewBox="0 0 40 40" aria-hidden="true">                   <circle cx="20" cy="20" r="19" fill="#C48C08" />                   <path                     d="M20 8l9 3.500v7c0 6-4 10.500-9 13-5-2.500-9-7-9-13v-7z"                     stroke="#1E2A1B"                     strokeWidth="2.500"                     fill="none"                     strokeLinejoin="round"                   />                   <path                     d="M16 20l3 3 5-6"                     stroke="#1E2A1B"                     strokeWidth="2.500"                     fill="none"                     strokeLinecap="round"                   />                 </svg>
  ) },
];

export function TrustBand() {
  return (
    <Reveal className="mt-16 overflow-hidden rounded-2xl bg-pg text-white">
      <div className="grid divide-y divide-white/10 md:grid-cols-3 md:divide-x md:divide-y-0">
        {POINTS.map((p) => (
          <div key={p.title} className="p-7">
            {p.icon}
            <h3 className="mt-4 text-lg font-bold">{p.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-white/75">{p.text}</p>
          </div>
        ))}
      </div>
    </Reveal>
  );
}
