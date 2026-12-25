import type { NavItem, SocialLink } from "./types";

/**
 * PERSONAL DETAILS
 * These values feed the navigation, footer, metadata and contact links.
 */
export const site = {
  name: "Celina Antwan",
  firstName: "Celina", // used in "Hi, I'm ..."
  tagline: "Marketing & Theatre", // shown next to the logo
  email: "celinasarhan@icloud.com",
  availability: "Open to projects", // short status line
  url: "https://celinaportfolio-jet.vercel.app", // your live domain
  description:
    "Celina Antwan: actor, assistant director and stage manager, Fatima in Kurdwin Ayub's film Moon (Mond), with training in marketing strategy and podcast production.",
};

export const nav: NavItem[] = [
  { label: "Marketing", href: "/marketing" },
  { label: "Theatre", href: "/theatre" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/**
 * Social links. Add your profiles here, for example:
 * { label: "Instagram", href: "https://instagram.com/yourhandle", handle: "@yourhandle" }
 * Social buttons only appear once this list has entries.
 */
export const socials: SocialLink[] = [
  { label: "Instagram", href: "https://www.instagram.com/its.celinnaa/", handle: "@its.celinnaa" },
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
  ticker: ["Briefs", "Blocking", "Campaigns", "Curtain calls", "Strategy", "Opening nights"],
  intro:
    "I write briefs and I learn lines. It took me a while to notice they are the same job. Both start with a room full of people who did not ask to be moved, and both end when they are. One happens on a feed, the other under a light. This site holds a bit of each.",
  aboutTeaser:
    "I care about the moment just before someone decides to pay attention. On stage I earn it with a scene; in marketing, with a strategy. Both start by knowing exactly who is in the room.",
};

/* ---------------- About ---------------- */

export const about = {
  intro:
    "I work on both sides of storytelling. On stage I act, assist directors and run shows as a stage manager. On screen I played Fatima in Kurdwin Ayub's feature Moon (Mond). On the marketing side I have trained in strategy and podcast production, and I bring a performer's sense of the audience to every brief.",

  background: {
    marketing:
      "My marketing training covers strategy from planning through to execution (2024), podcast production with content creator Firas Besharah (2026), and the basics of making films. Rehearsal rooms taught me the part most briefs skip: knowing exactly who is in the audience, and what they need to feel before they move.",
    theatre:
      "I trained in theatre at the Institute of Fine Arts of Jordan's Ministry of Culture (2021 to 2022), and have since worked as an actor, assistant director and stage manager on productions that played festivals in Jordan and Egypt. On screen, I played Fatima in Kurdwin Ayub's feature Moon (Mond), winner of the Special Jury Prize at Locarno in 2024.",
  },

  /** The jobs I have done, shown as tags on the About page */
  roles: {
    theatre: ["Actor", "Assistant director", "Stage manager", "Film actor", "Psychodrama training"],
    marketing: ["Strategy", "Podcast production", "Content", "Filmmaking basics"],
  },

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
      stage: "Listen to the room.",
      brief: "An audience tells you when it is bored. So does a comment section. Both are research.",
    },
    {
      stage: "Rehearse until it looks easy.",
      brief: "Drafts, tests and rewrites are invisible when the work lands. That is the point.",
    },
  ],
};

/* ---------------- Contact ---------------- */

export const contact = {
  headline: "Say the word.",
  intro:
    "A brief, a role, a strange idea you want a second opinion on. Write to me directly or use the form. I read everything myself and reply within a few days.",
  topics: ["Marketing project", "Theatre work", "Something else"],
};
