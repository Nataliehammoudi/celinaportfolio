"use client";

import type { MediaItem } from "@/content/types";
import { cn } from "@/lib/cn";
import { MediaFrame } from "./MediaFrame";
import { ratioValue } from "./tones";
import { Reveal } from "../ui/Reveal";

type Variant = "masonry" | "row" | "filmstrip" | "scrapbook" | "pair";

interface MediaGalleryProps {
  items: MediaItem[];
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
export function MediaGallery({ items, variant = "masonry", className, captions, captionClass = "opacity-70" }: MediaGalleryProps) {
  if (!items?.length) return null;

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
    const tilts = [-2.2, 1.6, -1, 2.4, -1.8, 1.2, -2.6, 1.9];
    const spans = [
      "md:col-span-5",
      "md:col-span-4 md:mt-16",
      "md:col-span-3 md:mt-6",
      "md:col-span-3 md:col-start-2",
      "md:col-span-4 md:mt-10",
      "md:col-span-4 md:-mt-4",
      "md:col-span-3 md:mt-12",
      "md:col-span-5",
    ];
    return (
      <div className={cn("grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-12 md:gap-x-8 md:gap-y-14", className)}>
        {items.map((item, i) => (
          <Reveal
            key={i}
            delay={(i % 3) * 0.08}
            className={cn("relative", spans[i % spans.length], i % 3 === 0 && "col-span-2")}
          >
            <figure className="relative bg-cream p-2.5 pb-3 shadow-[0_14px_30px_-12px_rgba(0,0,0,0.6)] md:p-3" style={{ transform: `rotate(${tilts[i % tilts.length]}deg)` }}>
              {i % 2 === 0 && <span className="tape -top-3 left-1/2 -translate-x-1/2 -rotate-3" aria-hidden="true" />}
              <MediaFrame item={item} set={items} index={i} sizes="(min-width: 768px) 40vw, 90vw" />
              {(item.caption || item.label) && (
                <figcaption className="mt-2 font-serif text-sm italic leading-tight text-velvet md:text-base">{item.caption ?? item.label}</figcaption>
              )}
            </figure>
          </Reveal>
        ))}
      </div>
    );
  }

  if (variant === "pair") {
    return (
      <div className={cn("grid items-end gap-4 md:grid-cols-12 md:gap-6", className)}>
        {items.map((item, i) => {
          const portrait = ["9/16", "2/3", "3/4", "4/5"].includes(item.ratio ?? "");
          return (
            <Reveal
              key={i}
              delay={i * 0.06}
              className={cn(
                items.length === 1 ? (portrait ? "md:col-span-4 md:col-start-5" : "md:col-span-10 md:col-start-2") : portrait ? "md:col-span-4" : "md:col-span-8",
              )}
            >
              <MediaFrame item={item} set={items} index={i} />
              {captions && item.caption && <figcaption className={cn("mt-2 font-sans text-xs", captionClass)}>{item.caption}</figcaption>}
            </Reveal>
          );
        })}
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
