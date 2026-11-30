import Link from "next/link";
import { projects, reels, desk, process } from "@/content/marketing";
import { site } from "@/content/site";
import type { MarketingProject } from "@/content/types";
import { MediaFrame } from "../media/MediaFrame";
import { MediaGallery } from "../media/MediaGallery";
import { Pill, ArrowIcon } from "../ui/Pill";
import { Reveal, WipeReveal } from "../ui/Reveal";
import { SectionLabel } from "../ui/SectionLabel";
import { Marquee } from "../ui/Marquee";
import { ScribbleArrow, ScribbleCircle, Sparkle } from "../ui/Scribble";
import { Sticker } from "../ui/Sticker";
import { cn } from "@/lib/cn";

/* ---------------- Hero ---------------- */

export function MarketingHero() {
  return (
    <section className="relative overflow-hidden bg-chalk pt-28 md:pt-32">
      <div className="mx-auto grid max-w-[1600px] gap-12 px-5 pb-16 md:grid-cols-12 md:px-10 md:pb-24">
        <div className="relative z-[2] md:col-span-7">
          <SectionLabel className="mb-8">Marketing · Strategy · Campaigns · Content</SectionLabel>
          <h1 className="font-display uppercase leading-[0.9] text-[clamp(4rem,10vw,10.5rem)]">
            Make them
            <br />
            look{" "}
            <span className="relative inline-block">
              <span className="relative z-[1]">twice.</span>
              <span className="absolute inset-x-[-0.05em] bottom-[0.06em] top-[0.42em] -z-0 -rotate-1 bg-lime" aria-hidden="true" />
              <ScribbleCircle className="absolute -inset-x-[8%] -inset-y-[12%] h-[124%] w-[116%] text-volt" />
            </span>
          </h1>
          <div className="mt-10 grid gap-8 sm:grid-cols-[1fr_auto] sm:items-end">
            <p className="max-w-md font-sans text-lg leading-relaxed text-ink/85">
              I build marketing that earns a second look: clear strategy, ideas with a spine, and content made for the place it will actually be seen. Brands come to me when they are tired of being scrolled past.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Pill href="#work" tone="ink" arrow="down" size="lg">
              See the work
            </Pill>
            <Pill href="/contact" tone="line-ink" size="lg">
              Start a project
            </Pill>
          </div>
        </div>

        {/* Composition */}
        <div className="relative md:col-span-5">
          <div className="relative ml-auto h-[min(118vw,620px)] w-full max-w-[560px] md:h-full md:min-h-[560px]">
            <div className="grain grain-light absolute inset-y-0 right-0 w-[82%] bg-volt">
              <div className="halftone-light absolute inset-0 opacity-50" aria-hidden="true" />
            </div>
            <div className="absolute left-0 top-[8%] w-[62%] rotate-[-3deg] border-[6px] border-chalk shadow-[10px_12px_0_#141414]">
              <MediaFrame item={{ type: "image", src: "", alt: "Featured campaign photograph", ratio: "4/5", tone: "lime", label: "Hero campaign image" }} priority sizes="(min-width: 768px) 25vw, 60vw" />
            </div>
            <div className="absolute bottom-[6%] right-[8%] w-[34%] rotate-[5deg] border-[5px] border-ink shadow-[8px_10px_0_rgba(20,20,20,0.5)]">
              <MediaFrame item={{ type: "video", src: "", alt: "Featured short-form video", ratio: "9/16", tone: "ink", label: "Reel", duration: "0:15" }} sizes="20vw" />
            </div>
            <Sticker className="absolute right-[6%] top-[10%] bg-blush" rotate={7}>
              <Sparkle className="h-3 w-3" /> Scroll-stopper
            </Sticker>
            <span className="absolute -bottom-2 left-[2%] rotate-[-4deg] font-serif text-2xl italic leading-tight text-ink md:-bottom-6 md:text-3xl" aria-hidden="true">
              made for the feed,
              <br />
              not adapted to it
            </span>
          </div>
        </div>
      </div>

      <div className="border-y-2 border-ink bg-volt py-3 text-lime">
        <Marquee
          items={["Strategy", "Social", "Campaigns", "Creative direction", "Brand identity", "Content", "Copywriting", "Audience research"]}
          className="font-display text-[clamp(1.4rem,2.6vw,2.2rem)] uppercase leading-none"
        />
      </div>
    </section>
  );
}

