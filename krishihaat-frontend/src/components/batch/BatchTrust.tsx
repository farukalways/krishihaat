import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { TRUST_POINTS } from "@/lib/constants";
import type { Batch } from "@/types";

/** Farm identity plus the four guarantees that apply to every batch. */
export function BatchTrust({ batch: b }: { batch: Batch }) {
  return (
    <Reveal as="section" className="mt-10 overflow-hidden rounded-2xl border border-line bg-white">
      <div className="grid lg:grid-cols-[1fr_1.6fr]">
        <div className="bg-pg p-7 text-white">
          <div className="flex items-center gap-3">
            <svg className="h-12 w-12 shrink-0 rounded-xl bg-white/10 p-2" viewBox="0 0 40 40" aria-hidden="true"><path d="M6 34V18l14-9 14 9v16z" fill="#fff" opacity=".9"/><path d="M15 34V24h10v10z" fill="#1A3518"/><path d="M20 9c0-4 3-6 8-6-1 5-3 6-8 6z" fill="#C48C08"/></svg>
            <div>
              <h2 className="font-display text-xl font-semibold leading-tight">{b.farmName}</h2>
              <Badge tone="gold" bold roomy icon="check" className="mt-1">
                Verified cooperative
              </Badge>
            </div>
          </div>
          <dl className="mt-6 space-y-3 text-sm">
            <div>
              <dt className="text-white/60">Operator</dt>
              <dd className="font-semibold">{b.operatorName}</dd>
            </div>
            <div>
              <dt className="text-white/60">District</dt>
              <dd className="font-semibold">{b.district}</dd>
            </div>
          </dl>
        </div>

        <ul className="grid gap-px bg-line sm:grid-cols-2">
          {TRUST_POINTS.map(([title, text]) => (
            <li key={title} className="flex gap-3 bg-white p-6">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gold/15 text-gold">
                <Icon name="shield" className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-bold">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}
