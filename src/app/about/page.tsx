import type { Metadata } from "next";
import Link from "next/link";
import { about, site } from "@/content/site";
import { ArrowIcon } from "@/components/ui/Pill";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Sticker } from "@/components/ui/Sticker";
import { ScribbleArrow, ScribbleUnderline } from "@/components/ui/Scribble";
import { Credentials } from "@/components/theatre/TheatreExtras";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.name}: a marketer who never quite left the rehearsal room.`,
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="grain relative overflow-hidden bg-paper px-5 pb-20 pt-28 md:px-10 md:pb-28 md:pt-36">
        <div className="relative z-[2] mx-auto grid max-w-[1600px] gap-14 md:grid-cols-12">
          <div className="md:col-span-7">
            <SectionLabel className="mb-8">About · The person behind both</SectionLabel>
            <h1>
              <span className="block font-display text-mega uppercase">Hello.</span>
              <span className="mt-2 block font-serif text-[clamp(2.6rem,6.5vw,6.5rem)] italic leading-[0.95] text-crimson">
                I&apos;m {site.firstName}.
              </span>
            </h1>
            <Reveal>
              <p className="mt-10 max-w-xl font-sans text-xl leading-relaxed md:text-2xl">{about.intro}</p>
            </Reveal>
          </div>
          <div className="relative md:col-span-4 md:col-start-9">
            {/* At a glance: a programme-style card built from the real credits */}
            <div className="relative mx-auto w-[88%] rotate-[2deg] border-2 border-ink bg-chalk p-6 shadow-[14px_16px_0_#141414] md:w-full md:p-7">
              <span className="tape -top-4 left-8 -rotate-6" aria-hidden="true" />
              <p className="border-b-2 border-ink pb-2 font-display text-2xl uppercase">At a glance</p>
              <dl className="mt-4 space-y-3 font-sans text-sm">
                {[
                  ["On screen", "Fatima in Moon (Mond), 2024"],
                  ["On stage", "Kristin, Martha, the Train Conductor, the Manager"],
                  ["Behind it", "Assistant director, stage manager"],
                  ["Trained at", "Institute of Fine Arts, 2021 to 2022"],
                  ["Marketing", "Strategy, podcast production"],
                ].map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-3 border-b border-ink/15 pb-3 last:border-0">
                    <dt className="text-[0.68rem] uppercase tracking-[0.16em] text-ink/60">{k}</dt>
                    <dd className="font-serif text-lg italic leading-snug">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <Sticker className="absolute -left-2 bottom-16 bg-sun md:-left-10" rotate={-8}>
              Marketing
            </Sticker>
            <Sticker className="absolute -right-1 bottom-6 bg-curtain text-cream md:-right-6" rotate={6}>
              Theatre
            </Sticker>
            <span className="absolute -bottom-12 left-1/2 hidden -translate-x-1/2 whitespace-nowrap font-serif text-2xl italic text-ink md:block" aria-hidden="true">
              both, actually
            </span>
          </div>
        </div>
      </section>

      {/* Background split */}
      <section className="grid md:grid-cols-2" aria-label="Background">
        <div className="bg-volt px-5 py-20 text-chalk md:px-10 md:py-28">
          <p className="font-serif text-xl italic text-sun">Act I</p>
          <h2 className="mt-2 font-display text-huge uppercase">The marketing side</h2>
          <p className="mt-8 max-w-lg font-sans text-lg leading-relaxed text-chalk/90">{about.background.marketing}</p>
          <Link href="/marketing" className="group mt-10 inline-flex items-center gap-2 border-b-2 border-sun pb-1 font-sans text-sm font-bold uppercase tracking-[0.14em] text-sun">
            See the work <ArrowIcon className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        <div className="grain grain-light relative bg-velvet px-5 py-20 text-cream md:px-10 md:py-28">
          <div className="relative z-[2]">
            <p className="font-sans text-[0.72rem] uppercase tracking-[0.3em] text-gold">Act II</p>
            <h2 className="mt-2 font-serif text-huge italic">The theatre side</h2>
            <p className="mt-8 max-w-lg font-sans text-lg leading-relaxed text-cream/90">{about.background.theatre}</p>
            <Link href="/theatre" className="group mt-10 inline-flex items-center gap-2 border-b border-gold pb-1 font-sans text-sm font-bold uppercase tracking-[0.14em] text-gold">
              Open the programme <ArrowIcon className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* Crossover */}
      <section className="bg-chalk px-5 py-24 md:px-10 md:py-32" aria-labelledby="crossover-title">
        <div className="mx-auto max-w-[1600px]">
          <div className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-6">
              <SectionLabel index="01" className="mb-6">The overlap</SectionLabel>
              <h2 id="crossover-title" className="font-display text-huge uppercase">
                What the stage taught
                <br />
                the <span className="relative inline-block">strategist<ScribbleUnderline className="absolute -bottom-3 left-0 h-4 w-full text-volt" /></span>
              </h2>
            </div>
            <p className="max-w-md font-sans leading-relaxed text-ink/75 md:col-span-4 md:col-start-9 md:self-end">
              I used to think I had two careers. Now I think I have one habit, practised in two places.
            </p>
          </div>

          <div className="mt-14 border-t-2 border-ink">
            <div className="hidden grid-cols-12 border-b border-ink/25 py-3 font-sans text-[0.7rem] uppercase tracking-[0.2em] text-ink/60 md:grid">
              <span className="col-span-1">No.</span>
              <span className="col-span-5">On stage</span>
              <span className="col-span-6">On the brief</span>
            </div>
            {about.crossover.map((row, i) => (
              <Reveal key={i} className="grid gap-3 border-b border-ink/25 py-8 md:grid-cols-12 md:items-baseline">
                <span className="font-sans text-xs tabular-nums text-ink/50 md:col-span-1">0{i + 1}</span>
                <p className="font-serif text-[clamp(1.9rem,3.4vw,3.2rem)] italic leading-tight text-crimson md:col-span-5">{row.stage}</p>
                <p className="flex items-start gap-3 font-sans text-lg leading-relaxed md:col-span-6">
                  <ScribbleArrow className="mt-1 hidden h-6 w-10 shrink-0 text-volt md:block" />
                  {row.brief}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Roles */}
      <section className="grain relative bg-paper px-5 py-24 md:px-10 md:py-32" aria-labelledby="roles-title">
        <div className="relative z-[2] mx-auto max-w-[1600px]">
          <SectionLabel index="02" className="mb-6">What I do</SectionLabel>
          <h2 id="roles-title" className="font-display text-huge uppercase">
            Many hats, <span className="font-serif font-normal normal-case italic text-crimson">one head.</span>
          </h2>
          <div className="mt-12 grid gap-10 md:grid-cols-2">
            {([
              ["Theatre & screen", about.roles.theatre, "bg-velvet text-cream"],
              ["Marketing", about.roles.marketing, "bg-volt text-chalk"],
            ] as const).map(([label, list, cls]) => (
              <div key={label}>
                <p className="mb-4 font-sans text-xs uppercase tracking-[0.2em] text-ink/60">{label}</p>
                <ul className="flex flex-wrap gap-3">
                  {list.map((it, i) => (
                    <li
                      key={it}
                      className={`border border-ink px-4 py-2 font-sans text-sm font-medium uppercase tracking-[0.1em] shadow-brut-sm ${i % 2 === 0 ? cls : "bg-chalk text-ink"}`}
                      style={{ transform: `rotate(${((i * 37) % 5) - 2}deg)` }}
                    >
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Credentials tone="light" index="03" />

      {/* Split CTA */}
      <section className="grid md:grid-cols-2" aria-label="Get in touch">
        <Link href="/contact" className="group flex min-h-[46svh] flex-col justify-between bg-sun px-5 py-14 transition-colors duration-500 hover:bg-volt hover:text-chalk md:px-10 md:py-20">
          <span className="font-sans text-xs uppercase tracking-[0.2em]">For brands & teams</span>
          <span className="flex items-end justify-between gap-6">
            <span className="font-display uppercase leading-[0.96] text-[clamp(3.2rem,7vw,7rem)]">Work
              <br />with me</span>
            <ArrowIcon className="h-14 w-14 shrink-0 transition-transform duration-500 group-hover:translate-x-2" />
          </span>
        </Link>
        <Link href="/contact" className="group flex min-h-[46svh] flex-col justify-between bg-curtain px-5 py-14 text-cream transition-colors duration-500 hover:bg-velvet md:px-10 md:py-20">
          <span className="font-sans text-xs uppercase tracking-[0.2em] text-gold">For directors & companies</span>
          <span className="flex items-end justify-between gap-6">
            <span className="font-serif italic leading-[0.96] text-[clamp(3.2rem,7vw,7rem)]">Cast
              <br />me</span>
            <ArrowIcon className="h-14 w-14 shrink-0 text-gold transition-transform duration-500 group-hover:translate-x-2" />
          </span>
        </Link>
      </section>
    </>
  );
}
