import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { delay } from "@/lib/style";
import { formatDate, isSoldOut } from "@/lib/format";
import type { Batch } from "@/types";
import { BatchImage } from "./BatchImage";

/** Left column of the detail page: image, crop, description, district and harvest date. */
export function BatchOverview({ batch: b }: { batch: Batch }) {
  return (
    <>
      <section className="enter" style={delay(60)}>
        <div className="hero-art relative aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-white">
          <BatchImage src={b.image} alt={`${b.cropName} illustration`} />
          {isSoldOut(b) && (
            <span className="absolute left-4 top-4 rounded-md bg-ds px-3 py-1.5 text-sm font-bold text-white">Sold Out</span>
          )}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          <Badge tone="green" size="md">
            {b.cropName}
          </Badge>
          <Badge tone="outlineSoft" size="md">
            {b.category}
          </Badge>
        </div>
        <h1 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight text-pg sm:text-4xl">{b.title}</h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate">{b.description}</p>

        <dl className="mt-6 grid max-w-xl grid-cols-2 gap-4">
          <div className="rounded-xl border border-line bg-white p-4">
            <dt className="flex items-center gap-1.5 text-xs font-semibold text-slate">
              <Icon name="pin" className="h-4 w-4 text-gold" />
              District
            </dt>
            <dd className="mt-1 font-bold">{b.district}</dd>
          </div>
          <div className="rounded-xl border border-line bg-white p-4">
            <dt className="flex items-center gap-1.5 text-xs font-semibold text-slate">
              <Icon name="cal" className="h-4 w-4 text-gold" />
              Harvest date
            </dt>
            <dd className="num mt-1 font-bold text-[#8A6204]">{formatDate(b.harvestDate)}</dd>
          </div>
        </dl>
      </section>
    </>
  );
}
