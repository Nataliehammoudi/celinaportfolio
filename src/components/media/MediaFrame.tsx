"use client";

import Image from "next/image";
import type { MediaItem } from "@/content/types";
import { cn } from "@/lib/cn";
import { useLightbox } from "./Lightbox";
import { defaultRatio, toneStyles } from "./tones";

interface MediaFrameProps {
  item: MediaItem;
  /** The set this item belongs to, so the lightbox can step through it */
  set?: MediaItem[];
  index?: number;
  className?: string;
  /** Fill the parent box instead of using the item's aspect ratio */
  fill?: boolean;
  /** Turn off the click-to-open behaviour */
  static?: boolean;
  sizes?: string;
  priority?: boolean;
  /** Hide the small placeholder chips (for tiny thumbnails) */
  minimal?: boolean;
  /** Zoom slightly on hover of the nearest `.group` parent */
  zoom?: boolean;
}

/**
 * One component for every photo and video on the site.
 * - With `src`: shows the real image or video thumbnail.
 * - Without `src`: shows a designed placeholder that says what belongs there.
 * Click opens the lightbox (images enlarge, videos play with controls).
 */
export function MediaFrame({
  item,
  set,
  index = 0,
  className,
  fill,
  static: isStatic,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority,
  minimal,
  zoom = true,
}: MediaFrameProps) {
  const { open } = useLightbox();
  const ratio = item.ratio ?? defaultRatio(item.type);
  const tone = toneStyles[item.tone ?? (item.type === "video" ? "ink" : "chalk")];
  const isVideo = item.type === "video";
  const hasSrc = Boolean(item.src);
  const thumb = isVideo ? item.poster : item.src;

  const body = (
    <>
      {/* Media layer */}
      <div
        className={cn(
          "absolute inset-0 transition-transform duration-[900ms] ease-[cubic-bezier(.2,.8,.2,1)]",
          zoom && "group-hover:scale-[1.04]",
        )}
      >
        {thumb ? (
          <Image src={thumb} alt={item.alt} fill sizes={sizes} priority={priority} className={item.fit === "contain" ? "object-contain p-2" : "object-cover"} />
        ) : isVideo && hasSrc ? (
          <video
            src={`${item.src}#t=0.1`}
            muted
            playsInline
            preload="metadata"
            className="h-full w-full object-cover"
            aria-hidden="true"
          />
        ) : isVideo && item.embed ? (
          <EmbedThumb item={item} tone={tone} />
        ) : (
          <Placeholder item={item} tone={tone} ratio={ratio} minimal={minimal} />
        )}
      </div>

      {/* Video affordance */}
      {isVideo && (
        <>
          <span className="absolute inset-0 grid place-items-center">
            <span
              className={cn(
                "grid h-14 w-14 place-items-center rounded-full border backdrop-blur-sm transition-transform duration-300 group-hover:scale-110 md:h-16 md:w-16",
                tone.stage ? "border-cream/60 bg-pit/40 text-cream" : "border-chalk/70 bg-ink/40 text-chalk",
              )}
            >
              <svg viewBox="0 0 24 24" className="ml-0.5 h-5 w-5" aria-hidden="true">
                <path d="M7 4.5v15l12.5-7.5z" fill="currentColor" />
              </svg>
            </span>
          </span>
          {item.duration && (
            <span className="absolute bottom-3 right-3 rounded-full bg-ink/70 px-2.5 py-1 font-sans text-[0.68rem] font-medium tabular-nums text-chalk">
              {item.duration}
            </span>
          )}
        </>
      )}
    </>
  );

  const frameClass = cn(
    "group relative block w-full overflow-hidden",
    tone.bg,
    fill && "h-full",
    className,
  );
  const style = fill ? undefined : { aspectRatio: ratio.replace("/", " / ") };

  if (isStatic) {
    return (
      <div className={frameClass} style={style}>
        {body}
      </div>
    );
  }

  return (
    <button
      type="button"
      className={cn(frameClass, "cursor-zoom-in text-left", isVideo && "cursor-pointer")}
      style={style}
      onClick={() => open(set ?? [item], set ? index : 0)}
      aria-label={isVideo ? `Play video: ${item.alt}` : `View larger: ${item.alt}`}
    >
      {body}
    </button>
  );
}

/** Thumbnail for a video hosted elsewhere (Drive, YouTube, Vimeo): plays in the lightbox. */
function EmbedThumb({ item, tone }: { item: MediaItem; tone: (typeof toneStyles)[keyof typeof toneStyles] }) {
  const host = item.embed?.includes("drive.google") ? "Google Drive" : item.embed?.includes("youtube") ? "YouTube" : item.embed?.includes("vimeo") ? "Vimeo" : "Online video";
  return (
    <div className={cn("relative h-full w-full", tone.text)} aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_70%_at_50%_0%,rgba(255,236,200,0.3),transparent_70%)]" />
      <span className="absolute left-5 top-5 font-sans text-[0.62rem] font-medium uppercase tracking-[0.18em] opacity-80">{host} · plays here</span>
      {item.label && (
        <span className={cn("absolute inset-x-5 bottom-[22%] text-center leading-none", tone.stage ? "font-serif text-[clamp(1.1rem,2.4vw,2rem)] italic" : "font-display text-[clamp(1rem,2.2vw,1.9rem)] uppercase")}>
          {item.label}
        </span>
      )}
    </div>
  );
}

function Placeholder({
  item,
  tone,
  ratio,
  minimal,
}: {
  item: MediaItem;
  tone: (typeof toneStyles)[keyof typeof toneStyles];
  ratio: string;
  minimal?: boolean;
}) {
  const kind = item.type === "video" ? "Video" : "Photo";
  return (
    <div className={cn("relative h-full w-full", tone.text)} aria-hidden="true">
      {/* texture */}
      {tone.stage ? (
        <>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_70%_at_50%_0%,rgba(255,236,200,0.32),transparent_70%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.45))]" />
          <div className="absolute inset-0 opacity-[0.14] mix-blend-overlay" style={{ backgroundImage: "var(--grain)" }} />
        </>
      ) : (
        <div className={cn("absolute inset-0 opacity-70", tone.texture)} />
      )}

      {/* crop marks */}
      {!minimal && (
        <>
          <span className="absolute left-3 top-3 h-3 w-3 border-l border-t border-current opacity-60" />
          <span className="absolute right-3 top-3 h-3 w-3 border-r border-t border-current opacity-60" />
          <span className="absolute bottom-3 left-3 h-3 w-3 border-b border-l border-current opacity-60" />
          <span className="absolute bottom-3 right-3 h-3 w-3 border-b border-r border-current opacity-60" />
        </>
      )}

      {/* chips */}
      {!minimal && (
        <span className="absolute left-6 top-5 font-sans text-[0.62rem] font-medium uppercase tracking-[0.18em] opacity-80">
          {kind} · {ratio.replace("/", ":")}
        </span>
      )}

      {/* label */}
      {item.label && (
        <span
          className={cn(
            "absolute inset-x-5 text-center leading-none",
            item.type === "video" ? "bottom-[22%]" : "top-1/2 -translate-y-1/2",
            tone.stage
              ? "font-serif text-[clamp(1.1rem,2.4vw,2rem)] italic"
              : "font-display text-[clamp(1rem,2.2vw,1.9rem)] uppercase tracking-wide",
          )}
        >
          {item.label}
        </span>
      )}

      {!minimal && item.type === "image" && (
        <span className="absolute bottom-5 left-6 font-sans text-[0.6rem] uppercase tracking-[0.18em] opacity-60">
          Placeholder · add your file
        </span>
      )}
    </div>
  );
}
