import type { Production, ExperienceEntry, MediaItem, ScreenCredit, Credential } from "./types";

/**
 * THEATRE, SCREEN AND TRAINING CONTENT
 * - Productions appear on /theatre and each gets a page at /theatre/[slug].
 * - Photos and videos are still placeholders. Put files in /public/images/theatre or
 *   /public/videos/theatre and write the path in `src`, for example src: "/images/theatre/miss-julie-1.jpg".
 * - Text marked PLACEHOLDER is for you to write in your own words.
 */

/* ---------------- Productions ---------------- */

export const productions: Production[] = [
  {
    slug: "me-torment-and-your-love",
    title: "Me, Torment and Your Love",
    titleAr: "أنا والعذاب وهواك",
    role: "Assistant Director · Actor",
    year: "2025",
    director: "Rakan Al-Shawabkeh",
    writer: "Awatef Naeem",
    genre: "Drama",
    logline: "Assistant director on an award-winning production, and two roles on stage: the Train Conductor, and later the Manager.",
    layout: "spread",
    isPlaceholder: false,
    festivals: [
      { name: "University of Jordan", place: "Amman" },
      {
        name: "Ashiyat Tuqoos Theatre Festival",
        nameAr: "مهرجان عشيات طقوس المسرحية",
        year: "2025",
        awards: [
          "Best Direction",
          "Best Text",
          "Best Integrated Performance",
          "Best Scenography",
          "Best Actor: Kamel Al-Shawish",
          "Certificate of Appreciation for Acting: Celina Antwan",
        ],
      },
      {
        name: "Free Theatre International Festival",
        nameAr: "مهرجان المسرح الحر الدولي",
        year: "2025",
        awards: ["Gold: Best Director", "Silver: Best Integrated Performance"],
      },
      { name: "Al-Rahhala Festival", nameAr: "مهرجان الرحالة", year: "2026", awards: [] },
    ],
    cover: { type: "image", src: "", alt: "Performance photograph from Me, Torment and Your Love", ratio: "16/9", label: "Performance still", tone: "curtain" },
    poster: { type: "image", src: "", alt: "Poster for Me, Torment and Your Love", ratio: "2/3", label: "Production poster", tone: "gold" },
    roleDescription:
      "Assistant director to Rakan Al-Shawabkeh. On stage I played the Train Conductor, and in the Al-Rahhala Festival run (2026) I played the Manager.",
    involvement:
      "PLACEHOLDER. Write a few lines on assisting the director and on stepping into two different roles: what the rehearsal room was like, and what each character asked of you.",
    performance: [
      { type: "image", src: "", alt: "Performance photograph", ratio: "3/2", label: "On stage", tone: "curtain" },
      { type: "image", src: "", alt: "Performance photograph", ratio: "4/5", label: "The Train Conductor", tone: "velvet" },
      { type: "image", src: "", alt: "Performance photograph", ratio: "4/5", label: "The Manager", tone: "crimson" },
    ],
    rehearsal: [
      { type: "image", src: "", alt: "Rehearsal photograph", ratio: "4/3", label: "Rehearsal", tone: "sage" },
      { type: "image", src: "", alt: "Rehearsal photograph", ratio: "4/3", label: "Notes session", tone: "cream" },
      { type: "image", src: "", alt: "Rehearsal photograph", ratio: "4/3", label: "Tech", tone: "gold" },
    ],
    credits: [
      { role: "Director", name: "Rakan Al-Shawabkeh" },
      { role: "Playwright", name: "Awatef Naeem" },
      { role: "Assistant director", name: "Celina Antwan" },
      { role: "Cast", name: "Kamel Al-Shawish" },
      { role: "Cast", name: "Celina Antwan" },
    ],
  },
  {
    slug: "miss-julie",
    title: "Miss Julie",
    titleAr: "الآنسة جوليا",
    role: "Kristin",
    year: "2025",
    director: "Farah Al-Nawafleh",
    writer: "August Strindberg",
    genre: "Drama",
    logline: "Playing Kristin, the cook, in Strindberg's play. The production toured from the University of Jordan to a festival in Cairo.",
    layout: "poster",
    isPlaceholder: false,
    festivals: [
      { name: "University of Jordan", place: "Amman" },
      {
        name: "Ashiyat Tuqoos Theatre Festival",
        nameAr: "مهرجان عشيات طقوس المسرحية",
        year: "2025",
        awards: ["Certificate of Appreciation for Acting: Celina Antwan"],
      },
      { name: "University Theatre Forum", nameAr: "ملتقى المسرح الجامعي", place: "Cairo, Egypt" },
    ],
    cover: { type: "image", src: "", alt: "Performance photograph from Miss Julie", ratio: "4/5", label: "Kristin", tone: "crimson" },
    poster: { type: "image", src: "", alt: "Poster for Miss Julie", ratio: "2/3", label: "Poster", tone: "velvet" },
    roleDescription: "Kristin, the cook. PLACEHOLDER: add a line on how you approached her.",
    involvement: "PLACEHOLDER. Write about playing Kristin and about taking the production to Cairo.",
    performance: [
      { type: "image", src: "", alt: "Performance photograph", ratio: "16/9", label: "The kitchen", tone: "crimson" },
      { type: "image", src: "", alt: "Performance photograph", ratio: "2/3", label: "Kristin", tone: "pit" },
      { type: "image", src: "", alt: "Performance photograph", ratio: "3/2", label: "Cairo", tone: "curtain" },
    ],
    credits: [
      { role: "Director", name: "Farah Al-Nawafleh" },
      { role: "Playwright", name: "August Strindberg" },
      { role: "Kristin", name: "Celina Antwan" },
    ],
  },
  {
    slug: "autumn-of-women",
    title: "Autumn of Women",
    titleAr: "خريف نسائي",
    role: "Stage Manager",
    year: "", // add the year
    director: "Dr. Iyad Al-Raimouni",
    writer: "Dr. Iyad Al-Raimouni",
    genre: "Drama",
    logline: "Stage manager on a production written and directed by Dr. Iyad Al-Raimouni, which won Best Text at the Professionals Festival.",
    layout: "filmstrip",
    isPlaceholder: false,
    festivals: [{ name: "Professionals Festival", nameAr: "مهرجان المحترفين", awards: ["Best Text"] }],
    cover: { type: "image", src: "", alt: "Backstage during Autumn of Women", ratio: "3/2", label: "Backstage", tone: "sage" },
    involvement: "PLACEHOLDER. Write about running the show as stage manager: calling cues, the crew, the night it worked.",
    rehearsal: [
      { type: "image", src: "", alt: "Backstage photograph", ratio: "4/3", label: "Prompt desk", tone: "sage" },
      { type: "image", src: "", alt: "Backstage photograph", ratio: "4/3", label: "Set", tone: "cream" },
      { type: "image", src: "", alt: "Backstage photograph", ratio: "4/3", label: "Crew", tone: "gold" },
      { type: "image", src: "", alt: "Backstage photograph", ratio: "4/3", label: "Show night", tone: "crimson" },
    ],
    credits: [
      { role: "Writer & director", name: "Dr. Iyad Al-Raimouni" },
      { role: "Stage manager", name: "Celina Antwan" },
    ],
  },
  {
    slug: "misunderstanding",
    title: "The Misunderstanding",
    titleAr: "سوء تفاهم",
    role: "Martha",
    year: "", // add the year
    director: "Mona Al-Rafou",
    writer: "Albert Camus",
    genre: "Graduation project",
    logline: "Playing Martha in Camus's play, as part of Mona Al-Rafou's graduation project.",
    layout: "poster",
    isPlaceholder: false,
    cover: { type: "image", src: "", alt: "Performance photograph from The Misunderstanding", ratio: "4/5", label: "Martha", tone: "gold" },
    poster: { type: "image", src: "", alt: "Poster for The Misunderstanding", ratio: "2/3", label: "Poster", tone: "gold" },
    roleDescription: "Martha. PLACEHOLDER: add a line about the character.",
    involvement: "PLACEHOLDER. Write about the role and the production.",
    performance: [
      { type: "image", src: "", alt: "Performance photograph", ratio: "3/2", label: "On stage", tone: "curtain" },
      { type: "image", src: "", alt: "Performance photograph", ratio: "4/5", label: "Martha", tone: "velvet" },
    ],
    credits: [
      { role: "Director", name: "Mona Al-Rafou" },
      { role: "Playwright", name: "Albert Camus" },
      { role: "Martha", name: "Celina Antwan" },
    ],
  },
  {
    slug: "psycho",
    title: "Psycho",
    titleAr: "سايكو",
    role: "Performer",
    company: "Zaghal & Khadra for Creative Arts",
    year: "2021",
    director: "Workshop production",
    venue: "Royal Cultural Center, Amman",
    genre: "Theatre workshop",
    logline:
      "A play made in a theatre workshop against violence, extremism and online recruitment, part of the Wa'i (Awareness) project, performed at the Royal Cultural Center.",
    layout: "filmstrip",
    isPlaceholder: false,
    festivals: [{ name: "Royal Cultural Center", place: "Amman", year: "2021", awards: [] }],
    cover: { type: "image", src: "", alt: "Performance of Psycho at the Royal Cultural Center", ratio: "3/2", label: "Royal Cultural Center", tone: "pit" },
    involvement:
      "From 16 February to 16 March 2021 I took part in the Wa'i project's theatre workshop, run by Zaghal & Khadra for Creative Arts, which ended in the play Psycho at the Royal Cultural Center under the patronage of HRH Princess Alia Al-Tabbaa. PLACEHOLDER: add your own memories of it.",
    rehearsal: [
      { type: "image", src: "", alt: "Workshop photograph", ratio: "4/3", label: "Workshop", tone: "sage" },
      { type: "image", src: "", alt: "Workshop photograph", ratio: "4/3", label: "Devising", tone: "cream" },
      { type: "image", src: "", alt: "Performance photograph", ratio: "4/3", label: "Performance", tone: "crimson" },
    ],
    credits: [
      { role: "Produced by", name: "Zaghal & Khadra for Creative Arts" },
      { role: "Project", name: "Wa'i (Awareness)" },
      { role: "Performer", name: "Celina Antwan" },
    ],
  },
];

