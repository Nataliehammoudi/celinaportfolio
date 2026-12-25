/**
 * Content types for the whole site.
 * Every page reads from the files in /src/content, so you can add, remove
 * or edit work without touching any layout code.
 */

export type Ratio = "16/9" | "21/9" | "3/2" | "4/3" | "1/1" | "4/5" | "3/4" | "2/3" | "9/16";

/** Colour used to paint a placeholder until real media is added. */
export type Tone =
  | "volt"
  | "sun"
  | "blush"
  | "ink"
  | "chalk"
  | "velvet"
  | "crimson"
  | "curtain"
  | "gold"
  | "cream"
  | "pit"
  | "sage";

export interface MediaItem {
  /** "image" or "video" */
  type: "image" | "video";
  /**
   * Path to the file inside /public, for example "/images/marketing/oat-cover.jpg"
   * or "/videos/theatre/monologue.mp4". Leave empty ("") to show the designed placeholder.
   */
  src?: string;
  /** Video thumbnail image, for example "/images/marketing/oat-reel-thumb.jpg" */
  poster?: string;
  /** Describe the image for screen readers. Always fill this in. */
  alt: string;
  /** Optional caption shown under the media or in the lightbox */
  caption?: string;
  /** Shape of the frame. Defaults to "4/5" for images, "16/9" for videos. */
  ratio?: Ratio;
  /** Short label printed on the placeholder so you know what goes there */
  label?: string;
  /** Placeholder colour */
  tone?: Tone;
  /** Optional video length shown on the thumbnail, for example "0:42" */
  duration?: string;
  /**
   * For videos hosted elsewhere: an embeddable player URL that plays in the lightbox.
   * Google Drive: https://drive.google.com/file/d/FILE_ID/preview (the file must be shared as "Anyone with the link")
   * YouTube: https://www.youtube.com/embed/VIDEO_ID   Vimeo: https://player.vimeo.com/video/VIDEO_ID
   */
  embed?: string;
  /** "contain" shows the whole image without cropping (good for certificates and posters). Default "cover". */
  fit?: "cover" | "contain";
}

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

/* ---------------- Marketing ---------------- */

export type ProjectLayout = "feature" | "tall" | "wide" | "reel" | "split";
export type MarketingAccent = "volt" | "sun" | "blush" | "ink";

export interface ProjectResult {
  label: string;
  value: string;
}

export interface MarketingProject {
  slug: string;
  title: string;
  client: string;
  category: string;
  year: string;
  /** Your role on the project */
  role: string;
  /** One or two sentences used on cards */
  summary: string;
  tags: string[];
  accent: MarketingAccent;
  /** How the project is drawn in the grid on the Marketing page */
  layout: ProjectLayout;
  /** Main image or video for cards and the top of the detail page */
  cover: MediaItem;
  /** Set to false once this project holds real content */
  isPlaceholder: boolean;

  // Detail page sections. Every section is optional and hides when empty.
  intro?: string;
  overview?: string;
  challenge?: string;
  strategy?: string;
  execution?: string;
  /** Only add real, verified results. Leave empty to hide the section. */
  results?: ProjectResult[];
  resultsNote?: string;
  gallery?: MediaItem[];
  videos?: MediaItem[];
  campaignAssets?: MediaItem[];
  social?: MediaItem[];
  additional?: MediaItem[];
  credits?: { role: string; name: string }[];
}

export interface Service {
  number: string;
  title: string;
  short: string;
  description: string;
  deliverables: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  note: string;
  description: string;
}

/* ---------------- Theatre ---------------- */

export type ProductionLayout = "poster" | "filmstrip" | "spread";

export interface Credit {
  role: string;
  name: string;
}

/** A festival a production played at, with any awards it won there */
export interface Festival {
  name: string;
  /** Optional Arabic name */
  nameAr?: string;
  year?: string;
  place?: string;
  awards?: string[];
}

export interface Production {
  slug: string;
  title: string;
  /** Original Arabic title, shown under the English one */
  titleAr?: string;
  /** Your role, for example "Hedda" or "Assistant Director" */
  role: string;
  company?: string;
  /** Leave empty ("") if you do not want a year shown */
  year: string;
  director: string;
  venue?: string;
  festivals?: Festival[];
  /** Playwright or source text */
  writer?: string;
  genre: string;
  /** One line for cards and the programme list */
  logline: string;
  layout: ProductionLayout;
  cover?: MediaItem;
  poster?: MediaItem;
  isPlaceholder: boolean;

  synopsis?: string;
  involvement?: string;
  roleDescription?: string;
  performance?: MediaItem[];
  rehearsal?: MediaItem[];
  backstage?: MediaItem[];
  videos?: MediaItem[];
  cast?: MediaItem[];
  credits?: Credit[];
  notes?: string;
}

/** Extra lines for the programme list that do not need a full page */
export interface ExperienceEntry {
  year: string;
  production: string;
  productionAr?: string;
  role: string;
  company?: string;
  director: string;
  /** "stage" (default) or "screen" */
  medium?: "stage" | "screen";
  /** A link instead of a production page, for example "#screen" */
  href?: string;
  /** If this matches a production slug, the row links to that page */
  slug?: string;
  description?: string;
}

/* ---------------- Screen ---------------- */

export interface ScreenCredit {
  title: string;
  originalTitle?: string;
  year: string;
  role: string;
  /** Main or supporting */
  billing?: string;
  director: string;
  production?: string;
  logline: string;
  trailer: MediaItem;
  festivals: Festival[];
  /** Optional link to the film's official page */
  link?: { label: string; href: string };
}

/* ---------------- Training & certificates ---------------- */

export interface Credential {
  /** Shown in the left column, for example "2021 to 2022" or "Jan 2025" */
  date: string;
  title: string;
  titleAr?: string;
  issuer: string;
  detail?: string;
  /** Which page lists it. About lists everything. */
  area: "theatre" | "screen" | "marketing";
  certificate?: MediaItem;
}
