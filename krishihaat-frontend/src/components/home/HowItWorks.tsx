import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

const STEPS: Array<{ title: string; text: string; icon: ReactNode }> = [
  { title: "Choose a Harvest", text: "Browse open batches by crop, district and harvest date.", icon: (
    <svg className="h-14 w-14" viewBox="0 0 56 56" aria-hidden="true">                 <circle cx="28" cy="28" r="26" fill="#F7F8F5" />                 <circle                   cx="24"                   cy="24"                   r="9"                   fill="none"                   stroke="#1A3518"                   strokeWidth="3"                 />                 <path                   d="M31 31l10 10"                   stroke="#C48C08"                   strokeWidth="4"                   strokeLinecap="round"                 />               </svg>
  ) },
  { title: "Pre-order in kg", text: "Pick how many kilos you need. Your share is held right away.", icon: (
    <svg className="h-14 w-14" viewBox="0 0 56 56" aria-hidden="true">                 <circle cx="28" cy="28" r="26" fill="#F7F8F5" />                 <path d="M14 36h28l-3 -12H17z" fill="#1A3518" />                 <path                   d="M21 24c0-8 14-8 14 0"                   fill="none"                   stroke="#C48C08"                   strokeWidth="3"                 />                 <circle cx="22" cy="40" r="2.500" fill="#C48C08" />                 <circle cx="34" cy="40" r="2.500" fill="#C48C08" />               </svg>
  ) },
  { title: "Pay Securely", text: "Pay with bKash, Nagad or card through SSLCommerz.", icon: (
    <svg className="h-14 w-14" viewBox="0 0 56 56" aria-hidden="true">                 <circle cx="28" cy="28" r="26" fill="#F7F8F5" />                 <rect                   x="13"                   y="19"                   width="30"                   height="20"                   rx="3"                   fill="#1A3518"                 />                 <rect x="13" y="24" width="30" height="4" fill="#C48C08" />                 <rect                   x="17"                   y="32"                   width="9"                   height="3"                   rx="1"                   fill="#fff"                   opacity=".8"                 />               </svg>
  ) },
  { title: "Get It Delivered After Harvest", text: "Fresh from the field to your door within days of picking.", icon: (
    <svg className="h-14 w-14" viewBox="0 0 56 56" aria-hidden="true">                 <circle cx="28" cy="28" r="26" fill="#F7F8F5" />                 <path d="M12 22h20v14H12zM32 26h8l4 5v5H32z" fill="#1A3518" />                 <circle cx="19" cy="38" r="3.500" fill="#C48C08" />                 <circle cx="38" cy="38" r="3.500" fill="#C48C08" />               </svg>
  ) },
];

export function HowItWorks() {
  return (
    <Section id="how" tone="white">
      <SectionHeading title="How KrishiHaat works" description="From the field to your door in four steps." />
      <ol className="relative mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div className="absolute left-[12%] right-[12%] top-5 hidden border-t-2 border-dashed border-gold/50 lg:block" aria-hidden="true" />
        {STEPS.map((s, i) => (
          <Reveal
            as="li"
            key={s.title}
            delay={i * 100}
            className="relative rounded-xl border border-line bg-white p-6 pt-10 transition hover:-translate-y-1 hover:shadow-md"
          >
            <span className="num absolute left-6 top-0 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-gold font-bold text-ds ring-4 ring-white">
              {i + 1}
            </span>
            {s.icon}
            <h3 className="mt-4 text-lg font-bold">{s.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate">{s.text}</p>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