/* ---------------- Screen ---------------- */

/** Film work. Shown as the "On screen" feature on /theatre and on the homepage. */
export const screen: ScreenCredit[] = [
  {
    title: "Moon",
    originalTitle: "Mond",
    year: "2024",
    role: "Fatima",
    billing: "Lead role",
    director: "Kurdwin Ayub",
    production: "Ulrich Seidl Filmproduktion",
    logline:
      "A former MMA fighter from Austria takes a job in Jordan training the daughters of a wealthy family, and slowly understands why she was really hired.",
    trailer: {
      type: "video",
      src: "/videos/theatre/mond-trailer.mp4",
      poster: "/images/theatre/mond-trailer-poster.jpg",
      alt: "Trailer for the film Mond (Moon)",
      ratio: "16/9",
      duration: "1:10",
      caption: "Mond (Moon), trailer. Bendita Film Sales.",
      tone: "pit",
    },
    festivals: [
      { name: "Locarno Film Festival", year: "2024", place: "Switzerland", awards: ["Special Jury Prize"] },
      { name: "Red Sea International Film Festival", year: "2024", place: "Jeddah" },
      { name: "Göteborg Film Festival", place: "Sweden" },
      { name: "Seattle International Film Festival", place: "USA" },
      { name: "Diagonale", year: "2025", place: "Austria" },
    ],
  },
];

