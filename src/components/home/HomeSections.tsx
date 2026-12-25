import Link from "next/link";
import { home, site, socials, about } from "@/content/site";
import { projects, reels } from "@/content/marketing";
import { productions, screen } from "@/content/theatre";
import { MediaFrame } from "../media/MediaFrame";
import { Pill, ArrowIcon } from "../ui/Pill";
import { Reveal, WipeReveal } from "../ui/Reveal";
import { SectionLabel } from "../ui/SectionLabel";
import { ScribbleArrow, ScribbleCircle, Asterisk, ScribbleUnderline } from "../ui/Scribble";
import { Sticker } from "../ui/Sticker";
import { ReelStack } from "../media/ReelStack";

/* ---------------- Ticker ---------------- */

/** A static band of words. Edit them in src/content/site.ts (home.ticker). */
export function HomeTicker() {
  return (
    <div className="bg-ink px-5 py-6 text-chalk md:px-10 md:py-7">
      <ul className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[clamp(1.4rem,3vw,2.5rem)] leading-tight md:gap-x-6">
        {home.ticker.map((item, i) => (
          <li key={item} className="flex items-center gap-x-4 md:gap-x-6">
            <span className={i % 2 === 0 ? "font-display uppercase tracking-wide text-sun" : "font-serif italic text-[#f0b9bf]"}>{item}</span>
            {i < home.ticker.length - 1 && <Asterisk className="h-3.5 w-3.5 text-chalk/40 md:h-4 md:w-4" />}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------------- Intro ---------------- */

export function HomeIntro() {
  return (
    <section className="grain relative bg-paper px-5 py-24 md:px-10 md:py-36">
      <div className="relative z-[2] mx-auto grid max-w-[1600px] gap-10 md:grid-cols-12">
        <div className="md:col-span-3">
          <SectionLabel index="01">The short version</SectionLabel>
        </div>
        <div className="md:col-span-9">
          {/* EDIT YOUR HOMEPAGE INTRO HERE. The styled words are just spans; keep or remove them. */}
          <Reveal>
            <p className="text-balance font-sans text-[clamp(1.7rem,3.6vw,3.6rem)] font-medium leading-[1.08] tracking-[-0.02em]">
              I write <span className="marker">briefs</span> and I learn{" "}
              <span className="font-serif font-normal italic text-crimson">lines.</span>{" "}
              <span className="relative top-[0.1em] mx-1 inline-block h-[0.95em] w-[0.75em] -rotate-6 overflow-hidden rounded-full border-2 border-ink bg-volt align-baseline" aria-hidden="true">
                <span className="halftone-light absolute inset-0" />
              </span>{" "}
              It took me a while to notice they are the same job. Both start with a room full of people who did not ask to be moved, and both end{" "}
              <span className="relative inline-block whitespace-nowrap">
                when they are.
                <ScribbleUnderline className="absolute -bottom-2 left-0 h-3 w-full text-curtain" />
              </span>
            </p>
          </Reveal>

          <div className="mt-16 grid gap-px border-2 border-ink bg-ink sm:grid-cols-3">
            {[
              { k: "Act I", t: "Marketing", d: "Strategy, campaigns, content and copy for brands that want to be noticed for the right reasons.", href: "/marketing", cls: "bg-chalk hover:bg-sun" },
              { k: "Act II", t: "Theatre", d: "Performance, devising and the rehearsal rooms in between. Kept here like a programme archive.", href: "/theatre", cls: "bg-chalk hover:bg-[#f0d9b8]" },
              { k: "Interval", t: "The person", d: "Who is behind both, and why the two keep borrowing from each other.", href: "/about", cls: "bg-chalk hover:bg-blush" },
            ].map((c) => (
              <Link key={c.t} href={c.href} className={`group flex flex-col p-6 transition-colors duration-300 md:p-8 ${c.cls}`}>
                <span className="font-serif text-lg italic leading-none">{c.k}</span>
                <span className="mt-8 flex items-center justify-between gap-4 font-display text-[2.2rem] uppercase leading-none md:mt-12">
                  {c.t}
                  <ArrowIcon className="h-7 w-7 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
                <span className="mt-3 block font-sans text-sm leading-relaxed opacity-80">{c.d}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Marketing preview ---------------- */

export function HomeMarketingPreview() {
  const [feature, ...rest] = projects;
  return (
    <section className="relative overflow-hidden bg-chalk px-5 py-24 md:px-10 md:py-32" aria-labelledby="home-mkt">
      <div className="mx-auto max-w-[1600px]">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <SectionLabel index="02" className="mb-6">Selected marketing work</SectionLabel>
            <h2 id="home-mkt" className="relative font-display text-giant uppercase">
              The brief
              <br />
              <span className="relative inline-block">
                desk
                <ScribbleCircle className="absolute -inset-x-6 -inset-y-3 h-[calc(100%+1.5rem)] w-[calc(100%+3rem)] text-volt" />
              </span>
            </h2>
          </div>
          <div className="max-w-sm">
            <p className="font-sans text-base leading-relaxed text-ink/80">
              Campaigns, social and brand work, each with the thinking behind it. Not just what it looked like, but why it worked the way it did.
            </p>
            <div className="mt-6">
              <Pill href="/marketing" tone="ink">Explore marketing</Pill>
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-12 md:gap-8">
          {/* Feature */}
          <Link href={`/marketing/${feature.slug}`} className="group relative min-w-0 md:col-span-8">
            <WipeReveal color="bg-volt">
              <MediaFrame static item={{ ...feature.cover, ratio: "16/9" }} sizes="(min-width: 768px) 66vw, 100vw" />
            </WipeReveal>
            <div className="mt-4 flex items-start justify-between gap-4">
              <div>
                <p className="font-sans text-xs uppercase tracking-[0.18em] text-ink/60">
                  {feature.client} · {feature.category}
                </p>
                <h3 className="mt-1 font-display text-3xl uppercase md:text-5xl">{feature.title}</h3>
                <p className="mt-3 max-w-xl font-sans text-sm leading-relaxed text-ink/75">{feature.summary}</p>
              </div>
              <span className="mt-2 grid h-12 w-12 shrink-0 place-items-center rounded-full border-2 border-ink transition-colors duration-300 group-hover:bg-sun">
                <ArrowIcon dir="out" className="h-5 w-5" />
              </span>
            </div>
            <div className="pointer-events-none absolute -left-2 -top-14 hidden items-end gap-1 md:flex" aria-hidden="true">
              <span className="font-serif text-xl italic text-volt">start here</span>
              <ScribbleArrow className="h-10 w-16 translate-y-5 text-volt" />
            </div>
          </Link>

          {/* Index + reel */}
          <div className="flex min-w-0 flex-col gap-8 md:col-span-4">
            <ol className="border-t-2 border-ink">
              {projects.map((p, i) => (
                <li key={p.slug} className="border-b border-ink/25">
                  <Link href={`/marketing/${p.slug}`} className="group flex items-baseline gap-4 py-3.5 transition-colors hover:text-volt">
                    <span className="font-sans text-xs tabular-nums text-ink/50">{String(i + 1).padStart(2, "0")}</span>
                    <span className="flex-1 font-sans text-lg font-medium uppercase tracking-wide">{p.title}</span>
                    <span className="hidden font-serif text-sm italic text-ink/60 lg:inline">{p.category.split("·")[0]}</span>
                    <ArrowIcon className="h-4 w-4 -translate-x-2 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ol>
            <Link href="/marketing#reels" className="group block bg-sun/40 py-6" aria-label="Watch the short-form reels">
              <ReelStack items={reels} label="Reels" className="max-w-[340px]" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Theatre preview ---------------- */

export function HomeTheatrePreview() {
  const [lead, ...others] = productions;
  return (
    <section className="grain grain-light relative overflow-hidden bg-velvet text-cream" aria-labelledby="home-thr">
      <div className="valance" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{ background: "radial-gradient(ellipse 45% 55% at 30% 30%, rgba(255,226,170,0.16), transparent 70%)" }}
        aria-hidden="true"
      />
      <div className="relative z-[2] mx-auto max-w-[1600px] px-5 pb-24 pt-16 md:px-10 md:pb-32 md:pt-20">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Poster */}
          <div className="min-w-0 md:col-span-5 lg:col-span-4">
            <SectionLabel index="03" className="mb-8 text-gold">From the archive</SectionLabel>
            <Link href={`/theatre/${lead.slug}`} className="group mx-auto block max-w-[340px] md:max-w-none">
              <div className="relative border border-gold/50 bg-pit p-3 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)] transition-transform duration-500 group-hover:-rotate-1">
                <MediaFrame static item={lead.poster ?? lead.cover} sizes="(min-width: 768px) 33vw, 100vw" />
                <div className="mt-3 flex items-end justify-between gap-3 border-t border-gold/40 pt-3">
                  <div>
                    <p className="font-sans text-[0.65rem] uppercase tracking-[0.22em] text-gold">Now showing in the archive</p>
                    <p className="font-serif text-3xl italic leading-none">{lead.title}</p>
                  </div>
                  <span className="font-sans text-xs uppercase tracking-[0.18em] text-cream/70">{lead.year}</span>
                </div>
              </div>
            </Link>
          </div>

          <div className="flex min-w-0 flex-col md:col-span-7 lg:col-span-8">
            <h2 id="home-thr" className="font-serif text-giant italic">
              Tonight,
              <br />
              <span className="text-gold">and other nights.</span>
            </h2>
            <p className="mt-6 max-w-lg font-sans leading-relaxed text-cream/80">
              Productions I have been part of, onstage and off. Photographs, clips and the small notes I kept, gathered like an old programme you find in a coat pocket.
            </p>

            {screen[0] && (
              <Link href="/theatre#screen" className="group mt-8 flex items-center gap-4 border border-gold/40 bg-pit/60 p-3 pr-5 transition-colors hover:bg-pit sm:max-w-xl">
                <span className="relative block w-28 shrink-0 sm:w-36">
                  <MediaFrame static minimal item={{ ...screen[0].trailer }} sizes="144px" />
                </span>
                <span className="min-w-0">
                  <span className="block font-sans text-[0.62rem] uppercase tracking-[0.22em] text-gold">On screen · {screen[0].year}</span>
                  <span className="mt-1 block font-serif text-2xl italic leading-tight">
                    Fatima in <span className="text-gold">{screen[0].title}</span>
                  </span>
                  <span className="mt-1 block font-sans text-xs text-cream/70">
                    dir. {screen[0].director}
                    {screen[0].festivals[0]?.awards?.[0] && ` · ${screen[0].festivals[0].awards[0]}, ${screen[0].festivals[0].name} ${screen[0].festivals[0].year ?? ""}`}
                  </span>
                </span>
                <ArrowIcon className="ml-auto h-5 w-5 shrink-0 text-gold transition-transform group-hover:translate-x-1" />
              </Link>
            )}

            {/* film strip of productions */}
            <div className="mt-10 bg-pit py-2.5">
              <div className="h-3 opacity-80" style={{ backgroundImage: "radial-gradient(circle, #F1E4CB 0 3px, transparent 3.5px)", backgroundSize: "22px 12px", backgroundRepeat: "repeat-x" }} aria-hidden="true" />
              <ul className="no-scrollbar flex gap-2 overflow-x-auto px-2 py-2">
                {[lead, ...others].map((p) => (
                  <li key={p.slug} className="w-[62vw] shrink-0 sm:w-[38vw] md:w-[26%]">
                    <Link href={`/theatre/${p.slug}`} className="group block">
                      <div className="overflow-hidden">
                        <MediaFrame static item={{ ...p.cover, ratio: "4/3" }} sizes="25vw" />
                      </div>
                      <p className="mt-2 font-serif text-xl italic leading-none group-hover:text-gold">{p.title}</p>
                      <p className="mt-1 font-sans text-[0.68rem] uppercase tracking-[0.16em] text-cream/60">
                        {[p.role, p.year].filter(Boolean).join(" · ")}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="h-3 opacity-80" style={{ backgroundImage: "radial-gradient(circle, #F1E4CB 0 3px, transparent 3.5px)", backgroundSize: "22px 12px", backgroundRepeat: "repeat-x" }} aria-hidden="true" />
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <Pill href="/theatre" tone="gold" size="lg">
                Step into the theatre
              </Pill>
              <span className="font-serif text-lg italic text-cream/70">house lights are already dimming</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- About preview ---------------- */

export function HomeAboutPreview() {
  return (
    <section className="grain relative overflow-hidden bg-paper px-5 py-24 md:px-10 md:py-36" aria-labelledby="home-about">
      <div className="relative z-[2] mx-auto grid max-w-[1400px] items-center gap-14 md:grid-cols-12">
        <div className="relative mx-auto w-[78%] md:col-span-5 md:w-[86%]">
          <div className="relative -rotate-2 border-[10px] border-chalk bg-chalk shadow-[14px_16px_0_#141414]">
            <span className="tape -top-4 left-1/2 -translate-x-1/2 rotate-2" aria-hidden="true" />
            <MediaFrame item={about.portrait} sizes="(min-width: 768px) 40vw, 80vw" />
          </div>
          <Sticker className="absolute -bottom-5 -right-3 z-10 bg-sun md:-right-6" rotate={-5}>
            Both, actually
          </Sticker>
        </div>

        <div className="md:col-span-7 md:pl-8">
          <SectionLabel index="04" className="mb-6">The person</SectionLabel>
          <h2 id="home-about" className="font-display text-huge uppercase">
            Half strategist.
            <br />
            <span className="font-serif font-normal normal-case italic text-crimson">half stage animal.</span>
          </h2>
          <Reveal>
            <p className="mt-8 max-w-xl font-sans text-lg leading-relaxed text-ink/85">{home.aboutTeaser}</p>
          </Reveal>
          <ul className="mt-8 flex flex-wrap gap-2">
            {about.interests.slice(0, 6).map((it, i) => (
              <li
                key={it}
                className="border border-ink px-3 py-1.5 font-sans text-xs uppercase tracking-[0.12em]"
                style={{ transform: `rotate(${[-2, 1.5, -1, 2, -1.5, 1][i]}deg)`, background: ["#FFD34E", "#FBF8F1", "#FF8FC4", "#FBF8F1", "#F1E4CB", "#FBF8F1"][i] }}
              >
                {it}
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <Pill href="/about" tone="line-ink">More about me</Pill>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Contact ---------------- */

export function HomeContact() {
  return (
    <section className="relative overflow-hidden bg-sun px-5 py-24 md:px-10 md:py-32" aria-labelledby="home-contact">
      <div className="mx-auto max-w-[1600px]">
        <SectionLabel index="05" className="mb-8">Curtain call</SectionLabel>
        <h2 id="home-contact" className="font-display text-mega uppercase">
          Got a brief?
        </h2>
        <p className="mt-2 font-serif text-[clamp(2.4rem,7vw,6.5rem)] italic leading-none text-crimson">
          Or a script?
        </p>
        <div className="mt-12 grid gap-10 border-t-2 border-ink pt-8 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="font-sans text-xs uppercase tracking-[0.2em] text-ink/70">Write to me</p>
            <a
              href={`mailto:${site.email}`}
              className="mt-2 inline-block break-words font-sans text-[clamp(1.5rem,3.2vw,2.8rem)] font-bold underline decoration-[3px] underline-offset-8 hover:text-volt"
            >
              {site.email}
            </a>
          </div>
          <div className="flex flex-col gap-4 md:col-span-6 md:items-end">
            <Pill href="/contact" tone="ink" size="lg">
              Open the contact page
            </Pill>
            <ul className="flex flex-wrap gap-2 md:justify-end">
              {socials.map((s) => (
                <li key={s.label}>
                  <Pill href={s.href} external tone="line-ink" size="sm" arrow="out">
                    {s.label}
                  </Pill>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
