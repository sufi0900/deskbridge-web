"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Download, ExternalLink, FileCheck2, ShieldAlert, Terminal } from "lucide-react";
import {
  FALLBACK_RELEASE,
  fetchLatestRelease,
  formatBytes,
  formatDate,
  RELEASES_URL,
  REPO_URL,
  type ReleaseInfo,
} from "@/lib/release";
import { CopyCommand } from "@/components/CopyCommand";

export default function DownloadPage() {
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
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20">
      <div className="text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3.5 py-1 text-xs font-medium text-emerald-300">
          Latest Release • {release.tagName}
        </span>
        <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
          Download DeskBridge
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base text-slate-400">
          One-click Windows installer with System Tray Control Panel, embedded dashboard, and
          Chrome extension bridge. No Python installation needed.
        </p>
      </div>

      {/* Main Installer Card */}
      <div className="mt-10 rounded-3xl border border-violet-400/30 bg-[#11131b] p-6 sm:p-8 shadow-xl shadow-violet-950/20">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-bold text-white">Windows 10 / 11 Installer (64-bit)</h2>
            <p className="mt-1 text-sm text-slate-400">
              {release.installerName} • {formatBytes(release.installerSizeBytes)}
              {release.publishedAt ? ` • Released ${formatDate(release.publishedAt)}` : ""}
            </p>
            <ul className="mt-4 space-y-1.5 text-xs sm:text-sm text-slate-300">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                Per-user install in <code className="text-violet-300">%LOCALAPPDATA%\Programs\DeskBridge</code> (no admin prompt)
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                Includes System Tray Control Panel, Chrome extension files &amp; Native Host
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                Built-in update checker — upgrades never erase paired devices
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-2.5 shrink-0">
            <a
              href={release.installerUrl}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-violet-400 px-6 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-violet-300"
            >
              <Download className="h-4 w-4" />
              Download {release.tagName} (.exe)
            </a>
            <a
              href={release.htmlUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs font-medium text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              View on GitHub Releases <ExternalLink className="h-3.5 w-3.5" />
            </a>
            {release.checksumUrl && (
              <a
                href={release.checksumUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 text-xs text-slate-400 hover:text-emerald-300 transition"
              >
                <FileCheck2 className="h-3.5 w-3.5" /> SHA256SUMS.txt
              </a>
            )}
          </div>
        </div>
      </div>

      {/* SmartScreen Note */}
      <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-400/20 bg-amber-400/5 p-5 text-xs sm:text-sm text-amber-200/90">
        <ShieldAlert className="h-5 w-5 shrink-0 text-amber-400 mt-0.5" />
        <div>
          <p className="font-semibold text-amber-200">Windows SmartScreen Notice</p>
          <p className="mt-1 leading-relaxed text-amber-100/75">
            Because DeskBridge is an independent open-source project without a paid commercial code
            signing certificate yet, Windows SmartScreen may show <em>&ldquo;Windows protected your PC&rdquo;</em>.
            Click <strong>More info</strong> → <strong>Run anyway</strong>, or build directly from
            source below.
          </p>
        </div>
      </div>

      {/* Build from source */}
      <div className="mt-12 rounded-2xl border border-white/10 bg-[#11131b] p-6 sm:p-8">
        <div className="flex items-center gap-2.5">
          <Terminal className="h-5 w-5 text-violet-400" />
          <h2 className="text-lg font-bold text-white">For Developers: Run or Build from Source</h2>
        </div>
        <p className="mt-2 text-sm text-slate-400">
          Prefer inspecting and running directly with Python 3.12? Clone the repository and run the
          included PowerShell scripts:
        </p>

        <div className="mt-5 space-y-4">
          <CopyCommand
            label="Run from source (Windows PowerShell)"
            command={`git clone ${REPO_URL}.git\ncd deskbridge\npowershell -NoProfile -ExecutionPolicy Bypass -File .\\Setup.ps1\n.\\.venv\\Scripts\\python.exe -m companion.tray`}
          />
          <CopyCommand
            label="Build your own Windows .exe installer (requires Inno Setup 6)"
            command={`powershell -NoProfile -ExecutionPolicy Bypass -File .\\installer\\Build-Installer.ps1`}
          />
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5 text-xs text-slate-400">
          <a href={RELEASES_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white transition">
            Browse all older releases on GitHub →
          </a>
          <Link href="/docs" className="font-medium text-violet-400 hover:text-violet-300 transition">
            Next: Read the Setup Guide →
          </Link>
        </div>
      </div>
    </div>
  );
}
