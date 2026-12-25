import type { Metadata } from "next";
import { TheatreHero } from "@/components/theatre/TheatreHero";
import { TheatreScreen, Credentials } from "@/components/theatre/TheatreExtras";
import {
  TheatreIntro,
  TheatreProgramme,
  TheatreArchive,
  TheatreVideos,
  TheatreGallery,
  TheatreClosing,
} from "@/components/theatre/TheatreSections";

export const metadata: Metadata = {
  title: "Theatre",
  description: "Theatre and screen work of Celina Antwan: Fatima in Kurdwin Ayub's Moon (Mond), Miss Julie, Me, Torment and Your Love, and more.",
  openGraph: { title: "Theatre", description: "Roles, productions, rehearsal rooms, scenes and monologues." },
  other: { "theme-color": "#170A0B" },
};

export default function TheatrePage() {
  return (
    <div className="theme-theatre">
      <TheatreHero />
      <TheatreIntro />
      <TheatreScreen />
      <TheatreProgramme />
      <TheatreArchive />
      <Credentials areas={["theatre", "screen"]} index="III" />
      <TheatreVideos />
      <TheatreGallery />
      <TheatreClosing />
    </div>
  );
}
