"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Clock, Download, ExternalLink, Tag } from "lucide-react";
import {
  FALLBACK_HISTORY,
  fetchAllReleases,
  formatBytes,
  formatDate,
  RELEASES_URL,
  type ReleaseInfo,
} from "@/lib/release";

const ROADMAP = [
  {
    status: "Shipped",
    done: true,
    title: "Windows .exe Installer + System Tray Control Panel (v1.1.0)",
    desc: "Zero-PowerShell GUI for pairing, tools approval, Tailscale setup, Chrome bridge, and update alerts.",
  },
  {
    status: "Shipped",
    done: true,
    title: "GitHub Actions CI & Auto-Release Pipeline",
    desc: "Automated cloud Windows installer compilation + SHA-256 checksum publishing on every version tag.",
  },
  {
    status: "Planned",
    done: false,
    title: "Chrome Web Store Official Listing",
    desc: "Permanent fixed Extension ID and automatic background updates for DeskBridge - Phone Attachments.",
  },
  {
    status: "Planned",
    done: false,
    title: "QR Code Instant Phone Pairing & Silent Self-Updater",
    desc: "Scan a QR code directly from the System Tray Control Panel and apply new DeskBridge updates in one click.",
  },
];

export default function ChangelogPage() {
  const [releases, setReleases] = useState<ReleaseInfo[]>(FALLBACK_HISTORY);

  useEffect(() => {
    let active = true;
    fetchAllReleases().then((list) => {
      if (active) setReleases(list);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#B5F26B]">
            Changelog &amp; Roadmap
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#F4F6FA]">
            Releases &amp; Updates
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#94A0B8]">
            Automatically synced with GitHub Releases for{" "}
            <code className="font-mono text-[#38BDF8]">sufi0900/deskbridge</code>.
          </p>
        </div>
        <a
          href={RELEASES_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B5F26B] hover:underline"
        >
          All GitHub Releases <ExternalLink className="h-4 w-4" />
        </a>
      </div>

      {/* Live Releases */}
      <div className="mt-10 space-y-5">
        {releases.map((rel, idx) => (
          <article
            key={rel.tagName}
            className="rounded-2xl border border-[#222938] bg-[#11141B] p-6 sm:p-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B5F26B]/30 bg-[#B5F26B]/10 px-3 py-1 font-mono text-xs font-semibold text-[#B5F26B]">
                  <Tag className="h-3 w-3" />
                  {rel.tagName}
                </span>
                {idx === 0 && (
                  <span className="rounded-full bg-[#38BDF8]/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#38BDF8]">
                    LATEST
                  </span>
                )}
                {rel.publishedAt && (
                  <span className="font-mono text-xs text-[#647087]">{formatDate(rel.publishedAt)}</span>
                )}
              </div>

              <a
                href={rel.installerUrl}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#222938] bg-[#090B0E] px-3.5 py-1.5 text-xs font-semibold text-[#F4F6FA] transition hover:border-[#B5F26B]/50 hover:text-[#B5F26B]"
              >
                <Download className="h-3.5 w-3.5 text-[#B5F26B]" />
                {rel.installerName}
                {rel.installerSizeBytes ? ` (${formatBytes(rel.installerSizeBytes)})` : ""}
              </a>
            </div>

            <h2 className="mt-4 font-display text-lg font-bold text-[#F4F6FA]">{rel.name}</h2>
            <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-[#94A0B8]">
              {rel.body || "View full release notes on GitHub."}
            </p>
          </article>
        ))}
      </div>

      {/* Public Roadmap */}
      <div className="mt-16">
        <h2 className="font-display text-2xl font-bold text-[#F4F6FA]">Public Roadmap</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {ROADMAP.map((item) => (
            <div key={item.title} className="rounded-2xl border border-[#222938] bg-[#11141B] p-5">
              <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider">
                {item.done ? (
                  <span className="inline-flex items-center gap-1 text-[#B5F26B]">
                    <CheckCircle2 className="h-3.5 w-3.5" /> {item.status}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[#38BDF8]">
                    <Clock className="h-3.5 w-3.5" /> {item.status}
                  </span>
                )}
              </div>
              <h3 className="mt-2.5 font-display text-base font-bold text-[#F4F6FA]">{item.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#94A0B8]">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
