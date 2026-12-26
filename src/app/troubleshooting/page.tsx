import type { Metadata } from "next";
import Link from "next/link";
import { Github, LifeBuoy } from "lucide-react";
import { TroubleshootingClient } from "@/components/TroubleshootingClient";
import { ISSUES_URL } from "@/lib/release";

export const metadata: Metadata = {
  title: "Troubleshooting & Error-Fixing Guide",
  description:
    "Solve every DeskBridge setup issue: Windows SmartScreen warnings, invalid pairing codes, Tailscale HTTPS connection errors, Chrome Native Messaging bridge, and port 8765 conflicts.",
};

export default function TroubleshootingPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
      <div className="max-w-3xl">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#F59E0B]/30 bg-[#F59E0B]/10 px-3.5 py-1 font-mono text-xs font-semibold text-[#F59E0B]">
          <LifeBuoy className="h-3.5 w-3.5" /> TROUBLESHOOTING CENTER
        </span>
        <h1 className="mt-4 font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#F4F6FA]">
          Fixes for every common setup error
        </h1>
        <p className="mt-4 text-sm sm:text-base text-[#94A0B8]">
          Search by error message or filter by category to resolve Windows SmartScreen prompts,
          pairing codes, Tailscale HTTPS, and Chrome attachment issues in seconds.
        </p>
      </div>

      <div className="mt-10">
        <TroubleshootingClient />
      </div>

      <div className="mt-12 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#222938] bg-[#11141B] p-6 sm:flex-row">
        <div>
          <h2 className="font-display text-lg font-bold text-[#F4F6FA]">Still stuck on an edge case?</h2>
          <p className="mt-1 text-sm text-[#94A0B8]">
            Run <strong>Diagnostics &amp; Settings → Run Readiness Check</strong> in DeskBridge and
            share the output in a GitHub Issue.
          </p>
        </div>
        <div className="flex gap-3 shrink-0">
          <Link
            href="/docs"
            className="rounded-xl border border-[#222938] bg-[#090B0E] px-4 py-2.5 text-sm font-semibold text-[#F4F6FA] hover:border-[#38BDF8]/50"
          >
            Back to Setup Guide
          </Link>
          <a
            href={ISSUES_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-[#B5F26B] px-4 py-2.5 text-sm font-bold text-[#090B0E] hover:bg-[#c6f789]"
          >
            <Github className="h-4 w-4" /> Open GitHub Issue
          </a>
        </div>
      </div>
    </div>
  );
}
