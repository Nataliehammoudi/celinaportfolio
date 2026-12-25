import Link from "next/link";
import { productions, experience, theatreVideos, theatreGallery } from "@/content/theatre";
import { site } from "@/content/site";
import type { Production } from "@/content/types";
import { MediaFrame } from "../media/MediaFrame";
import { MediaGallery } from "../media/MediaGallery";
import { ArrowIcon } from "../ui/Pill";
import { Reveal } from "../ui/Reveal";
import { SectionLabel } from "../ui/SectionLabel";
import { Sparkle } from "../ui/Scribble";
import { ClosingCurtain } from "./ClosingCurtain";

/* ---------------- Programme note ---------------- */

export function TheatreIntro() {
  return (
    <section className="grain grain-light relative overflow-hidden bg-pit px-5 py-24 text-cream md:px-10 md:py-32" aria-labelledby="note-title">
      <div className="relative z-[2] mx-auto grid max-w-[1400px] items-center gap-12 md:grid-cols-12">
        <div className="relative mx-auto w-[80%] md:col-span-4 md:w-full">
          <div className="rotate-[-2deg] border border-gold/40 bg-velvet p-3 shadow-[0_30px_50px_-20px_rgba(0,0,0,0.9)]">
            <MediaFrame item={{ type: "image", src: "", alt: "Portrait in rehearsal", ratio: "3/4", tone: "crimson", label: "Portrait, in the wings" }} sizes="(min-width: 768px) 30vw, 80vw" />
            <p className="mt-2 font-serif text-sm italic text-cream/70">Fig. a, somewhere backstage</p>
          </div>
        </div>

        <Reveal className="md:col-span-7 md:col-start-6">
          <div className="relative bg-cream p-7 text-velvet shadow-[0_40px_60px_-30px_rgba(0,0,0,0.9)] md:p-12">
            <div className="absolute inset-2 border border-velvet/25" aria-hidden="true" />
            <p className="relative font-sans text-[0.7rem] font-bold uppercase tracking-[0.3em] text-crimson">A note in the programme</p>
            <h2 id="note-title" className="relative mt-3 font-serif text-5xl italic leading-none md:text-6xl">
              Why I keep coming back.
            </h2>
            {/* EDIT YOUR THEATRE INTRODUCTION HERE */}
            <div className="relative mt-6 space-y-4 font-serif text-xl leading-snug md:text-[1.4rem]">
              <p className="first-letter:float-left first-letter:mr-2 first-letter:mt-1 first-letter:font-serif first-letter:text-7xl first-letter:not-italic first-letter:leading-[0.8] first-letter:text-crimson">
                I came to theatre for the applause and stayed for the rehearsal room. The part nobody sees, where a scene falls apart on Tuesday and somehow works by Thursday, is still my favourite place to be.
              </p>
              <p>
                This is a record of the rooms I have stood in. Some roles were large. Some were three lines and a tray of drinks. Every one of them taught me something about listening.
              </p>
            </div>
            <p className="relative mt-8 font-serif text-2xl italic text-crimson">{site.firstName}, from the wings</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Programme list ---------------- */

export function TheatreProgramme() {
  return (
    <section id="programme" className="scroll-mt-24 bg-velvet px-5 py-24 text-cream md:px-10 md:py-32" aria-labelledby="programme-title">
      <div className="mx-auto max-w-[1400px]">
        <div className="border-y-4 border-double border-gold/70 py-6 text-center">
          <p className="font-sans text-[0.7rem] uppercase tracking-[0.35em] text-gold">The programme</p>
          <h2 id="programme-title" className="mt-2 font-serif text-huge italic">In order of appearance</h2>
        </div>

        <ol className="mt-4">
          {experience.map((e, i) => {
            const href = e.slug ? `/theatre/${e.slug}` : e.href;
            const row = (
              <div className="grid grid-cols-[3.5rem_1fr_auto] items-baseline gap-x-4 gap-y-1 py-6 md:grid-cols-12 md:py-7">
                <span className="font-serif text-xl italic text-gold md:col-span-1">{e.year || "·"}</span>
                <span className="md:col-span-5">
                  <span className="block font-serif text-3xl leading-tight md:text-4xl">{e.production}</span>
                  {e.productionAr && (
                    <span lang="ar" dir="rtl" className="mt-1 block text-left font-arabic text-lg text-cream/60">
                      {e.productionAr}
                    </span>
                  )}
                </span>
                <span className="col-start-2 font-sans text-sm uppercase tracking-[0.14em] text-cream/90 md:col-span-3 md:col-start-auto">
                  {e.role}
                  {e.medium === "screen" && <span className="ml-2 rounded-full border border-gold/60 px-2 py-0.5 text-[0.6rem] text-gold">Film</span>}
                </span>
                <span className="col-start-2 font-sans text-sm text-cream/70 md:col-span-2 md:col-start-auto">
                  <span className="opacity-70">dir.</span> {e.director}
                  {e.company && <span className="block opacity-80">{e.company}</span>}
                </span>
                <span className="col-start-3 row-start-1 justify-self-end md:col-span-1 md:col-start-auto md:row-start-auto">
                  {href ? (
                    <span className="grid h-10 w-10 place-items-center rounded-full border border-gold/60 text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-pit">
                      <ArrowIcon className="h-4 w-4" />
                    </span>
                  ) : (
                    <span className="font-sans text-[0.65rem] uppercase tracking-[0.2em] text-cream/40">Credit</span>
                  )}
                </span>
                {e.description && <p className="col-span-full mt-2 max-w-2xl font-sans text-sm text-cream/60 md:col-start-2">{e.description}</p>}
              </div>
            );
            return (
              <li key={i} className="border-b border-gold/25">
                {href ? (
                  <Link href={href} className="group block transition-colors duration-300 hover:bg-crimson/40 md:px-3">
                    {row}
                  </Link>
                ) : (
                  <div className="md:px-3">{row}</div>
                )}
              </li>
            );
          })}
        </ol>
        <p className="mt-6 text-center font-serif text-lg italic text-cream/60">Running time: still going. No interval.</p>
      </div>
    </section>
  );
}

/* ---------------- Productions archive ---------------- */

export function TheatreArchive() {
  return (
    <section className="grain grain-light relative bg-pit px-5 py-24 text-cream md:px-10 md:py-32" aria-labelledby="archive-title">
      <div className="relative z-[2] mx-auto max-w-[1500px]">
        <div className="mb-16 flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionLabel index="II" className="mb-6 text-gold">The archive</SectionLabel>
            <h2 id="archive-title" className="font-serif text-giant italic">
              Productions
            </h2>
          </div>
          <p className="max-w-sm font-sans leading-relaxed text-cream/70">
            Open any production for the full programme: photographs, clips, credits and my notes from the room.
          </p>
        </div>

        <div className="space-y-28 md:space-y-40">
          {productions.map((p, i) => (
            <ProductionFeature key={p.slug} production={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

/** Arabic title plus a short festival and awards summary */
function ProductionExtras({ p }: { p: Production }) {
  const fests = p.festivals ?? [];
  const awards = fests.flatMap((f) => f.awards ?? []);
  return (
    <>
      {p.titleAr && (
        <p lang="ar" dir="rtl" className="mt-2 text-left font-arabic text-2xl text-cream/60">
          {p.titleAr}
        </p>
      )}
      {fests.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="font-sans text-[0.68rem] uppercase tracking-[0.18em] text-cream/70">
            {fests.length} {fests.length === 1 ? "stage" : "stages & festivals"}
            {awards.length > 0 && ` · ${awards.length} ${awards.length === 1 ? "award" : "awards"}`}
          </span>
          {awards.slice(0, 2).map((a) => (
            <span key={a} className="rounded-full border border-gold/60 px-2.5 py-1 font-sans text-[0.62rem] uppercase tracking-[0.12em] text-gold">
              {a}
            </span>
          ))}
        </div>
      )}
    </>
  );
}

function ProductionMeta({ p }: { p: Production }) {
  return (
    <p className="font-sans text-[0.72rem] uppercase tracking-[0.2em] text-gold">
      {[p.year, p.company, p.genre].filter(Boolean).join(" · ")}
      {p.isPlaceholder && <span className="ml-2 rounded-full border border-gold/50 px-2 py-0.5 text-[0.6rem]">Placeholder</span>}
    </p>
  );
}

function ProductionFeature({ production: p, index }: { production: Production; index: number }) {
  const href = `/theatre/${p.slug}`;
  const flip = index % 4 === 1;

  if (p.layout === "spread") {
    return (
      <Reveal>
        <Link href={href} className="group block" aria-label={`${p.title}: open production`}>
          <div className="grid items-end gap-8 md:grid-cols-12">
            <div className="relative md:col-span-8">
              <MediaFrame static item={p.cover} sizes="(min-width: 768px) 66vw, 100vw" />
              {p.poster && (
                <div className="absolute -bottom-10 right-4 w-[34%] rotate-[3deg] border-4 border-cream shadow-[0_24px_40px_-12px_rgba(0,0,0,0.85)] transition-transform duration-500 group-hover:rotate-0 md:-right-16 md:w-[30%]">
                  <MediaFrame static minimal item={p.poster} sizes="20vw" />
                </div>
              )}
            </div>
            <div className="mt-8 md:col-span-4 md:mt-0 md:pl-14">
              <ProductionMeta p={p} />
              <h3 className="mt-3 font-serif text-[clamp(3rem,6vw,5.5rem)] italic leading-[0.96] transition-colors group-hover:text-gold">{p.title}</h3>
              <ProductionExtras p={p} />
              <p className="mt-3 font-sans text-sm uppercase tracking-[0.16em] text-cream/80">as {p.role}</p>
              <p className="mt-4 font-serif text-xl leading-snug text-cream/85">{p.logline}</p>
              <span className="mt-6 inline-flex items-center gap-2 border-b border-gold pb-1 font-sans text-xs font-bold uppercase tracking-[0.18em] text-gold">
                Open the programme <ArrowIcon className="transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </div>
        </Link>
      </Reveal>
    );
  }

  if (p.layout === "filmstrip") {
    const frames = [p.cover, ...(p.rehearsal ?? [])].slice(0, 5);
    return (
      <Reveal>
        <Link href={href} className="group block" aria-label={`${p.title}: open production`}>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <ProductionMeta p={p} />
              <h3 className="mt-3 font-serif text-[clamp(3rem,6vw,5.5rem)] italic leading-[0.96] transition-colors group-hover:text-gold">{p.title}</h3>
              <ProductionExtras p={p} />
            </div>
            <div className="max-w-sm">
              <p className="font-sans text-sm uppercase tracking-[0.16em] text-cream/80">as {p.role}</p>
              <p className="mt-2 font-serif text-xl leading-snug text-cream/85">{p.logline}</p>
            </div>
          </div>
          <div className="-mx-5 bg-[#0c0506] py-3 md:mx-0">
            <div className="h-3" style={{ backgroundImage: "radial-gradient(circle, #F1E4CB 0 3px, transparent 3.5px)", backgroundSize: "22px 12px", backgroundRepeat: "repeat-x" }} aria-hidden="true" />
            <div className="no-scrollbar flex gap-2 overflow-x-auto px-2 py-2.5">
              {frames.map((f, k) => (
                <div key={k} className="w-[60vw] shrink-0 sm:w-[36vw] md:w-[calc(20%-0.4rem)]">
                  <MediaFrame static item={{ ...f, ratio: "4/3" }} sizes="22vw" />
                  <p className="mt-1.5 flex justify-between font-sans text-[0.62rem] uppercase tracking-[0.16em] text-cream/55">
                    <span>{f.label}</span>
                    <span>{String(k + 1).padStart(2, "0")}A</span>
                  </p>
                </div>
              ))}
            </div>
            <div className="h-3" style={{ backgroundImage: "radial-gradient(circle, #F1E4CB 0 3px, transparent 3.5px)", backgroundSize: "22px 12px", backgroundRepeat: "repeat-x" }} aria-hidden="true" />
          </div>
          <span className="mt-6 inline-flex items-center gap-2 border-b border-gold pb-1 font-sans text-xs font-bold uppercase tracking-[0.18em] text-gold">
            Open the programme <ArrowIcon className="transition-transform group-hover:translate-x-1" />
          </span>
        </Link>
      </Reveal>
    );
  }

  // poster: vintage playbill
  return (
    <Reveal>
      <Link href={href} className="group block" aria-label={`${p.title}: open production`}>
        <div className="grid items-center gap-10 md:grid-cols-12">
          <div className={`md:col-span-5 ${flip ? "md:order-2 md:col-start-8" : "md:col-start-2"}`}>
            <div className="mx-auto max-w-[320px] bg-cream p-4 md:max-w-[420px] text-velvet shadow-[0_40px_60px_-30px_rgba(0,0,0,0.95)] transition-transform duration-500 group-hover:-rotate-1 md:p-5">
              <div className="border-4 border-double border-velvet/70 p-3 text-center">
                <p className="font-sans text-[0.6rem] uppercase tracking-[0.3em]">{p.company ? `${p.company} presents` : p.genre}</p>
                <p className="my-2 font-serif text-4xl italic leading-none">{p.title}</p>
                <MediaFrame static minimal item={p.poster ?? p.cover} sizes="30vw" />
                <div className="mt-3 flex items-center justify-between font-sans text-[0.6rem] uppercase tracking-[0.2em]">
                  <span>{p.year || p.role}</span>
                  <Sparkle className="h-3 w-3 text-crimson" />
                  <span>dir. {p.director}</span>
                </div>
              </div>
            </div>
          </div>
          <div className={`md:col-span-5 ${flip ? "md:order-1 md:col-start-2" : "md:col-start-8"}`}>
            <ProductionMeta p={p} />
            <h3 className="mt-3 font-serif text-[clamp(3rem,6vw,5.5rem)] italic leading-[0.96] transition-colors group-hover:text-gold">{p.title}</h3>
              <ProductionExtras p={p} />
            <p className="mt-3 font-sans text-sm uppercase tracking-[0.16em] text-cream/80">as {p.role}</p>
            <p className="mt-4 font-serif text-xl leading-snug text-cream/85">{p.logline}</p>
            <span className="mt-6 inline-flex items-center gap-2 border-b border-gold pb-1 font-sans text-xs font-bold uppercase tracking-[0.18em] text-gold">
              Open the programme <ArrowIcon className="transition-transform group-hover:translate-x-1" />
            </span>
          </div>
        </div>
      </Link>
    </Reveal>
  );
}

/* ---------------- Video ---------------- */

export function TheatreVideos() {
  return (
    <section className="grain grain-light relative bg-velvet px-5 py-24 text-cream md:px-10 md:py-32" aria-labelledby="scenes-title">
      <div className="relative z-[2] mx-auto max-w-[1500px]">
        <div className="mb-12 grid gap-6 md:grid-cols-12">
          <div className="md:col-span-7">
            <SectionLabel index="IV" className="mb-6 text-gold">On film</SectionLabel>
            <h2 id="scenes-title" className="font-serif text-giant italic">
              Scenes &amp; <span className="text-gold">monologues</span>
            </h2>
          </div>
          <p className="max-w-sm font-sans leading-relaxed text-cream/70 md:col-span-4 md:col-start-9 md:self-end">
            Recorded work, trailers and rehearsal footage. Nothing plays until you press play.
          </p>
        </div>
        <MediaGallery items={theatreVideos} variant="pair" captions captionClass="font-serif text-base italic text-cream/70" />
      </div>
    </section>
  );
}

/* ---------------- Gallery ---------------- */

export function TheatreGallery() {
  return (
    <section className="relative overflow-hidden bg-crimson px-5 py-24 text-cream md:px-10 md:py-32" aria-labelledby="moments-title">
      <div className="absolute inset-0 opacity-[0.12] mix-blend-overlay" style={{ backgroundImage: "var(--grain)" }} aria-hidden="true" />
      <div className="relative mx-auto max-w-[1400px]">
        <div className="mb-16 text-center">
          <SectionLabel index="V" className="mb-4 justify-center text-gold">The scrapbook</SectionLabel>
          <h2 id="moments-title" className="font-serif text-giant italic">Moments</h2>
          <p className="mx-auto mt-4 max-w-md font-sans text-cream/75">Pinned, taped and slightly crooked. Click anything to see it properly.</p>
        </div>
        <MediaGallery items={theatreGallery} variant="scrapbook" />
      </div>
    </section>
  );
}

/* ---------------- Closing ---------------- */

export function TheatreClosing() {
  return <ClosingCurtain />;
}
