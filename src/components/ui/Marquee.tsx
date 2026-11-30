import { cn } from "@/lib/cn";

/** Infinite ticker. Content is duplicated once so the loop is seamless. */
export function Marquee({ items, className, separator = "✱", itemClassName }: { items: string[]; className?: string; separator?: string; itemClassName?: (i: number) => string }) {
  const row = (hidden: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((item, i) => (
        <span key={`${item}-${i}`} className="flex items-center">
          <span className={cn("px-5", itemClassName?.(i))}>{item}</span>
          <span aria-hidden="true" className="opacity-60">{separator}</span>
        </span>
      ))}
    </div>
  );
  return (
    <div className={cn("flex overflow-hidden whitespace-nowrap", className)}>
      <div className="flex animate-marquee motion-reduce:animate-none">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
