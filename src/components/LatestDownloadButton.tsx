"use client";

import { useEffect, useState } from "react";
import { Download } from "lucide-react";
import { FALLBACK_RELEASE, fetchLatestRelease, formatBytes, type ReleaseInfo } from "@/lib/release";

export function LatestDownloadButton({
  size = "lg",
  showMeta = false,
}: {
  size?: "md" | "lg";
  showMeta?: boolean;
}) {
  const [release, setRelease] = useState<ReleaseInfo>(FALLBACK_RELEASE);

  useEffect(() => {
    let active = true;
    fetchLatestRelease().then((info) => {
      if (active) setRelease(info);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="inline-flex flex-col items-center sm:items-start">
      <a
        href={release.installerUrl}
        className={`inline-flex items-center justify-center gap-2.5 rounded-xl bg-violet-400 font-semibold text-slate-950 shadow-lg shadow-violet-500/20 transition hover:bg-violet-300 ${
          size === "lg" ? "px-6 py-3.5 text-base" : "px-5 py-2.5 text-sm"
        }`}
      >
        <Download className={size === "lg" ? "h-5 w-5" : "h-4 w-4"} />
        Download for Windows ({release.tagName})
      </a>
      {showMeta && (
        <span className="mt-2 text-xs text-slate-400">
          {release.installerName} • {formatBytes(release.installerSizeBytes)} • Windows 10/11 (64-bit)
        </span>
      )}
    </div>
  );
}
