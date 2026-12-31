import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

export function AssistantTeaser() {
  return (
    <Section id="assistant" tone="mist" containerClassName="grid items-center gap-10 lg:grid-cols-2">
      <Reveal>
        <h2 className="font-display text-3xl font-semibold tracking-tight text-pg sm:text-4xl">
          Not sure what to order? Ask the assistant.
        </h2>
        <p className="mt-3 max-w-lg text-slate">
          Tell it your family size and budget in Bangla or English. It suggests crops, quantities and the batch closest to you.
        </p>
        <ButtonLink href="/ai-assistant" variant="green" weight="semibold" className="mt-6 inline-flex">
          Open AI Assistant
        </ButtonLink>
      </Reveal>

      <Reveal delay={120} className="rounded-2xl border border-line bg-white p-5 shadow-sm">
        <div className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-pg px-4 py-2.5 text-sm text-white">
          We are 4 people. How much Himsagar should I order?
        </div>
        <div className="mt-3 flex gap-2.5">
          <Icon name="logo" className="h-8 w-8 shrink-0" />
          <div className="max-w-[85%] rounded-2xl rounded-bl-sm bg-mist px-4 py-2.5 text-sm text-ink">
            About <span className="num font-bold">10 kg</span> covers a family of four for the season. Rajshahi Himsagar is open at{" "}
            <span className="num font-bold">৳145/kg</span>, harvest on <span className="num font-bold">28 May</span>.
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
