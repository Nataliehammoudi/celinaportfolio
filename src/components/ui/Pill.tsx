import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type PillTone =
  | "ink"
  | "lime"
  | "volt"
  | "chalk"
  | "blush"
  | "gold"
  | "cream"
  | "curtain"
  | "line-ink"
  | "line-chalk"
  | "line-gold"
  | "line-cream";

type Arrow = "right" | "left" | "down" | "out" | "none";

const tones: Record<PillTone, { base: string; fill: string; hoverText: string }> = {
  ink: { base: "bg-ink text-chalk border-ink", fill: "bg-lime", hoverText: "group-hover:text-ink" },
  lime: { base: "bg-lime text-ink border-ink", fill: "bg-ink", hoverText: "group-hover:text-lime" },
  volt: { base: "bg-volt text-chalk border-volt", fill: "bg-lime", hoverText: "group-hover:text-ink" },
  chalk: { base: "bg-chalk text-ink border-ink", fill: "bg-volt", hoverText: "group-hover:text-chalk" },
  blush: { base: "bg-blush text-ink border-ink", fill: "bg-ink", hoverText: "group-hover:text-blush" },
  gold: { base: "bg-gold text-pit border-gold", fill: "bg-cream", hoverText: "group-hover:text-pit" },
  cream: { base: "bg-cream text-pit border-cream", fill: "bg-gold", hoverText: "group-hover:text-pit" },
  curtain: { base: "bg-curtain text-cream border-curtain", fill: "bg-cream", hoverText: "group-hover:text-velvet" },
  "line-ink": { base: "bg-transparent text-ink border-ink", fill: "bg-ink", hoverText: "group-hover:text-chalk" },
  "line-chalk": { base: "bg-transparent text-chalk border-chalk/70", fill: "bg-chalk", hoverText: "group-hover:text-ink" },
  "line-gold": { base: "bg-transparent text-gold border-gold/70", fill: "bg-gold", hoverText: "group-hover:text-pit" },
  "line-cream": { base: "bg-transparent text-cream border-cream/60", fill: "bg-cream", hoverText: "group-hover:text-velvet" },
};

export function ArrowIcon({ dir = "right", className }: { dir?: Arrow; className?: string }) {
  if (dir === "none") return null;
  const rotate = { right: 0, down: 90, left: 180, out: -45 }[dir];
  return (
    <svg
      viewBox="0 0 20 20"
      aria-hidden="true"
      className={cn("h-[1em] w-[1em] shrink-0", className)}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      <path d="M3 10h13M11 4.5 16.5 10 11 15.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" />
    </svg>
  );
}

interface PillProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  tone?: PillTone;
  arrow?: Arrow;
  size?: "sm" | "md" | "lg";
  className?: string;
  disabled?: boolean;
  ariaLabel?: string;
  /** Opens external links in a new tab */
  external?: boolean;
}

/**
 * The pill is the main interactive shape of the site.
 * On hover, a fill rises from below and the arrow nudges forward.
 */
export function Pill({
  children,
  href,
  onClick,
  type = "button",
  tone = "ink",
  arrow = "right",
  size = "md",
  className,
  disabled,
  ariaLabel,
  external,
}: PillProps) {
  const t = tones[tone];
  const sizes = {
    sm: "h-9 px-4 text-[0.78rem] gap-2",
    md: "h-11 px-5 text-sm gap-2.5",
    lg: "h-14 px-7 text-base gap-3",
  }[size];

  const nudge =
    arrow === "left"
      ? "group-hover:-translate-x-1"
      : arrow === "down"
        ? "group-hover:translate-y-0.5"
        : arrow === "out"
          ? "group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          : "group-hover:translate-x-1";

  const inner = (
    <>
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-0 translate-y-[101%] rounded-full transition-transform duration-300 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:translate-y-0 group-focus-visible:translate-y-0",
          t.fill,
        )}
      />
      {arrow === "left" && <ArrowIcon dir="left" className={cn("relative transition-transform duration-300", nudge)} />}
      <span className={cn("relative whitespace-nowrap transition-colors duration-300", t.hoverText)}>{children}</span>
      {arrow !== "left" && arrow !== "none" && (
        <ArrowIcon dir={arrow} className={cn("relative transition-all duration-300", nudge, t.hoverText)} />
      )}
    </>
  );

  const classes = cn(
    "group relative inline-flex items-center justify-center overflow-hidden rounded-full border font-sans font-medium uppercase tracking-[0.08em] transition-[transform,colors] duration-300 active:scale-[0.97]",
    t.base,
    sizes,
    disabled && "pointer-events-none opacity-50",
    className,
  );

  if (href) {
    const isExternal = external || /^(https?:|mailto:|tel:)/.test(href);
    if (isExternal) {
      return (
        <a
          href={href}
          className={classes}
          aria-label={ariaLabel}
          {...(external || href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {inner}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} aria-label={ariaLabel}>
        {inner}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes} disabled={disabled} aria-label={ariaLabel}>
      {inner}
    </button>
  );
}
