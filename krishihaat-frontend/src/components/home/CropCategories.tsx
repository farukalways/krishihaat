import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CATEGORIES } from "@/lib/constants";
import { CategoryIcon } from "./CategoryIcon";
import { TrustBand } from "./TrustBand";

export function CropCategories() {
  return (
    <Section id="about" tone="white">
      <SectionHeading title="Crops in season" description="Six categories, each tied to its natural harvest window." />
      <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        {CATEGORIES.map((c, i) => (
          <Reveal as="li" key={c.name} delay={i * 70}>
            <Link
              href={`/batches?category=${encodeURIComponent(c.name)}#toolbar`}
              className="group block h-full rounded-xl border border-line bg-mist p-5 transition hover:-translate-y-1 hover:border-gold hover:bg-white hover:shadow-md"
            >
              <CategoryIcon category={c.name} className="h-11 w-11 transition-transform group-hover:scale-110" />
              <h3 className="mt-4 font-bold">{c.name}</h3>
              <p className="num mt-1 text-sm text-slate">{c.season}</p>
            </Link>
          </Reveal>
        ))}
      </ul>
      <TrustBand />
    </Section>
  );
}
