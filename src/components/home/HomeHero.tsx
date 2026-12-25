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
    <section aria-label="Introduction" className="relative flex h-[100svh] min-h-[620px] flex-col lg:min-h-[600px] lg:flex-row">
      <h1 className="sr-only">
        {home.headline.left} {home.headline.right}
      </h1>

      {/* ---------------- MARKETING SIDE ---------------- */}
      <div
        onMouseEnter={() => setSide("m")}
        onMouseLeave={() => setSide(null)}
        style={{ flexGrow: grow("m") }}
        className="grain grain-light relative flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden bg-volt text-chalk transition-[flex-grow] duration-700 ease-[cubic-bezier(.2,.8,.2,1)] lg:basis-0"
      >
        <div className="halftone-light absolute inset-0 opacity-40" aria-hidden="true" />

        {/* Collage */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute right-4 top-[5.4rem] z-[2] w-[230px] origin-top-right sm:right-8 lg:right-[9%] lg:top-[6.5rem] lg:w-[min(17vw,250px)]"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0, rotate: side === "m" ? 5 : 3 }}
          transition={{ duration: 0.9, delay: 0.25, ease }}
        >
          <div className="relative origin-top-right scale-[0.58] sm:scale-75 lg:scale-100 [@media(min-width:1024px)_and_(max-height:860px)]:scale-[0.82] [@media(min-width:1024px)_and_(max-height:760px)]:scale-[0.68]">
          <span className="tape -top-3 left-6 rotate-[-8deg]" />
          {/* A brief card: typographic, no photo needed */}
          <div className="paper-lines bg-chalk p-4 text-ink shadow-[8px_10px_0_rgba(20,20,20,0.85)] md:p-5">
            <p className="flex items-baseline justify-between border-b-2 border-ink pb-2 font-display text-lg uppercase leading-none md:text-xl">
              Brief <span className="font-sans text-[0.6rem] tracking-[0.2em]">No. 01</span>
            </p>
            <ol className="mt-3 space-y-2 font-sans text-[0.72rem] leading-snug md:text-xs">
              {[
                ["Audience", "who it is for"],
                ["Insight", "what they care about"],
                ["Idea", "one clear thought"],
                ["Result", "what changes"],
              ].map(([k, v], i) => (
                <li key={k} className="grid grid-cols-[1.2rem_1fr] gap-1">
                  <span className="tabular-nums text-ink/50">0{i + 1}</span>
                  <span>
                    <span className="font-bold uppercase tracking-[0.08em]">{k}</span>
                    <span className="block font-serif text-sm italic text-ink/70 md:text-base">{v}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          </div>
        </motion.div>

        <div className="relative z-[3] mt-auto px-5 pb-6 sm:px-8 sm:pb-10 lg:px-10 lg:pb-12">
          <p className="mb-3 flex items-center gap-3 font-sans text-[0.68rem] font-medium uppercase tracking-[0.22em] text-sun lg:mb-4 lg:text-[0.72rem]">
            <span className="font-serif text-base normal-case italic tracking-normal">Act I</span>
            Marketing
            <span className="h-px w-10 bg-sun/70" aria-hidden="true" />
          </p>
          <motion.p
            aria-hidden="true"
            className="font-display uppercase leading-[0.95] tracking-[0.01em] text-[clamp(2.5rem,11vw,4.6rem)] lg:text-[clamp(3.2rem,min(5.8vw,10vh),7rem)]"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease }}
          >
            Ideas with
            <br />
            an <span className="text-sun">audience.</span>
          </motion.p>
          <p className="mt-5 hidden max-w-sm font-sans text-base leading-relaxed text-chalk/85 sm:block">
            Strategy, content and podcast production, shaped around the people they are meant for.
          </p>
          <div className="mt-4 lg:mt-7">
            <Pill href="/marketing" tone="sun" size="md" className="lg:h-14 lg:gap-3 lg:px-7 lg:text-base">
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
        className="grain grain-light relative flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden bg-velvet text-cream transition-[flex-grow] duration-700 ease-[cubic-bezier(.2,.8,.2,1)] lg:basis-0"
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
        <div className="stage-boards absolute inset-x-0 bottom-0 z-[1] h-10 sm:h-16 lg:h-[15%]" aria-hidden="true" />

        {/* poster + ticket */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute right-[calc(7%+1.25rem)] top-[3.6rem] z-[2] w-[38%] max-w-[190px] sm:max-w-[240px] lg:right-[14%] lg:top-[6.5rem] lg:w-[min(17vw,32vh,260px)] lg:max-w-none"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease }}
        >
          <div className={cn("border-[6px] border-b-[10px] border-cream bg-cream shadow-[0_24px_40px_-10px_rgba(0,0,0,0.8)] transition-transform duration-700", side === "t" ? "rotate-0" : "-rotate-2")}>
            <MediaFrame static minimal item={{ type: "image", src: "/images/theatre/mond-trailer-poster.jpg", alt: "", ratio: "4/3" }} sizes="(min-width: 1024px) 260px, 300px" />
            <p className="px-1 pt-2 font-serif text-[0.95rem] italic leading-none text-velvet">Moon (Mond), 2024</p>
          </div>
          <div className="absolute -bottom-9 -left-5 flex origin-left rotate-[-3deg] scale-[0.8] lg:-bottom-11 lg:-left-6 lg:scale-100 items-center whitespace-nowrap bg-cream font-sans text-[0.6rem] uppercase tracking-[0.18em] text-velvet shadow-lg">
            <span className="border-r border-dashed border-velvet/50 px-2.5 py-1.5 font-serif text-sm normal-case italic tracking-normal">Admit one</span>
            <span className="px-2.5 py-1.5">as Fatima</span>
          </div>
        </motion.div>

        <div className="relative z-[5] mt-auto px-5 pb-14 sm:px-8 sm:pb-24 lg:pb-[calc(15vh+1.5rem)] lg:pl-12 lg:pr-[10%]">
          <p className="mb-3 flex items-center gap-3 font-sans text-[0.68rem] font-medium uppercase tracking-[0.22em] text-gold lg:mb-4 lg:text-[0.72rem]">
            <span className="font-serif text-base normal-case italic tracking-normal">Act II</span>
            Theatre
            <span className="h-px w-10 bg-gold/70" aria-hidden="true" />
          </p>
          <motion.p
            aria-hidden="true"
            className="font-serif italic leading-[0.98] text-[clamp(2.7rem,12vw,4.9rem)] lg:text-[clamp(3.4rem,min(6vw,10.5vh),7.2rem)]"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.12, ease }}
          >
            Stories,
            <br />
            <span className="text-gold">told live.</span>
          </motion.p>
          <p className="mt-5 hidden max-w-sm font-sans text-base leading-relaxed text-cream/85 sm:block">
            Acting, assistant directing and stage management, on stage and on screen.
          </p>
          <div className="mt-4 lg:mt-7">
            <Pill href="/theatre" tone="gold" size="md" className="lg:h-14 lg:gap-3 lg:px-7 lg:text-base">
              Enter Theatre
            </Pill>
          </div>
        </div>
      </div>

      {/* hint */}
      <div
        className={cn("pointer-events-none absolute left-1/2 top-[13%] z-20 hidden -translate-x-1/2 items-center gap-1 text-chalk", side && "opacity-0")}
        style={{ transition: "opacity .4s" }}
        aria-hidden="true"
      >
        <ScribbleArrow className="h-8 w-14 text-sun" flip />
        <span className="font-serif text-lg italic">two ways in</span>
        <Sparkle className="h-4 w-4 text-gold" />
      </div>
    </section>
  );
}
