import type { Metadata } from "next";
import { AboutHero } from "@/components/about/AboutHero";
import { CharterSection } from "@/components/about/CharterSection";
import { GovernanceSection } from "@/components/about/GovernanceSection";
import { StandardsSection } from "@/components/about/StandardsSection";
import { PageShell } from "@/components/layout/PageShell";

export const metadata: Metadata = {
  title: "About",
  description: "How KrishiHaat removes the middlemen: named farms, clear roles and a refund promise if the harvest fails.",
};

export default function AboutPage() {
  return (
    <PageShell tone="white">
      <main id="main">
        <AboutHero />
        <StandardsSection />
        <GovernanceSection />
        <CharterSection />
      </main>
    </PageShell>
  );
}
