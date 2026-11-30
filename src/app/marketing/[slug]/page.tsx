import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/content/marketing";
import type { MediaItem, Ratio } from "@/content/types";
import { MediaFrame } from "@/components/media/MediaFrame";
import { MediaGallery } from "@/components/media/MediaGallery";
import { Pill, ArrowIcon } from "@/components/ui/Pill";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { cn } from "@/lib/cn";

type Params = { slug: string };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: `${p.title} | Marketing`,
    description: p.summary,
    openGraph: { title: p.title, description: p.summary, images: p.cover.src ? [p.cover.src] : undefined },
  };
}

const mdAspect: Record<Ratio, string> = {
  "16/9": "md:aspect-[16/9]",
  "21/9": "md:aspect-[21/9]",
  "3/2": "md:aspect-[3/2]",
  "4/3": "md:aspect-[4/3]",
  "1/1": "md:aspect-square",
  "4/5": "md:aspect-[4/5]",
  "3/4": "md:aspect-[3/4]",
  "2/3": "md:aspect-[2/3]",
  "9/16": "md:aspect-[9/16]",
};

const accentBand = {
  volt: "bg-volt text-chalk",
  lime: "bg-lime text-ink",
  blush: "bg-blush text-ink",
  ink: "bg-ink text-lime",
} as const;

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const i = projects.findIndex((p) => p.slug === slug);
  if (i === -1) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];
  const ratio = p.cover.ratio ?? "16/9";
  const portraitCover = ["9/16", "2/3", "3/4", "4/5"].includes(ratio);

  const chapters = [
    { n: "01", title: "The challenge", body: p.challenge },
    { n: "02", title: "Strategy & direction", body: p.strategy },
    { n: "03", title: "Execution", body: p.execution },
  ].filter((c) => c.body);

  return (
    <article className="bg-chalk">
      {/* Header */}
      <header className="px-5 pb-12 pt-28 md:px-10 md:pb-16 md:pt-36">
        <div className="mx-auto max-w-[1600px]">
          <div className="flex flex-wrap items-center gap-3">
            <Pill href="/marketing#work" tone="line-ink" arrow="left" size="sm">
              All work
            </Pill>
            <span className={cn("rounded-full px-3 py-1.5 font-sans text-[0.7rem] font-bold uppercase tracking-[0.14em]", accentBand[p.accent])}>
              {p.category}
            </span>
          </div>

          {p.isPlaceholder && (
            <p className="mt-6 inline-block border border-dashed border-ink/50 px-4 py-2 font-sans text-xs text-ink/70">
              Placeholder case study. Replace this content in <code className="font-bold">src/content/marketing.ts</code>.
            </p>
          )}

          <h1 className="mt-8 font-display uppercase leading-[0.84] text-[clamp(3.6rem,11vw,11.5rem)]">{p.title}</h1>

          <div className="mt-10 grid gap-10 md:grid-cols-12">
            <p className="font-sans text-xl leading-relaxed md:col-span-6 md:text-2xl">{p.intro ?? p.summary}</p>
            <dl className="grid grid-cols-2 gap-px self-start border-2 border-ink bg-ink md:col-span-5 md:col-start-8">
              {[
                ["Client", p.client],
                ["Role", p.role],
                ["Year", p.year],
                ["Discipline", p.tags.join(", ")],
              ].map(([k, v]) => (
                <div key={k} className="bg-chalk p-4">
                  <dt className="font-sans text-[0.65rem] uppercase tracking-[0.2em] text-ink/55">{k}</dt>
                  <dd className="mt-1 font-sans text-sm font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </header>

      {/* Cover */}
      {portraitCover ? (
        <div className={cn("grain grain-light relative py-14 md:py-20", accentBand[p.accent])}>
          <div className="relative z-[2] mx-auto w-[min(72vw,360px)]">
            <MediaFrame item={p.cover} priority sizes="360px" />
          </div>
        </div>
      ) : (
        <div className="px-5 md:px-10">
          <div className={cn("relative mx-auto aspect-[4/3] max-w-[1600px]", mdAspect[ratio])}>
            <MediaFrame item={p.cover} fill priority sizes="100vw" />
          </div>
        </div>
      )}

      {/* Overview */}
      {p.overview && (
        <section className="px-5 py-20 md:px-10 md:py-28">
          <div className="mx-auto grid max-w-[1600px] gap-6 md:grid-cols-12">
            <SectionLabel className="md:col-span-3">Overview</SectionLabel>
            <Reveal className="md:col-span-8">
              <p className="text-balance font-sans text-[clamp(1.5rem,2.8vw,2.6rem)] font-medium leading-[1.15] tracking-[-0.01em]">{p.overview}</p>
            </Reveal>
          </div>
        </section>
      )}

      {/* Chapters */}
      {chapters.length > 0 && (
        <section className={cn("px-5 md:px-10", p.overview ? "pb-20 md:pb-28" : "py-20 md:py-28")}>
          <div className="mx-auto max-w-[1600px] border-t-2 border-ink">
            {chapters.map((c) => (
              <Reveal key={c.n} className="grid gap-4 border-b border-ink/25 py-10 md:grid-cols-12 md:py-14">
                <span className="font-display text-6xl leading-none text-volt md:col-span-2 md:text-7xl">{c.n}</span>
                <h2 className="font-display text-4xl uppercase leading-none md:col-span-4 md:text-5xl">{c.title}</h2>
                <p className="font-sans text-lg leading-relaxed text-ink/85 md:col-span-6">{c.body}</p>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <MediaBlock title="Image gallery" note="Click any image to enlarge" items={p.gallery} variant="masonry" />
      <MediaBlock title="Video" note="Plays in the viewer with controls" items={p.videos} variant="pair" band="bg-ink text-chalk" />
      <MediaBlock title="Campaign assets" items={p.campaignAssets} variant="masonry" band="bg-lime text-ink" />
      <MediaBlock title="On the feed" note="Social content" items={p.social} variant="row" band="bg-volt text-chalk" />
      <MediaBlock title="Additional visuals" items={p.additional} variant="pair" />

      {/* Results */}
      {p.results && p.results.length > 0 ? (
        <section className="px-5 py-20 md:px-10 md:py-28">
          <div className="mx-auto max-w-[1600px]">
            <SectionLabel className="mb-10">Results</SectionLabel>
            <dl className="grid gap-px border-2 border-ink bg-ink sm:grid-cols-2 lg:grid-cols-4">
              {p.results.map((r) => (
                <div key={r.label} className="bg-chalk p-6">
                  <dd className="font-display text-6xl leading-none md:text-7xl">{r.value}</dd>
                  <dt className="mt-3 font-sans text-sm uppercase tracking-[0.12em] text-ink/70">{r.label}</dt>
                </div>
              ))}
            </dl>
          </div>
        </section>
      ) : (
        p.isPlaceholder &&
        p.resultsNote && (
          <section className="px-5 py-16 md:px-10">
            <div className="mx-auto max-w-[1600px] border-2 border-dashed border-ink/40 p-6 md:p-10">
              <SectionLabel className="mb-3">Results</SectionLabel>
              <p className="max-w-2xl font-sans text-ink/70">{p.resultsNote}</p>
            </div>
          </section>
        )
      )}

      {/* Credits */}
      {p.credits && p.credits.length > 0 && (
        <section className="px-5 pb-20 md:px-10">
          <div className="mx-auto grid max-w-[1600px] gap-6 border-t-2 border-ink pt-8 md:grid-cols-12">
            <SectionLabel className="md:col-span-3">Credits</SectionLabel>
            <ul className="grid gap-x-10 gap-y-3 sm:grid-cols-2 md:col-span-8">
              {p.credits.map((c, k) => (
                <li key={k} className="flex items-baseline font-sans text-sm">
                  <span className="uppercase tracking-[0.12em] text-ink/60">{c.role}</span>
                  <span className="leader" aria-hidden="true" />
                  <span className="font-medium">{c.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Next */}
      <Link
        href={`/marketing/${next.slug}`}
        className="group grain grain-light relative block overflow-hidden bg-volt px-5 py-16 text-chalk transition-colors duration-500 hover:bg-lime hover:text-ink md:px-10 md:py-24"
      >
        <div className="relative z-[2] mx-auto flex max-w-[1600px] flex-wrap items-end justify-between gap-6">
          <div>
            <span className="font-sans text-xs uppercase tracking-[0.2em] opacity-80">Next case study</span>
            <p className="mt-2 font-display uppercase leading-[0.86] text-[clamp(3rem,9vw,9rem)]">{next.title}</p>
          </div>
          <ArrowIcon className="h-16 w-16 transition-transform duration-500 group-hover:translate-x-3 md:h-24 md:w-24" />
        </div>
      </Link>
    </article>
  );
}

function MediaBlock({
  title,
  note,
  items,
  variant,
  band,
}: {
  title: string;
  note?: string;
  items?: MediaItem[];
  variant: "masonry" | "row" | "pair";
  band?: string;
}) {
  if (!items?.length) return null;
  return (
    <section className={cn("px-5 py-20 md:px-10 md:py-24", band)}>
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-5xl uppercase leading-none md:text-7xl">{title}</h2>
          {note && <span className="font-serif text-xl italic opacity-80">{note}</span>}
        </div>
        <MediaGallery items={items} variant={variant} captions />
      </div>
    </section>
  );
}
