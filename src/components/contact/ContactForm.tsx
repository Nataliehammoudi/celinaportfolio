"use client";

import { useState, type FormEvent } from "react";
import { contact, site } from "@/content/site";
import { FORMSPREE_ID } from "@/lib/env";
import { ArrowIcon } from "../ui/Pill";
import { cn } from "@/lib/cn";

type Status = "idle" | "sending" | "sent" | "mailto" | "error";

/**
 * Contact form.
 * - If NEXT_PUBLIC_FORMSPREE_ID is set, messages are sent to Formspree, which emails them to you.
 * - Otherwise the form opens the visitor's email app with the message filled in.
 * It never claims a message was sent unless the service confirmed it.
 */
export function ContactForm() {
  const [topic, setTopic] = useState(contact.topics[0]);
  const [status, setStatus] = useState<Status>("idle");
  const usesService = Boolean(FORMSPREE_ID);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const subject = String(data.get("subject") ?? "");
    const message = String(data.get("message") ?? "");

    if (usesService) {
      setStatus("sending");
      try {
        const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
          method: "POST",
          headers: { Accept: "application/json", "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, subject: `[${topic}] ${subject}`, message, topic }),
        });
        if (!res.ok) throw new Error(String(res.status));
        setStatus("sent");
        form.reset();
      } catch {
        setStatus("error");
      }
      return;
    }

    const body = `${message}\n\n${name}\n${email}`;
    const href = `mailto:${site.email}?subject=${encodeURIComponent(`[${topic}] ${subject}`)}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
    setStatus("mailto");
  }

  const field =
    "peer w-full border-0 border-b-2 border-ink bg-transparent px-0 pb-2 pt-6 font-sans text-lg text-ink outline-none transition-colors placeholder:text-transparent focus:border-volt";
  const label =
    "pointer-events-none absolute left-0 top-6 font-sans text-lg text-ink/50 transition-all duration-200 peer-focus:top-0 peer-focus:text-xs peer-focus:uppercase peer-focus:tracking-[0.16em] peer-focus:text-volt peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:tracking-[0.16em]";

  return (
    <form onSubmit={onSubmit} className="relative border-2 border-ink bg-chalk p-6 shadow-[10px_10px_0_#141414] md:p-10" noValidate={false}>
      <fieldset>
        <legend className="mb-3 font-sans text-xs uppercase tracking-[0.2em] text-ink/60">This is about</legend>
        <div className="flex flex-wrap gap-2">
          {contact.topics.map((t) => (
            <label key={t} className="cursor-pointer">
              <input type="radio" name="topic" value={t} checked={topic === t} onChange={() => setTopic(t)} className="peer sr-only" />
              <span
                className={cn(
                  "inline-block rounded-full border-2 border-ink px-4 py-2 font-sans text-sm font-medium transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-volt peer-focus-visible:ring-offset-2",
                  topic === t ? (t.startsWith("Theatre") ? "bg-curtain text-cream" : "bg-volt text-chalk") : "hover:bg-lime",
                )}
              >
                {t}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <div className="relative">
          <input id="name" name="name" required autoComplete="name" placeholder="Your name" className={field} />
          <label htmlFor="name" className={label}>Your name</label>
        </div>
        <div className="relative">
          <input id="email" name="email" type="email" required autoComplete="email" placeholder="Email" className={field} />
          <label htmlFor="email" className={label}>Email</label>
        </div>
      </div>
      <div className="relative mt-6">
        <input id="subject" name="subject" required placeholder="Subject" className={field} />
        <label htmlFor="subject" className={label}>Subject</label>
      </div>
      <div className="relative mt-6">
        <textarea id="message" name="message" required rows={5} placeholder="Message" className={cn(field, "resize-y")} />
        <label htmlFor="message" className={label}>Your message</label>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <button
          type="submit"
          disabled={status === "sending"}
          className="group relative inline-flex h-14 items-center gap-3 overflow-hidden rounded-full border-2 border-ink bg-ink px-8 font-sans text-sm font-bold uppercase tracking-[0.12em] text-chalk transition-transform active:scale-[0.97] disabled:opacity-60"
        >
          <span aria-hidden="true" className="absolute inset-0 translate-y-full rounded-full bg-lime transition-transform duration-300 group-hover:translate-y-0" />
          <span className="relative transition-colors group-hover:text-ink">{status === "sending" ? "Sending…" : usesService ? "Send message" : "Open in email app"}</span>
          <ArrowIcon className="relative transition-all group-hover:translate-x-1 group-hover:text-ink" />
        </button>
        <p className="max-w-xs font-sans text-xs leading-relaxed text-ink/60">
          {usesService
            ? "Sent securely through Formspree. Your details are only used to reply."
            : "This opens your email app with everything filled in, ready to send."}
        </p>
      </div>

      <div aria-live="polite" className="mt-6 min-h-[1.5rem] font-sans text-sm">
        {status === "sent" && <p className="bg-lime px-4 py-3 text-ink">Thank you. Your message arrived and I will reply soon.</p>}
        {status === "mailto" && (
          <p className="bg-paper px-4 py-3 text-ink">
            Your email app should now be open with the message ready. If nothing happened, write to{" "}
            <a className="font-bold underline" href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
        )}
        {status === "error" && (
          <p className="bg-blush px-4 py-3 text-ink">
            Something went wrong and the message was not sent. Please email{" "}
            <a className="font-bold underline" href={`mailto:${site.email}`}>{site.email}</a> directly.
          </p>
        )}
      </div>
    </form>
  );
}
