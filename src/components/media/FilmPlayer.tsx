"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

/**
 * A film cover with a centred play button.
 * Computers: the player loads in place.
 * Phones: the player opens in a full-screen cinema view on the site itself,
 * because embedded Google Drive players cannot go full screen on iPhone.
 * Turning the phone sideways fills the screen with the film.
 */
export function FilmPlayer({ embed, poster, title, ratio = "16/9" }: { embed: string; poster?: string; title: string; ratio?: string }) {
  const [playing, setPlaying] = useState(false);
  const [cinema, setCinema] = useState(false);
  const [mounted, setMounted] = useState(false);
  const src = embed + (embed.includes("?") ? "&" : "?") + "autoplay=1";

  useEffect(() => setMounted(true), []);

  // Lock page scroll and allow Escape while the cinema view is open
  useEffect(() => {
    if (!cinema) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setCinema(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [cinema]);

  const play = () => {
    if (window.matchMedia("(max-width: 767px), (pointer: coarse)").matches) {
      setCinema(true);
      // Android browsers can go truly full screen and sideways
      const el = document.documentElement as HTMLElement & { requestFullscreen?: () => Promise<void> };
      el.requestFullscreen?.().then(() => (screen.orientation as ScreenOrientation & { lock?: (o: string) => Promise<void> })?.lock?.("landscape").catch(() => {})).catch(() => {});
      return;
    }
    setPlaying(true);
  };

  const close = () => {
    setCinema(false);
    if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
  };

  return (
    <>
      <div className="relative w-full overflow-hidden bg-black" style={{ aspectRatio: ratio.replace("/", " / ") }}>
        {playing ? (
          <iframe src={src} title={title} className="absolute inset-0 h-full w-full" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
        ) : (
          <button type="button" onClick={play} className="group absolute inset-0 h-full w-full text-cream" aria-label={`Play ${title}`}>
            {poster && <Image src={poster} alt="" fill sizes="(min-width: 1300px) 1300px, 100vw" quality={90} className="object-cover transition-transform duration-700 group-hover:scale-[1.02]" />}
            <span className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.15),rgba(0,0,0,0.7))]" aria-hidden="true" />
            <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-gold/80 bg-pit/70 backdrop-blur-sm transition-colors duration-300 group-hover:bg-gold group-hover:text-pit md:h-24 md:w-24">
              <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6 md:h-9 md:w-9" fill="currentColor" aria-hidden="true">
                <path d="M7 4.5v15l13-7.5z" />
              </svg>
            </span>
            <span className="absolute bottom-3 left-4 font-serif text-xl italic drop-shadow md:bottom-6 md:left-7 md:text-3xl">{title}</span>
          </button>
        )}
      </div>

      {mounted &&
        cinema &&
        createPortal(
          <div className="fixed inset-0 z-[100] flex flex-col bg-black text-cream" role="dialog" aria-modal="true" aria-label={title}>
            <div className="flex shrink-0 items-center justify-between px-4 pb-2 pt-[max(0.75rem,env(safe-area-inset-top))] landscape:absolute landscape:left-0 landscape:top-0 landscape:z-10 landscape:p-3">
              <span className="font-serif text-lg italic landscape:hidden">{title}</span>
              <button type="button" onClick={close} className="rounded-full border border-cream/40 bg-black/60 px-4 py-2 font-sans text-xs uppercase tracking-[0.2em]">
                Close ✕
              </button>
            </div>
            <div className="relative min-h-0 flex-1">
              <iframe src={src} title={title} className="absolute inset-0 h-full w-full" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
            </div>
            <p className="shrink-0 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 text-center font-sans text-xs text-cream/60 landscape:hidden">
              Turn your phone sideways to watch full screen.
            </p>
          </div>,
          document.body,
        )}
    </>
  );
}
