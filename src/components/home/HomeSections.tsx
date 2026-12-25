import Link from "next/link";
import { home, site, socials } from "@/content/site";
import { services } from "@/content/marketing";
import { productions, screen, credentials } from "@/content/theatre";
import { MediaFrame } from "../media/MediaFrame";
import { Pill, ArrowIcon } from "../ui/Pill";
import { Reveal } from "../ui/Reveal";
import { SectionLabel } from "../ui/SectionLabel";
import { ScribbleArrow, ScribbleCircle, Asterisk, ScribbleUnderline } from "../ui/Scribble";
import { Sticker } from "../ui/Sticker";

/* ---------------- Ticker ---------------- */

/** A static band of words on a single line. Edit them in src/content/site.ts (home.ticker). */
export function HomeTicker() {
  return (
    <div className="bg-ink py-5 text-chalk md:py-6">
      <ul className="no-scrollbar mx-auto flex max-w-[1600px] flex-nowrap items-center justify-start gap-x-[0.7em] overflow-x-auto whitespace-nowrap px-5 text-[1.35rem] leading-none md:justify-center md:px-10 md:text-[min(2.4vw,2.2rem)]">
        {home.ticker.map((item, i) => (
          <li key={item} className="flex shrink-0 items-center gap-x-[0.7em]">
            <span className={i % 2 === 0 ? "font-display uppercase tracking-wide text-sun" : "font-serif italic text-[#f0b9bf]"}>{item}</span>
            {i < home.ticker.length - 1 && <Asterisk className="h-[0.45em] w-[0.45em] text-chalk/40" />}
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
          <SectionLabel index="01">Introduction</SectionLabel>
        </div>
        <div className="md:col-span-9">
          {/* EDIT YOUR HOMEPAGE INTRO HERE. The styled words are just spans; keep or remove them. */}
          <Reveal>
            <p className="text-balance font-sans text-[clamp(1.7rem,3.6vw,3.6rem)] font-medium leading-[1.08] tracking-[-0.02em]">
              I'm Celina. I work in <span className="font-serif font-normal italic text-crimson">theatre</span> and in{" "}
              <span className="marker">marketing,</span>{" "}
              <span className="relative top-[0.1em] mx-1 inline-block h-[0.95em] w-[0.75em] -rotate-6 overflow-hidden rounded-full border-2 border-ink bg-volt align-baseline" aria-hidden="true">
                <span className="halftone-light absolute inset-0" />
              </span>{" "}
              and the two have more in common than people expect. Both begin with listening, and both depend on whether people{" "}
              <span className="relative inline-block whitespace-nowrap">
                feel something real.
                <ScribbleUnderline className="absolute -bottom-2 left-0 h-3 w-full text-curtain" />
              </span>
            </p>
          </Reveal>

          <div className="mt-16 grid gap-px border-2 border-ink bg-ink sm:grid-cols-3">
            {[
              { k: "Act I", t: "Marketing", d: "Strategy, content, podcast production and copy, built on a real understanding of the audience.", href: "/marketing", cls: "bg-chalk hover:bg-sun" },
              { k: "Act II", t: "Theatre", d: "Roles on stage and screen, assistant directing and stage management, with the festivals each production reached.", href: "/theatre", cls: "bg-chalk hover:bg-[#f0d9b8]" },
              { k: "Interval", t: "The person", d: "My background, my training, and how each discipline shapes the other.", href: "/about", cls: "bg-chalk hover:bg-blush" },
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
  const certs = credentials.filter((c) => c.area === "marketing" && c.certificate);
  return (
    <section className="relative overflow-hidden bg-chalk px-5 py-24 md:px-10 md:py-32" aria-labelledby="home-mkt">
      <div className="mx-auto max-w-[1600px]">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <SectionLabel index="02" className="mb-6">The marketing side</SectionLabel>
            <h2 id="home-mkt" className="font-display text-giant uppercase">
              Strategy
              <br />
              <span className="relative inline-block">
                & story
                <ScribbleCircle className="absolute -inset-x-6 -inset-y-3 h-[calc(100%+1.5rem)] w-[calc(100%+3rem)] text-volt" />
              </span>
            </h2>
          </div>
          <div className="max-w-sm">
            <p className="font-sans text-base leading-relaxed text-ink/80">
              I approach marketing the way I approach a role: by understanding who I am speaking to and what matters to them, before deciding what to say.
            </p>
            <div className="mt-6">
              <Pill href="/marketing" tone="ink">Explore marketing</Pill>
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-10 md:grid-cols-12 md:gap-8">
          <ol className="border-t-2 border-ink md:col-span-7">
            {services.map((s) => (
              <li key={s.number}>
                <Link href="/marketing#services" className="group grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-x-4 border-b border-ink/25 py-4 transition-colors hover:bg-sun/50 md:px-2">
                  <span className="font-sans text-xs tabular-nums text-ink/50">{s.number}</span>
                  <span>
                    <span className="block font-display text-3xl uppercase leading-none md:text-4xl">{s.title}</span>
                    <span className="mt-1 block font-serif text-lg italic text-ink/70">{s.short}</span>
                  </span>
                  <ArrowIcon className="h-5 w-5 -translate-x-2 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                </Link>
              </li>
            ))}
          </ol>

          <div className="relative md:col-span-5">
            <div className="grain relative bg-volt p-6 text-chalk md:p-8">
              <div className="halftone-light absolute inset-0 opacity-40" aria-hidden="true" />
              <div className="relative z-[2]">
                <p className="font-serif text-xl italic text-sun">Trained in</p>
                <ul className="mt-4 space-y-5">
                  {certs.map((c) => (
                    <li key={c.title} className="grid grid-cols-[1fr_5.5rem] items-center gap-4 border-t border-chalk/25 pt-5">
                      <div>
                        <p className="font-display text-2xl uppercase leading-none">{c.title}</p>
                        <p className="mt-2 font-sans text-xs uppercase tracking-[0.14em] text-chalk/75">
                          {c.date} · {c.issuer}
                        </p>
                      </div>
                      {c.certificate && (
                        <div className="rotate-2 bg-chalk p-1 shadow-[4px_5px_0_#141414]">
                          <MediaFrame item={c.certificate} set={certs.map((x) => x.certificate!)} index={certs.indexOf(c)} minimal zoom={false} sizes="96px" />
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <Sticker className="absolute -right-2 -top-4 bg-blush" rotate={6}>
              Certified
            </Sticker>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Theatre preview ---------------- */

export function HomeTheatrePreview() {
  const film = screen[0];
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
          {/* Film feature */}
          {film && (
            <div className="md:col-span-5">
              <SectionLabel index="03" className="mb-8 text-gold">On stage and screen</SectionLabel>
              <Link href="/theatre#screen" className="group block">
                <div className="relative border border-gold/50 bg-pit p-3 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)] transition-transform duration-500 group-hover:-rotate-1">
                  <MediaFrame static item={film.trailer} sizes="(min-width: 768px) 40vw, 100vw" />
                  <div className="mt-3 border-t border-gold/40 pt-3">
                    <p className="font-sans text-[0.65rem] uppercase tracking-[0.22em] text-gold">
                      Feature film · {film.year} · dir. {film.director}
                    </p>
                    <p className="mt-1 font-serif text-3xl italic leading-tight">
                      Fatima in <span className="text-gold">{film.title}</span>
                    </p>
                    {film.festivals[0]?.awards?.[0] && (
                      <p className="mt-2 font-sans text-xs text-cream/75">
                        {film.festivals[0].awards[0]}, {film.festivals[0].name} {film.festivals[0].year}
                      </p>
                    )}
                  </div>
                </div>
              </Link>
            </div>
          )}

          <div className="flex min-w-0 flex-col md:col-span-7">
            <h2 id="home-thr" className="font-serif text-giant italic">
              On stage,
              <br />
              <span className="text-gold">and behind it.</span>
            </h2>
            <p className="mt-6 max-w-lg font-sans leading-relaxed text-cream/80">
              Five productions as an actor, assistant director and stage manager, several of them recognised at festivals in Jordan and Egypt, and a lead role in a feature film.
            </p>

            {/* Productions as ticket stubs */}
            <ul className="mt-10 space-y-3">
              {productions.map((p) => (
                <li key={p.slug}>
                  <Link href={`/theatre/${p.slug}`} className="group flex items-stretch bg-cream text-velvet transition-transform duration-300 hover:-translate-y-0.5">
                    <span className="flex w-16 shrink-0 items-center justify-center border-r-2 border-dashed border-velvet/30 font-serif text-lg italic text-crimson sm:w-20">
                      {p.year || "·"}
                    </span>
                    <span className="flex min-w-0 flex-1 flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-4 py-3">
                      <span className="min-w-0">
                        <span className="block font-serif text-2xl leading-tight">{p.title}</span>
                        {p.titleAr && (
                          <span lang="ar" dir="rtl" className="block text-left font-arabic text-base text-velvet/60">
                            {p.titleAr}
                          </span>
                        )}
                      </span>
                      <span className="font-sans text-[0.68rem] uppercase tracking-[0.16em] text-velvet/80">{p.role}</span>
                    </span>
                    <span className="flex w-12 shrink-0 items-center justify-center bg-gold/30 transition-colors group-hover:bg-gold">
                      <ArrowIcon className="h-4 w-4" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <Pill href="/theatre" tone="gold" size="lg">
                View the theatre work
              </Pill>
              <span className="font-serif text-lg italic text-cream/70">2021 to today</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- About preview ---------------- */

export function HomeAboutPreview() {
  const awards = productions.flatMap((p) => p.festivals ?? []).reduce((n, f) => n + (f.awards?.length ?? 0), 0);
  const stats = [
    { n: productions.length, label: "Productions", cls: "bg-velvet text-cream" },
    { n: screen.length, label: screen.length === 1 ? "Feature film" : "Feature films", cls: "bg-volt text-chalk" },
    { n: awards, label: "Festival awards for the productions", cls: "bg-sun text-ink" },
    { n: credentials.length, label: "Certificates", cls: "bg-chalk text-ink" },
  ];
  return (
    <section className="grain relative overflow-hidden bg-paper px-5 py-24 md:px-10 md:py-36" aria-labelledby="home-about">
      <div className="relative z-[2] mx-auto grid max-w-[1400px] items-center gap-14 md:grid-cols-12">
        <div className="relative md:col-span-5">
          <ul className="grid grid-cols-2 gap-px border-2 border-ink bg-ink shadow-[12px_14px_0_#141414]">
            {stats.map((s) => (
              <li key={s.label} className={`flex aspect-square flex-col justify-between p-5 md:p-6 ${s.cls}`}>
                <span className="font-display text-[clamp(3.4rem,7vw,5.5rem)] leading-none">{String(s.n).padStart(2, "0")}</span>
                <span className="font-sans text-xs font-medium uppercase leading-snug tracking-[0.14em]">{s.label}</span>
              </li>
            ))}
          </ul>
          <Sticker className="absolute -bottom-5 -right-3 z-10 bg-sun md:-right-6" rotate={-5}>
            Since 2021
          </Sticker>
        </div>

        <div className="md:col-span-7 md:pl-8">
          <SectionLabel index="04" className="mb-6">The person</SectionLabel>
          <h2 id="home-about" className="font-display text-huge uppercase">
            Two disciplines.
            <br />
            <span className="font-serif font-normal normal-case italic text-crimson">one way of working.</span>
          </h2>
          <Reveal>
            <p className="mt-8 max-w-xl font-sans text-lg leading-relaxed text-ink/85">{home.aboutTeaser}</p>
          </Reveal>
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
        <SectionLabel index="05" className="mb-8">Contact</SectionLabel>
        <h2 id="home-contact" className="font-display text-mega uppercase">
          Let's talk.
        </h2>
        <p className="mt-2 font-serif text-[clamp(2.4rem,7vw,6.5rem)] italic leading-none text-crimson">
          About a role, a project or an idea.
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
            {socials.length > 0 && (
            <ul className="flex flex-wrap gap-2 md:justify-end">
              {socials.map((s) => (
                <li key={s.label}>
                  <Pill href={s.href} external tone="line-ink" size="sm" arrow="out">
                    {s.label}
                  </Pill>
                </li>
              ))}
            </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
