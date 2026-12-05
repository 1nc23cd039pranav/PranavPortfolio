"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { profile } from "@/data/profile";

export function CopyEmail() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-3.5 py-2 font-mono text-[0.72rem] text-muted transition hover:border-cyan/50 hover:text-cream"
    >
      {copied ? <Check className="size-3.5 text-cyan" aria-hidden /> : <Copy className="size-3.5" aria-hidden />}
      {copied ? "Copied" : profile.email}
    </button>
  );
}
