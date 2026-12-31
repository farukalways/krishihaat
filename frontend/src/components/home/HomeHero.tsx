"use client";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { delay } from "@/lib/style";
import { authClient } from "@/lib/auth-client";

const ALLOWED_ROLES = new Set(["user", "operator", "admin"]);

function getDashboardHref(role?: string) {
  return role && ALLOWED_ROLES.has(role) ? `/dashboard/${role}` : "/";
}

function HeroScene() {
  return (
    <svg
      className="absolute inset-0 -z-20 h-full w-full"
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F6C46B" />
          <stop offset=".55" stopColor="#F5E3B3" />
          <stop offset="1" stopColor="#DCE8C0" />
        </linearGradient>
        <linearGradient id="field" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8DB04B" />
          <stop offset="1" stopColor="#3E6B2A" />
        </linearGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#sky)" />
      <g className="sun">
        <circle cx="1180" cy="330" r="150" fill="#F9D98C" opacity=".5" />
        <circle cx="1180" cy="330" r="85" fill="#FBE8B0" />
      </g>
      <g className="cloud" fill="#fff" opacity=".75">
        <ellipse cx="300" cy="170" rx="130" ry="26" />
        <ellipse cx="380" cy="150" rx="80" ry="24" />
        <ellipse cx="900" cy="120" rx="110" ry="20" />
      </g>
      <path
        d="M0 520c200-60 360-40 560-10s420 20 640-20 280-10 400 10v200H0z"
        fill="#6E9B5A"
        opacity=".8"
      />
      <g fill="#2F5A2A">
        <g className="sway">
          <rect x="150" y="360" width="9" height="190" />
          <path d="M155 372c-70-10-100 20-120 40 60-20 90-14 120-10zM155 372c70-14 110 14 130 36-60-18-100-12-130-10zM155 360c-10-50 5-70 25-90-8 30-8 60-25 90z" />
        </g>
        <g className="sway" style={{ animationDelay: "-2s" }}>
          <rect x="1420" y="380" width="8" height="170" />
          <path d="M1424 392c-60-8-90 18-108 36 52-18 80-12 108-8zM1424 392c60-12 98 12 116 32-54-16-90-10-116-8z" />
        </g>
      </g>
      <rect y="540" width="1600" height="360" fill="url(#field)" />
      <g stroke="#2E5A22" strokeWidth="2" opacity=".5">
        <path d="M800 540L-200 900M800 540L100 900M800 540L450 900M800 540L800 900M800 540L1150 900M800 540L1500 900M800 540L1800 900" />
        <path d="M0 580h1600M0 630h1600M0 700h1600M0 790h1600" opacity=".6" />
      </g>
      <g fill="#C48C08" opacity=".35">
        <path d="M-40 900L330 720h120L40 900z" />
        <path d="M1640 900L1270 720h-120L1560 900z" />
      </g>
    </svg>
  );
}

export function HomeHero() {
  const { data: session } = authClient.useSession();
  const role = (session?.user as { role?: string } | undefined)?.role;
  const dashboardHref = getDashboardHref(role);

  return (
    <section id="home" className="relative isolate overflow-hidden bg-ds">
      <HeroScene />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ds/95 via-pg/80 to-ds/40" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-ds/70 to-transparent" />

      <Container className="py-24 sm:py-32 lg:py-40">
        <p
          className="enter inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-sm font-medium text-white/90"
          style={delay(50)}
        >
          <span className="h-2 w-2 rounded-full bg-gold" />
          Aman &amp; Boro season pre-orders are open
        </p>
        <h1
          className="enter mt-6 max-w-3xl font-display text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl"
          style={delay(150)}
        >
          Pre-order This Season&apos;s Harvest, Straight From the Farmer
        </h1>
        <p
          className="enter mt-6 max-w-xl text-lg leading-relaxed text-white/80"
          style={delay(250)}
        >
          Reserve fruit, rice, fish and honey by the kilo before it is
          harvested. You pay the farmer&apos;s price, the farmer gets paid
          fairly, and no middlemen sit in between.
        </p>
        <div
          className="enter mt-9 flex flex-col gap-3 sm:flex-row"
          style={delay(350)}
        >
          <ButtonLink
            href="/batches"
            size="lg"
            raised
            className="inline-flex items-center justify-center shadow-lg shadow-black/20"
          >
            Browse Harvests
          </ButtonLink>
          <ButtonLink
            href={dashboardHref}
            variant="glass"
            size="lg"
            weight="semibold"
            raised
            className="inline-flex items-center justify-center"
          >
            Sell Your Harvest
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
