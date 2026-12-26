import type { Metadata } from "next";
import Link from "next/link";
import { Check, Minus, X } from "lucide-react";
import { LatestDownloadButton } from "@/components/LatestDownloadButton";

export const metadata: Metadata = {
  title: "DeskBridge vs Phone Link, Unified Remote, KDE Connect & RustDesk",
  description:
    "An honest comparison between DeskBridge, Microsoft Phone Link, Unified Remote, KDE Connect, and RustDesk for controlling Windows 10/11 from Android privately.",
};

type Cell = "yes" | "partial" | "no";

const ROWS: {
  feature: string;
  deskbridge: Cell;
  phoneLink: Cell;
  unified: Cell;
  kde: Cell;
  rustdesk: Cell;
}[] = [
  {
    feature: "Direct Phone → PC ChatGPT / Website File Attach",
    deskbridge: "yes",
    phoneLink: "no",
    unified: "no",
    kde: "no",
    rustdesk: "no",
  },
  {
    feature: "Wireless Touchpad & Keyboard Control",
    deskbridge: "yes",
    phoneLink: "no",
    unified: "yes",
    kde: "yes",
    rustdesk: "yes",
  },
  {
    feature: "Direct Website Voice Controls",
    deskbridge: "yes",
    phoneLink: "no",
    unified: "no",
    kde: "no",
    rustdesk: "no",
  },
  {
    feature: "Works in Android Chrome (No Mobile App Install)",
    deskbridge: "yes",
    phoneLink: "no",
    unified: "no",
    kde: "no",
    rustdesk: "no",
  },
  {
    feature: "Zero Third-Party Cloud Relay / Account",
    deskbridge: "yes",
    phoneLink: "no",
    unified: "partial",
    kde: "yes",
    rustdesk: "partial",
  },
  {
    feature: "Works Outside Home Wi-Fi (Tailscale HTTPS)",
    deskbridge: "yes",
    phoneLink: "yes",
    unified: "no",
    kde: "no",
    rustdesk: "yes",
  },
  {
    feature: "Full Live Screen Video Streaming",
    deskbridge: "no",
    phoneLink: "no",
    unified: "no",
    kde: "no",
    rustdesk: "yes",
  },
  {
    feature: "100% Free & MIT Open Source",
    deskbridge: "yes",
    phoneLink: "no",
    unified: "no",
    kde: "yes",
    rustdesk: "yes",
  },
];

function StatusIcon({ state }: { state: Cell }) {
  if (state === "yes") {
    return (
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#B5F26B]/15 text-[#B5F26B]">
        <Check className="h-4 w-4" />
      </span>
    );
  }
  if (state === "partial") {
    return (
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#F59E0B]/15 text-[#F59E0B]">
        <Minus className="h-4 w-4" />
      </span>
    );
  }
  return (
    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/5 text-[#647087]">
      <X className="h-4 w-4" />
    </span>
  );
}

export default function ComparePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-3xl text-center">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#B5F26B]">
          Honest Comparison
        </p>
        <h1 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#F4F6FA]">
          How DeskBridge compares to alternatives
        </h1>
        <p className="mt-4 text-sm sm:text-base text-[#94A0B8]">
          Every tool shines at something different. Here is where DeskBridge wins — and when you
          should pair it with a full screen-streaming tool like RustDesk.
        </p>
      </div>

      <div className="mt-12 overflow-x-auto rounded-2xl border border-[#222938] bg-[#11141B]">
        <table className="w-full min-w-[700px] text-left text-sm">
          <thead>
            <tr className="border-b border-[#222938] bg-[#171C26]">
              <th className="px-5 py-4 font-display font-semibold text-[#F4F6FA]">Feature</th>
              <th className="px-4 py-4 text-center font-display font-bold text-[#B5F26B]">DeskBridge</th>
              <th className="px-4 py-4 text-center font-display font-medium text-[#94A0B8]">Phone Link</th>
              <th className="px-4 py-4 text-center font-display font-medium text-[#94A0B8]">Unified Remote</th>
              <th className="px-4 py-4 text-center font-display font-medium text-[#94A0B8]">KDE Connect</th>
              <th className="px-4 py-4 text-center font-display font-medium text-[#94A0B8]">RustDesk</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#222938]">
            {ROWS.map((row) => (
              <tr key={row.feature} className="hover:bg-white/[0.02]">
                <td className="px-5 py-4 text-[#F4F6FA]">{row.feature}</td>
                <td className="px-4 py-4 text-center"><StatusIcon state={row.deskbridge} /></td>
                <td className="px-4 py-4 text-center"><StatusIcon state={row.phoneLink} /></td>
                <td className="px-4 py-4 text-center"><StatusIcon state={row.unified} /></td>
                <td className="px-4 py-4 text-center"><StatusIcon state={row.kde} /></td>
                <td className="px-4 py-4 text-center"><StatusIcon state={row.rustdesk} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-[#B5F26B]/30 bg-[#11141B] p-6">
          <h2 className="font-display text-xl font-bold text-[#B5F26B]">Choose DeskBridge when…</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-[#94A0B8]">
            <li>• You want to attach phone photos/PDFs straight into PC ChatGPT, Gemini, or web apps.</li>
            <li>• You want a fast mobile touchpad, keyboard, and scoped file explorer without installing an Android app.</li>
            <li>• You want strict local-first privacy over your own Tailscale HTTPS tailnet.</li>
          </ul>
        </div>
        <div className="rounded-2xl border border-[#222938] bg-[#11141B] p-6">
          <h2 className="font-display text-xl font-bold text-[#F4F6FA]">Use RustDesk / Phone Link alongside it when…</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-[#94A0B8]">
            <li>• You need full 60fps remote desktop video streaming while away from your monitor (RustDesk).</li>
            <li>• You primarily want SMS/phone call notifications mirrored onto Windows (Phone Link — works seamlessly alongside DeskBridge).</li>
          </ul>
        </div>
      </div>

      <div className="mt-12 flex flex-col items-center justify-center gap-4 text-center">
        <LatestDownloadButton size="lg" showMeta />
        <Link href="/security" className="text-xs font-semibold text-[#38BDF8] hover:underline">
          Inspect DeskBridge&apos;s Security Architecture →
        </Link>
      </div>
    </div>
  );
}
