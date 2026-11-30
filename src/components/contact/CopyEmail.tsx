"use client";

import { useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }
  return (
    <button
      type="button"
      onClick={copy}
      className="rounded-full border-2 border-ink px-4 py-2 font-sans text-xs font-bold uppercase tracking-[0.14em] transition-colors hover:bg-ink hover:text-chalk"
      aria-live="polite"
    >
      {copied ? "Copied ✓" : "Copy address"}
    </button>
  );
}
