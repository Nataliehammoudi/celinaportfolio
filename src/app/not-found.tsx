import { Pill } from "@/components/ui/Pill";

export default function NotFound() {
  return (
    <section className="grain relative flex min-h-[90svh] flex-col items-center justify-center bg-velvet px-6 pt-24 text-center text-cream">
      <p className="relative z-[2] font-sans text-xs uppercase tracking-[0.3em] text-gold">Error 404</p>
      <h1 className="relative z-[2] mt-4 font-serif text-giant italic">Wrong stage door.</h1>
      <p className="relative z-[2] mt-6 max-w-md font-sans text-cream/80">
        This page either closed early or never opened. The lobby is this way.
      </p>
      <div className="relative z-[2] mt-8 flex flex-wrap justify-center gap-3">
        <Pill href="/" tone="gold" arrow="left">Back to the lobby</Pill>
        <Pill href="/contact" tone="line-cream">Contact</Pill>
      </div>
    </section>
  );
}
