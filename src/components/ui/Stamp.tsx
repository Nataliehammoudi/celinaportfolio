import { cn } from "@/lib/cn";

/** Circular rotating text badge, like a rubber stamp or ticket seal. */
export function Stamp({ text, className, center, textClassName }: { text: string; className?: string; center?: React.ReactNode; textClassName?: string }) {
  const id = `stamp-${text.replace(/[^a-z]/gi, "").slice(0, 12)}`;
  return (
    <div className={cn("grid place-items-center rounded-full", className)}>
      <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full animate-spin-slow motion-reduce:animate-none" aria-hidden="true">
        <defs>
          <path id={id} d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text className={cn("fill-current font-sans text-[15px] font-medium uppercase", textClassName)} letterSpacing="3.2">
          <textPath href={`#${id}`}>{text}</textPath>
        </text>
      </svg>
      <div className="relative">{center}</div>
    </div>
  );
}
