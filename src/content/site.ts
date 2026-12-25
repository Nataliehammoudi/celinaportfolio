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
    left: "Celina Antwan, marketing and theatre.",
    right: "Ideas with an audience. Stories told live.",
  },
  /**
   * The words in the band under the homepage hero. Edit, add or remove freely.
   * Items alternate between the marketing style (bold capitals) and the theatre style (italic serif).
   */
  ticker: ["Strategy", "Rehearsal", "Content", "Performance", "Podcasts", "Stage management"],
  intro:
    "I'm Celina. I work in theatre and in marketing, and the two have more in common than people expect. Both begin with listening, and both depend on whether the people watching feel something real.",
  aboutTeaser:
    "Theatre taught me to listen closely, to work as part of a company, and to respect the time and attention of an audience. I bring those same habits to every marketing project, and the same care to every role.",
};

/* ---------------- About ---------------- */

export const about = {
  intro:
    "I work in theatre, film and marketing. On stage I act, assist directors and manage productions. On screen I played Fatima in Kurdwin Ayub's feature Moon (Mond). Alongside that, I have trained in marketing strategy and podcast production, and I approach each project with the same attention I give a role.",

  background: {
    marketing:
      "My marketing training covers strategy from planning through to execution (2024), podcast production with content creator Firas Besharah (2026), and the foundations of filmmaking. Years in rehearsal rooms have given me something I rely on in this work too: a real curiosity about the audience, and a habit of asking what they need before deciding what to say.",
    theatre:
      "I trained at the Institute of Fine Arts of Jordan's Ministry of Culture (2021 to 2022). Since then I have worked as an actor, assistant director and stage manager on productions that were invited to festivals in Jordan and Egypt, several of them recognised with awards. On screen, I played Fatima in Kurdwin Ayub's feature Moon (Mond), which received the Special Jury Prize at Locarno in 2024.",
  },

  /** The jobs I have done, shown as tags on the About page */
  roles: {
    theatre: ["Actor", "Assistant director", "Stage manager", "Film actor", "Psychodrama training"],
    marketing: ["Strategy", "Podcast production", "Content", "Filmmaking basics"],
  },

  /** Lessons that travel between the two disciplines. Edit freely. */
  crossover: [
    {
      stage: "Listen before you speak.",
      brief: "A scene partner and an audience both tell you what they need, if you pay attention. Good strategy starts the same way.",
    },
    {
      stage: "Serve the story, not yourself.",
      brief: "On stage the play comes first. In marketing, the message and the people it is for come before any clever idea.",
    },
    {
      stage: "Work as a company.",
      brief: "No production is made alone. I bring the same respect for the whole team to every project.",
    },
    {
      stage: "Prepare, then trust it.",
      brief: "Rehearsal is where the work is done. Careful preparation is what lets the final result feel natural.",
    },
  ],
};

/* ---------------- Contact ---------------- */

export const contact = {
  headline: "Get in touch.",
  intro:
    "Whether it is a role, a production or a marketing project, I would be glad to hear about it. Write to me directly or use the form, and I will reply personally.",
  topics: ["Marketing project", "Theatre work", "Something else"],
};
