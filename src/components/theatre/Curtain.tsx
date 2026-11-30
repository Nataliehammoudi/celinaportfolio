"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

/**
 * A pair of velvet curtain panels.
 * `open` slides them to the wings. Reduced-motion users see the final state instantly.
 */
export function CurtainPanels({
  open,
  delay = 0,
  duration = 1.5,
  openTo = 94,
  className,
}: {
  open: boolean;
  delay?: number;
  duration?: number;
  /** How far each panel travels, in percent of its own width */
  openTo?: number;
  className?: string;
}) {
  const transition = { duration, delay, ease: [0.65, 0, 0.35, 1] as const };
  return (
    <div className={cn("pointer-events-none absolute inset-0 z-20 flex overflow-hidden", className)} aria-hidden="true">
      <motion.div
        className="velvet-folds relative h-full w-1/2 shadow-[18px_0_40px_rgba(0,0,0,0.6)]"
        initial={false}
        animate={{ x: open ? `-${openTo}%` : "0%" }}
        transition={transition}
      >
        <div className="absolute inset-x-0 bottom-0 h-3 bg-[repeating-linear-gradient(90deg,#C9A45C_0_5px,#8a6c33_5px_10px)]" />
      </motion.div>
      <motion.div
        className="velvet-folds relative h-full w-1/2 shadow-[-18px_0_40px_rgba(0,0,0,0.6)]"
        initial={false}
        animate={{ x: open ? `${openTo}%` : "0%" }}
        transition={transition}
      >
        <div className="absolute inset-x-0 bottom-0 h-3 bg-[repeating-linear-gradient(90deg,#C9A45C_0_5px,#8a6c33_5px_10px)]" />
      </motion.div>
    </div>
  );
}

export function Valance({ className }: { className?: string }) {
  return (
    <div className={cn("pointer-events-none absolute inset-x-0 top-0 z-30", className)} aria-hidden="true">
      <div className="h-6 bg-[#5c0f1a]" />
      <div className="valance -mt-[18px]" />
    </div>
  );
}
