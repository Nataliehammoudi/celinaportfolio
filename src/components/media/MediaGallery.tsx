"use client";

import type { MediaItem } from "@/content/types";
import { cn } from "@/lib/cn";
import { MediaFrame } from "./MediaFrame";
import { ratioValue } from "./tones";
import { realMedia } from "@/lib/media";
import { Reveal } from "../ui/Reveal";

type Variant = "masonry" | "row" | "filmstrip" | "scrapbook" | "pair";

interface MediaGalleryProps {
  items?: MediaItem[];
  variant?: Variant;
  className?: string;
  /** Show captions under each item */
  captions?: boolean;
  /** Text colour for captions */
  captionClass?: string;
}

/**
 * Lays out any list of photos and videos. Portrait, landscape and square
 * items can be mixed freely; each keeps its own shape.
 */
export function MediaGallery({ items: allItems, variant = "masonry", className, captions, captionClass = "opacity-70" }: MediaGalleryProps) {
  // Only real files are shown; empty slots are skipped.
  const items = realMedia(allItems);
  if (!items.length) return null;

  if (variant === "row") {
    return (
      <div
        className={cn(
          "no-scrollbar -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-2 [--row-h:104vw] sm:[--row-h:64vw] md:-mx-10 md:scroll-px-10 md:px-10 md:[--row-h:min(62vh,520px)]",
          className,
        )}
      >
        {items.map((item, i) => (
          <figure key={i} className="shrink-0 snap-start" style={{ width: `calc(var(--row-h) * ${ratioValue(item.ratio ?? "9/16")})` }}>
            <MediaFrame item={item} set={items} index={i} sizes="(min-width: 768px) 25vw, 60vw" />
            {captions && item.caption && <figcaption className={cn("mt-2 font-sans text-xs", captionClass)}>{item.caption}</figcaption>}
          </figure>
        ))}
      </div>
    );
  }

  if (variant === "filmstrip") {
    return (
      <div className={cn("bg-pit py-3", className)}>
        <div className="sprockets h-3.5 opacity-80" style={{ backgroundImage: "radial-gradient(circle, #F1E4CB 0 3px, transparent 3.5px)" }} />
        <div className="no-scrollbar flex gap-2 overflow-x-auto px-2 py-2.5">
          {items.map((item, i) => (
            <figure key={i} className="w-[64vw] shrink-0 sm:w-[40vw] md:w-[26vw]">
              <MediaFrame item={{ ...item, ratio: item.ratio ?? "4/3" }} set={items} index={i} sizes="30vw" />
              <figcaption className="mt-1.5 flex justify-between font-sans text-[0.65rem] uppercase tracking-[0.16em] text-cream/60">
                <span>{item.label ?? item.caption}</span>
                <span className="tabular-nums">{String(i + 1).padStart(2, "0")}A</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="sprockets h-3.5 opacity-80" style={{ backgroundImage: "radial-gradient(circle, #F1E4CB 0 3px, transparent 3.5px)" }} />
      </div>
    );
  }

  if (variant === "scrapbook") {
    // Taped prints in tidy columns: varied shapes, small tilts, no big gaps.
    const tilts = [-1.6, 1.2, -0.8, 1.8, -1.2, 0.9, -1.9, 1.4];
    return (
      <div className={cn("columns-2 gap-4 md:columns-3 md:gap-7 lg:columns-4", className)}>
        {items.map((item, i) => (
          <Reveal key={i} delay={(i % 4) * 0.06} className="mb-6 break-inside-avoid md:mb-9">
            <figure
              className="relative bg-cream p-2 pb-2.5 shadow-[0_14px_28px_-14px_rgba(0,0,0,0.65)] transition-transform duration-500 hover:rotate-0 md:p-2.5"
              style={{ transform: `rotate(${tilts[i % tilts.length]}deg)` }}
            >
              {i % 3 === 0 && <span className="tape -top-3 left-1/2 -translate-x-1/2 -rotate-3" aria-hidden="true" />}
              <MediaFrame item={item} set={items} index={i} minimal sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw" />
              {(item.caption || item.label) && (
                <figcaption className="mt-2 font-serif text-sm italic leading-tight text-velvet">{item.caption ?? item.label}</figcaption>
              )}
            </figure>
          </Reveal>
        ))}
      </div>
    );
  }

  if (variant === "pair") {
    // Landscape media stack on the left, portrait media stack on the right, so nothing leaves an empty hole.
    const isPortrait = (m: MediaItem) => ["9/16", "2/3", "3/4", "4/5"].includes(m.ratio ?? (m.type === "video" ? "16/9" : "4/5"));
    const indexed = items.map((item, i) => ({ item, i }));
    const wide = indexed.filter(({ item }) => !isPortrait(item));
    const tall = indexed.filter(({ item }) => isPortrait(item));
    const cell = ({ item, i }: { item: MediaItem; i: number }) => (
      <Reveal key={i} delay={(i % 3) * 0.06}>
        <MediaFrame item={item} set={items} index={i} sizes="(min-width: 768px) 60vw, 100vw" />
        {captions && item.caption && <figcaption className={cn("mt-2 font-sans text-xs", captionClass)}>{item.caption}</figcaption>}
      </Reveal>
    );
    if (!wide.length || !tall.length) {
      const one = wide.length ? wide : tall;
      return (
        <div className={cn("grid gap-6 md:gap-8", one === tall ? "grid-cols-2 md:grid-cols-3" : one.length > 1 ? "md:grid-cols-2" : "mx-auto max-w-5xl", className)}>
          {one.map(cell)}
        </div>
      );
    }
    return (
      <div className={cn("grid gap-6 md:grid-cols-12 md:gap-8", className)}>
        <div className="flex flex-col gap-6 md:col-span-8 md:gap-8">{wide.map(cell)}</div>
        <div className="mx-auto flex w-full max-w-[260px] flex-col gap-6 md:col-span-4 md:max-w-none md:gap-8">{tall.map(cell)}</div>
      </div>
    );
  }

  // masonry
  return (
    <div className={cn("columns-1 gap-4 sm:columns-2 md:gap-6 lg:columns-3", className)}>
      {items.map((item, i) => (
        <Reveal key={i} delay={(i % 3) * 0.07} className="mb-4 break-inside-avoid md:mb-6">
          <MediaFrame item={item} set={items} index={i} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
          {captions && (item.caption || item.label) && (
            <figcaption className={cn("mt-2 font-sans text-xs uppercase tracking-[0.14em]", captionClass)}>{item.caption ?? item.label}</figcaption>
          )}
        </Reveal>
      ))}
    </div>
  );
}
