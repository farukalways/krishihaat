import type { ReactNode } from "react";
import { PageShell } from "@/components/layout/PageShell";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/cn";
import { delay } from "@/lib/style";

interface Props {
  title: string;
  description: string;
  /** Registration is wider because it has more fields. */
  wide?: boolean;
  children: ReactNode;
}

/** The shared page frame for login and register: site chrome plus one centred card. */
export function AuthLayout({ title, description, wide, children }: Props) {
  return (
    <PageShell tone="mist">
      <main id="main" className="py-12 sm:py-16">
        <Container>
          <div
            className={cn(
              "enter mx-auto rounded-2xl border border-line bg-white p-6 shadow-sm sm:p-8",
              wide ? "max-w-xl" : "max-w-md",
            )}
            style={delay(40)}
          >
            <h1 className="font-display text-3xl font-semibold tracking-tight text-pg">{title}</h1>
            <p className="mt-2 text-slate">{description}</p>
            <div className="mt-6">{children}</div>
          </div>
        </Container>
      </main>
    </PageShell>
  );
}
