import { HomeHero } from "@/components/home/HomeHero";
import {
  HomeTicker,
  HomeIntro,
  HomeMarketingPreview,
  HomeTheatrePreview,
  HomeAboutPreview,
  HomeContact,
} from "@/components/home/HomeSections";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeTicker />
      <HomeIntro />
      <HomeMarketingPreview />
      <HomeTheatrePreview />
      <HomeAboutPreview />
      <HomeContact />
    </>
  );
}
