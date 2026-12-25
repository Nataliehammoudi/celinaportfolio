"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav, site, socials } from "@/content/site";
import { cn } from "@/lib/cn";
import { Pill } from "../ui/Pill";

export function Footer() {
  const path = usePathname() ?? "/";
  const theatre = path.startsWith("/theatre");
  const year = new Date().getFullYear();

  return (
    <footer className={cn("grain relative overflow-hidden pb-[env(safe-area-inset-bottom)]", theatre ? "bg-pit text-cream" : "bg-ink text-chalk")}>
      <div className="relative z-[2] mx-auto max-w-[1600px] px-5 pb-8 pt-16 md:px-10 md:pt-24">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className={cn("font-serif text-2xl italic md:text-3xl", theatre ? "text-gold" : "text-sun")}>
              Thank you for visiting.
            </p>
            <a
              href={`mailto:${site.email}`}
              className="mt-4 inline-block break-words font-display text-[clamp(1.35rem,3.4vw,3rem)] uppercase leading-none underline decoration-2 underline-offset-[10px] transition-opacity hover:opacity-70"
            >
              {site.email}
            </a>
          </div>

          <nav aria-label="Footer" className="md:col-span-3">
            <p className="mb-4 font-sans text-[0.7rem] uppercase tracking-[0.2em] opacity-60">Pages</p>
            <ul className="space-y-2 font-sans text-lg">
              <li>
                <Link href="/" className="hover:underline">Home</Link>
              </li>
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="hover:underline">{n.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            {socials.length > 0 ? (
              <>
                <p className="mb-4 font-sans text-[0.7rem] uppercase tracking-[0.2em] opacity-60">Elsewhere</p>
                <ul className="flex flex-wrap gap-2">
                  {socials.map((s) => (
                    <li key={s.label}>
                      <Pill href={s.href} external size="sm" arrow="out" tone={theatre ? "line-gold" : "line-chalk"}>
                        {s.label}
                      </Pill>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <>
                <p className="mb-4 font-sans text-[0.7rem] uppercase tracking-[0.2em] opacity-60">Say hello</p>
                <Pill href="/contact" size="sm" tone={theatre ? "line-gold" : "line-chalk"}>
                  Contact page
                </Pill>
              </>
            )}
          </div>
        </div>

        <p
          aria-hidden="true"
          className={cn(
            "mt-16 select-none whitespace-nowrap leading-[0.8] md:mt-24",
            theatre ? "font-serif text-[19vw] italic text-curtain/70" : "font-display text-[14vw] uppercase text-chalk/10 md:text-[13vw]",
          )}
        >
          {theatre ? "Fin." : site.name}
        </p>

        <div className="mt-6 flex flex-col justify-between gap-3 border-t border-white/15 pt-5 font-sans text-xs uppercase tracking-[0.14em] opacity-70 md:flex-row">
          <span>© {year} {site.name}. All work shown belongs to its owners.</span>
          <a href="#main" className="hover:underline">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
