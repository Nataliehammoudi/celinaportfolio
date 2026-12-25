"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Pill } from "../ui/Pill";
import { Valance } from "./Curtain";

/** The curtain drifts closed as you reach the end of the page, leaving a gap of light. */
export function ClosingCurtain() {
  return (
    <section className="relative flex min-h-[92svh] items-center justify-center overflow-hidden bg-pit text-cream" aria-labelledby="closing-title">
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(ellipse 30% 55% at 50% 45%, rgba(255,226,170,0.22), transparent 75%)" }}
        aria-hidden="true"
      />
      <div className="stage-boards absolute inset-x-0 bottom-0 h-[14%]" aria-hidden="true" />

      <motion.div
        className="velvet-folds absolute inset-y-0 left-0 z-10 w-1/2 shadow-[18px_0_40px_rgba(0,0,0,0.6)]"
        initial={{ x: "-88%" }}
        whileInView={{ x: "-58%" }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1.4, ease: [0.65, 0, 0.35, 1] }}
        aria-hidden="true"
      />
      <motion.div
        className="velvet-folds absolute inset-y-0 right-0 z-10 w-1/2 shadow-[-18px_0_40px_rgba(0,0,0,0.6)]"
        initial={{ x: "88%" }}
        whileInView={{ x: "58%" }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1.4, ease: [0.65, 0, 0.35, 1] }}
        aria-hidden="true"
      />
      <Valance />

      <div className="relative z-20 px-6 py-28 text-center">
        <p className="font-sans text-[0.7rem] uppercase tracking-[0.35em] text-gold">End of the programme</p>
        <h2 id="closing-title" className="mt-4 font-serif italic leading-[0.96] text-[clamp(4.5rem,14vw,12rem)]">
          Curtain.
        </h2>
        <p className="mx-auto mt-6 max-w-sm font-sans leading-relaxed text-cream/80">
          Thank you for taking the time to look through my work. If you are casting, building a production or would like to collaborate, I would love to hear from you.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Pill href="/contact" tone="gold" size="lg">
            Get in touch
          </Pill>
          <Pill href="/" tone="line-cream" arrow="left" size="lg">
            Back to home
          </Pill>
        </div>
        <Link href="/marketing" className="mt-6 inline-block font-serif text-lg italic text-cream/60 underline-offset-4 hover:text-gold hover:underline">
          or see the marketing side
        </Link>
      </div>
    </section>
  );
}
