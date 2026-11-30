import type { Production, ExperienceEntry, MediaItem } from "./types";

/**
 * THEATRE CONTENT
 * - Productions appear on /theatre and each gets a page at /theatre/[slug].
 * - Everything here is a PLACEHOLDER. Replace titles, roles, companies, directors and years.
 * - Media files go in /public/images/theatre and /public/videos/theatre.
 *   Write the path in `src`, for example src: "/images/theatre/production-one-cover.jpg".
 */

const synopsis =
  "PLACEHOLDER synopsis. Two or three sentences on what the play is about, written the way you would describe it to a friend in the interval. No spoilers needed.";
const involvement =
  "PLACEHOLDER. Write about your part in it: what the role asked of you, how rehearsals went, what you found in the character, and what you would do differently now.";

export const productions: Production[] = [
  {
    slug: "production-one",
    title: "Production One",
    role: "Lead role",
    company: "Theatre Company",
    year: "2025",
    director: "Director Name",
    venue: "Venue Name",
    writer: "Playwright Name",
    genre: "Drama",
    logline: "Placeholder logline. A family, a house, and the one evening nobody leaves.",
    layout: "spread",
    isPlaceholder: true,
    cover: { type: "image", src: "", alt: "Performance photograph from Production One", ratio: "16/9", label: "Performance still", tone: "curtain" },
    poster: { type: "image", src: "", alt: "Poster for Production One", ratio: "2/3", label: "Production poster", tone: "gold" },
    synopsis,
    involvement,
    roleDescription: "PLACEHOLDER. A short note on the character: who they are and what they want.",
    performance: [
      { type: "image", src: "", alt: "Performance photograph", ratio: "3/2", label: "Act I", tone: "curtain" },
      { type: "image", src: "", alt: "Performance photograph", ratio: "4/5", label: "Act I, close", tone: "velvet" },
      { type: "image", src: "", alt: "Performance photograph", ratio: "1/1", label: "Act II", tone: "crimson" },
      { type: "image", src: "", alt: "Performance photograph", ratio: "16/9", label: "Finale", tone: "pit" },
    ],
    rehearsal: [
      { type: "image", src: "", alt: "Rehearsal photograph", ratio: "4/3", label: "Read-through", tone: "sage" },
      { type: "image", src: "", alt: "Rehearsal photograph", ratio: "4/3", label: "Blocking", tone: "cream" },
      { type: "image", src: "", alt: "Rehearsal photograph", ratio: "4/3", label: "Tech week", tone: "gold" },
      { type: "image", src: "", alt: "Rehearsal photograph", ratio: "4/3", label: "Dress run", tone: "velvet" },
    ],
    backstage: [
      { type: "image", src: "", alt: "Backstage photograph", ratio: "3/4", label: "Dressing room", tone: "pit" },
      { type: "image", src: "", alt: "Costume detail", ratio: "1/1", label: "Costume", tone: "gold" },
      { type: "image", src: "", alt: "Prop table", ratio: "4/3", label: "Prop table", tone: "sage" },
    ],
    videos: [
      { type: "video", src: "", alt: "Production trailer", ratio: "16/9", label: "Trailer", tone: "pit", duration: "1:02" },
      { type: "video", src: "", alt: "Scene clip", ratio: "16/9", label: "Scene clip", tone: "crimson", duration: "3:40" },
    ],
    cast: [
      { type: "image", src: "", alt: "Cast photograph", ratio: "3/2", label: "Company photo", tone: "cream" },
    ],
    credits: [
      { role: "Director", name: "Director Name" },
      { role: "Playwright", name: "Playwright Name" },
      { role: "Set design", name: "Designer Name" },
      { role: "Lighting", name: "Designer Name" },
      { role: "Costume", name: "Designer Name" },
      { role: "Stage manager", name: "Name" },
    ],
    notes: "PLACEHOLDER. Anything else worth keeping: a review line you are proud of, a note from the director, a memory from closing night.",
  },
  {
    slug: "production-two",
    title: "Production Two",
    role: "Ensemble",
    company: "Theatre Company",
    year: "2024",
    director: "Director Name",
    venue: "Venue Name",
    genre: "Physical theatre",
    logline: "Placeholder logline. Eight bodies, one ladder, no words for the first ten minutes.",
    layout: "poster",
    isPlaceholder: true,
    cover: { type: "image", src: "", alt: "Performance photograph from Production Two", ratio: "4/5", label: "Stage photo", tone: "crimson" },
    poster: { type: "image", src: "", alt: "Poster for Production Two", ratio: "2/3", label: "Poster", tone: "velvet" },
    synopsis,
    involvement,
    performance: [
      { type: "image", src: "", alt: "Performance photograph", ratio: "16/9", label: "Ensemble", tone: "crimson" },
      { type: "image", src: "", alt: "Performance photograph", ratio: "2/3", label: "Movement", tone: "pit" },
      { type: "image", src: "", alt: "Performance photograph", ratio: "3/2", label: "Lift", tone: "curtain" },
    ],
    videos: [{ type: "video", src: "", alt: "Movement sequence", ratio: "9/16", label: "Movement clip", tone: "gold", duration: "0:38" }],
    credits: [
      { role: "Director", name: "Director Name" },
      { role: "Movement", name: "Choreographer Name" },
    ],
  },
  {
    slug: "production-three",
    title: "Production Three",
    role: "Assistant director",
    company: "Theatre Company",
    year: "2023",
    director: "Director Name",
    venue: "Venue Name",
    genre: "New writing",
    logline: "Placeholder logline. A new play, a tiny room, and a rewrite every single night.",
    layout: "filmstrip",
    isPlaceholder: true,
    cover: { type: "image", src: "", alt: "Rehearsal room for Production Three", ratio: "3/2", label: "Rehearsal room", tone: "sage" },
    synopsis,
    involvement,
    rehearsal: [
      { type: "image", src: "", alt: "Rehearsal photograph", ratio: "4/3", label: "Day 1", tone: "sage" },
      { type: "image", src: "", alt: "Rehearsal photograph", ratio: "4/3", label: "Day 6", tone: "cream" },
      { type: "image", src: "", alt: "Rehearsal photograph", ratio: "4/3", label: "Day 12", tone: "gold" },
      { type: "image", src: "", alt: "Rehearsal photograph", ratio: "4/3", label: "Preview", tone: "crimson" },
      { type: "image", src: "", alt: "Rehearsal photograph", ratio: "4/3", label: "Press night", tone: "velvet" },
    ],
    backstage: [
      { type: "image", src: "", alt: "Annotated script", ratio: "3/4", label: "Annotated script", tone: "cream" },
      { type: "image", src: "", alt: "Model box", ratio: "4/3", label: "Model box", tone: "pit" },
    ],
    credits: [{ role: "Director", name: "Director Name" }],
  },
  {
    slug: "production-four",
    title: "Production Four",
    role: "Supporting role",
    company: "Theatre Company",
    year: "2022",
    director: "Director Name",
    genre: "Comedy",
    logline: "Placeholder logline. Five doors, three lovers and one very bad alibi.",
    layout: "poster",
    isPlaceholder: true,
    cover: { type: "image", src: "", alt: "Performance photograph from Production Four", ratio: "4/5", label: "Stage photo", tone: "gold" },
    poster: { type: "image", src: "", alt: "Poster for Production Four", ratio: "2/3", label: "Poster", tone: "gold" },
    synopsis,
    involvement,
    performance: [
      { type: "image", src: "", alt: "Performance photograph", ratio: "3/2", label: "Door scene", tone: "curtain" },
      { type: "image", src: "", alt: "Performance photograph", ratio: "4/5", label: "Curtain call", tone: "velvet" },
    ],
  },
];

