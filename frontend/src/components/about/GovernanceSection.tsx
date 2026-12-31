import type { ReactNode } from "react";
import { Badge } from "@/components/ui/Badge";
import { CheckList } from "@/components/ui/CheckList";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";

const code = (text: string) => <code className="rounded bg-mist px-1.5 py-0.5 text-xs text-pg">{text}</code>;

const LIFECYCLE = [
  { label: "open", tone: "bg-gold text-ds" },
  { label: "dispatched", tone: "bg-pg text-white" },
  { label: "delivered", tone: "bg-ds text-white" },
];

interface Role {
  badge: ReactNode;
  title: string;
  points: ReactNode[];
  featured?: boolean;
  footer?: ReactNode;
}

const ROLES: Role[] = [
  {
    badge: (
      <Badge tone="dark" size="md" bold roomy icon="shield">
        Admin
      </Badge>
    ),
    title: "Keeps the marketplace honest",
    points: [
      "Create, edit and retire master crops (full CRUD)",
      <>Review operators and approve {code("isVerified")}</>,
      "Monitor orders, batches and platform analytics",
    ],
  },
  {
    badge: (
      <Badge tone="green" size="md" bold roomy icon="check">
        Verified Operator
      </Badge>
    ),
    title: "Grows it and ships it",
    featured: true,
    points: ["Create harvest batches once approved by an admin", "Move each batch through its lifecycle"],
    footer: (
      <ol className="mt-5 flex items-center gap-2 text-xs font-bold" aria-label="Batch lifecycle">
        {LIFECYCLE.map((s, i) => (
          <li key={s.label} className="contents">
            {i > 0 && <Icon name="arrow" className="h-4 w-4 text-slate" />}
            <span className={cn("rounded-full px-3 py-1.5", s.tone)}>{s.label}</span>
          </li>
        ))}
      </ol>
    ),
  },
  {
    badge: (
      <Badge tone="outline" size="md" bold roomy>
        Buyer
      </Badge>
    ),
    title: "Reserves and pays directly",
    points: [
      <>
        Place pre-orders in <span className="num font-semibold text-ink">whole kilograms</span>, above the batch minimum
      </>,
      "Pay through SSLCommerz; totals are always recalculated on the server",
      "Follow every order from the buyer dashboard",
    ],
  },
];

export function GovernanceSection() {
  return (
    <Section id="governance" tone="mist" className="scroll-mt-16 border-y border-line">
      <SectionHeading
        eyebrow="Governance"
        title="Three roles, clear limits"
        description="Each account can do only what its role needs. Nobody lists a batch without being verified, and nobody verifies themselves."
      />
      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {ROLES.map((r, i) => (
          <Reveal
            as="article"
            key={r.title}
            delay={i * 100}
            className={cn(
              "flex flex-col rounded-2xl bg-white p-7",
              r.featured ? "border-2 border-gold shadow-sm" : "border border-line",
            )}
          >
            <div className="w-fit">{r.badge}</div>
            <h3 className="mt-4 text-xl font-bold">{r.title}</h3>
            <CheckList items={r.points} spacing="roomy" className="mt-4" />
            {r.footer}
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
