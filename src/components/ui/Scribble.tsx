import { cn } from "@/lib/cn";

/** Hand-drawn marks used as annotations. Purely decorative. */
export function ScribbleCircle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 90" aria-hidden="true" className={cn("pointer-events-none", className)} fill="none">
      <path
        d="M118 8C64 4 10 18 8 44c-2 30 70 40 120 37 46-3 86-16 84-40-2-22-52-33-104-31-30 1-58 7-74 15"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ScribbleArrow({ className, flip }: { className?: string; flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 120 70"
      aria-hidden="true"
      className={cn("pointer-events-none", className)}
      style={flip ? { transform: "scaleX(-1)" } : undefined}
      fill="none"
    >
      <path d="M6 12c18 34 50 48 96 42" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M88 42l15 12-17 9" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ScribbleUnderline({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 20" aria-hidden="true" preserveAspectRatio="none" className={cn("pointer-events-none", className)} fill="none">
      <path d="M4 13c60-8 140-10 220-6 24 1 48 3 72 6" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}

export function Asterisk({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className={cn("pointer-events-none", className)}>
      <g stroke="currentColor" strokeWidth="5" strokeLinecap="round">
        <path d="M20 4v32M6 12l28 16M6 28l28-16" />
      </g>
    </svg>
  );
}

export function Sparkle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className={cn("pointer-events-none", className)}>
      <path d="M20 2c1.5 10 8 16.5 18 18-10 1.5-16.5 8-18 18-1.5-10-8-16.5-18-18 10-1.5 16.5-8 18-18Z" fill="currentColor" />
    </svg>
  );
}
