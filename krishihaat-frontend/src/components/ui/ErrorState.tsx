import Link from "next/link";
import { Button, ButtonLink } from "@/components/ui/Button";

interface ErrorStateProps {
  code: "404" | "500";
  title: string;
  description: string;
  onRetry?: () => void;
}

export function ErrorState({
  code,
  title,
  description,
  onRetry,
}: ErrorStateProps) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-mist px-6 py-16">
      <section className="w-full max-w-xl rounded-3xl border border-line bg-white p-8 text-center shadow-sm sm:p-12">
        <Link
          href="/"
          className="mx-auto inline-flex items-center gap-2 font-display text-xl font-bold text-pg"
          aria-label="KrishiHaat home"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-pg text-sm text-white">
            KH
          </span>
          KrishiHaat
        </Link>
        <p className="mt-10 text-sm font-bold uppercase tracking-[0.2em] text-gold">
          Error {code}
        </p>
        <h1 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">
          {title}
        </h1>
        <p className="mx-auto mt-4 max-w-md leading-7 text-slate">
          {description}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {onRetry && (
            <Button onClick={onRetry} size="md">
              Try again
            </Button>
          )}
          <ButtonLink href="/" variant="outline" size="md">
            Go to homepage
          </ButtonLink>
        </div>
      </section>
    </main>
  );
}
