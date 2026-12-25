import type { MarketingProject, Service, ProcessStep } from "./types";

/**
 * MARKETING CONTENT
 * Services, process and (when you have them) case studies for /marketing.
 */

/**
 * Case studies. Empty for now, so the projects section is hidden.
 * To add one, copy the shape of MarketingProject in types.ts (see the README), and it
 * appears on /marketing with its own page at /marketing/[slug].
 */
export const projects: MarketingProject[] = [];

export const services: Service[] = [
  {
    number: "01",
    title: "Strategy",
    short: "Marketing & social strategy",
    description:
      "Working out who you are talking to, what they already believe, and the shortest honest path to changing their mind.",
    deliverables: ["Marketing plans", "Social strategy", "Channel planning", "Positioning"],
  },
  {
    number: "02",
    title: "Campaigns",
    short: "Campaign development",
    description:
      "One clear idea, built to stretch from a billboard to a fifteen second reel without losing its shape.",
    deliverables: ["Campaign concepts", "Integrated rollouts", "Launch plans"],
  },
  {
    number: "03",
    title: "Direction",
    short: "Creative direction",
    description:
      "Keeping photographers, designers and editors pointed at the same thing, and knowing when to let them surprise me.",
    deliverables: ["Art direction", "Shoot direction", "Moodboards", "Briefs"],
  },
  {
    number: "04",
    title: "Podcasts",
    short: "Podcast production",
    description:
      "Shaping a show from idea to episode: the format, the questions, the recording and the edit. Trained in podcast production with Firas Besharah.",
    deliverables: ["Show formats", "Episode planning", "Recording", "Editing"],
  },
  {
    number: "05",
    title: "Content",
    short: "Content creation",
    description:
      "Short form, long form, photo and video. Made for the feed it lives on, not adapted to it as an afterthought.",
    deliverables: ["Reels & TikToks", "Photography", "Video series", "Editorial"],
  },
  {
    number: "06",
    title: "Words",
    short: "Copywriting",
    description:
      "Headlines, scripts, captions and the small lines nobody notices until they are wrong.",
    deliverables: ["Headlines", "Scripts", "Captions", "Web copy"],
  },
  {
    number: "07",
    title: "Research",
    short: "Audience research",
    description:
      "Listening before talking. Interviews, social listening and plain observation turned into something a team can act on.",
    deliverables: ["Audience insight", "Social listening", "Personas"],
  },
];

export const process: ProcessStep[] = [
  {
    number: "01",
    title: "Understand",
    note: "ask the annoying questions",
    description: "The brief, the audience, the business, and the thing nobody has said out loud yet.",
  },
  {
    number: "02",
    title: "Strategize",
    note: "pick one fight",
    description: "Find the insight worth building on and decide what we will not do.",
  },
  {
    number: "03",
    title: "Create",
    note: "make it, then make it better",
    description: "Concepts, copy, visuals and content, built together so they speak the same language.",
  },
  {
    number: "04",
    title: "Refine",
    note: "test it on strangers",
    description: "Rehearse it. Show it to real people, cut what is not earning its place, sharpen the rest.",
  },
  {
    number: "05",
    title: "Deliver",
    note: "opening night",
    description: "Launch, watch closely, report honestly, and keep what we learned for next time.",
  },
];
