import { cn } from "@/lib/cn";

/** Small tilted label, used like a sticker slapped on a layout. */
export function Sticker({ children, className, rotate = -6 }: { children: React.ReactNode; className?: string; rotate?: number }) {
  return (
    <span
      className={cn(
        "inline-flex select-none items-center gap-1.5 border border-ink px-3 py-1.5 font-sans text-[0.7rem] font-bold uppercase tracking-[0.14em] shadow-brut-sm",
        className,
      )}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      {children}
    </span>
  );
}
