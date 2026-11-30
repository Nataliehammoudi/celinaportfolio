import type { Ratio, Tone } from "@/content/types";

export const ratioValue = (r: Ratio): number => {
  const [w, h] = r.split("/").map(Number);
  return w / h;
};

export const defaultRatio = (type: "image" | "video"): Ratio => (type === "video" ? "16/9" : "4/5");

interface ToneStyle {
  bg: string;
  text: string;
  /** texture layer */
  texture: string;
  /** theatre tones get serif labels and a spotlight */
  stage: boolean;
}

export const toneStyles: Record<Tone, ToneStyle> = {
  volt: { bg: "bg-volt", text: "text-chalk", texture: "halftone-light", stage: false },
  lime: { bg: "bg-lime", text: "text-ink", texture: "halftone", stage: false },
  blush: { bg: "bg-blush", text: "text-ink", texture: "halftone", stage: false },
  ink: { bg: "bg-ink", text: "text-lime", texture: "halftone-light", stage: false },
  chalk: { bg: "bg-chalk", text: "text-ink", texture: "halftone", stage: false },
  velvet: { bg: "bg-velvet", text: "text-cream", texture: "", stage: true },
  crimson: { bg: "bg-crimson", text: "text-cream", texture: "", stage: true },
  curtain: { bg: "bg-curtain", text: "text-cream", texture: "", stage: true },
  gold: { bg: "bg-gold", text: "text-pit", texture: "", stage: true },
  cream: { bg: "bg-cream", text: "text-velvet", texture: "", stage: true },
  pit: { bg: "bg-pit", text: "text-gold", texture: "", stage: true },
  sage: { bg: "bg-sage", text: "text-pit", texture: "", stage: true },
};
