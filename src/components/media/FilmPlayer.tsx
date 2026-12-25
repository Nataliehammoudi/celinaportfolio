"use client";

import Image from "next/image";
import { useState } from "react";

/**
 * A film cover with a centred play button. The Google Drive player only loads
 * once the visitor presses play, so the page shows a proper still instead of
 * Drive's own first frame and controls.
 */
export function FilmPlayer({ embed, poster, title, ratio = "16/9" }: { embed: string; poster?: string; title: string; ratio?: string }) {
  const [playing, setPlaying] = useState(false);
  const src = embed + (embed.includes("?") ? "&" : "?") + "autoplay=1";
  // Drive's embedded player hides its controls on phones, so there we open the film in Drive itself.
  const isDrive = embed.includes("drive.google.com");
  const fullUrl = isDrive ? embed.replace(/\/preview.*$/, "/view") : embed;
  const play = () => {
    if (isDrive && window.matchMedia("(max-width: 767px), (pointer: coarse)").matches) {
      window.open(fullUrl, "_blank", "noopener");
      return;
    }
    setPlaying(true);
  };
  return (
    <div className="relative w-full overflow-hidden bg-black" style={{ aspectRatio: ratio.replace("/", " / ") }}>
      {playing ? (
        <iframe src={src} title={title} className="absolute inset-0 h-full w-full" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
      ) : (
        <button type="button" onClick={play} className="group absolute inset-0 h-full w-full text-cream" aria-label={`Play ${title}`}>
          {poster && <Image src={poster} alt="" fill sizes="(min-width: 1300px) 1300px, 100vw" quality={90} className="object-cover transition-transform duration-700 group-hover:scale-[1.02]" />}
          <span className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.15),rgba(0,0,0,0.7))]" aria-hidden="true" />
          <span className="absolute inset-0 flex flex-col items-center justify-center gap-4">
            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-gold/80 bg-pit/70 backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:bg-gold group-hover:text-pit md:h-24 md:w-24">
              <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6 md:h-9 md:w-9" fill="currentColor" aria-hidden="true">
                <path d="M7 4.5v15l13-7.5z" />
              </svg>
            </span>
            <span className="font-serif text-2xl italic drop-shadow md:text-4xl">{title}</span>
          </span>
        </button>
      )}
    </div>
  );
}
