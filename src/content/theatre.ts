import type { Production, ExperienceEntry, MediaItem, ScreenCredit, Credential } from "./types";

/**
 * THEATRE, SCREEN AND TRAINING CONTENT
 * - Productions appear on /theatre and each gets a page at /theatre/[slug].
 * - To add photos or videos to a production, add `cover`, `poster`, `performance`, `rehearsal`,
 *   `backstage`, `videos` or `cast` (see types.ts). Sections only appear when they have media.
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
    roleDescription:
      "Assistant director to Rakan Al-Shawabkeh. On stage I played the Train Conductor, and in the Al-Rahhala Festival run (2026) I played the Manager.",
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
    roleDescription: "Kristin, the cook in Strindberg's play, directed by Farah Al-Nawafleh. The production played the University of Jordan, Ashiyat Tuqoos 2025, where I received a Certificate of Appreciation for Acting, and the University Theatre Forum in Cairo.",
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
    year: "",
    director: "Dr. Iyad Al-Raimouni",
    writer: "Dr. Iyad Al-Raimouni",
    genre: "Drama",
    logline: "Stage manager on a production written and directed by Dr. Iyad Al-Raimouni, which won Best Text at the Professionals Festival.",
    roleDescription: "Stage manager for Autumn of Women, written and directed by Dr. Iyad Al-Raimouni. The play won Best Text at the Professionals Festival.",
    layout: "filmstrip",
    isPlaceholder: false,
    festivals: [{ name: "Professionals Festival", nameAr: "مهرجان المحترفين", awards: ["Best Text"] }],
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
    year: "",
    director: "Mona Al-Rafou",
    writer: "Albert Camus",
    genre: "Graduation project",
    logline: "Playing Martha in Camus's play, as part of Mona Al-Rafou's graduation project.",
    layout: "poster",
    isPlaceholder: false,
    roleDescription: "Martha, in Albert Camus's The Misunderstanding, staged as Mona Al-Rafou's graduation project.",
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
    roleDescription:
      "From 16 February to 16 March 2021 I took part in the Wa'i project's theatre workshop, run by Zaghal & Khadra for Creative Arts, which ended in the play Psycho at the Royal Cultural Center under the patronage of HRH Princess Alia Al-Tabbaa.",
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

/** Videos for the "On film" section on /theatre. The section hides when this is empty. */
export const theatreVideos: MediaItem[] = [
  {
    type: "video",
    embed: "https://drive.google.com/file/d/1ZeJOZWXiyKItbCg0KXCeKBj1zSMxNqIZ/preview",
    poster: "/images/theatre/mond-trailer-poster.jpg",
    alt: "Moon (Mond), feature film by Kurdwin Ayub, with Celina Antwan as Fatima",
    ratio: "16/9",
    label: "Moon (Mond)",
    tone: "crimson",
    caption: "Moon (Mond), 2024. Directed by Kurdwin Ayub.",
  },
];

/** Photos for the scrapbook on /theatre. The section hides when this is empty. */
export const theatreGallery: MediaItem[] = [];
