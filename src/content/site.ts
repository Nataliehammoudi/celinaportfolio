import type { NavItem, SocialLink, MediaItem } from "./types";

/**
 * PERSONAL DETAILS
 * Replace everything marked PLACEHOLDER with your own details.
 * These values feed the navigation, footer, metadata and contact links.
 */
export const site = {
  name: "Celina Antwan",
  firstName: "Celina", // used in "Hi, I'm ..."
  initials: "CA", // used in the logo
  tagline: "Marketing & Theatre", // shown next to the logo
  email: "celinasarhan@icloud.com", // PLACEHOLDER
  location: "Your City", // PLACEHOLDER
  availability: "Open to projects", // short status line
  url: "https://your-site.vercel.app", // PLACEHOLDER, your live domain
  description:
    "Portfolio of Celina Antwan: marketing strategy, campaigns and content on one side, theatre on the other. Two ways of telling a story to a room.",
};

export const nav: NavItem[] = [
  { label: "Marketing", href: "/marketing" },
  { label: "Theatre", href: "/theatre" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/** PLACEHOLDER links. Swap in your real profile URLs and handles. */
export const socials: SocialLink[] = [
  { label: "Instagram", href: "https://instagram.com/", handle: "@yourhandle" },
  { label: "LinkedIn", href: "https://www.linkedin.com/", handle: "in/yourname" },
  { label: "TikTok", href: "https://www.tiktok.com/", handle: "@yourhandle" },
  { label: "Vimeo", href: "https://vimeo.com/", handle: "yourname" },
];

/* ---------------- Home ---------------- */

export const home = {
  headline: {
    left: "Some stories get pitched.",
    right: "Others get performed.",
  },
  /**
   * The words in the band under the homepage hero. Edit, add or remove freely.
   * Items alternate between the marketing style (bold capitals) and the theatre style (italic serif).
   */
  ticker: ["Briefs", "Blocking", "Campaigns", "Curtain calls", "Content", "Cold reads", "Strategy", "Opening nights"],
  intro:
    "I write briefs and I learn lines. It took me a while to notice they are the same job. Both start with a room full of people who did not ask to be moved, and both end when they are. One happens on a feed, the other under a light. This site holds a bit of each.",
  aboutTeaser:
    "Half strategist, half stage animal. I care about the moment just before someone decides to pay attention, and I have spent my working life trying to earn it from both sides of the curtain.",
};

/* ---------------- About ---------------- */

export const about = {
  portrait: {
    type: "image",
    src: "",
    alt: "Portrait of Celina Antwan",
    ratio: "4/5",
    label: "Your portrait",
    tone: "volt",
  } satisfies MediaItem,

  intro:
    "I am a marketer who never quite left the rehearsal room. During the day I build strategies, campaigns and content for brands. The rest of the time I am usually in a theatre, onstage or somewhere near it.",

  background: {
    marketing:
      "PLACEHOLDER. Write two or three sentences about your marketing path: where you started, the kind of brands or teams you have worked with, and what you are known for in a room. Keep it in your own voice.",
    theatre:
      "I trained in theatre at the Institute of Fine Arts of Jordan's Ministry of Culture (2021 to 2022), and have since worked as an actor, assistant director and stage manager on productions that played festivals in Jordan and Egypt. On screen, I played Fatima in Kurdwin Ayub's feature Moon (Mond), winner of the Special Jury Prize at Locarno in 2024.",
  },

  interests: [
    "Opening nights",
    "Ugly first drafts",
    "Print magazines",
    "Brand archives",
    "Overheard dialogue",
    "Second-hand scripts",
    "Street posters",
    "Long walks after shows",
    "Good typography",
    "Audience research",
  ],

  influences: [
    { name: "PLACEHOLDER: a director or theatre maker", why: "What you took from their work, in one line." },
    { name: "PLACEHOLDER: a campaign you still think about", why: "Why it stuck with you." },
    { name: "PLACEHOLDER: a book on your desk", why: "The idea from it you use most." },
    { name: "PLACEHOLDER: a designer or studio", why: "What their work taught you about attention." },
  ],

  /** Lessons that travel between the two disciplines. Edit freely. */
  crossover: [
    {
      stage: "Know where the light is.",
      brief: "Every layout has a spotlight. Decide what sits in it before you design anything else.",
    },
    {
      stage: "Play to the back row.",
      brief: "If the person scrolling fastest still gets it, the message works.",
    },
    {
      stage: "Listen for the cough.",
      brief: "An audience tells you when it is bored. So does a comment section. Both are research.",
    },
    {
      stage: "Rehearse until it looks easy.",
      brief: "Testing, drafts and rewrites are invisible when the work lands. That is the point.",
    },
  ],

  moments: [
    { type: "image", src: "", alt: "A personal creative moment", ratio: "4/5", label: "Studio desk", tone: "sun" },
    { type: "image", src: "", alt: "Backstage moment", ratio: "1/1", label: "Dressing room", tone: "crimson" },
    { type: "image", src: "", alt: "Moodboard on a wall", ratio: "3/4", label: "Moodboard wall", tone: "chalk" },
    { type: "image", src: "", alt: "Notebook with handwritten notes", ratio: "4/3", label: "Notebook", tone: "gold" },
    { type: "video", src: "", alt: "Short clip from a rehearsal", ratio: "9/16", label: "Rehearsal clip", tone: "velvet", duration: "0:15" },
    { type: "image", src: "", alt: "A campaign shoot", ratio: "3/2", label: "On set", tone: "volt" },
  ] satisfies MediaItem[],
};

/* ---------------- Contact ---------------- */

export const contact = {
  headline: "Say the word.",
  intro:
    "A brief, a role, a strange idea you want a second opinion on. Write to me directly or use the form. I read everything myself and reply within a few days.",
  topics: ["Marketing project", "Theatre work", "Something else"],
};
