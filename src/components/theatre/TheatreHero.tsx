"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { CurtainPanels, Valance } from "./Curtain";
import { Pill } from "../ui/Pill";
import { Sparkle } from "../ui/Scribble";

/** Opening scene: the curtain parts once on load. "Encore" closes and reopens it. */
export function TheatreHero() {
  const [open, setOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const t = setTimeout(() => setOpen(true), 250);
    return () => {
      clearTimeout(t);
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const encore = () => {
    setOpen(false);
    timer.current = setTimeout(() => setOpen(true), 1300);
  };

  return (
    <section className="grain grain-light relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-velvet text-cream" aria-labelledby="theatre-title">
      {/* back wall + spotlight */}
      <div
        className="absolute inset-0 animate-flicker motion-reduce:animate-none"
        style={{
          background:
            "radial-gradient(ellipse 34% 48% at 50% 42%, rgba(255,226,170,0.28), transparent 72%), radial-gradient(ellipse at 50% 40%, transparent 35%, rgba(12,4,5,0.85))",
        }}
        aria-hidden="true"
      />
      {/* light beam */}
      <div
        className="absolute left-1/2 top-0 h-[70%] w-[46%] -translate-x-1/2 opacity-40"
        style={{ background: "linear-gradient(180deg, rgba(255,232,190,0.35), transparent)", clipPath: "polygon(44% 0, 56% 0, 100% 100%, 0 100%)" }}
        aria-hidden="true"
      />
      {/* floor */}
      <div className="stage-boards absolute inset-x-0 bottom-0 h-[18%]" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-[18%] h-[3px] bg-gold/50" aria-hidden="true" />

      {/* side drapes that stay */}
      <div className="velvet-folds absolute inset-y-0 left-0 z-10 w-[7%] min-w-[26px]" aria-hidden="true" />
      <div className="velvet-folds absolute inset-y-0 right-0 z-10 w-[7%] min-w-[26px]" aria-hidden="true" />

      <CurtainPanels open={open} delay={0.15} className="curtain-js" />
      <noscript>
        <style>{`.curtain-js{display:none}`}</style>
      </noscript>
      <Valance />

      {/* Content */}
      <div className="relative z-[5] mx-auto max-w-5xl px-10 pb-[22svh] pt-32 text-center">
        <motion.p
          className="font-sans text-[0.72rem] font-medium uppercase tracking-[0.3em] text-gold"
          initial={{ opacity: 0 }}
          animate={{ opacity: open ? 1 : 0 }}
          transition={{ duration: 0.8, delay: open ? 0.9 : 0 }}
        >
          The theatre work of {site.name}
        </motion.p>
        <h1 id="theatre-title" className="mt-5 font-serif italic leading-[0.96] text-[clamp(4.2rem,13vw,13rem)]">
          Places,
          <br />
          <span className="text-gold">please.</span>
        </h1>
        <p className="mx-auto mt-8 max-w-lg font-sans text-base leading-relaxed text-cream/85 md:text-lg">
          A record of the productions I have been part of, as an actor, assistant director and stage manager, and my first role on film.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Pill href="#programme" tone="gold" arrow="down" size="lg">
            View the productions
          </Pill>
          <Pill href="/contact" tone="line-cream" size="lg">
            Get in touch
          </Pill>
        </div>
      </div>

      <button
        onClick={encore}
        className="absolute bottom-6 right-[9%] z-40 flex items-center gap-2 rounded-full border border-gold/60 bg-pit/60 px-4 py-2 font-sans text-[0.7rem] uppercase tracking-[0.2em] text-gold backdrop-blur transition-colors hover:bg-gold hover:text-pit"
        aria-label="Encore: close and reopen the curtain"
      >
        <Sparkle className="h-3 w-3" /> Encore
      </button>
    </section>
  );
}
