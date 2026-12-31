import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { ReactNode } from "react";

const mono = (text: string) => <code className="rounded bg-white/10 px-1.5 py-0.5 text-sm text-gold">{text}</code>;

const STEPS: Array<{ title: ReactNode; text: string }> = [
  { title: "A flood or storm hits the farm", text: "The operator reports the damage, and an admin reviews it before any decision is made." },
  { title: "The batch is cancelled", text: "It closes to new orders at once, so no one else pays for a harvest that won't arrive." },
  {
    title: <>Paid orders move to {mono("refund_pending")}</>,
    text: "Every paid order on that batch is flagged for a full refund. Unpaid orders are simply closed.",
  },
  { title: "The refund is returned through SSLCommerz", text: "Payment records stay intact, so each refund can be matched to the original transaction." },
];

const AUDIT: Array<[string, string, boolean]> = [
  ["tranId", "KH-M3X7Q-4FZA", true],
  ["valId", "2612210914aB3cD", true],
  ["paymentStatus", "paid", false],
  ["status", "refund_pending", false],
];

export function CharterSection() {
  return (
    <Section id="charter" tone="white" className="scroll-mt-16">
      <SectionHeading
        eyebrow="Charter"
        title="What happens if the harvest fails"
        description="Farming depends on weather. Our policy is simple: if a flood or storm destroys a batch, you don't carry the loss."
      />

      <Reveal className="mt-12 overflow-hidden rounded-2xl border-l-4 border-gold bg-ds text-white shadow-lg">
        <div className="grid lg:grid-cols-[1.3fr_1fr]">
          <div className="p-7 sm:p-10">
            <ol className="space-y-7">
              {STEPS.map((s, i) => (
                <li key={i} className="flex gap-4">
                  <span className="num grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gold font-bold text-ds">{i + 1}</span>
                  <div>
                    <h3 className="font-bold">{s.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-white/75">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="border-t border-white/10 bg-pg/50 p-7 sm:p-10 lg:border-l lg:border-t-0">
            <h3 className="flex items-center gap-2 font-bold">
              <Icon name="shield" className="h-5 w-5 text-gold" />
              Payment audit record
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-white/75">
              We never overwrite payment history. Each order keeps the identifiers needed to trace and verify it:
            </p>
            <dl className="mt-5 divide-y divide-white/10 rounded-xl border border-white/15 bg-ds/70 font-mono text-sm">
              {AUDIT.map(([k, v, numeric]) => (
                <div key={k} className="flex items-baseline justify-between gap-4 p-3.5">
                  <dt className="font-bold text-gold">{k}</dt>
                  <dd className={`${numeric ? "num " : ""}text-right text-white/80`}>{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-xs text-white/50">Sample record for illustration.</p>
          </div>
        </div>
      </Reveal>

      <Reveal className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-line bg-mist p-7 sm:flex-row sm:items-center">
        <p className="max-w-xl font-display text-xl font-semibold text-pg">Ready to buy straight from the farm?</p>
        <div className="flex gap-3">
          <ButtonLink href="/batches">Browse Harvests</ButtonLink>
          <ButtonLink href="/sell" variant="outline">
            Sell Your Harvest
          </ButtonLink>
        </div>
      </Reveal>
    </Section>
  );
}
