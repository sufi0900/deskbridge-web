import type { Metadata } from "next";
import Link from "next/link";
import { Chrome, Download, KeyRound, ShieldCheck, Smartphone, Wrench } from "lucide-react";
import { CopyCommand } from "@/components/CopyCommand";
import { JsonLd } from "@/components/JsonLd";
import { howToSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Setup Guide & Documentation",
  description:
    "Step-by-step DeskBridge setup guide: Windows installer, Tailscale private HTTPS phone pairing, Chrome extension native bridge, and PowerShell CLI reference.",
};

const TOC = [
  { id: "install", label: "1. Windows Installer" },
  { id: "tailscale", label: "2. Android & Tailscale" },
  { id: "pairing", label: "3. 8-Digit Pairing" },
  { id: "chrome-bridge", label: "4. Chrome Extension" },
  { id: "cli", label: "5. Developer / CLI" },
];

export default function DocsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <JsonLd data={howToSchema()} />

      <div className="grid gap-10 lg:grid-cols-12">
        {/* Sticky Sidebar */}
        <aside className="lg:col-span-3">
          <div className="sticky top-24 rounded-2xl border border-[#222938] bg-[#11141B] p-5">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#B5F26B]">
              On This Page
            </p>
            <nav className="mt-3 flex flex-col gap-1.5 text-sm">
              {TOC.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="rounded-lg px-2.5 py-1.5 text-[#94A0B8] transition hover:bg-[#171C26] hover:text-[#F4F6FA]"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mt-5 border-t border-[#222938] pt-4 space-y-2">
              <Link
                href="/download"
                className="block rounded-lg bg-[#B5F26B] px-3 py-2 text-center text-xs font-bold text-[#090B0E] hover:bg-[#c6f789]"
              >
                Download Windows .exe
              </Link>
              <Link
                href="/troubleshooting"
                className="block rounded-lg border border-[#222938] bg-[#090B0E] px-3 py-2 text-center text-xs font-semibold text-[#F4F6FA] hover:border-[#F59E0B]/50"
              >
                Error? Open Troubleshooting
              </Link>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <div className="lg:col-span-9 space-y-8">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#38BDF8]">
              Documentation
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#F4F6FA]">
              DeskBridge Setup Guide
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#94A0B8]">
              Go from download to controlling your PC and attaching phone photos directly into
              Chrome in under 3 minutes.
            </p>
          </div>

          <section id="install" className="scroll-mt-24 rounded-2xl border border-[#222938] bg-[#11141B] p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <Download className="h-5 w-5 text-[#B5F26B]" />
              <h2 className="font-display text-xl font-bold text-[#F4F6FA]">
                1. Install &amp; Launch on Windows 10 / 11
              </h2>
            </div>
            <ol className="mt-4 list-decimal space-y-2.5 pl-5 text-sm leading-relaxed text-[#94A0B8]">
              <li>
                Download{" "}
                <Link href="/download" className="font-semibold text-[#B5F26B] hover:underline">
                  DeskBridge-Setup.exe
                </Link>{" "}
                and run the installer (no admin elevation prompt required).
              </li>
              <li>
                Check <strong>Start DeskBridge automatically when Windows starts</strong> if you
                want it running silently in your System Tray after reboot.
              </li>
              <li>
                In the DeskBridge Control Panel, confirm the status indicator reads{" "}
                <span className="font-semibold text-[#B5F26B]">● Online</span> on{" "}
                <code className="font-mono text-[#38BDF8]">http://127.0.0.1:8765</code>.
              </li>
            </ol>
          </section>

          <section id="tailscale" className="scroll-mt-24 rounded-2xl border border-[#222938] bg-[#11141B] p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <Smartphone className="h-5 w-5 text-[#38BDF8]" />
              <h2 className="font-display text-xl font-bold text-[#F4F6FA]">
                2. Connect Your Android Phone Privately (Tailscale HTTPS)
              </h2>
            </div>
            <ol className="mt-4 list-decimal space-y-2.5 pl-5 text-sm leading-relaxed text-[#94A0B8]">
              <li>
                Install{" "}
                <a
                  href="https://tailscale.com/download"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#38BDF8] hover:underline"
                >
                  Tailscale
                </a>{" "}
                on Windows and Android and sign in to the same personal account.
              </li>
              <li>
                In the DeskBridge Control Panel, click <strong>Setup Tailscale</strong>. DeskBridge
                configures private <code className="font-mono text-[#38BDF8]">tailscale serve</code>{" "}
                and shows your private HTTPS URL (e.g. <code className="font-mono text-[#F4F6FA]">https://your-pc.ts.net</code>).
              </li>
              <li>
                Open that HTTPS URL in <strong>Android Chrome</strong> (regular tab, not Incognito,
                with Tailscale toggled ON).
              </li>
            </ol>
          </section>

          <section id="pairing" className="scroll-mt-24 rounded-2xl border border-[#222938] bg-[#11141B] p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <KeyRound className="h-5 w-5 text-[#B5F26B]" />
              <h2 className="font-display text-xl font-bold text-[#F4F6FA]">
                3. Pair Your Device (8-Digit Code)
              </h2>
            </div>
            <ol className="mt-4 list-decimal space-y-2.5 pl-5 text-sm leading-relaxed text-[#94A0B8]">
              <li>
                Click <strong>Generate 8-Digit Code</strong> in the DeskBridge Control Panel (codes
                are single-use and valid for 5 minutes).
              </li>
              <li>
                Enter the code on your phone and tap <strong>Request connection →</strong>.
              </li>
              <li>
                <strong>Keep the &ldquo;Waiting for approval&rdquo; screen open on your phone</strong>{" "}
                while you click <strong>Approve</strong> on your PC.
              </li>
              <li>
                Leave <strong>Automatically enable Tools permission on approve</strong> checked so
                file transfers and phone-to-Chrome attachments work immediately.
              </li>
            </ol>
          </section>

          <section id="chrome-bridge" className="scroll-mt-24 rounded-2xl border border-[#222938] bg-[#11141B] p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <Chrome className="h-5 w-5 text-[#38BDF8]" />
              <h2 className="font-display text-xl font-bold text-[#F4F6FA]">
                4. Enable Chrome Extension (Phone-to-PC Attachments &amp; Voice)
              </h2>
            </div>
            <ol className="mt-4 list-decimal space-y-2.5 pl-5 text-sm leading-relaxed text-[#94A0B8]">
              <li>
                Click <strong>Register Chrome Extension</strong> in the DeskBridge Control Panel and
                open the bundled <code className="font-mono text-[#F4F6FA]">chrome-extension</code> folder.
              </li>
              <li>
                Open <code className="font-mono text-[#38BDF8]">chrome://extensions</code> in Chrome,
                toggle <strong>Developer mode</strong> ON, click <strong>Load unpacked</strong>, and
                select <code className="font-mono text-[#F4F6FA]">chrome-extension</code>.
              </li>
              <li>
                Copy the 32-letter Extension ID shown on the card and paste it into DeskBridge&apos;s
                registration dialog.
              </li>
              <li>
                Visit ChatGPT, Gemini, or any upload website, click the{" "}
                <strong>DeskBridge - Phone Attachments</strong> toolbar icon →{" "}
                <strong>Enable this website</strong>, and reload the tab once.
              </li>
            </ol>
          </section>

          <section id="cli" className="scroll-mt-24 rounded-2xl border border-[#222938] bg-[#11141B] p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <Wrench className="h-5 w-5 text-[#F59E0B]" />
              <h2 className="font-display text-xl font-bold text-[#F4F6FA]">
                5. PowerShell CLI Reference (Developer Mode)
              </h2>
            </div>
            <p className="mt-3 text-sm text-[#94A0B8]">
              Running from source? Every owner operation is also available from PowerShell:
            </p>
            <div className="mt-4 space-y-3">
              <CopyCommand
                label="Pairing & device management"
                command={`.\\Owner.ps1 code\n.\\Owner.ps1 pending\n.\\Owner.ps1 approve REQUEST_ID\n.\\Owner.ps1 devices\n.\\Owner.ps1 tools-on DEVICE_ID\n.\\Owner.ps1 revoke DEVICE_ID`}
              />
              <CopyCommand label="Verify local readiness" command={`.\\Test-Readiness.ps1`} />
            </div>
          </section>

          <div className="flex items-start gap-3 rounded-2xl border border-[#B5F26B]/25 bg-[#B5F26B]/5 p-5 text-sm text-[#F4F6FA]">
            <ShieldCheck className="h-5 w-5 shrink-0 text-[#B5F26B] mt-0.5" />
            <p className="text-[#94A0B8]">
              <strong className="text-[#F4F6FA]">Upgrade-safe data storage:</strong> All keys,
              paired devices, and folder permissions live in{" "}
              <code className="font-mono text-[#38BDF8]">%LOCALAPPDATA%\PC-Assistant-Data</code>,
              completely separate from program files.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
