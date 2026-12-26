"use client";

import { useEffect, useState } from "react";
import { Download, ExternalLink, Tag } from "lucide-react";
import {
  FALLBACK_HISTORY,
  fetchAllReleases,
  formatBytes,
  formatDate,
  RELEASES_URL,
  type ReleaseInfo,
} from "@/lib/release";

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
          <p className="text-xs font-semibold uppercase tracking-widest text-violet-400">
            Changelog
          </p>
          <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Releases &amp; Updates
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-400">
            Live release history synced automatically from GitHub Releases.
          </p>
        </div>
        <a
          href={RELEASES_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-violet-400 hover:text-violet-300 transition"
        >
          View on GitHub <ExternalLink className="h-4 w-4" />
        </a>
      </div>

      <div className="mt-12 space-y-6">
        {releases.map((rel, idx) => (
          <article
            key={rel.tagName}
            className="rounded-2xl border border-white/10 bg-[#11131b] p-6 sm:p-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/30 bg-violet-400/10 px-3 py-1 font-mono text-xs font-semibold text-violet-300">
                  <Tag className="h-3 w-3" />
                  {rel.tagName}
                </span>
                {idx === 0 && (
                  <span className="rounded-full bg-emerald-400/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                    Latest
                  </span>
                )}
                {rel.publishedAt && (
                  <span className="text-xs text-slate-400">{formatDate(rel.publishedAt)}</span>
                )}
              </div>

              <a
                href={rel.installerUrl}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white transition hover:border-violet-400/40 hover:bg-violet-400/15"
              >
                <Download className="h-3.5 w-3.5 text-violet-300" />
                {rel.installerName}
                {rel.installerSizeBytes ? ` (${formatBytes(rel.installerSizeBytes)})` : ""}
              </a>
            </div>

            <h2 className="mt-4 text-lg font-bold text-white">{rel.name}</h2>
            <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-300">
              {rel.body || "See full release notes on GitHub."}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
