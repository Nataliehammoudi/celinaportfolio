import type { Metadata } from "next";
import { contact, site, socials } from "@/content/site";
import { ContactForm } from "@/components/contact/ContactForm";
import { CopyEmail } from "@/components/contact/CopyEmail";
import { Pill } from "@/components/ui/Pill";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Stamp } from "@/components/ui/Stamp";
import { Sparkle } from "@/components/ui/Scribble";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${site.name} about marketing projects, theatre work or anything in between.`,
};

export default function ContactPage() {
  return (
    <section className="grain relative overflow-hidden bg-paper px-5 pb-24 pt-28 md:px-10 md:pb-32 md:pt-36">
      <div className="relative z-[2] mx-auto grid max-w-[1600px] gap-14 lg:grid-cols-12">
        <div className="relative lg:col-span-6">
          <SectionLabel className="mb-8">Contact · {site.availability}</SectionLabel>
          <h1 className="font-display uppercase leading-[0.84] text-[clamp(4rem,10vw,10rem)]">
            Say the
            <br />
            <span className="relative inline-block bg-lime px-2">word.</span>
          </h1>
          <p className="mt-4 font-serif text-[clamp(1.8rem,3.4vw,3rem)] italic leading-tight text-crimson">
            or the line, or the brief.
          </p>
          <p className="mt-8 max-w-md font-sans text-lg leading-relaxed text-ink/85">{contact.intro}</p>

          <div className="mt-10 border-t-2 border-ink pt-6">
            <p className="font-sans text-xs uppercase tracking-[0.2em] text-ink/60">Email</p>
            <a
              href={`mailto:${site.email}`}
              className="mt-1 inline-block break-all font-sans text-[clamp(1.4rem,2.6vw,2.2rem)] font-bold underline decoration-[3px] underline-offset-8 hover:text-volt"
            >
              {site.email}
            </a>
            <div className="mt-4">
              <CopyEmail email={site.email} />
            </div>
          </div>

          <div className="mt-10">
            <p className="mb-3 font-sans text-xs uppercase tracking-[0.2em] text-ink/60">Elsewhere</p>
            <ul className="flex flex-wrap gap-2">
              {socials.map((s) => (
                <li key={s.label}>
                  <Pill href={s.href} external tone="line-ink" size="sm" arrow="out">
                    {s.label} <span className="ml-1 normal-case tracking-normal opacity-60">{s.handle}</span>
                  </Pill>
                </li>
              ))}
            </ul>
          </div>

          <Stamp
            text="the stage door ✱ is always open ✱ "
            className="absolute -right-2 top-4 hidden h-32 w-32 bg-curtain text-cream lg:grid"
            textClassName="text-[13px]"
            center={<Sparkle className="h-7 w-7 text-gold" />}
          />
        </div>

        <div className="lg:col-span-6 lg:pt-10">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
