import type { Metadata } from "next";
import { TheatreHero } from "@/components/theatre/TheatreHero";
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
  description: "A personal theatre archive: roles, productions, rehearsal rooms, scenes and monologues.",
  openGraph: { title: "Theatre", description: "Roles, productions, rehearsal rooms, scenes and monologues." },
  other: { "theme-color": "#170A0B" },
};

export default function TheatrePage() {
  return (
    <div className="theme-theatre">
      <TheatreHero />
      <TheatreIntro />
      <TheatreProgramme />
      <TheatreArchive />
      <TheatreVideos />
      <TheatreGallery />
      <TheatreClosing />
    </div>
  );
}
