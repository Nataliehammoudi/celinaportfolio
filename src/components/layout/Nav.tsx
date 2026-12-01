"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { nav, site, socials } from "@/content/site";
import { cn } from "@/lib/cn";

type World = "home" | "marketing" | "theatre" | "neutral";

function worldFor(path: string): World {
  if (path === "/") return "home";
  if (path.startsWith("/marketing")) return "marketing";
  if (path.startsWith("/theatre")) return "theatre";
  return "neutral";
}

const themes: Record<World, { bar: string; link: string; active: string; logo: string; status: string }> = {
  home: {
    bar: "bg-chalk/90 border-ink text-ink",
    link: "hover:bg-ink hover:text-chalk",
    active: "bg-ink text-chalk",
    logo: "bg-ink text-sun",
    status: "bg-sun",
  },
  marketing: {
    bar: "bg-chalk/90 border-ink text-ink",
    link: "hover:bg-sun",
    active: "bg-volt text-chalk",
    logo: "bg-volt text-sun",
    status: "bg-sun",
  },
  theatre: {
    bar: "bg-pit/75 border-gold/50 text-cream",
    link: "hover:bg-cream hover:text-velvet",
    active: "bg-gold text-pit",
    logo: "bg-curtain text-cream",
    status: "bg-gold",
  },
  neutral: {
    bar: "bg-paper/90 border-ink text-ink",
    link: "hover:bg-sun",
    active: "bg-ink text-paper",
    logo: "bg-ink text-paper",
    status: "bg-sun",
  },
};

/** Two half-circles: blue for marketing, curtain red for theatre. */
function Monogram() {
  return (
    <span className="relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full ring-1 ring-black/10 transition-transform duration-500 group-hover:rotate-[-8deg]" aria-hidden="true">
      <span className="grid w-1/2 place-items-center bg-volt pl-1 font-display text-[1.05rem] leading-none text-sun">{site.initials[0]}</span>
      <span className="grid w-1/2 place-items-center bg-curtain pr-1 font-serif text-[1.25rem] italic leading-none text-cream">{site.initials[1]}</span>
    </span>
  );
}

export function Nav() {
  const path = usePathname() ?? "/";
  const world = worldFor(path);
  const t = themes[world];
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => setMenuOpen(false), [path]);
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <a
        href="#main"
        className="fixed left-3 top-3 z-[90] -translate-y-24 rounded-full bg-ink px-4 py-2 font-sans text-sm text-chalk focus:translate-y-0"
      >
        Skip to content
      </a>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-5 md:pt-4">
        <div
          className={cn(
            "pointer-events-auto flex items-center justify-between gap-3 rounded-full border p-1.5 backdrop-blur-md transition-colors duration-500 md:pointer-events-none md:border-0 md:bg-transparent md:p-0 md:backdrop-blur-none",
            t.bar,
          )}
        >
          {/* Logo: a split monogram, one half per world, then the name */}
          <Link
            href="/"
            aria-label={`${site.name}, home`}
            className={cn(
              "pointer-events-auto group flex items-center gap-3 rounded-full py-1 pl-1 pr-4 transition-colors duration-500 md:border md:py-1.5 md:pl-1.5 md:pr-5 md:backdrop-blur-md",
              t.bar,
              "max-md:border-0 max-md:bg-transparent",
            )}
          >
            <Monogram />
            <span className="flex flex-col leading-none">
              <span className="flex items-baseline gap-1.5 whitespace-nowrap">
                <span className="font-display text-[1.15rem] uppercase tracking-[0.06em]">{site.name.split(" ")[0]}</span>
                <span className="font-serif text-[1.25rem] italic">{site.name.split(" ").slice(1).join(" ")}</span>
              </span>
              <span className="mt-1 hidden font-sans text-[0.6rem] font-medium uppercase tracking-[0.24em] opacity-60 sm:block">{site.tagline}</span>
            </span>
          </Link>

          {/* Desktop links */}
          <nav aria-label="Main" className="pointer-events-auto hidden md:block">
            <ul className={cn("flex items-center gap-1 rounded-full border p-1.5 backdrop-blur-md transition-colors duration-500", t.bar)}>
              {nav.map((item) => {
                const active = path === item.href || path.startsWith(item.href + "/");
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "block rounded-full px-4 py-2 font-sans text-[0.8rem] font-medium uppercase tracking-[0.1em] transition-colors duration-200",
                        active ? t.active : t.link,
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
              <li className="hidden items-center gap-2 pl-3 pr-3 font-sans text-[0.72rem] uppercase tracking-[0.12em] lg:flex">
                <span className={cn("h-2 w-2 animate-pulse rounded-full motion-reduce:animate-none", t.status)} aria-hidden="true" />
                {site.availability}
              </li>
            </ul>
          </nav>

          {/* Mobile toggle */}
          <button
            onClick={() => setMenuOpen(true)}
            className={cn(
              "pointer-events-auto flex h-10 items-center gap-2 rounded-full px-4 font-sans text-[0.7rem] font-bold uppercase tracking-[0.16em] md:hidden",
              t.active,
            )}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            Menu
            <span className="flex flex-col gap-1" aria-hidden="true">
              <span className="h-[2px] w-4 bg-current" />
              <span className="h-[2px] w-4 bg-current" />
            </span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-[80] flex flex-col bg-ink text-chalk md:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.45, ease: [0.7, 0, 0.2, 1] }}
          >
            <div className="flex items-center justify-between px-4 pt-4">
              <span className="font-serif text-lg italic text-chalk/70">Where to?</span>
              <button
                onClick={() => setMenuOpen(false)}
                autoFocus
                className="h-12 rounded-full border border-chalk/40 px-5 font-sans text-xs font-bold uppercase tracking-[0.16em]"
              >
                Close ✕
              </button>
            </div>
            <nav aria-label="Mobile" className="flex flex-1 flex-col justify-center px-5">
              <ul className="space-y-1">
                <li>
                  <Link href="/" className="block py-1 font-sans text-sm uppercase tracking-[0.2em] text-chalk/60">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/marketing" className="block font-display text-[17vw] uppercase leading-[0.95] text-sun">
                    Marketing
                  </Link>
                </li>
                <li>
                  <Link href="/theatre" className="block font-serif text-[18vw] italic leading-[0.95] text-[#e9a0a8]">
                    Theatre
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="block font-display text-[12vw] uppercase leading-[1.05]">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="block font-display text-[12vw] uppercase leading-[1.05]">
                    Contact
                  </Link>
                </li>
              </ul>
            </nav>
            <div className="flex flex-wrap gap-2 px-5 pb-8">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-chalk/30 px-4 py-2 font-sans text-xs uppercase tracking-[0.12em]"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
