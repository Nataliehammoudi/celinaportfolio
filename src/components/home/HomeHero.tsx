"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { home } from "@/content/site";
import { Pill } from "../ui/Pill";
import { MediaFrame } from "../media/MediaFrame";
import { ScribbleArrow, Sparkle } from "../ui/Scribble";
import { cn } from "@/lib/cn";

type Side = "m" | "t" | null;

const ease = [0.2, 0.8, 0.2, 1] as const;

/**
 * Two worlds on one canvas. On large screens they sit side by side and
 * hovering one gives it a little more room. On phones they stack.
 */
export function HomeHero() {
  const [side, setSide] = useState<Side>(null);
  const grow = (s: Exclude<Side, null>) => (side === null ? 1 : side === s ? 1.14 : 0.86);

  return (
    <section aria-label="Introduction" className="relative flex flex-col lg:h-[100svh] lg:min-h-[720px] lg:flex-row">
      <h1 className="sr-only">
        {home.headline.left} {home.headline.right}
      </h1>

      {/* ---------------- MARKETING SIDE ---------------- */}
      <div
        onMouseEnter={() => setSide("m")}
        onMouseLeave={() => setSide(null)}
        style={{ flexGrow: grow("m") }}
        className="grain grain-light relative flex min-w-0 flex-col overflow-hidden bg-volt text-chalk transition-[flex-grow] duration-700 ease-[cubic-bezier(.2,.8,.2,1)] lg:basis-0"
      >
        <div className="halftone-light absolute inset-0 opacity-40" aria-hidden="true" />

        {/* Collage */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none relative z-[2] mx-auto mt-28 w-[46%] max-w-[230px] lg:absolute lg:right-[9%] lg:top-[14%] lg:m-0 lg:w-[min(14vw,220px)]"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0, rotate: side === "m" ? 5 : 3 }}
          transition={{ duration: 0.9, delay: 0.25, ease }}
        >
          <span className="tape -top-3 left-6 rotate-[-8deg]" />
          <div className="border-[6px] border-chalk shadow-[8px_10px_0_rgba(20,20,20,0.85)]">
            <MediaFrame static minimal item={{ type: "image", alt: "", ratio: "4/5", tone: "sun", label: "Campaign poster" }} />
          </div>
          <motion.div
            className="absolute -left-[42%] top-[38%] w-[50%] border-[4px] border-ink shadow-[6px_8px_0_rgba(20,20,20,0.6)]"
            animate={{ rotate: side === "m" ? -10 : -7 }}
            transition={{ duration: 0.7, ease }}
          >
            <MediaFrame static minimal item={{ type: "video", alt: "", ratio: "9/16", tone: "ink", label: "Reel" }} />
          </motion.div>
          <span className="absolute -bottom-7 -right-3 rotate-[-3deg] whitespace-nowrap bg-blush px-3 py-1 font-serif text-sm italic text-ink shadow-brut-sm lg:text-base">
            brief → insight → idea
          </span>
        </motion.div>

        <div className="relative z-[3] px-5 pb-14 pt-14 sm:px-8 lg:mt-auto lg:px-10 lg:pb-12 lg:pt-0">
          <p className="mb-4 flex items-center gap-3 font-sans text-[0.72rem] font-medium uppercase tracking-[0.22em] text-sun">
            <span className="font-serif text-base normal-case italic tracking-normal">Act I</span>
            Marketing
            <span className="h-px w-10 bg-sun/70" aria-hidden="true" />
          </p>
          <motion.p
            aria-hidden="true"
            className="font-display uppercase leading-[0.95] tracking-[0.01em] text-[clamp(2.9rem,12.5vw,4.6rem)] lg:text-[clamp(3.6rem,5.8vw,7rem)]"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease }}
          >
            Some stories
            <br />
            get <span className="text-sun">pitched.</span>
          </motion.p>
          <p className="mt-5 max-w-sm font-sans text-base leading-relaxed text-chalk/85">
            Strategy, campaigns, content and the words that hold them together.
          </p>
          <div className="mt-7">
            <Pill href="/marketing" tone="sun" size="lg">
              Enter Marketing
            </Pill>
          </div>
        </div>
      </div>

      {/* ---------------- THEATRE SIDE ---------------- */}
      <div
        onMouseEnter={() => setSide("t")}
        onMouseLeave={() => setSide(null)}
        style={{ flexGrow: grow("t") }}
        className="grain grain-light relative flex min-w-0 flex-col overflow-hidden bg-velvet text-cream transition-[flex-grow] duration-700 ease-[cubic-bezier(.2,.8,.2,1)] lg:basis-0"
      >
        <div className="absolute inset-x-0 top-0 z-[4]" aria-hidden="true">
          <div className="valance" />
        </div>
        <div className="velvet-folds absolute bottom-0 right-0 top-0 z-[3] w-[7%] min-w-[22px] shadow-[-12px_0_30px_rgba(0,0,0,0.5)]" aria-hidden="true" />
        <motion.div
          aria-hidden="true"
          className="absolute inset-0 z-[1] animate-flicker motion-reduce:animate-none"
          style={{
            background:
              "radial-gradient(ellipse 45% 55% at 55% 30%, rgba(255,226,170,0.24), transparent 70%), radial-gradient(ellipse at center, transparent 30%, rgba(10,3,4,0.65))",
          }}
          animate={{ opacity: side === "t" ? 1 : 0.85 }}
        />
        <div className="stage-boards absolute inset-x-0 bottom-0 z-[1] h-24 lg:h-[15%]" aria-hidden="true" />

        {/* poster + ticket */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none relative z-[2] mx-auto mt-24 w-[38%] max-w-[180px] lg:absolute lg:right-[17%] lg:top-[15%] lg:m-0 lg:w-[min(10.5vw,170px)]"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0, rotate: side === "t" ? -1 : -4 }}
          transition={{ duration: 0.9, delay: 0.35, ease }}
        >
          <div className="border-[5px] border-cream shadow-[0_24px_40px_-10px_rgba(0,0,0,0.8)]">
            <MediaFrame static minimal item={{ type: "image", alt: "", ratio: "2/3", tone: "gold", label: "Tonight's poster" }} />
          </div>
          <div className="absolute -bottom-5 -left-10 flex rotate-[-7deg] items-center whitespace-nowrap bg-cream font-sans text-[0.6rem] uppercase tracking-[0.18em] text-velvet shadow-lg">
            <span className="border-r border-dashed border-velvet/50 px-2.5 py-1.5 font-serif text-sm normal-case italic tracking-normal">Admit one</span>
            <span className="px-2.5 py-1.5">Row C · 12</span>
          </div>
        </motion.div>

        <div className="relative z-[5] px-5 pb-32 pt-14 sm:px-8 lg:mt-auto lg:pb-[calc(15%+1.5rem)] lg:pl-12 lg:pr-[10%] lg:pt-0">
          <p className="mb-4 flex items-center gap-3 font-sans text-[0.72rem] font-medium uppercase tracking-[0.22em] text-gold">
            <span className="font-serif text-base normal-case italic tracking-normal">Act II</span>
            Theatre
            <span className="h-px w-10 bg-gold/70" aria-hidden="true" />
          </p>
          <motion.p
            aria-hidden="true"
            className="font-serif italic leading-[0.98] text-[clamp(3rem,13.5vw,4.9rem)] lg:text-[clamp(3.8rem,6vw,7.2rem)]"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.12, ease }}
          >
            Others get
            <br />
            <span className="text-gold">performed.</span>
          </motion.p>
          <p className="mt-5 max-w-sm font-sans text-base leading-relaxed text-cream/85">
            Roles, rehearsal rooms, and the nights the lights went down.
          </p>
          <div className="mt-7">
            <Pill href="/theatre" tone="gold" size="lg">
              Enter Theatre
            </Pill>
          </div>
        </div>
      </div>

      {/* hint */}
      <div
        className={cn("pointer-events-none absolute left-1/2 top-[13%] z-20 hidden -translate-x-1/2 items-center gap-1 text-chalk xl:flex", side && "opacity-0")}
        style={{ transition: "opacity .4s" }}
        aria-hidden="true"
      >
        <ScribbleArrow className="h-8 w-14 text-sun" flip />
        <span className="font-serif text-lg italic">pick a side</span>
        <Sparkle className="h-4 w-4 text-gold" />
      </div>
    </section>
  );
}