/** The programme list. Rows with a slug link to that production page. */
export const experience: ExperienceEntry[] = [
  { year: "2025", production: "Production One", role: "Lead role", company: "Theatre Company", director: "Director Name", slug: "production-one" },
  { year: "2024", production: "Production Two", role: "Ensemble", company: "Theatre Company", director: "Director Name", slug: "production-two" },
  { year: "2023", production: "Production Three", role: "Assistant director", company: "Theatre Company", director: "Director Name", slug: "production-three" },
  { year: "2022", production: "Production Four", role: "Supporting role", company: "Theatre Company", director: "Director Name", slug: "production-four" },
  { year: "2021", production: "Workshop or reading title", role: "Role", company: "Company", director: "Director Name", description: "PLACEHOLDER. Smaller credits like readings, workshops or festivals can live here without a full page." },
];

/** Scenes, monologues and trailers for the video section on /theatre */
export const theatreVideos: MediaItem[] = [
  { type: "video", src: "", alt: "Monologue recording", ratio: "16/9", label: "Monologue", tone: "pit", duration: "2:14", caption: "Monologue, title and source" },
  { type: "video", src: "", alt: "Scene recording", ratio: "16/9", label: "Scene", tone: "crimson", duration: "4:02", caption: "Scene, production name" },
  { type: "video", src: "", alt: "Short rehearsal clip", ratio: "9/16", label: "Rehearsal clip", tone: "gold", duration: "0:28", caption: "Rehearsal footage" },
];

/** The scrapbook gallery on /theatre */
export const theatreGallery: MediaItem[] = [
  { type: "image", src: "", alt: "Stage photograph", ratio: "3/2", label: "Stage", tone: "curtain", caption: "Caption: production, year" },
  { type: "image", src: "", alt: "Portrait in costume", ratio: "2/3", label: "In costume", tone: "velvet", caption: "Caption: role, production" },
  { type: "image", src: "", alt: "Backstage photograph", ratio: "1/1", label: "Backstage", tone: "pit", caption: "Caption: where and when" },
  { type: "image", src: "", alt: "Stage design", ratio: "4/3", label: "Set design", tone: "sage", caption: "Caption: designer, production" },
  { type: "image", src: "", alt: "Cast photograph", ratio: "16/9", label: "Cast", tone: "gold", caption: "Caption: company, year" },
  { type: "image", src: "", alt: "Costume detail", ratio: "3/4", label: "Costume detail", tone: "crimson", caption: "Caption: costume designer" },
  { type: "image", src: "", alt: "Theatre poster", ratio: "2/3", label: "Old poster", tone: "cream", caption: "Caption: production poster" },
  { type: "image", src: "", alt: "Curtain call", ratio: "3/2", label: "Curtain call", tone: "curtain", caption: "Caption: closing night" },
];