/* ---------------- Projects ---------------- */

const spanFor = (i: number) =>
  [
    "md:col-span-5",
    "md:col-span-5 md:col-start-8 md:mt-48",
    "md:col-span-8",
    "md:col-span-10 md:col-start-3",
  ][i % 4];

export function MarketingProjects() {
  const [feature, ...rest] = projects;
  return (
    <section id="work" className="scroll-mt-24 bg-chalk px-5 py-24 md:px-10 md:py-32" aria-labelledby="work-title">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionLabel index="02" className="mb-6">Selected work</SectionLabel>
            <h2 id="work-title" className="font-display text-giant uppercase">
              The work<sup className="ml-2 align-top font-serif text-[0.3em] normal-case italic">({String(projects.length).padStart(2, "0")})</sup>
            </h2>
          </div>
          <p className="max-w-xs font-sans text-sm leading-relaxed text-ink/70">
            Each project opens into a full case study: the problem, the thinking, the making, and the media.
          </p>
        </div>

        {feature && <ProjectCard project={feature} index={0} />}

        <div className="mt-20 grid gap-y-20 md:grid-cols-12 md:gap-x-8 md:gap-y-28">
          {rest.map((p, i) => (
            <div key={p.slug} className={spanFor(i)}>
              <ProjectCard project={p} index={i + 1} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const accentBg: Record<MarketingProject["accent"], string> = {
  volt: "bg-volt text-chalk",
  lime: "bg-lime text-ink",
  blush: "bg-blush text-ink",
  ink: "bg-ink text-lime",
};

function Meta({ project, index }: { project: MarketingProject; index: number }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-sans text-[0.7rem] uppercase tracking-[0.16em] text-ink/60">
      <span className="tabular-nums text-ink">{String(index + 1).padStart(2, "0")}</span>
      <span>{project.client}</span>
      <span aria-hidden="true">/</span>
      <span>{project.category}</span>
      <span aria-hidden="true">/</span>
      <span>{project.year}</span>
      {project.isPlaceholder && <span className="rounded-full border border-ink/40 px-2 py-0.5 text-[0.6rem] text-ink/70">Placeholder</span>}
    </div>
  );
}

function CardFooter({ project }: { project: MarketingProject }) {
  return (
    <div className="mt-4 flex items-end justify-between gap-6">
      <div>
        <h3 className="font-display text-[clamp(2rem,3.4vw,3.4rem)] uppercase leading-[0.9]">{project.title}</h3>
        <p className="mt-3 max-w-md font-sans text-sm leading-relaxed text-ink/75">{project.summary}</p>
      </div>
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border-2 border-ink transition-all duration-300 group-hover:rotate-45 group-hover:bg-lime">
        <ArrowIcon dir="right" className="h-5 w-5 -rotate-45" />
      </span>
    </div>
  );
}

export function ProjectCard({ project, index }: { project: MarketingProject; index: number }) {
  const href = `/marketing/${project.slug}`;
  const label = `${project.title}, ${project.category}. View case study`;

  switch (project.layout) {
    case "feature":
      return (
        <Link href={href} aria-label={label} className="group block">
          <WipeReveal color="bg-volt" className="relative aspect-[4/5] sm:aspect-[16/9] lg:aspect-[21/9]">
            <MediaFrame static fill item={project.cover} sizes="100vw" />
            <div className="absolute bottom-0 left-0 z-[2] max-w-[90%] bg-chalk p-5 pr-8 md:p-8 md:pr-14">
              <Meta project={project} index={index} />
              <h3 className="mt-2 font-display text-[clamp(2.6rem,6vw,6rem)] uppercase leading-[0.86]">{project.title}</h3>
            </div>
            <span className="absolute right-5 top-5 z-[2] flex items-center gap-2 rounded-full bg-lime px-4 py-2 font-sans text-xs font-bold uppercase tracking-[0.14em] text-ink transition-transform duration-300 group-hover:-translate-y-1">
              Featured case study <ArrowIcon dir="out" />
            </span>
          </WipeReveal>
          <div className="mt-5 grid gap-4 md:grid-cols-12">
            <p className="font-sans text-base leading-relaxed text-ink/80 md:col-span-6">{project.summary}</p>
            <ul className="flex flex-wrap gap-2 md:col-span-6 md:justify-end">
              {project.tags.map((t) => (
                <li key={t} className="h-fit rounded-full border border-ink px-3 py-1 font-sans text-xs uppercase tracking-[0.12em]">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </Link>
      );

    case "reel":
      return (
        <Link href={href} aria-label={label} className="group block">
          <Reveal className="relative">
            <div className={cn("relative px-[14%] py-10", accentBg[project.accent])}>
              <div className="relative mx-auto max-w-[300px] rounded-[2.2rem] border-[9px] border-ink bg-ink shadow-[0_30px_50px_-20px_rgba(0,0,0,0.6)]">
                <span className="absolute left-1/2 top-2 z-[3] h-4 w-20 -translate-x-1/2 rounded-full bg-ink" aria-hidden="true" />
                <div className="overflow-hidden rounded-[1.6rem]">
                  <MediaFrame static item={project.cover} sizes="(min-width: 768px) 25vw, 70vw" />
                </div>
              </div>
              <span className="absolute left-4 top-4 font-serif text-lg italic">vertical first</span>
            </div>
            <div className="mt-4">
              <Meta project={project} index={index} />
            </div>
            <CardFooter project={project} />
          </Reveal>
        </Link>
      );

    case "tall":
      return (
        <Link href={href} aria-label={label} className="group block">
          <Reveal className="relative">
            <div className="relative w-[88%]">
              <MediaFrame static item={project.cover} sizes="(min-width: 768px) 40vw, 90vw" />
              <span
                className={cn("absolute -right-3 top-8 origin-top-right rotate-90 px-3 py-1 font-sans text-[0.68rem] font-bold uppercase tracking-[0.18em]", accentBg[project.accent])}
              >
                {project.category.split("·")[0]}
              </span>
            </div>
            <div className="mt-4">
              <Meta project={project} index={index} />
            </div>
            <CardFooter project={project} />
          </Reveal>
        </Link>
      );

    case "wide":
      return (
        <Link href={href} aria-label={label} className="group block">
          <Reveal>
            <MediaFrame static item={project.cover} sizes="(min-width: 768px) 60vw, 100vw" />
            <div className={cn("relative -mt-10 ml-6 mr-10 p-5 md:-mt-16 md:ml-12 md:p-7", accentBg[project.accent])}>
              <div className="flex flex-wrap gap-x-3 font-sans text-[0.7rem] uppercase tracking-[0.16em] opacity-80">
                <span className="tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                <span>{project.client}</span>
                <span>/ {project.year}</span>
                {project.isPlaceholder && <span>/ Placeholder</span>}
              </div>
              <div className="mt-2 flex items-end justify-between gap-4">
                <h3 className="font-display text-[clamp(2rem,3.4vw,3.4rem)] uppercase leading-[0.9]">{project.title}</h3>
                <ArrowIcon className="mb-2 h-7 w-7 transition-transform duration-300 group-hover:translate-x-2" />
              </div>
              <p className="mt-3 max-w-md font-sans text-sm leading-relaxed opacity-85">{project.summary}</p>
            </div>
          </Reveal>
        </Link>
      );

    case "split":
    default:
      return (
        <Link href={href} aria-label={label} className="group block">
          <Reveal className="grid border-2 border-ink sm:grid-cols-5">
            <div className="relative aspect-[3/2] sm:col-span-3 sm:aspect-auto sm:min-h-[380px]">
              <MediaFrame static fill item={project.cover} sizes="(min-width: 768px) 50vw, 100vw" />
            </div>
            <div className={cn("flex flex-col justify-between gap-6 p-5 sm:col-span-2 md:p-8", accentBg[project.accent])}>
              <span className="font-sans text-[0.7rem] uppercase tracking-[0.16em] opacity-80">
                {String(index + 1).padStart(2, "0")} / {project.category}
              </span>
              <div>
                <h3 className="font-display text-[clamp(1.9rem,3vw,3rem)] uppercase leading-[0.9]">{project.title}</h3>
                <p className="mt-2 font-sans text-sm leading-relaxed opacity-85">{project.summary}</p>
                <span className="mt-4 inline-flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-[0.14em]">
                  Read case study <ArrowIcon className="transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </div>
            </div>
          </Reveal>
        </Link>
      );
  }
}

/* ---------------- Reels ---------------- */

export function MarketingReels() {
  return (
    <section className="grain grain-light relative overflow-hidden bg-ink py-24 text-chalk md:py-32" aria-labelledby="reels-title">
      <div className="relative z-[2] mx-auto max-w-[1600px] px-5 md:px-10">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionLabel index="03" className="mb-6 text-lime">Short form</SectionLabel>
            <h2 id="reels-title" className="font-display text-giant uppercase">
              Fifteen seconds,
              <br />
              <span className="text-lime">no wasted frames.</span>
            </h2>
          </div>
          <div className="flex items-end gap-2 text-lime">
            <span className="max-w-[14rem] text-right font-serif text-xl italic">tap any one to play, with sound only if you want it</span>
            <ScribbleArrow className="h-10 w-16 rotate-90" />
          </div>
        </div>
      </div>
      <div className="relative z-[2] mx-auto max-w-[1600px] px-5 md:px-10">
        <MediaGallery items={reels} variant="row" captions captionClass="text-chalk/70 uppercase tracking-[0.14em]" />
      </div>
    </section>
  );
}

/* ---------------- Process ---------------- */

export function MarketingProcess() {
  const fills = ["bg-chalk text-ink", "bg-lime text-ink", "bg-blush text-ink", "bg-volt text-chalk", "bg-ink text-lime"];
  const heights = ["md:h-[46%]", "md:h-[60%]", "md:h-[74%]", "md:h-[87%]", "md:h-full"];
  return (
    <section className="bg-paper px-5 py-24 md:px-10 md:py-32" aria-labelledby="process-title">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <SectionLabel index="04" className="mb-6">How I work</SectionLabel>
            <h2 id="process-title" className="font-display text-huge uppercase">
              From the brief
              <br />
              to the <span className="font-serif font-normal normal-case italic text-volt">big night.</span>
            </h2>
          </div>
          <p className="max-w-md font-sans leading-relaxed text-ink/75 md:col-span-5 md:col-start-8 md:self-end">
            Five stages, climbing. Each one earns the right to the next, and none of them is skipped because a deadline is close.
          </p>
        </div>

        <ol className="mt-16 flex flex-col gap-3 md:h-[560px] md:flex-row md:items-end md:gap-0">
          {process.map((step, i) => (
            <li
              key={step.number}
              className={cn(
                "relative border-2 border-ink md:flex-1",
                ["ml-0", "ml-[5%]", "ml-[10%]", "ml-[15%]", "ml-[20%]"][i],
                i === 0 ? "md:ml-0" : "md:-ml-[2px]",
                heights[i],
                fills[i],
              )}
            >
              <Reveal delay={i * 0.08} className="flex h-full flex-col justify-between gap-6 p-5 md:p-6">
                <div className="flex items-start justify-between">
                  <span className="font-display text-5xl leading-none md:text-6xl">{step.number}</span>
                  <span className="max-w-[9rem] text-right font-serif text-base italic leading-tight opacity-80">{step.note}</span>
                </div>
                <div>
                  <h3 className="font-display text-3xl uppercase md:text-[2.4rem]">{step.title}</h3>
                  <p className="mt-2 font-sans text-sm leading-relaxed opacity-85">{step.description}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------- Desk ---------------- */

export function MarketingDesk() {
  const spots = [
    "md:left-[2%] md:top-[6%] md:w-[24%] md:-rotate-3",
    "md:left-[22%] md:top-[30%] md:w-[38%] md:rotate-2 md:z-[2]",
    "md:left-[56%] md:top-[2%] md:w-[20%] md:rotate-[5deg]",
    "md:left-[74%] md:top-[22%] md:w-[20%] md:-rotate-2",
    "md:left-[58%] md:top-[56%] md:w-[28%] md:rotate-1 md:z-[3]",
  ];
  return (
    <section className="paper-lines relative overflow-hidden bg-chalk px-5 py-24 md:px-10 md:py-32" aria-labelledby="desk-title">
      <div className="mx-auto max-w-[1600px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionLabel index="05" className="mb-6">Process, unfiltered</SectionLabel>
            <h2 id="desk-title" className="font-display text-huge uppercase">On the desk</h2>
          </div>
          <p className="max-w-sm font-sans leading-relaxed text-ink/75">
            Moodboards, decks, sketches and drafts. The messy middle that clients rarely see, kept here because it is where the good decisions happen.
          </p>
        </div>

        <div className="relative mt-14 grid grid-cols-2 gap-4 md:block md:h-[680px]">
          {desk.map((item, i) => (
            <div key={i} className={cn("md:absolute", spots[i % spots.length], i === 1 && "col-span-2")}>
              <div className="border-[6px] border-chalk bg-chalk shadow-[0_18px_30px_-14px_rgba(0,0,0,0.45)]">
                <MediaFrame item={item} set={desk} index={i} sizes="(min-width: 768px) 35vw, 50vw" />
              </div>
            </div>
          ))}
          <span className="pointer-events-none absolute bottom-[4%] left-[6%] hidden rotate-[-4deg] font-serif text-3xl italic text-volt md:block" aria-hidden="true">
            version 7. the good one.
          </span>
        </div>
      </div>
    </section>
  );
}

/* ---------------- CTA ---------------- */

export function MarketingCTA() {
  return (
    <section className="grain grain-light relative overflow-hidden bg-volt px-5 py-28 text-chalk md:px-10 md:py-40" aria-labelledby="mkt-cta">
      <div className="relative z-[2] mx-auto max-w-[1600px]">
        <p className="font-serif text-2xl italic text-lime md:text-3xl">Your turn.</p>
        <h2 id="mkt-cta" className="mt-2 font-display uppercase leading-[0.84] text-[clamp(3.6rem,11vw,12rem)]">
          Got something
          <br />
          <span className="text-lime">worth saying?</span>
        </h2>
        <div className="mt-12 grid gap-10 md:grid-cols-12">
          <p className="max-w-md font-sans text-lg leading-relaxed text-chalk/80 md:col-span-6">
            Tell me what you are launching, who needs to hear it, and when. I will come back with honest questions and, usually, a first idea.
          </p>
          <div className="flex flex-wrap gap-3 md:col-span-6 md:justify-end md:self-end">
            <Pill href={`mailto:${site.email}?subject=${encodeURIComponent("New project")}`} tone="lime" size="lg">
              Email me
            </Pill>
            <Pill href="/contact" tone="line-chalk" size="lg">
              Contact page
            </Pill>
            <Pill href="/theatre" tone="line-chalk" size="lg">
              See the theatre side
            </Pill>
          </div>
        </div>
      </div>
    </section>
  );
}
