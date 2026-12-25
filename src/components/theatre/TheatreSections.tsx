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
import { hasMedia, realMedia } from "@/lib/media";

/* ---------------- Programme note ---------------- */

export function TheatreIntro() {
  return (
    <section className="grain grain-light relative overflow-hidden bg-pit px-5 py-24 text-cream md:px-10 md:py-32" aria-labelledby="note-title">
      <div className="relative z-[2] mx-auto grid max-w-[1400px] items-center gap-12 md:grid-cols-12">
        {/* Dramatis personae: the parts she has played and the jobs she has done */}
        <div className="relative md:col-span-4">
          <div className="rotate-[-1.5deg] border border-gold/50 bg-velvet p-6 shadow-[0_30px_50px_-20px_rgba(0,0,0,0.9)] md:p-7">
            <p className="text-center font-sans text-[0.62rem] uppercase tracking-[0.32em] text-gold">Roles</p>
            <p className="mt-1 text-center font-serif text-3xl italic">On stage and screen</p>
            <ul className="mt-5 space-y-3 border-t border-gold/30 pt-4 font-sans text-sm">
              {[
                ["Fatima", "Moon (Mond), film"],
                ["Kristin", "Miss Julie"],
                ["Martha", "The Misunderstanding"],
                ["The Train Conductor", "Me, Torment and Your Love"],
                ["The Manager", "Me, Torment and Your Love"],
                ["Assistant Director", "Me, Torment and Your Love"],
                ["Stage Manager", "Autumn of Women"],
              ].map(([role, show]) => (
                <li key={role + show} className="flex items-baseline">
                  <span className="font-serif text-lg italic text-cream">{role}</span>
                  <span className="leader text-gold" aria-hidden="true" />
                  <span className="text-right text-[0.7rem] uppercase tracking-[0.12em] text-cream/65">{show}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Reveal className="md:col-span-7 md:col-start-6">
          <div className="relative bg-cream p-7 text-velvet shadow-[0_40px_60px_-30px_rgba(0,0,0,0.9)] md:p-12">
            <div className="absolute inset-2 border border-velvet/25" aria-hidden="true" />
            <p className="relative font-sans text-[0.7rem] font-bold uppercase tracking-[0.3em] text-crimson">An introduction</p>
            <h2 id="note-title" className="relative mt-3 font-serif text-5xl italic leading-none md:text-6xl">
              Every part of the stage.
            </h2>
            {/* EDIT YOUR THEATRE INTRODUCTION HERE */}
            <div className="relative mt-6 space-y-4 font-serif text-xl leading-snug md:text-[1.4rem]">
              <p className="first-letter:float-left first-letter:mr-2 first-letter:mt-1 first-letter:font-serif first-letter:text-7xl first-letter:not-italic first-letter:leading-[0.8] first-letter:text-crimson">
                I trained at the Institute of Fine Arts, and since then I have worked in many parts of a production: playing Kristin in Miss Julie and Martha in The Misunderstanding, assisting the director on Me, Torment and Your Love, and serving as stage manager on Autumn of Women.
              </p>
              <p>
                Several of these productions went on from the University of Jordan to festivals in Jordan and Egypt. In 2024 I played Fatima in Kurdwin Ayub's film Moon, my first feature. Each experience has taught me something about the craft and about the people I share it with.
              </p>
            </div>
            <p className="relative mt-8 font-serif text-2xl italic text-crimson">{site.firstName}</p>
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
          <h2 id="programme-title" className="mt-2 font-serif text-huge italic">Productions & roles</h2>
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
        <p className="mt-6 text-center font-serif text-lg italic text-cream/60">2021 to today</p>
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
            Open any production to see my role, the full credits, and the festivals and awards it received.
          </p>
        </div>

        <div className="space-y-16 md:space-y-20">
          {productions.map((p, i) => (
            <ProductionFeature key={p.slug} production={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductionMeta({ p }: { p: Production }) {
  return (
    <p className="font-sans text-[0.72rem] uppercase tracking-[0.2em] text-gold">
      {[p.year, p.company, p.genre].filter(Boolean).join(" · ")}
    </p>
  );
}

/**
 * One production as a programme entry. Text-first; if the production has a real
 * cover or poster image, it appears on the right.
 */
function ProductionFeature({ production: p, index }: { production: Production; index: number }) {
  const href = `/theatre/${p.slug}`;
  const image = hasMedia(p.poster) ? p.poster : hasMedia(p.cover) ? p.cover : undefined;
  const fests = p.festivals ?? [];
  return (
    <Reveal>
      <Link href={href} className="group block border-t border-gold/30 pt-10 transition-colors md:pt-14" aria-label={`${p.title}: open production`}>
        <div className="grid gap-8 md:grid-cols-12 md:gap-10">
          <span className="font-serif text-[clamp(3.5rem,7vw,6.5rem)] italic leading-none text-gold/40 transition-colors group-hover:text-gold md:col-span-2" aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </span>

          <div className="md:col-span-6">
            <ProductionMeta p={p} />
            <h3 className="mt-3 font-serif text-[clamp(2.8rem,5.4vw,5rem)] italic leading-[0.98] transition-colors group-hover:text-gold">{p.title}</h3>
            {p.titleAr && (
              <p lang="ar" dir="rtl" className="mt-2 text-left font-arabic text-2xl text-cream/60">
                {p.titleAr}
              </p>
            )}
            <p className="mt-5 font-sans text-sm uppercase tracking-[0.16em] text-cream/85">
              as {p.role} <span className="text-cream/50">· dir. {p.director}</span>
            </p>
            <p className="mt-4 max-w-xl font-serif text-xl leading-snug text-cream/85">{p.logline}</p>
            <span className="mt-6 inline-flex items-center gap-2 border-b border-gold pb-1 font-sans text-xs font-bold uppercase tracking-[0.18em] text-gold">
              Open the programme <ArrowIcon className="transition-transform group-hover:translate-x-1" />
            </span>
          </div>

          <div className="md:col-span-4">
            {image ? (
              <div className="rotate-[1.5deg] bg-cream p-2.5 shadow-[0_30px_50px_-20px_rgba(0,0,0,0.9)] transition-transform duration-500 group-hover:rotate-0">
                <MediaFrame static item={image} sizes="(min-width: 768px) 30vw, 90vw" />
              </div>
            ) : fests.length > 0 ? (
              <div className="relative bg-cream p-5 text-velvet shadow-[0_30px_50px_-24px_rgba(0,0,0,0.9)] transition-transform duration-500 group-hover:-rotate-1 md:p-6">
                <div className="absolute inset-1.5 border border-velvet/25" aria-hidden="true" />
                <p className="relative font-sans text-[0.62rem] font-bold uppercase tracking-[0.28em] text-crimson">Played at</p>
                <ul className="relative mt-3 space-y-3">
                  {fests.map((f) => (
                    <li key={f.name + (f.year ?? "")} className="border-b border-velvet/15 pb-3 last:border-0 last:pb-0">
                      <p className="font-serif text-xl leading-tight">
                        {f.name}
                        {f.year && <span className="ml-1.5 font-sans text-xs text-crimson">{f.year}</span>}
                      </p>
                      {f.place && <p className="font-sans text-[0.65rem] uppercase tracking-[0.16em] text-velvet/60">{f.place}</p>}
                      {f.awards && f.awards.length > 0 && (
                        <p className="mt-1.5 font-sans text-[0.68rem] font-medium uppercase leading-relaxed tracking-[0.08em] text-crimson">
                          {f.awards.join(" · ")}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="relative bg-cream p-5 text-velvet md:p-6">
                <div className="absolute inset-1.5 border border-velvet/25" aria-hidden="true" />
                <p className="relative font-sans text-[0.62rem] font-bold uppercase tracking-[0.28em] text-crimson">Credits</p>
                <ul className="relative mt-3 space-y-2">
                  {(p.credits ?? []).map((c, k) => (
                    <li key={k} className="flex items-baseline font-sans text-sm">
                      <span className="uppercase tracking-[0.12em] text-velvet/70">{c.role}</span>
                      <span className="leader" aria-hidden="true" />
                      <span className="font-serif text-lg italic">{c.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </Link>
    </Reveal>
  );
}

/* ---------------- Video ---------------- */

export function TheatreVideos() {
  const films = realMedia(theatreVideos).filter((v) => v.embed || v.src);
  if (!films.length) return null;
  return (
    <section className="grain grain-light relative bg-pit px-5 py-24 text-cream md:px-10 md:py-32" aria-labelledby="scenes-title">
      <div className="relative z-[2] mx-auto max-w-[1300px]">
        <div className="mb-12 grid gap-6 md:grid-cols-12">
          <div className="md:col-span-7">
            <SectionLabel index="IV" className="mb-6 text-gold">The film</SectionLabel>
            <h2 id="scenes-title" className="font-serif text-giant italic">
              Watch <span className="text-gold">the film</span>
            </h2>
          </div>
          <p className="max-w-sm font-sans leading-relaxed text-cream/70 md:col-span-4 md:col-start-9 md:self-end">
            Moon (Mond), Kurdwin Ayub&apos;s feature, in which I play Fatima. Press play, or open it full screen.
          </p>
        </div>
        <div className="space-y-12">
          {films.map((f) => (
            <figure key={f.embed ?? f.src}>
              <div className="border border-gold/40 bg-black p-2 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)] md:p-3">
                <div className="relative w-full overflow-hidden bg-black" style={{ aspectRatio: (f.ratio ?? "16/9").replace("/", " / ") }}>
                  {f.embed ? (
                    <iframe
                      src={f.embed}
                      title={f.alt}
                      className="absolute inset-0 h-full w-full"
                      allow="autoplay; fullscreen; picture-in-picture"
                      allowFullScreen
                      loading="lazy"
                    />
                  ) : (
                    <video src={f.src} poster={f.poster} controls preload="metadata" className="absolute inset-0 h-full w-full bg-black object-contain" />
                  )}
                </div>
              </div>
              {f.caption && <figcaption className="mt-4 font-serif text-lg italic text-cream/75">{f.caption}</figcaption>}
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Gallery ---------------- */

export function TheatreGallery() {
  if (!realMedia(theatreGallery).length) return null;
  return (
    <section className="relative overflow-hidden bg-crimson px-5 py-24 text-cream md:px-10 md:py-32" aria-labelledby="moments-title">
      <div className="absolute inset-0 opacity-[0.12] mix-blend-overlay" style={{ backgroundImage: "var(--grain)" }} aria-hidden="true" />
      <div className="relative mx-auto max-w-[1400px]">
        <div className="mb-16 text-center">
          <SectionLabel index="V" className="mb-4 justify-center text-gold">The scrapbook</SectionLabel>
          <h2 id="moments-title" className="font-serif text-giant italic">Moments</h2>
          <p className="mx-auto mt-4 max-w-md font-sans text-cream/75">Photographs from productions and rehearsals. Select any image to view it in full.</p>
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
