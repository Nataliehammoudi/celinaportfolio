import type { Metadata } from "next";
import {
  MarketingHero,
  MarketingProjects,
  MarketingReels,
  MarketingProcess,
  MarketingDesk,
  MarketingCTA,
} from "@/components/marketing/MarketingSections";
import { ServicesIndex } from "@/components/marketing/ServicesIndex";

export const metadata: Metadata = {
  title: "Marketing",
  description: "Marketing strategy, campaigns, social, branding and content. Selected case studies and short-form work.",
  openGraph: { title: "Marketing", description: "Strategy, campaigns, social, branding and content." },
};

export default function MarketingPage() {
  return (
    <>
      <MarketingHero />
      <ServicesIndex />
      <MarketingProjects />
      <MarketingReels />
      <MarketingProcess />
      <MarketingDesk />
      <MarketingCTA />
    </>
  );
}
