"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { home } from "@/content/site";
import { Pill } from "../ui/Pill";
import { Stamp } from "../ui/Stamp";
import { MediaFrame } from "../media/MediaFrame";
import { ScribbleArrow, Sparkle } from "../ui/Scribble";
import { cn } from "@/lib/cn";

type Side = "m" | "t" | null;

const ease = [0.2, 0.8, 0.2, 1] as const;

/**
 * Two worlds on one canvas. Hovering a side gives it more room,
 * and the ticket stamp rides the seam between them.
 */
export function HomeHero() {
  const [side, setSide] = useState<Side>(null);
  const grow = (s: Exclude<Side, null>) => (side === null ? 1 : side === s ? 1.45 : 0.75);

  return (
    <section aria-label="Introduction" className="relative flex min-h-[100svh] flex-col md:h-[100svh] md:min-h-[700px] md:flex-row">
      <h1 className="sr-only">
        {home.headline.left} {home.headline.right}
      </h1>

      {/* ---------------- MARKETING SIDE ---------------- */}
      <div
        onMouseEnter={() => setSide("m")}
        onMouseLeave={() => setSide(null)}
        style={{ flexGrow: grow("m") }}
        className="grain grain-light relative z-10 flex min-h-[86svh] basis-0 flex-col overflow-visible bg-volt text-chalk transition-[flex-grow] duration-700 ease-[cubic-bezier(.2,.8,.2,1)] md:min-h-0"
      >
        <div className="halftone-light absolute inset-0 opacity-40" aria-hidden="true" />

        {/* Collage */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute right-[9%] top-[13%] z-[2] w-[38vw] sm:w-[30vw] md:right-[7%] md:top-[13%] md:w-[min(16vw,230px)]"
          initial={{ opacity: 0, y: 30, rotate: 0 }}
          animate={{ opacity: 1, y: 0, rotate: side === "m" ? 6 : 3 }}
          transition={{ duration: 0.9, delay: 0.25, ease }}
        >
          <span className="tape -top-3 left-6 rotate-[-8deg]" />
          <div className="border-[6px] border-chalk shadow-[8px_10px_0_rgba(20,20,20,0.85)]">
            <MediaFrame static item={{ type: "image", alt: "", ratio: "4/5", tone: "lime", label: "Campaign poster" }} />
          </div>
          <motion.div
            className="absolute -left-[46%] top-[46%] w-[52%] border-[5px] border-ink shadow-[6px_8px_0_rgba(20,20,20,0.6)]"
            animate={{ rotate: side === "m" ? -11 : -7, x: side === "m" ? -14 : 0 }}
            transition={{ duration: 0.7, ease }}
          >
            <MediaFrame static minimal item={{ type: "video", alt: "", ratio: "9/16", tone: "ink", label: "Reel", duration: "0:15" }} />
          </motion.div>
          <span className="absolute -bottom-9 -right-4 whitespace-nowrap rotate-[-3deg] bg-blush px-3 py-1 font-serif text-base italic text-ink shadow-brut-sm md:-right-6 md:text-lg">
            brief → insight → idea
          </span>
        </motion.div>

        <div className="relative z-[3] mt-auto px-5 pb-24 pt-28 md:px-10 md:pb-12">
          <p className="mb-5 flex items-center gap-3 font-sans text-[0.72rem] font-medium uppercase tracking-[0.22em] text-lime">
            <span className="font-serif text-base normal-case italic tracking-normal">Act I</span>
            Marketing
            <span className="h-px w-10 bg-lime/70" aria-hidden="true" />
          </p>
          <motion.p
            aria-hidden="true"
            className="font-display uppercase leading-[0.84] text-[clamp(3.2rem,7.6vw,8.6rem)]"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease }}
          >
            Some stories
            <br />
            get <span className="relative inline-block text-lime">pitched.</span>
          </motion.p>
          <p className="mt-5 max-w-sm font-sans text-[0.95rem] leading-snug text-chalk/85">
            Strategy, campaigns, content and the words that hold them together.
          </p>
          <div className="mt-6">
            <Pill href="/marketing" tone="lime" size="lg">
              Enter Marketing
            </Pill>
          </div>
        </div>

        {/* Seam stamp */}
        <div className="absolute bottom-0 left-1/2 z-30 -translate-x-1/2 translate-y-1/2 md:bottom-auto md:left-auto md:right-0 md:top-1/2 md:-translate-y-1/2 md:translate-x-1/2">
          <Stamp
            text={home.stamp.repeat(2)}
            className="relative h-28 w-28 bg-ink text-chalk shadow-[0_0_0_6px_rgba(214,255,59,1)] md:h-36 md:w-36"
            textClassName="text-[13px]"
            center={<span className="font-serif text-5xl italic text-lime md:text-6xl">&amp;</span>}
          />
        </div>
      </div>

      {/* ---------------- THEATRE SIDE ---------------- */}
      <div
        onMouseEnter={() => setSide("t")}
        onMouseLeave={() => setSide(null)}
        style={{ flexGrow: grow("t") }}
        className="grain grain-light relative flex min-h-[86svh] basis-0 flex-col overflow-hidden bg-velvet text-cream transition-[flex-grow] duration-700 ease-[cubic-bezier(.2,.8,.2,1)] md:min-h-0"
      >
        {/* valance + side drape */}
        <div className="absolute inset-x-0 top-0 z-[4]" aria-hidden="true">
          <div className="valance" />
        </div>
        <div className="velvet-folds absolute bottom-0 right-0 top-0 z-[3] w-[9%] min-w-[34px] shadow-[-12px_0_30px_rgba(0,0,0,0.5)]" aria-hidden="true" />
        {/* spotlight */}
        <motion.div
          aria-hidden="true"
          className="absolute inset-0 z-[1] animate-flicker motion-reduce:animate-none"
          style={{
            background:
              "radial-gradient(ellipse 38% 62% at 62% 34%, rgba(255,226,170,0.26), transparent 70%), radial-gradient(ellipse at center, transparent 30%, rgba(10,3,4,0.65))",
          }}
          animate={{ opacity: side === "t" ? 1 : 0.85 }}
        />
        {/* stage floor */}
        <div className="stage-boards absolute inset-x-0 bottom-0 z-[1] h-[16%]" aria-hidden="true" />

        {/* poster + ticket */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute right-[18%] top-[13%] z-[2] w-[30vw] sm:w-[24vw] md:right-[16%] md:top-[14%] md:w-[min(12vw,180px)]"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0, rotate: side === "t" ? -1 : -4 }}
          transition={{ duration: 0.9, delay: 0.35, ease }}
        >
          <div className="border-[5px] border-cream shadow-[0_24px_40px_-10px_rgba(0,0,0,0.8)]">
            <MediaFrame static minimal item={{ type: "image", alt: "", ratio: "2/3", tone: "gold", label: "Tonight's poster" }} />
          </div>
          <div className="absolute -bottom-6 -left-12 flex rotate-[-7deg] items-center whitespace-nowrap bg-cream font-sans text-[0.6rem] uppercase tracking-[0.18em] text-velvet shadow-lg">
            <span className="border-r border-dashed border-velvet/50 px-2.5 py-1.5 font-serif text-sm normal-case italic tracking-normal">Admit one</span>
            <span className="px-2.5 py-1.5">Row C · 12</span>
          </div>
        </motion.div>

        <div className="relative z-[5] mt-auto px-5 pb-[calc(16%+1.5rem)] pt-36 md:pb-[calc(16%+1rem)] md:pl-[5.5rem] md:pr-[12%] lg:pl-28">
          <p className="mb-4 flex items-center gap-3 font-sans text-[0.72rem] font-medium uppercase tracking-[0.22em] text-gold">
            <span className="font-serif text-base normal-case italic tracking-normal">Act II</span>
            Theatre
            <span className="h-px w-10 bg-gold/70" aria-hidden="true" />
          </p>
          <motion.p
            aria-hidden="true"
            className="font-serif italic leading-[0.86] text-[clamp(3.4rem,7.4vw,8.4rem)]"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.12, ease }}
          >
            Others get
            <br />
            <span className="text-gold">performed.</span>
          </motion.p>
          <p className="mt-5 max-w-sm font-sans text-[0.95rem] leading-snug text-cream/85">
            Roles, rehearsal rooms, and the nights the lights went down.
          </p>
          <div className="mt-6">
            <Pill href="/theatre" tone="gold" size="lg">
              Enter Theatre
            </Pill>
          </div>
        </div>
      </div>

      {/* hint */}
      <div className={cn("pointer-events-none absolute left-1/2 top-[13%] z-20 hidden -translate-x-1/2 items-center gap-1 text-chalk lg:flex", side && "opacity-0")} style={{ transition: "opacity .4s" }} aria-hidden="true">
        <ScribbleArrow className="h-8 w-14 -scale-y-100 text-lime" flip />
        <span className="font-serif text-lg italic">pick a side</span>
        <Sparkle className="h-4 w-4 text-gold" />
      </div>
    </section>
  );
}
