import type { ReactNode } from "react";
import { CheckList } from "@/components/ui/CheckList";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

const STANDARDS: Array<{ title: string; text: string; points: string[]; icon: ReactNode }> = [
  {
    title: "Master crops and honest seasons",
    text: "Admins maintain one master list of crops, each with its natural harvest window. Farms can only list crops that belong in that season, so you never see out-of-season produce passed off as fresh.",
    points: ["Six categories, one reference list", "Season windows shown on every crop"],
    icon: (
      <svg className="h-12 w-12" viewBox="0 0 48 48" aria-hidden="true">                 <circle cx="24" cy="24" r="23" fill="#fff" stroke="#E5E7E0" />                 <rect                   x="12"                   y="14"                   width="24"                   height="22"                   rx="3"                   fill="none"                   stroke="#1A3518"                   strokeWidth="2.500"                 />                 <path                   d="M12 22h24M18 11v6M30 11v6"                   stroke="#1A3518"                   strokeWidth="2.500"                   strokeLinecap="round"                 />                 <circle cx="30" cy="29" r="3.500" fill="#C48C08" />               </svg>
    ),
  },
  {
    title: "District and farm-level traceability",
    text: "Each batch names its farm, its operator and its district, and every order stays linked to that batch. If something goes wrong, we know which field, which harvest and which buyers are affected.",
    points: ["Farm, operator and district on display", "Orders tied to one batch ID"],
    icon: (
      <svg className="h-12 w-12" viewBox="0 0 48 48" aria-hidden="true">                 <circle cx="24" cy="24" r="23" fill="#fff" stroke="#E5E7E0" />                 <path                   d="M24 40s10-8.500 10-17a10 10 0 0 0-20 0c0 8.500 10 17 10 17z"                   fill="none"                   stroke="#1A3518"                   strokeWidth="2.500"                 />                 <circle cx="24" cy="23" r="4" fill="#C48C08" />               </svg>
    ),
  },
  {
    title: "Pre-harvest grading and handling",
    text: "Operators describe the expected grade, size and packing method up front, and sell only the kilos they expect to harvest. Fish is iced at landing and fruit is packed to travel, so what is described is what ships.",
    points: ["Grade and packing stated in the listing", "Total kg capped at expected harvest"],
    icon: (
      <svg className="h-12 w-12" viewBox="0 0 48 48" aria-hidden="true">                 <circle cx="24" cy="24" r="23" fill="#fff" stroke="#E5E7E0" />                 <path                   d="M12 34h24M16 34V20M24 34V14M32 34V24"                   stroke="#1A3518"                   strokeWidth="3"                   strokeLinecap="round"                 />                 <circle cx="24" cy="12" r="3" fill="#C48C08" />               </svg>
    ),
  },
];

export function StandardsSection() {
  return (
    <Section id="standards" tone="white" className="scroll-mt-16">
      <SectionHeading
        eyebrow="Standards"
        title="Organic integrity and origin, stated plainly"
        description="We don't promise what we can't show. Every batch carries the same facts, in the same place, before you pay."
      />
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {STANDARDS.map((s, i) => (
          <Reveal
            as="article"
            key={s.title}
            delay={i * 100}
            className="rounded-2xl border border-line bg-mist p-7 transition hover:-translate-y-1 hover:shadow-md"
          >
            {s.icon}
            <h3 className="mt-5 text-xl font-bold">{s.title}</h3>
            <p className="mt-2 leading-relaxed text-slate">{s.text}</p>
            <CheckList items={s.points} className="mt-4" />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
