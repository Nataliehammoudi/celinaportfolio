import type { MarketingProject, Service, ProcessStep, MediaItem } from "./types";

/**
 * MARKETING CONTENT
 * - Projects appear on /marketing in the order below and each gets a page at /marketing/[slug].
 * - Every project, title, client and text here is a PLACEHOLDER. Replace with your real work.
 * - Do not add results you cannot verify. Leave `results` out and the section disappears.
 * - To add media, put files in /public/images/marketing or /public/videos/marketing
 *   and write the path in `src`, for example src: "/images/marketing/relaunch-cover.jpg".
 */

const ph = {
  challenge:
    "Describe the problem you were brought in to solve. Who was the audience, what was getting in the way, and what did the client need to change? Keep it to one honest paragraph.",
  strategy:
    "Explain the thinking. What insight did you build on, which channels did you choose and why, and what was the single idea everything else hung from?",
  execution:
    "Walk through what was actually made: the assets, the content, the rollout. Mention collaborators and tools if they matter to the story.",
};

export const projects: MarketingProject[] = [
  {
    slug: "brand-relaunch",
    title: "Brand Relaunch",
    client: "Client Name",
    category: "Campaign · Creative direction",
    year: "2025",
    role: "Strategy & creative lead",
    summary:
      "Placeholder project. A heritage brand that needed to feel current again without losing the people who already loved it.",
    tags: ["Strategy", "Campaign", "Art direction"],
    accent: "volt",
    layout: "feature",
    isPlaceholder: true,
    cover: {
      type: "image",
      src: "",
      alt: "Key visual for the brand relaunch campaign",
      ratio: "21/9",
      label: "Campaign key visual",
      tone: "volt",
    },
    intro:
      "Placeholder intro. One or two sentences that set the scene: the brand, the moment it was in, and what you were asked to do.",
    overview:
      "Use this space for the short version of the project, the kind of summary you would give someone in a lift. What it was, who it was for, and what it became.",
    challenge: ph.challenge,
    strategy: ph.strategy,
    execution: ph.execution,
    resultsNote: "Add verified results here once you have them. Until then this note stays visible only on placeholder projects.",
    gallery: [
      { type: "image", src: "", alt: "Out of home poster", ratio: "4/5", label: "OOH poster", tone: "lime" },
      { type: "image", src: "", alt: "Campaign photography", ratio: "3/2", label: "Campaign photography", tone: "chalk" },
      { type: "image", src: "", alt: "Packaging detail", ratio: "1/1", label: "Packaging detail", tone: "blush" },
      { type: "image", src: "", alt: "Print advertisement", ratio: "3/4", label: "Print ad", tone: "ink" },
      { type: "image", src: "", alt: "Brand moodboard", ratio: "16/9", label: "Moodboard", tone: "volt" },
    ],
    videos: [
      { type: "video", src: "", poster: "", alt: "Campaign film", ratio: "16/9", label: "Hero film", tone: "ink", duration: "0:45" },
      { type: "video", src: "", poster: "", alt: "Cutdown for social", ratio: "9/16", label: "Social cutdown", tone: "volt", duration: "0:15" },
    ],
    social: [
      { type: "image", src: "", alt: "Instagram post", ratio: "4/5", label: "IG post", tone: "lime" },
      { type: "video", src: "", alt: "Reel", ratio: "9/16", label: "Reel", tone: "blush", duration: "0:12" },
      { type: "image", src: "", alt: "Story frame", ratio: "9/16", label: "Story", tone: "volt" },
      { type: "image", src: "", alt: "Carousel slide", ratio: "4/5", label: "Carousel", tone: "chalk" },
    ],
    credits: [
      { role: "Client", name: "Client Name" },
      { role: "Photography", name: "Collaborator Name" },
      { role: "Design", name: "Collaborator Name" },
    ],
  },
  {
    slug: "always-on-social",
    title: "Always-On Social",
    client: "Client Name",
    category: "Social strategy · Content",
    year: "2025",
    role: "Social strategist",
    summary:
      "Placeholder project. A year of social built around one repeatable format the audience started asking for by name.",
    tags: ["Social", "Content", "Short form"],
    accent: "lime",
    layout: "reel",
    isPlaceholder: true,
    cover: {
      type: "video",
      src: "",
      poster: "",
      alt: "Vertical reel from the social series",
      ratio: "9/16",
      label: "Series reel",
      tone: "lime",
      duration: "0:21",
    },
    intro: "Placeholder intro. What the account looked like before you arrived, in one line.",
    challenge: ph.challenge,
    strategy: ph.strategy,
    execution: ph.execution,
    social: [
      { type: "video", src: "", alt: "Reel one", ratio: "9/16", label: "Reel 01", tone: "lime", duration: "0:18" },
      { type: "video", src: "", alt: "Reel two", ratio: "9/16", label: "Reel 02", tone: "ink", duration: "0:24" },
      { type: "video", src: "", alt: "Reel three", ratio: "9/16", label: "Reel 03", tone: "volt", duration: "0:09" },
      { type: "image", src: "", alt: "Post grid", ratio: "1/1", label: "Grid view", tone: "chalk" },
    ],
    gallery: [
      { type: "image", src: "", alt: "Content calendar", ratio: "16/9", label: "Content calendar", tone: "chalk" },
      { type: "image", src: "", alt: "Format playbook page", ratio: "4/5", label: "Format playbook", tone: "blush" },
    ],
  },
  {
    slug: "product-launch",
    title: "Product Launch",
    client: "Client Name",
    category: "Go-to-market · Campaign",
    year: "2024",
    role: "Campaign strategist",
    summary:
      "Placeholder project. Taking a new product from nobody-knows to worth-talking-about in one launch window.",
    tags: ["Launch", "Integrated", "Copy"],
    accent: "blush",
    layout: "tall",
    isPlaceholder: true,
    cover: {
      type: "image",
      src: "",
      alt: "Product launch hero image",
      ratio: "4/5",
      label: "Launch hero",
      tone: "blush",
    },
    challenge: ph.challenge,
    strategy: ph.strategy,
    execution: ph.execution,
    campaignAssets: [
      { type: "image", src: "", alt: "Launch poster", ratio: "2/3", label: "Poster", tone: "volt" },
      { type: "image", src: "", alt: "Digital banner set", ratio: "16/9", label: "Banner set", tone: "lime" },
      { type: "image", src: "", alt: "Email header", ratio: "3/2", label: "Email", tone: "chalk" },
    ],
    videos: [{ type: "video", src: "", alt: "Launch teaser", ratio: "16/9", label: "Teaser", tone: "ink", duration: "0:30" }],
  },
  {
    slug: "visual-identity",
    title: "Visual Identity",
    client: "Client Name",
    category: "Branding · Identity",
    year: "2024",
    role: "Brand strategist",
    summary:
      "Placeholder project. A small business with a big personality and a logo that was hiding it.",
    tags: ["Branding", "Identity", "Guidelines"],
    accent: "ink",
    layout: "wide",
    isPlaceholder: true,
    cover: {
      type: "image",
      src: "",
      alt: "Brand identity system overview",
      ratio: "16/9",
      label: "Identity system",
      tone: "lime",
    },
    challenge: ph.challenge,
    strategy: ph.strategy,
    execution: ph.execution,
    gallery: [
      { type: "image", src: "", alt: "Logo construction", ratio: "1/1", label: "Logo", tone: "chalk" },
      { type: "image", src: "", alt: "Colour palette", ratio: "4/3", label: "Palette", tone: "lime" },
      { type: "image", src: "", alt: "Brand applications", ratio: "3/4", label: "Applications", tone: "volt" },
      { type: "image", src: "", alt: "Before and after comparison", ratio: "16/9", label: "Before / after", tone: "blush" },
    ],
    additional: [{ type: "image", src: "", alt: "Brand guidelines spread", ratio: "21/9", label: "Guidelines spread", tone: "chalk" }],
  },
  {
    slug: "content-series",
    title: "Content Series",
    client: "Client Name",
    category: "Content creation · Video",
    year: "2023",
    role: "Producer & copywriter",
    summary:
      "Placeholder project. A short video series that made a complicated service feel human.",
    tags: ["Video", "Copywriting", "Production"],
    accent: "volt",
    layout: "split",
    isPlaceholder: true,
    cover: {
      type: "image",
      src: "",
      alt: "Still from the content series",
      ratio: "3/2",
      label: "Series still",
      tone: "chalk",
    },
    challenge: ph.challenge,
    strategy: ph.strategy,
    execution: ph.execution,
    videos: [
      { type: "video", src: "", alt: "Episode one", ratio: "16/9", label: "Episode 01", tone: "volt", duration: "2:10" },
      { type: "video", src: "", alt: "Episode two", ratio: "16/9", label: "Episode 02", tone: "ink", duration: "1:48" },
      { type: "video", src: "", alt: "Behind the scenes", ratio: "9/16", label: "BTS", tone: "lime", duration: "0:30" },
    ],
  },
];