/* ---------------- Programme list ---------------- */

/** The programme list ("In order of appearance"). Rows with a slug link to that production. */
export const experience: ExperienceEntry[] = [
  {
    year: "2025",
    production: "Me, Torment and Your Love",
    productionAr: "أنا والعذاب وهواك",
    role: "Assistant Director · Actor",
    director: "Rakan Al-Shawabkeh",
    slug: "me-torment-and-your-love",
  },
  { year: "2025", production: "Miss Julie", productionAr: "الآنسة جوليا", role: "Kristin", director: "Farah Al-Nawafleh", slug: "miss-julie" },
  { year: "2024", production: "Moon (Mond)", role: "Fatima, feature film", director: "Kurdwin Ayub", medium: "screen", href: "#screen" },
  { year: "", production: "Autumn of Women", productionAr: "خريف نسائي", role: "Stage Manager", director: "Dr. Iyad Al-Raimouni", slug: "autumn-of-women" },
  { year: "", production: "The Misunderstanding", productionAr: "سوء تفاهم", role: "Martha", director: "Mona Al-Rafou", slug: "misunderstanding" },
  { year: "2021", production: "Psycho", productionAr: "سايكو", role: "Performer", company: "Zaghal & Khadra", director: "Workshop production", slug: "psycho" },
];

/* ---------------- Training & certificates ---------------- */

const cert = (file: string, alt: string, landscape = true): MediaItem => ({
  type: "image",
  src: `/images/about/certificates/${file}`,
  alt,
  ratio: landscape ? "4/3" : "3/4",
  fit: "contain",
  tone: "cream",
  caption: alt,
});

