"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import type { MediaItem } from "@/content/types";
import { defaultRatio, ratioValue, toneStyles } from "./tones";
import { cn } from "@/lib/cn";

interface LightboxCtx {
  open: (items: MediaItem[], index?: number) => void;
}

const Ctx = createContext<LightboxCtx>({ open: () => {} });
export const useLightbox = () => useContext(Ctx);

export function LightboxProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<MediaItem[]>([]);
  const [index, setIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const lastFocus = useRef<HTMLElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const open = useCallback((list: MediaItem[], i = 0) => {
    lastFocus.current = document.activeElement as HTMLElement;
    setItems(list);
    setIndex(i);
    setIsOpen(true);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    lastFocus.current?.focus();
  }, []);

  const step = useCallback(
    (d: number) => setIndex((i) => (items.length ? (i + d + items.length) % items.length : 0)),
    [items.length],
  );

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, close, step]);

  const item = items[index];

  return (
    <Ctx.Provider value={{ open }}>
      {children}
      <AnimatePresence>
        {isOpen && item && (
          <motion.div
            key="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={item.alt}
            className="fixed inset-0 z-[100] flex flex-col bg-[#0d0d0d]/95 text-chalk backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={close}
          >
            <div className="flex items-center justify-between px-5 py-4 md:px-8" onClick={(e) => e.stopPropagation()}>
              <span className="font-sans text-xs uppercase tracking-[0.2em] tabular-nums text-chalk/70">
                {String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
              </span>
              <button
                ref={closeRef}
                onClick={close}
                className="rounded-full border border-chalk/40 px-4 py-2 font-sans text-xs uppercase tracking-[0.16em] transition-colors hover:bg-chalk hover:text-ink"
              >
                Close <span aria-hidden="true">✕</span>
              </button>
            </div>

            <div className="relative flex flex-1 items-center justify-center px-4 pb-4 md:px-20">
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
                onClick={(e) => e.stopPropagation()}
              >
                <Stage item={item} />
              </motion.div>

              {items.length > 1 && (
                <>
                  <NavButton dir="prev" onClick={() => step(-1)} />
                  <NavButton dir="next" onClick={() => step(1)} />
                </>
              )}
            </div>

            {(item.caption || item.alt) && (
              <p
                className="px-5 pb-6 text-center font-serif text-lg italic text-chalk/80 md:pb-8"
                onClick={(e) => e.stopPropagation()}
              >
                {item.caption ?? item.alt}
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </Ctx.Provider>
  );
}

function NavButton({ dir, onClick }: { dir: "prev" | "next"; onClick: () => void }) {
  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      aria-label={dir === "prev" ? "Previous" : "Next"}
      className={cn(
        "absolute bottom-0 grid h-12 w-12 place-items-center rounded-full border border-chalk/40 bg-ink/60 transition-colors hover:bg-chalk hover:text-ink md:top-1/2 md:bottom-auto md:-translate-y-1/2",
        dir === "prev" ? "left-4 md:left-6" : "right-4 md:right-6",
      )}
    >
      <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden="true" style={{ transform: dir === "prev" ? "rotate(180deg)" : undefined }}>
        <path d="M3 10h13M11 4.5 16.5 10 11 15.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    </button>
  );
}

function Stage({ item }: { item: MediaItem }) {
  const ratio = item.ratio ?? defaultRatio(item.type);
  const r = ratioValue(ratio);
  const style = {
    width: `min(92vw, calc(72vh * ${r}), 1400px)`,
    aspectRatio: ratio.replace("/", " / "),
  };

  if (item.type === "video" && item.embed && !item.src) {
    return (
      <iframe
        src={item.embed}
        title={item.alt}
        allow="autoplay; fullscreen; picture-in-picture"
        allowFullScreen
        className="border-0 bg-black"
        style={style}
      />
    );
  }

  if (item.type === "video" && item.src) {
    return (
      <video
        src={item.src}
        poster={item.poster || undefined}
        controls
        autoPlay
        playsInline
        className="bg-black object-contain"
        style={style}
      />
    );
  }

  if (item.type === "image" && item.src) {
    return (
      <div className="relative" style={style}>
        <Image src={item.src} alt={item.alt} fill sizes="92vw" className="object-contain" />
      </div>
    );
  }

  // Placeholder view: explains what goes here.
  const tone = toneStyles[item.tone ?? "ink"];
  return (
    <div className={cn("relative grid place-items-center overflow-hidden", tone.bg, tone.text)} style={style}>
      <div className={cn("absolute inset-0 opacity-60", tone.texture)} />
      <div className="relative max-w-sm px-6 text-center">
        <p className={cn("mb-3 leading-none", tone.stage ? "font-serif text-4xl italic" : "font-display text-4xl uppercase")}>
          {item.label ?? (item.type === "video" ? "Video" : "Photo")}
        </p>
        <p className="font-sans text-sm opacity-80">
          {item.type === "video" ? "Your video plays here." : "Your photograph appears here."} Add the file path to{" "}
          <code className="font-sans font-bold">src</code> in the content file.
        </p>
      </div>
    </div>
  );
}
