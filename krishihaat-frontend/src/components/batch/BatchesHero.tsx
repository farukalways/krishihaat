import type { ReactNode } from "react";
import { BackButton } from "@/components/ui/BackButton";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { PauseOnHidden } from "@/components/ui/PauseOnHidden";
import { delay } from "@/lib/style";

function HeroArt() {
  return (
    <svg viewBox="0 0 320 320" className="h-full w-full">               <circle cx="160" cy="160" r="120" fill="#fff" opacity=".05" />               <circle                 className="pls"                 cx="160"                 cy="160"                 r="100"                 fill="none"                 stroke="#C48C08"                 strokeWidth="1.500"               />               <g className="spin">                 <circle                   cx="160"                   cy="160"                   r="120"                   fill="none"                   stroke="#fff"                   strokeOpacity=".35"                   strokeWidth="1.500"                   strokeDasharray="3 8"                 />                 <g transform="translate(160 40)">                   <g className="unspin">                     <circle r="22" fill="#F7F8F5" />                     <path                       d="M0 12V-2M0-2c0-8-6-10-10-10 0 6 4 10 10 10zM0-2c0-8 6-10 10-10 0 6-4 10-10 10z"                       fill="#3E6B2A"                       stroke="#3E6B2A"                       strokeWidth="1.500"                     />                   </g>                 </g>                 <g transform="translate(280 160)">                   <g className="unspin">                     <circle r="22" fill="#F7F8F5" />                     <circle r="8" fill="#C48C08" />                     <path                       d="M0-14v-3M0 14v3M-14 0h-3M14 0h3M-10-10l-2-2M10 10l2 2M10-10l2-2M-10 10l-2 2"                       stroke="#C48C08"                       strokeWidth="2"                       strokeLinecap="round"                     />                   </g>                 </g>                 <g transform="translate(160 280)">                   <g className="unspin">                     <circle r="22" fill="#F7F8F5" />                     <path d="M0 12V-10" stroke="#8A7A2E" strokeWidth="2" />                     <g fill="#C48C08">                       <ellipse                         cx="-5"                         cy="-6"                         rx="3"                         ry="6"                         transform="rotate(-25 -5 -6)"                       />                       <ellipse                         cx="5"                         cy="-6"                         rx="3"                         ry="6"                         transform="rotate(25 5 -6)"                       />                       <ellipse                         cx="-5"                         cy="4"                         rx="3"                         ry="6"                         transform="rotate(-25 -5 4)"                       />                       <ellipse                         cx="5"                         cy="4"                         rx="3"                         ry="6"                         transform="rotate(25 5 4)"                       />                     </g>                   </g>                 </g>                 <g transform="translate(40 160)">                   <g className="unspin">                     <circle r="22" fill="#F7F8F5" />                     <path d="M-12-2h24l-3 13H-9z" fill="#1A3518" />                     <path                       d="M-6-2c0-9 12-9 12 0"                       fill="none"                       stroke="#C48C08"                       strokeWidth="3"                     />                   </g>                 </g>               </g>               <g className="bob" style={{ transformOrigin: "160px 160px" }}>                 <circle cx="160" cy="160" r="56" fill="#F7F8F5" />                 <svg x="128" y="128" width="64" height="64" viewBox="0 0 40 40">                   <use href="#logo" />                 </svg>               </g>             </svg>
  );
}

/** `count` is a slot so the page can stream the live match count in once the API answers. */
export function BatchesHero({ count }: { count: ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden bg-ds">
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ds via-pg/90 to-ds" />
      <svg
        className="absolute inset-x-0 bottom-0 -z-10 h-24 w-full opacity-40"
        viewBox="0 0 1600 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 60c200-40 400 30 800 0s600-40 800 0v40H0z" fill="#2F5A2A" />
        <path d="M0 80c300-30 500 20 900 0s500-20 700 0v20H0z" fill="#1A3518" />
      </svg>

      <div className="absolute inset-x-0 top-3 z-10">
        <Container>
          <BackButton fallback="/" tone="light" className="-ml-2" />
        </Container>
      </div>

      <Container className="grid min-h-[340px] items-center gap-8 py-12 lg:h-[50vh] lg:max-h-[520px] lg:grid-cols-2">
        <div>
          <h1
            className="enter font-display text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl"
            style={delay(50)}
          >
            Open Harvest Batches
          </h1>
          <p className="enter mt-4 max-w-lg text-lg leading-relaxed text-white/80" style={delay(150)}>
            Reserve your kilos before the harvest. Pay now, and your order is delivered fresh once the farmer picks it.
          </p>
          <p
            className="enter mt-6 inline-flex items-center gap-3 rounded-lg border border-white/20 bg-white/10 px-4 py-2.5 text-white"
            style={delay(250)}
            aria-live="polite"
          >
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-gold" />
            <span>
              <b className="num text-2xl font-bold text-gold">{count}</b>{" "}
              <span className="text-sm text-white/80">batches match your search</span>
            </span>
          </p>
        </div>

        <PauseOnHidden className="relative mx-auto hidden h-[280px] w-[280px] lg:block xl:h-[320px] xl:w-[320px]">
          <div aria-hidden="true" className="h-full w-full">
            <HeroArt />
          </div>
          <div className="bob absolute -right-2 top-6 rounded-xl bg-white px-3 py-2 shadow-lg" style={{ animationDelay: "-2s" }}>
            <p className="text-xs text-slate">Next harvest</p>
            <p className="num text-sm font-bold text-pg">Boro rice · 20 Apr</p>
          </div>
          <div
            className="bob absolute -left-4 bottom-8 flex items-center gap-1.5 rounded-xl bg-gold px-3 py-2 text-xs font-bold text-ds shadow-lg"
            style={{ animationDelay: "-3.5s" }}
          >
            <Icon name="check" className="h-4 w-4" />
            Verified farms
          </div>
        </PauseOnHidden>
      </Container>
    </section>
  );
}