export const credentials: Credential[] = [
  {
    date: "Jan 2026",
    title: "Podcast Production Workshop",
    issuer: "With content creator Firas Besharah",
    area: "marketing",
    certificate: cert("podcast-workshop-2026.jpg", "Certificate: Podcast Production Workshop, January 2026"),
  },
  {
    date: "Jan 2025",
    title: "Introduction to Psychodrama 101",
    titleAr: "مدخل إلى السايكودراما",
    issuer: "Trainer Hisham Swaidan · Osama Al-Mashini Theatre, Directorate of Theatre and Visual Arts",
    detail: "28 to 30 January 2025",
    area: "theatre",
    certificate: cert("psychodrama-2025.jpg", "Certificate: Introduction to Psychodrama 101, January 2025"),
  },
  {
    date: "Sep 2024",
    title: "Strategy: From Planning to Execution",
    issuer: "Online class, Eslam Hussien",
    area: "marketing",
    certificate: cert("strategy-2024.jpg", "Certificate: Strategy From Planning To Execution, September 2024"),
  },
  {
    date: "Online",
    title: "How to Start Making Films",
    titleAr: "كيف تبدأ في صناعة الأفلام",
    issuer: "Online course, Eslam Hussien",
    area: "screen",
    certificate: cert("filmmaking.jpg", "Certificate: How to Start Making Films"),
  },
  {
    date: "2021 to 2022",
    title: "Performing Arts Training, Theatre",
    titleAr: "قسم الفنون الأدائية، تخصص مسرح",
    issuer: "Institute of Fine Arts, Ministry of Culture, Jordan",
    detail: "10 October 2021 to 30 July 2022",
    area: "theatre",
    certificate: cert("institute-of-fine-arts-2022.jpg", "Certificate: Institute of Fine Arts, Performing Arts Department, Theatre, 2021 to 2022", false),
  },
  {
    date: "Feb 2021",
    title: "Theatre Workshop: Wa'i (Awareness) Project",
    titleAr: "الورشة المسرحية لمكافحة العنف والتطرف والتجنيد الإلكتروني",
    issuer: "Zaghal & Khadra for Creative Arts",
    detail: "16 February to 16 March 2021, ending in the play Psycho at the Royal Cultural Center",
    area: "theatre",
    certificate: cert("wai-psycho-2021.jpg", "Certificate: Wa'i project theatre workshop, 2021"),
  },
];

/* ---------------- Videos & gallery ---------------- */

/** Scenes, monologues and trailers for the video section on /theatre */
export const theatreVideos: MediaItem[] = [
  {
    type: "video",
    embed: "https://drive.google.com/file/d/1ZeJOZWXiyKItbCg0KXCeKBj1zSMxNqIZ/preview",
    alt: "Performance recording",
    ratio: "16/9",
    label: "Recording",
    tone: "crimson",
    caption: "Recording. PLACEHOLDER: add the title and production.",
  },
  { type: "video", src: "", alt: "Monologue recording", ratio: "16/9", label: "Monologue", tone: "pit", caption: "Monologue, title and source" },
  { type: "video", src: "", alt: "Short rehearsal clip", ratio: "9/16", label: "Rehearsal clip", tone: "gold", caption: "Rehearsal footage" },
];

/** The scrapbook gallery on /theatre */
export const theatreGallery: MediaItem[] = [
  { type: "image", src: "", alt: "Stage photograph", ratio: "3/2", label: "Stage", tone: "curtain", caption: "Me, Torment and Your Love" },
  { type: "image", src: "", alt: "Portrait in costume", ratio: "2/3", label: "In costume", tone: "velvet", caption: "Kristin, Miss Julie" },
  { type: "image", src: "", alt: "Backstage photograph", ratio: "1/1", label: "Backstage", tone: "pit", caption: "Stage managing, Autumn of Women" },
  { type: "image", src: "", alt: "Festival photograph", ratio: "4/3", label: "Festival", tone: "sage", caption: "Ashiyat Tuqoos, 2025" },
  { type: "image", src: "", alt: "Cast photograph", ratio: "16/9", label: "Cast", tone: "gold", caption: "Free Theatre International Festival, 2025" },
  { type: "image", src: "", alt: "Costume detail", ratio: "3/4", label: "Martha", tone: "crimson", caption: "The Misunderstanding" },
  { type: "image", src: "", alt: "On set", ratio: "2/3", label: "On set", tone: "cream", caption: "Mond, 2024" },
  { type: "image", src: "", alt: "Cairo", ratio: "3/2", label: "Cairo", tone: "curtain", caption: "University Theatre Forum, Cairo" },
];
