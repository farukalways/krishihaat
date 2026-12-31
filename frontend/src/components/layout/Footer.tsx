import Link from "next/link";
import { Brand } from "@/components/ui/Brand";
import { Container } from "@/components/ui/Container";
import { CATEGORIES, FOOTER_LINKS, SITE } from "@/lib/constants";

const SOCIALS = [
  {
    label: "KrishiHaat on X",
    d: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
  },
  {
    label: "KrishiHaat on Facebook",
    d: "M14 8V6.5c0-.7.3-1 1-1h2V2h-3c-3 0-4.5 1.8-4.5 4.5V8H7v3.5h2.5V22H14V11.5h2.8L17.3 8z",
  },
  {
    label: "KrishiHaat on YouTube",
    d: "M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3z",
  },
];

export function Footer() {
  return (
    <footer className="bg-ds text-white/80">
      <Container className="grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Brand tone="light" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            From the farmer&apos;s field to your table. Fair prices, honest harvests.
          </p>
          <div className="mt-5 flex gap-3">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href="#"
                aria-label={s.label}
                className="grid h-9 w-9 place-items-center rounded-full border border-white/20 transition hover:bg-gold hover:text-ds"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d={s.d} />
                </svg>
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Quick links">
          <h3 className="font-bold text-white">Quick links</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {FOOTER_LINKS.map((l) => (
              <li key={l.href}>
                <Link className="hover:text-gold" href={l.href}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Crop categories">
          <h3 className="font-bold text-white">Crop categories</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {CATEGORIES.map((c) => (
              <li key={c.name}>
                <Link className="hover:text-gold" href={`/batches?category=${encodeURIComponent(c.name)}#toolbar`}>
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="font-bold text-white">Contact</h3>
          <address className="mt-4 space-y-2.5 text-sm not-italic">
            <p>
              <a className="hover:text-gold" href={`mailto:${SITE.email}`}>
                {SITE.email}
              </a>
            </p>
            <p>
              <a className="num hover:text-gold" href={SITE.phoneHref}>
                {SITE.phone}
              </a>
            </p>
            <p>
              {SITE.address[0]}
              <br />
              {SITE.address[1]}
            </p>
          </address>
        </div>
      </Container>
      <div className="border-t border-white/10 py-5 text-center text-sm text-white/60">
        <span className="num">&copy; {new Date().getFullYear()}</span> {SITE.name}. All rights reserved.
      </div>
    </footer>
  );
}
