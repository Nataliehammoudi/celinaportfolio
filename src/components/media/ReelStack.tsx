import type { MediaItem } from "@/content/types";
import { cn } from "@/lib/cn";
import { MediaFrame } from "./MediaFrame";

/**
 * Up to three vertical videos stacked like a fanned deck of phones.
 * The front card is the first item. Hovering the nearest `.group` fans them out.
 * Edit the items in your content file; this component only lays them out.
 */
export function ReelStack({ items, className, label = "Reels" }: { items: MediaItem[]; className?: string; label?: string }) {
  const cards = items.slice(0, 3);
  if (!cards.length) return null;
  const pose = [
    "z-[3] rotate-0 group-hover:-translate-y-2",
    "z-[2] -translate-x-[28%] translate-y-[4%] -rotate-[8deg] group-hover:-translate-x-[36%] group-hover:-rotate-[11deg]",
    "z-[1] translate-x-[28%] translate-y-[4%] rotate-[8deg] group-hover:translate-x-[36%] group-hover:rotate-[11deg]",
  ];
  return (
    <div className={cn("relative mx-auto w-full max-w-[420px] px-[27%] pb-8 pt-6", className)}>
      <div className="relative">
        {cards.map((item, i) => (
          <div
            key={i}
            className={cn(
              "transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)]",
              i === 0 ? "relative" : "absolute inset-0",
              pose[i],
            )}
          >
            <div className="overflow-hidden rounded-[1.4rem] border-[6px] border-ink bg-ink shadow-[0_24px_40px_-18px_rgba(0,0,0,0.6)]">
              <MediaFrame static minimal={i !== 0} item={{ ...item, ratio: "9/16" }} sizes="(min-width: 768px) 20vw, 50vw" />
            </div>
          </div>
        ))}
        <span className="absolute -left-[30%] -top-3 z-[4] -rotate-6 border border-ink bg-blush px-3 py-1 font-sans text-[0.68rem] font-bold uppercase tracking-[0.14em] text-ink shadow-brut-sm">
          {label} · {String(items.length).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}
