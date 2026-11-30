import { cn } from "@/lib/cn";

/** Small editorial label: (03) Selected work */
export function SectionLabel({ index, children, className }: { index?: string; children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("flex items-center gap-3 font-sans text-[0.72rem] font-medium uppercase tracking-[0.2em]", className)}>
      {index && <span className="font-serif text-base normal-case italic tracking-normal">({index})</span>}
      <span>{children}</span>
      <span aria-hidden="true" className="h-px w-10 bg-current opacity-50" />
    </p>
  );
}
