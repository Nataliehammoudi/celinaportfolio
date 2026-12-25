import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { productions } from "@/content/theatre";
import type { MediaItem } from "@/content/types";
import { MediaFrame } from "@/components/media/MediaFrame";
import { MediaGallery } from "@/components/media/MediaGallery";
import { Pill, ArrowIcon } from "@/components/ui/Pill";
import { Reveal } from "@/components/ui/Reveal";
import { Valance } from "@/components/theatre/Curtain";
import { cn } from "@/lib/cn";
import { hasMedia, realMedia } from "@/lib/media";
import { FestivalList } from "@/components/theatre/TheatreExtras";

type Params = { slug: string };

export function generateStaticParams() {
  return productions.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const p = productions.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: `${p.title} | Theatre`,
    description: p.logline,
    openGraph: { title: p.title, description: p.logline, images: p.cover?.src ? [p.cover.src] : undefined },
  };
}

export default async function ProductionPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const i = productions.findIndex((p) => p.slug === slug);
  if (i === -1) notFound();
  const p = productions[i];
  const next = productions[(i + 1) % productions.length];

  const posterImg = hasMedia(p.poster) ? p.poster : hasMedia(p.cover) ? { ...p.cover, ratio: "2/3" as const } : undefined;

  const billing = [
    ["Role", p.role],
    ["Director", p.director],
    ["Company", p.company],
    ["Venue", p.venue],
    ["Written by", p.writer],
    ["Year", p.year],
  ].filter(([, v]) => v) as [string, string][];

  return (
    <article className="theme-theatre bg-pit text-cream">
      {/* Programme cover */}
      <header className="grain grain-light relative overflow-hidden bg-velvet px-5 pb-20 pt-32 md:px-10 md:pb-28 md:pt-40">
        <Valance />
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(ellipse 40% 60% at 30% 40%, rgba(255,226,170,0.18), transparent 70%)" }}
          aria-hidden="true"
        />
        <div className={cn("relative z-[2] mx-auto grid max-w-[1400px] items-center gap-12", posterImg ? "md:grid-cols-12" : "")}>
          {posterImg && (
            <div className="mx-auto w-[72%] md:col-span-5 md:w-full">
              <div className="rotate-[-1.5deg] bg-cream p-3 shadow-[0_40px_60px_-24px_rgba(0,0,0,0.95)] md:p-4">
                <MediaFrame item={posterImg} priority sizes="(min-width: 768px) 40vw, 72vw" />
              </div>
            </div>
          )}
          <div className={posterImg ? "md:col-span-6 md:col-start-7" : "mx-auto w-full max-w-4xl"}>
            <Pill href="/theatre#programme" tone="line-gold" arrow="left" size="sm">
              The programme
            </Pill>
            <p className="mt-8 font-sans text-[0.72rem] uppercase tracking-[0.35em] text-gold">{p.company ? `${p.company} presents` : p.genre}</p>
            <h1 className="mt-3 font-serif italic leading-[0.96] text-[clamp(3.2rem,8vw,7.5rem)]">{p.title}</h1>
            {p.titleAr && (
              <p lang="ar" dir="rtl" className="mt-2 text-left font-arabic text-3xl text-gold">
                {p.titleAr}
              </p>
            )}
            <p className="mt-4 font-serif text-2xl leading-snug text-cream/85">{p.logline}</p>

            <dl className="mt-10 space-y-3 border-t border-gold/40 pt-6">
              {billing.map(([k, v]) => (
                <div key={k} className="flex items-baseline font-sans text-sm">
                  <dt className="uppercase tracking-[0.18em] text-gold">{k}</dt>
                  <span className="leader text-gold" aria-hidden="true" />
                  <dd className="font-serif text-xl italic">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </header>

      {/* Lead photograph */}
      {hasMedia(p.cover) && (
        <div className="px-5 pt-16 md:px-10 md:pt-24">
          <div className="relative mx-auto aspect-[4/3] max-w-[1400px] md:aspect-[16/9]">
            <MediaFrame item={p.cover} fill sizes="100vw" />
          </div>
        </div>
      )}

      {/* Synopsis & involvement */}
      {(p.synopsis || p.involvement || p.roleDescription) && (
        <section className="px-5 py-20 md:px-10 md:py-28">
          <Reveal className="relative mx-auto max-w-[1400px] bg-cream p-7 text-velvet md:p-14">
            <div className="absolute inset-2 border border-velvet/25 md:inset-3" aria-hidden="true" />
            <div className="relative grid gap-12 md:grid-cols-2 md:gap-16">
              {p.synopsis && (
                <div>
                  <h2 className="font-sans text-[0.7rem] font-bold uppercase tracking-[0.3em] text-crimson">Synopsis</h2>
                  <p className="mt-4 font-serif text-2xl leading-snug first-letter:float-left first-letter:mr-2 first-letter:text-7xl first-letter:leading-[0.8] first-letter:text-crimson">
                    {p.synopsis}
                  </p>
                </div>
              )}
              <div className="space-y-10">
                {p.roleDescription && (
                  <div>
                    <h2 className="font-sans text-[0.7rem] font-bold uppercase tracking-[0.3em] text-crimson">The role</h2>
                    <p className="mt-4 font-serif text-xl leading-snug">{p.roleDescription}</p>
                  </div>
                )}
                {p.involvement && (
                  <div>
                    <h2 className="font-sans text-[0.7rem] font-bold uppercase tracking-[0.3em] text-crimson">My involvement</h2>
                    <p className="mt-4 font-sans text-base leading-relaxed text-velvet/90">{p.involvement}</p>
                  </div>
                )}
              </div>
            </div>
          </Reveal>
        </section>
      )}

      {p.festivals && p.festivals.length > 0 && (
        <section className="px-5 pb-20 md:px-10 md:pb-28">
          <div className="mx-auto max-w-[1400px]">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
              <h2 className="font-serif text-5xl italic leading-none md:text-7xl">Festivals &amp; awards</h2>
              <span className="font-sans text-[0.72rem] uppercase tracking-[0.25em] text-gold">Where it played</span>
            </div>
            <FestivalList festivals={p.festivals} />
          </div>
        </section>
      )}

      <Block title="On stage" kicker="Performance photographs" items={p.performance} variant="masonry" />
      <Block title="In the room" kicker="Rehearsal photographs" items={p.rehearsal} variant="filmstrip" band="bg-velvet" />
      <Block title="Behind the scenes" kicker="Backstage, costume, props" items={p.backstage} variant="scrapbook" band="bg-crimson" />
      <Block title="On film" kicker="Trailer, scenes and monologues" items={p.videos} variant="pair" />
      <Block title="The company" kicker="Cast photographs" items={p.cast} variant="pair" band="bg-velvet" />

      {/* Credits */}
      {p.credits && p.credits.length > 0 && (
        <section className="px-5 py-20 md:px-10 md:py-28">
          <div className="mx-auto max-w-4xl border-4 border-double border-gold/60 p-6 md:p-12">
            <h2 className="text-center font-sans text-[0.72rem] uppercase tracking-[0.35em] text-gold">Production credits</h2>
            <p className="mt-2 text-center font-serif text-4xl italic">The people who made it</p>
            <ul className="mt-10 grid gap-x-12 gap-y-4 sm:grid-cols-2">
              {p.credits.map((c, k) => (
                <li key={k} className="flex items-baseline font-sans text-sm">
                  <span className="uppercase tracking-[0.16em] text-cream/70">{c.role}</span>
                  <span className="leader text-gold" aria-hidden="true" />
                  <span className="font-serif text-lg italic">{c.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Notes */}
      {p.notes && (
        <section className="px-5 pb-24 md:px-10">
          <figure className="mx-auto max-w-3xl text-center">
            <span className="font-serif text-7xl leading-none text-gold" aria-hidden="true">“</span>
            <blockquote className="-mt-6 font-serif text-[clamp(1.6rem,3vw,2.4rem)] italic leading-snug">{p.notes}</blockquote>
            <figcaption className="mt-4 font-sans text-xs uppercase tracking-[0.25em] text-gold">Notes, kept after closing night</figcaption>
          </figure>
        </section>
      )}

      {/* Next production */}
      <Link
        href={`/theatre/${next.slug}`}
        className="group relative block overflow-hidden border-t border-gold/30 bg-velvet px-5 py-16 transition-colors duration-500 hover:bg-curtain md:px-10 md:py-24"
      >
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-end justify-between gap-6">
          <div>
            <span className="font-sans text-xs uppercase tracking-[0.3em] text-gold">Next in the archive</span>
            <p className="mt-2 font-serif italic leading-[0.96] text-[clamp(3rem,8vw,7.5rem)]">{next.title}</p>
          </div>
          <ArrowIcon className="h-14 w-14 text-gold transition-transform duration-500 group-hover:translate-x-3 md:h-20 md:w-20" />
        </div>
      </Link>
    </article>
  );
}

function Block({
  title,
  kicker,
  items,
  variant,
  band,
}: {
  title: string;
  kicker: string;
  items?: MediaItem[];
  variant: "masonry" | "filmstrip" | "scrapbook" | "pair";
  band?: string;
}) {
  if (!realMedia(items).length) return null;
  return (
    <section className={cn("px-5 py-20 md:px-10 md:py-24", band)}>
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-3 border-b border-gold/30 pb-5">
          <h2 className="font-serif text-5xl italic leading-none md:text-7xl">{title}</h2>
          <span className="font-sans text-[0.72rem] uppercase tracking-[0.25em] text-gold">{kicker}</span>
        </div>
        <MediaGallery items={items} variant={variant} captions captionClass="font-serif text-base italic text-cream/70" />
      </div>
    </section>
  );
}
