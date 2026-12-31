import { BackButton } from "@/components/ui/BackButton";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { PauseOnHidden } from "@/components/ui/PauseOnHidden";
import { delay } from "@/lib/style";
import { FlowDiagram } from "./FlowDiagram";

const STATS = [
  { value: "3–4", label: "middlemen removed", tone: "text-pg" },
  { value: "64", label: "districts served", tone: "text-pg" },
  { value: "1", label: "farm named per batch", tone: "text-gold" },
];

export function AboutHero() {
  return (
    <section className="relative bg-mist">
      <div className="absolute inset-x-0 top-3 z-10">
        <Container>
          <BackButton fallback="/" className="-ml-2" />
        </Container>
      </div>
      <Container className="grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
        <div>
          <p className="enter text-sm font-bold uppercase tracking-[.18em] text-gold" style={delay(0)}>
            About KrishiHaat
          </p>
          <h1
            className="enter mt-4 font-display text-4xl font-semibold leading-[1.1] tracking-tight text-pg sm:text-5xl"
            style={delay(80)}
          >
            The farm story, with nothing in between.
          </h1>
          <p className="enter mt-5 max-w-xl text-lg leading-relaxed text-slate" style={delay(160)}>
            A kilo of fruit in Bangladesh often passes through three or four hands before it reaches your table: the farmer&apos;s local
            buyer, the wholesaler, the arot and the retailer. Each takes a cut, and the farmer is usually paid last and least.
          </p>
          <p className="enter mt-4 max-w-xl leading-relaxed text-slate" style={delay(220)}>
            KrishiHaat removes those layers. Buyers reserve whole kilos from a named farm before harvest, the farm is paid through a
            secure checkout, and the harvest travels straight to the door.
          </p>

          <div className="enter mt-8 flex flex-wrap gap-3" style={delay(300)}>
            <ButtonLink href="#standards" variant="green" className="inline-flex items-center gap-2 text-sm">
              Our standards
              <Icon name="arrow" className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href="#governance" variant="line" className="text-sm">
              Who does what
            </ButtonLink>
            <ButtonLink href="#charter" variant="line" className="text-sm">
              Refund charter
            </ButtonLink>
          </div>

          <dl className="enter mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-line pt-6" style={delay(380)}>
            {STATS.map((s) => (
              <div key={s.label}>
                <dd className={`num font-display text-3xl font-bold ${s.tone}`}>{s.value}</dd>
                <dt className="mt-1 text-xs text-slate">{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>

        <PauseOnHidden as="figure" id="diagram" className="enter overflow-hidden rounded-2xl border border-line bg-ds shadow-xl" style={delay(200)}>
          <FlowDiagram />
          <figcaption className="sr-only">Farm to batch to buyer, with arot, wholesaler and retailer removed.</figcaption>
        </PauseOnHidden>
      </Container>
    </section>
  );
}
