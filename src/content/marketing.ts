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
      "Understanding who you want to reach and what matters to them, then building a clear, realistic plan to connect with them.",
    deliverables: ["Marketing plans", "Social strategy", "Channel planning", "Positioning"],
  },
  {
    number: "02",
    title: "Campaigns",
    short: "Campaign development",
    description:
      "Developing one clear idea and carrying it consistently across every channel it appears on.",
    deliverables: ["Campaign concepts", "Integrated rollouts", "Launch plans"],
  },
  {
    number: "03",
    title: "Direction",
    short: "Creative direction",
    description:
      "Guiding the look and feel of a project so that every image, video and design works toward the same story.",
    deliverables: ["Art direction", "Shoot direction", "Moodboards", "Briefs"],
  },
  {
    number: "04",
    title: "Podcasts",
    short: "Podcast production",
    description:
      "Shaping a show from the first idea to the finished episode: the format, the conversation, the recording and the edit. Trained in podcast production with Firas Besharah.",
    deliverables: ["Show formats", "Episode planning", "Recording", "Editing"],
  },
  {
    number: "05",
    title: "Content",
    short: "Content creation",
    description:
      "Photo and video content, short and long form, made with the platform and its audience in mind from the start.",
    deliverables: ["Reels & TikToks", "Photography", "Video series", "Editorial"],
  },
  {
    number: "06",
    title: "Words",
    short: "Copywriting",
    description:
      "Headlines, scripts and captions, written with care for tone, clarity and the voice of the brand.",
    deliverables: ["Headlines", "Scripts", "Captions", "Web copy"],
  },
  {
    number: "07",
    title: "Research",
    short: "Audience research",
    description:
      "Listening first: conversations, social listening and observation, turned into insight a team can act on.",
    deliverables: ["Audience insight", "Social listening", "Personas"],
  },
];

export const process: ProcessStep[] = [
  {
    number: "01",
    title: "Understand",
    note: "listening first",
    description: "Learning about the brief, the audience and the goals behind the project.",
  },
  {
    number: "02",
    title: "Strategize",
    note: "finding the focus",
    description: "Choosing the insight worth building on, and agreeing on what matters most.",
  },
  {
    number: "03",
    title: "Create",
    note: "bringing it to life",
    description: "Developing concepts, copy, visuals and content that work together as one.",
  },
  {
    number: "04",
    title: "Refine",
    note: "rehearsing it",
    description: "Reviewing the work with fresh eyes and real feedback, and refining it until it is clear.",
  },
  {
    number: "05",
    title: "Deliver",
    note: "sharing it",
    description: "Launching with care, following the results closely, and carrying the lessons forward.",
  },
];
