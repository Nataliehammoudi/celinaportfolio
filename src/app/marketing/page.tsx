import type { Metadata } from "next";
import {
  MarketingHero,
  MarketingProjects,
  MarketingProcess,
  MarketingCTA,
} from "@/components/marketing/MarketingSections";
import { ServicesIndex } from "@/components/marketing/ServicesIndex";
import { Credentials } from "@/components/theatre/TheatreExtras";

export const metadata: Metadata = {
  title: "Marketing",
  description: "Celina Antwan's marketing work: strategy, content, podcast production and copy, with her training and certificates.",
  openGraph: { title: "Marketing", description: "Strategy, content, podcast production and copy." },
};

export default function MarketingPage() {
  return (
    <>
      <MarketingHero />
      <ServicesIndex />
      <MarketingProjects />
      <MarketingProcess />
      <Credentials areas={["marketing", "screen"]} tone="light" index="03" title="Training" />
      <MarketingCTA />
    </>
  );
}
