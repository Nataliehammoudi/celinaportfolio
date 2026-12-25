import { screen, credentials } from "@/content/theatre";
import type { Credential, Festival } from "@/content/types";
import { MediaFrame } from "../media/MediaFrame";
import { Reveal } from "../ui/Reveal";
import { SectionLabel } from "../ui/SectionLabel";
import { cn } from "@/lib/cn";

/** A small laurel mark used next to festival awards */
function Laurel({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 40" aria-hidden="true" className={cn("shrink-0", className)} fill="currentColor">
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <ellipse cx={9 + i * 1.2} cy={32 - i * 6} rx="2.4" ry="5" transform={`rotate(${-35 + i * 10} ${9 + i * 1.2} ${32 - i * 6})`} />
          <ellipse cx={39 - i * 1.2} cy={32 - i * 6} rx="2.4" ry="5" transform={`rotate(${35 - i * 10} ${39 - i * 1.2} ${32 - i * 6})`} />
        </g>
      ))}
    </svg>
  );
}

export function FestivalList({ festivals, tone = "dark" }: { festivals: Festival[]; tone?: "dark" | "light" }) {
  return (
    <ul className={cn("divide-y", tone === "dark" ? "divide-gold/25 border-y border-gold/25" : "divide-velvet/20 border-y border-velvet/20")}>
      {festivals.map((f, i) => (
        <li key={i} className="grid gap-2 py-4 sm:grid-cols-[1fr_auto] sm:items-baseline">
          <div>
            <p className="font-serif text-2xl leading-tight">
              {f.name}
              {f.year && <span className={cn("ml-2 font-sans text-sm not-italic", tone === "dark" ? "text-gold" : "text-crimson")}>{f.year}</span>}
            </p>
            {(f.nameAr || f.place) && (
              <p className="mt-1 flex flex-wrap items-baseline gap-x-3 font-sans text-xs uppercase tracking-[0.16em] opacity-70">
                {f.place && <span>{f.place}</span>}
                {f.nameAr && (
                  <span lang="ar" dir="rtl" className="font-arabic text-base normal-case tracking-normal">
                    {f.nameAr}
                  </span>
                )}
              </p>
            )}
          </div>
          {f.awards && f.awards.length > 0 && (
            <ul className="flex flex-wrap gap-2 sm:max-w-[28rem] sm:justify-end">
              {f.awards.map((a) => (
                <li
                  key={a}
                  className={cn(
                    "flex items-center gap-1.5 rounded-full px-3 py-1 font-sans text-[0.68rem] font-medium uppercase tracking-[0.1em]",
                    tone === "dark" ? "bg-gold text-pit" : "bg-velvet text-cream",
                  )}
                >
                  <Laurel className="h-3 w-3.5" />
                  {a}
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ul>
  );
}

/* ---------------- On screen ---------------- */

export function TheatreScreen() {
  if (!screen.length) return null;
  return (
    <section id="screen" className="grain grain-light relative scroll-mt-24 overflow-hidden bg-pit px-5 py-24 text-cream md:px-10 md:py-32" aria-labelledby="screen-title">
      <div className="relative z-[2] mx-auto max-w-[1500px] space-y-24">
        {screen.map((film, k) => (
          <div key={k}>
            <div className="grid items-end gap-10 md:grid-cols-12">
              <div className="md:col-span-7">
                <SectionLabel index="I" className="mb-8 text-gold">On screen</SectionLabel>
                <Reveal>
                  <div className="border border-gold/40 bg-black p-2 shadow-[0_40px_70px_-30px_rgba(0,0,0,0.95)] md:p-3">
                    <MediaFrame item={film.trailer} sizes="(min-width: 768px) 58vw, 100vw" />
                    <div className="mt-2 flex items-center justify-between px-1 font-sans text-[0.62rem] uppercase tracking-[0.2em] text-cream/55">
                      <span>Official trailer</span>
                      <span>{film.trailer.duration}</span>
                    </div>
                  </div>
                </Reveal>
              </div>
              <div className="md:col-span-5 md:pl-6">
                <p className="font-sans text-[0.72rem] uppercase tracking-[0.3em] text-gold">
                  Feature film · {film.year}
                </p>
                <h2 id={k === 0 ? "screen-title" : undefined} className="mt-3 font-serif italic leading-[0.95] text-[clamp(3.4rem,8vw,7rem)]">
                  {film.title}
                  {film.originalTitle && <span className="ml-3 align-middle font-sans text-base not-italic tracking-[0.2em] text-cream/60">({film.originalTitle.toUpperCase()})</span>}
                </h2>
                <p className="mt-5 font-serif text-3xl italic text-gold">as {film.role}</p>
                {film.billing && <p className="mt-1 font-sans text-xs uppercase tracking-[0.2em] text-cream/70">{film.billing}</p>}
                <p className="mt-6 max-w-md font-serif text-xl leading-snug text-cream/85">{film.logline}</p>
                <dl className="mt-8 space-y-2 font-sans text-sm">
                  <div className="flex items-baseline">
                    <dt className="uppercase tracking-[0.16em] text-gold">Director</dt>
                    <span className="leader text-gold" aria-hidden="true" />
                    <dd className="font-serif text-lg italic">{film.director}</dd>
                  </div>
                  {film.production && (
                    <div className="flex items-baseline">
                      <dt className="uppercase tracking-[0.16em] text-gold">Production</dt>
                      <span className="leader text-gold" aria-hidden="true" />
                      <dd className="text-right font-serif text-lg italic">{film.production}</dd>
                    </div>
                  )}
                </dl>
              </div>
            </div>
            <div className="mt-14">
              <p className="mb-2 font-sans text-[0.7rem] uppercase tracking-[0.3em] text-gold">Festivals</p>
              <FestivalList festivals={film.festivals} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Training & certificates ---------------- */

export function Credentials({
  areas,
  tone = "dark",
  index,
  title = "Training & certificates",
}: {
  areas?: Credential["area"][];
  tone?: "dark" | "light";
  index?: string;
  title?: string;
}) {
  const list = areas ? credentials.filter((c) => areas.includes(c.area)) : credentials;
  const set = list.map((c) => c.certificate).filter(Boolean) as NonNullable<Credential["certificate"]>[];
  const dark = tone === "dark";
  const areaLabel = { theatre: "Theatre", screen: "Film", marketing: "Marketing" } as const;

  return (
    <section
      className={cn("px-5 py-24 md:px-10 md:py-32", dark ? "bg-velvet text-cream" : "bg-chalk text-ink")}
      aria-labelledby={`credentials-${tone}`}
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-12 grid gap-6 md:grid-cols-12">
          <div className="md:col-span-7">
            <SectionLabel index={index} className={cn("mb-6", dark ? "text-gold" : "")}>Where I trained</SectionLabel>
            <h2 id={`credentials-${tone}`} className={cn(dark ? "font-serif text-giant italic" : "font-display text-huge uppercase")}>
              {title}
            </h2>
          </div>
          <p className={cn("max-w-sm font-sans leading-relaxed md:col-span-4 md:col-start-9 md:self-end", dark ? "text-cream/70" : "text-ink/70")}>
            Click a certificate to see it in full.
          </p>
        </div>

        <ol className={cn("border-t-2", dark ? "border-gold/60" : "border-ink")}>
          {list.map((c, i) => {
            const certIndex = c.certificate ? set.indexOf(c.certificate) : -1;
            return (
              <Reveal as="li" key={i} className={cn("grid grid-cols-[1fr_6.5rem] gap-x-5 gap-y-2 border-b py-6 sm:grid-cols-[7rem_1fr_9rem] md:py-8", dark ? "border-gold/25" : "border-ink/20")}>
                <span className={cn("font-serif text-lg italic sm:pt-1", dark ? "text-gold" : "text-volt")}>{c.date}</span>
                <div className="col-start-1 row-start-2 sm:col-start-2 sm:row-start-1">
                  <p className={cn("leading-tight", dark ? "font-serif text-3xl" : "font-display text-2xl uppercase md:text-3xl")}>{c.title}</p>
                  {c.titleAr && (
                    <p lang="ar" dir="rtl" className="mt-1 text-left font-arabic text-lg opacity-70">
                      {c.titleAr}
                    </p>
                  )}
                  <p className="mt-2 font-sans text-sm opacity-80">{c.issuer}</p>
                  {c.detail && <p className="mt-1 font-sans text-sm opacity-60">{c.detail}</p>}
                  <span
                    className={cn(
                      "mt-3 inline-block rounded-full border px-2.5 py-0.5 font-sans text-[0.62rem] uppercase tracking-[0.14em]",
                      dark ? "border-gold/50 text-gold" : "border-ink/40",
                    )}
                  >
                    {areaLabel[c.area]}
                  </span>
                </div>
                <div className="col-start-2 row-span-2 row-start-1 sm:col-start-3">
                  {c.certificate && (
                    <div className={cn("p-1 shadow-[0_12px_24px_-12px_rgba(0,0,0,0.5)] transition-transform duration-300 hover:-rotate-2", dark ? "bg-cream" : "bg-white ring-1 ring-ink/15")}>
                      <MediaFrame item={c.certificate} set={set} index={certIndex} minimal zoom={false} sizes="160px" />
                    </div>
                  )}
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