/** Short-form videos shown in the reel strip on /marketing */
export const reels: MediaItem[] = [
  { type: "video", src: "", alt: "Short form video", ratio: "9/16", label: "Reel / Brand", tone: "volt", duration: "0:14" },
  { type: "video", src: "", alt: "Short form video", ratio: "9/16", label: "Reel / Launch", tone: "lime", duration: "0:21" },
  { type: "video", src: "", alt: "Short form video", ratio: "9/16", label: "TikTok / Trend", tone: "ink", duration: "0:09" },
  { type: "video", src: "", alt: "Short form video", ratio: "9/16", label: "Reel / UGC", tone: "blush", duration: "0:18" },
  { type: "video", src: "", alt: "Short form video", ratio: "9/16", label: "Reel / Event", tone: "chalk", duration: "0:26" },
  { type: "video", src: "", alt: "Short form video", ratio: "9/16", label: "Story / Promo", tone: "volt", duration: "0:11" },
];

/** Moodboards, decks and visual concepts for the "On the desk" collage */
export const desk: MediaItem[] = [
  { type: "image", src: "", alt: "Moodboard", ratio: "4/5", label: "Moodboard", tone: "blush" },
  { type: "image", src: "", alt: "Strategy presentation slide", ratio: "16/9", label: "Strategy deck", tone: "chalk" },
  { type: "image", src: "", alt: "Visual concept sketch", ratio: "1/1", label: "Concept sketch", tone: "lime" },
  { type: "image", src: "", alt: "Campaign planning wall", ratio: "3/4", label: "Planning wall", tone: "ink" },
  { type: "image", src: "", alt: "Copy draft", ratio: "4/3", label: "Copy draft", tone: "volt" },
];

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
    title: "Brand",
    short: "Branding & visual identity",
    description:
      "Identities that know what they sound like as well as what they look like.",
    deliverables: ["Identity systems", "Tone of voice", "Guidelines"],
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
