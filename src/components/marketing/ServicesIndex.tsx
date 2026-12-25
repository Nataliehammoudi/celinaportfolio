"use client";

import { useState } from "react";
import { services } from "@/content/marketing";
import { SectionLabel } from "../ui/SectionLabel";
import { cn } from "@/lib/cn";

/**
 * Services as a typographic index. On desktop a row opens on hover or focus;
 * on mobile every description is visible.
 */
export function ServicesIndex() {
  const [active, setActive] = useState<number | null>(0);

  return (
    <section id="services" className="grain grain-light relative scroll-mt-24 bg-ink px-5 py-24 text-chalk md:px-10 md:py-32" aria-labelledby="services-title">
      <div className="relative z-[2] mx-auto max-w-[1600px]">
        <div className="mb-14 grid gap-8 md:grid-cols-12">
          <div className="md:col-span-6">
            <SectionLabel index="01" className="mb-6 text-sun">What I do</SectionLabel>
            <h2 id="services-title" className="font-display text-huge uppercase">
              Seven ways in.
            </h2>
          </div>
          <p className="max-w-md font-sans leading-relaxed text-chalk/70 md:col-span-5 md:col-start-8 md:self-end">
            Most projects use three or four of these. Some need all seven. Pick the ones you need or let me tell you which ones I think you need.
          </p>
        </div>

        <ul className="border-t border-chalk/25" onMouseLeave={() => setActive(null)}>
          {services.map((s, i) => {
            const open = active === i;
            return (
              <li
                key={s.number}
                tabIndex={0}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={cn(
                  "group relative border-b border-chalk/25 outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-sun",
                  open && "md:bg-sun md:text-ink",
                )}
              >
                <div className="grid grid-cols-[auto_1fr] items-baseline gap-x-4 px-1 py-5 md:grid-cols-12 md:px-4 md:py-6">
                  <span className="font-sans text-xs tabular-nums opacity-60 md:col-span-1">{s.number}</span>
                  <h3 className="font-display text-[clamp(2.4rem,6vw,5.6rem)] uppercase leading-[0.96] md:col-span-6">
                    {s.title}
                  </h3>
                  <p className="col-span-2 mt-1 font-serif text-xl italic opacity-80 md:col-span-4 md:mt-0 md:text-2xl">{s.short}</p>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "hidden h-10 w-10 place-self-end rounded-full border transition-transform duration-300 md:col-span-1 md:grid md:place-items-center",
                      open ? "rotate-45 border-ink" : "border-chalk/40",
                    )}
                  >
                    +
                  </span>
                </div>
                <div className={cn("grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.2,.8,.2,1)]", open ? "grid-rows-[1fr]" : "grid-rows-[1fr] md:grid-rows-[0fr]")}>
                  <div className="overflow-hidden">
                    <div className="grid gap-4 px-1 pb-6 md:grid-cols-12 md:px-4 md:pb-8">
                      <p className="max-w-xl font-sans text-base leading-relaxed opacity-85 md:col-span-6 md:col-start-2">{s.description}</p>
                      <ul className="flex flex-wrap gap-2 md:col-span-4 md:col-start-8">
                        {s.deliverables.map((d) => (
                          <li key={d} className={cn("h-fit rounded-full border px-3 py-1 font-sans text-xs uppercase tracking-[0.12em]", open ? "border-chalk/40 md:border-ink/60" : "border-chalk/40")}>
                            {d}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
