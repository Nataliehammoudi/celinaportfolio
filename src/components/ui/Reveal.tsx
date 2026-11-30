"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

interface RevealProps extends Omit<HTMLMotionProps<"div">, "children"> {
  children: ReactNode;
  delay?: number;
  y?: number;
  as?: "div" | "li" | "section" | "article";
}

/** Fades and lifts content into view once. Reduced motion is handled globally by MotionConfig. */
export function Reveal({ children, delay = 0, y = 28, as = "div", ...rest }: RevealProps) {
  const Comp = motion[as] as typeof motion.div;
  return (
    <Comp
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.75, delay, ease: [0.2, 0.8, 0.2, 1] }}
      {...rest}
    >
      {children}
    </Comp>
  );
}

/** Reveals an image by wiping a cover panel away. */
export function WipeReveal({ children, className, color = "bg-ink", delay = 0 }: { children: ReactNode; className?: string; color?: string; delay?: number }) {
  return (
    <div className={`relative overflow-hidden ${className ?? ""}`}>
      {children}
      <motion.span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-10 origin-top ${color}`}
        initial={{ scaleY: 1 }}
        whileInView={{ scaleY: 0 }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration: 0.9, delay, ease: [0.7, 0, 0.2, 1] }}
      />
    </div>
  );
}
