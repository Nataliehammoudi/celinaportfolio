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
    logo: "bg-ink text-lime",
    status: "bg-lime",
  },
  marketing: {
    bar: "bg-chalk/90 border-ink text-ink",
    link: "hover:bg-lime",
    active: "bg-volt text-chalk",
    logo: "bg-volt text-lime",
    status: "bg-lime",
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
    link: "hover:bg-lime",
    active: "bg-ink text-paper",
    logo: "bg-ink text-paper",
    status: "bg-lime",
  },
};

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
        <div className="flex items-start justify-between gap-3">
          {/* Logo */}
          <Link
            href="/"
            aria-label={`${site.name}, home`}
            className={cn(
              "pointer-events-auto group flex items-center gap-2.5 rounded-full border py-1.5 pl-1.5 pr-4 backdrop-blur-md transition-colors duration-500",
              t.bar,
            )}
          >
            <span
              className={cn(
                "grid h-9 w-9 place-items-center rounded-full font-display text-[0.95rem] tracking-wide transition-transform duration-500 group-hover:rotate-[-12deg]",
                t.logo,
              )}
            >
              {site.initials}
            </span>
            <span className="leading-none">
              <span className="block font-sans text-[0.8rem] font-bold uppercase tracking-[0.12em]">{site.name}</span>
              <span className="block font-serif text-[0.85rem] italic opacity-75">{site.tagline}</span>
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
              "pointer-events-auto flex h-12 items-center gap-2 rounded-full border px-5 font-sans text-xs font-bold uppercase tracking-[0.16em] backdrop-blur-md md:hidden",
              t.bar,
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
                  <Link href="/marketing" className="block font-display text-[17vw] uppercase leading-[0.95] text-lime">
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
