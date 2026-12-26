"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Download,
  ExternalLink,
  FileCheck2,
  Monitor,
  ShieldAlert,
  Terminal,
} from "lucide-react";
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
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { faqSchema, softwareApplicationSchema } from "@/lib/schema";

const DOWNLOAD_FAQS = [
  {
    q: "Which Windows versions are supported?",
    a: "DeskBridge runs on 64-bit Windows 10 and Windows 11. The installer bundles Python, the local FastAPI backend, the web dashboard, the System Tray Control Panel, and the Chrome Native Messaging host.",
  },
  {
    q: "Does installing DeskBridge require Administrator privileges?",
    a: "No. DeskBridge installs per-user into %LOCALAPPDATA%\\Programs\\DeskBridge, so it never requires a UAC admin elevation prompt and aligns cleanly with per-user Chrome Native Messaging and startup keys.",
  },
  {
    q: "How do I verify the installer's SHA-256 checksum?",
    a: "Every GitHub Actions release publishes SHA256SUMS.txt alongside the .exe installer. Run Get-FileHash DeskBridge-Setup-X.Y.Z.exe -Algorithm SHA256 in PowerShell and compare the output.",
  },
];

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
      <JsonLd data={softwareApplicationSchema()} />
      <JsonLd data={faqSchema(DOWNLOAD_FAQS)} />

      <div className="text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#B5F26B]/30 bg-[#B5F26B]/10 px-3.5 py-1 font-mono text-xs font-semibold text-[#B5F26B]">
          Free Download • Latest {release.tagName}
        </span>
        <h1 className="mt-4 font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#F4F6FA]">
          Download DeskBridge for Windows
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base text-[#94A0B8]">
          Single-click installer with System Tray Control Panel, embedded mobile dashboard, Chrome
          extension files, and automatic GitHub update alerts.
        </p>
      </div>

      {/* Main Download Card */}
      <div className="mt-10 rounded-3xl border border-[#B5F26B]/35 bg-[#11141B] p-6 sm:p-8 shadow-2xl shadow-black/40">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs text-[#38BDF8]">
              <Monitor className="h-4 w-4" /> WINDOWS 10 / 11 (64-BIT)
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#F4F6FA]">
              {release.installerName}
            </h2>
            <p className="mt-1 font-mono text-xs text-[#94A0B8]">
              Version {release.version} • {formatBytes(release.installerSizeBytes)}
              {release.publishedAt ? ` • Released ${formatDate(release.publishedAt)}` : ""}
            </p>
            <ul className="mt-5 space-y-2 text-xs sm:text-sm text-[#F4F6FA]">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#B5F26B] shrink-0" />
                Zero Python or PowerShell setup required
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#B5F26B] shrink-0" />
                Installs per-user into <code className="font-mono text-[#38BDF8]">%LOCALAPPDATA%\Programs\DeskBridge</code>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#B5F26B] shrink-0" />
                Preserves all paired devices in <code className="font-mono text-[#38BDF8]">%LOCALAPPDATA%\PC-Assistant-Data</code>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-2.5 shrink-0">
            <a
              href={release.installerUrl}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#B5F26B] px-6 py-3.5 text-sm font-bold text-[#090B0E] transition hover:bg-[#c6f789]"
            >
              <Download className="h-4 w-4" />
              Download {release.tagName} (.exe)
            </a>
            <a
              href={release.htmlUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#222938] bg-[#090B0E] px-4 py-2.5 text-xs font-medium text-[#F4F6FA] transition hover:border-[#38BDF8]/50"
            >
              View Release on GitHub <ExternalLink className="h-3.5 w-3.5" />
            </a>
            {release.checksumUrl && (
              <a
                href={release.checksumUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 font-mono text-xs text-[#94A0B8] hover:text-[#B5F26B] transition"
              >
                <FileCheck2 className="h-3.5 w-3.5" /> SHA256SUMS.txt
              </a>
            )}
          </div>
        </div>
      </div>

      {/* SmartScreen Notice */}
      <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#F59E0B]/30 bg-[#F59E0B]/5 p-5 text-xs sm:text-sm text-[#F4F6FA]">
        <ShieldAlert className="h-5 w-5 shrink-0 text-[#F59E0B] mt-0.5" />
        <div>
          <p className="font-display font-semibold text-[#F59E0B]">Windows SmartScreen Notice</p>
          <p className="mt-1 leading-relaxed text-[#94A0B8]">
            DeskBridge is free, open-source software without a commercial code-signing certificate
            yet. If Windows Defender SmartScreen displays{" "}
            <em>&ldquo;Windows protected your PC&rdquo;</em>, click <strong>More info</strong> →{" "}
            <strong>Run anyway</strong>, or verify the SHA-256 hash / build from source below.{" "}
            <Link href="/troubleshooting#smartscreen" className="font-semibold text-[#F59E0B] underline">
              Read full SmartScreen &amp; Troubleshooting guide →
            </Link>
          </p>
        </div>
      </div>

      {/* SHA-256 & Source Build */}
      <div className="mt-10 rounded-2xl border border-[#222938] bg-[#11141B] p-6 sm:p-8">
        <div className="flex items-center gap-2.5">
          <Terminal className="h-5 w-5 text-[#B5F26B]" />
          <h2 className="font-display text-lg font-bold text-[#F4F6FA]">
            Verify Checksum or Build From Source
          </h2>
        </div>

        <div className="mt-5 space-y-4">
          <CopyCommand
            label="Verify installer SHA-256 (PowerShell)"
            command={`Get-FileHash .\\${release.installerName} -Algorithm SHA256`}
          />
          <CopyCommand
            label="Run directly from Python 3.12 source"
            command={`git clone ${REPO_URL}.git\ncd deskbridge\npowershell -NoProfile -ExecutionPolicy Bypass -File .\\Setup.ps1\n.\\.venv\\Scripts\\python.exe -m companion.tray`}
          />
          <CopyCommand
            label="Compile your own Windows .exe installer (requires Inno Setup 6)"
            command={`powershell -NoProfile -ExecutionPolicy Bypass -File .\\installer\\Build-Installer.ps1`}
          />
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#222938] pt-5 text-xs text-[#94A0B8]">
          <a href={RELEASES_URL} target="_blank" rel="noopener noreferrer" className="hover:text-[#F4F6FA] transition">
            Browse all releases on GitHub →
          </a>
          <Link href="/docs" className="font-semibold text-[#B5F26B] hover:underline">
            Next: 3-Minute Setup &amp; Pairing Guide →
          </Link>
        </div>
      </div>

      {/* Code Signing Policy (SignPath Foundation) */}
      <div id="code-signing" className="mt-10 scroll-mt-24 rounded-2xl border border-[#222938] bg-[#11141B] p-6 sm:p-8">
        <h2 className="font-display text-lg font-bold text-[#F4F6FA]">Code Signing Policy</h2>
        <p className="mt-2 text-sm text-[#94A0B8]">
          Free code signing provided by{" "}
          <a href="https://signpath.io" target="_blank" rel="noopener noreferrer" className="text-[#B5F26B] hover:underline">SignPath.io</a>,
          certificate by{" "}
          <a href="https://signpath.org" target="_blank" rel="noopener noreferrer" className="text-[#B5F26B] hover:underline">SignPath Foundation</a>.
          <span className="block mt-1 text-xs text-[#647087]">(Application pending — releases are unsigned until approval.)</span>
        </p>
        <ul className="mt-4 space-y-1.5 text-sm text-[#94A0B8]">
          <li><strong className="text-[#F4F6FA]">Committers &amp; reviewers:</strong> <a href="https://github.com/sufi0900" className="text-[#38BDF8] hover:underline">sufi0900</a></li>
          <li><strong className="text-[#F4F6FA]">Approvers:</strong> <a href="https://github.com/sufi0900" className="text-[#38BDF8] hover:underline">sufi0900</a></li>
          <li>Only binaries built from the public <a href={REPO_URL} className="text-[#38BDF8] hover:underline">GitHub repository</a> by GitHub Actions are signed.</li>
          <li><strong className="text-[#F4F6FA]">Privacy:</strong> This program will not transfer any information to other networked systems unless specifically requested by the user (the only automatic request is a read-only GitHub Releases update check). See <Link href="/privacy" className="text-[#38BDF8] hover:underline">Privacy Policy</Link>.</li>
        </ul>
      </div>

      {/* Download FAQs */}
      <div className="mt-12">
        <h2 className="mb-5 font-display text-xl font-bold text-[#F4F6FA]">Download &amp; Install FAQ</h2>
        <FaqAccordion items={DOWNLOAD_FAQS} />
      </div>
    </div>
  );
}
