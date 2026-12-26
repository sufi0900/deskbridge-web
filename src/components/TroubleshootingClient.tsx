"use client";

import { useState } from "react";
import { AlertTriangle, CheckCircle2, Search } from "lucide-react";
import { CopyCommand } from "@/components/CopyCommand";

export interface IssueEntry {
  id: string;
  category: string;
  symptom: string;
  title: string;
  why: string;
  steps: string[];
  command?: { label: string; code: string };
}

const CATEGORIES = [
  "All",
  "Install & SmartScreen",
  "Pairing & Login",
  "Tailscale & Phone",
  "Chrome Attachments",
  "Touchpad & Input",
  "Data & Updates",
];

const ISSUES: IssueEntry[] = [
  {
    id: "smartscreen",
    category: "Install & SmartScreen",
    symptom: 'Windows protected your PC — "Unknown publisher" / "Don\'t run"',
    title: "Windows SmartScreen or Chrome warns the installer is untrusted",
    why: "DeskBridge is a free, open-source project and the installer is not yet signed with a paid commercial code-signing certificate. Windows SmartScreen flags every new unsigned .exe until it is code-signed and accumulates download reputation.",
    steps: [
      'In Chrome/Edge: if the download bar says "Uncommonly downloaded", click the arrow / three dots and choose Keep → Keep anyway.',
      'In Windows SmartScreen: click "More info" (blue link under the warning text), then click "Run anyway".',
      "Optional verification: compare the SHA-256 hash of your downloaded .exe against SHA256SUMS.txt on GitHub Releases using the command below.",
      "Prefer zero binary trust? Clone the open-source GitHub repo and run or compile it directly from Python 3.12 source.",
    ],
    command: {
      label: "Verify installer SHA-256 checksum (PowerShell)",
      code: "Get-FileHash .\\DeskBridge-Setup-1.2.0.exe -Algorithm SHA256",
    },
  },
  {
    id: "invalid-code",
    category: "Pairing & Login",
    symptom: '"Invalid or expired pairing code"',
    title: "Phone or browser rejects the 8-digit pairing code",
    why: "Every pairing code is strictly single-use and expires after 5 minutes. Reusing the same code on a second device, tapping Submit twice, or refreshing the 'Waiting for approval' page before approving on PC invalidates the request.",
    steps: [
      "Open the DeskBridge Control Panel → Pairing & Devices and click Generate 8-Digit Code to create a brand new code.",
      "Enter the 8 digits on your phone and tap Request connection → once.",
      'Keep the "Waiting for approval" screen open on your phone — do NOT refresh, close the tab, or switch apps.',
      "On your PC, click Approve in the DeskBridge Control Panel. The phone dashboard unlocks automatically within 2 seconds.",
    ],
  },
  {
    id: "tailscale-unreachable",
    category: "Tailscale & Phone",
    symptom: "Phone cannot load https://<your-pc>.ts.net",
    title: "Tailscale private HTTPS URL times out or refuses to load",
    why: "Remote phone access requires Tailscale running on both devices under the same account, with MagicDNS and HTTPS Certificates enabled in your Tailscale Admin Console.",
    steps: [
      "Confirm the Tailscale app is toggled ON on both Windows and Android and signed in to the exact same account.",
      "In the Tailscale Admin Console (login.tailscale.com/admin/dns), ensure both MagicDNS and HTTPS Certificates are enabled.",
      "In the DeskBridge Control Panel → Overview, click Setup Tailscale again so tailscale serve --bg http://127.0.0.1:8765 is active.",
      "Never open http://127.0.0.1:8765 on your phone — 127.0.0.1 on Android refers to the phone itself. Always use your https://<pc>.ts.net URL.",
    ],
    command: {
      label: "Verify Tailscale Serve status on Windows",
      code: "tailscale serve status",
    },
  },
  {
    id: "from-phone-missing",
    category: "Chrome Attachments",
    symptom: '"From Phone" option does not appear when clicking Add file on ChatGPT',
    title: "Phone-to-PC Chrome attachment menu is not triggering",
    why: "Phone attachments require four things: (1) Tools permission enabled on your paired phone, (2) the website enabled in the DeskBridge Chrome extension popup, (3) the tab reloaded after enabling, and (4) a matching registered Extension ID.",
    steps: [
      "Open DeskBridge Control Panel → Pairing & Devices and make sure your phone shows TOOLS ON (click Tools ON if it says TOOLS OFF).",
      "In PC Chrome on the website tab (e.g. chatgpt.com), click the DeskBridge - Phone Attachments toolbar icon and click Enable this website.",
      "Reload that website tab once (Ctrl+R) so the file-picker and microphone hooks attach cleanly.",
      "Keep your phone dashboard open at https://<your-pc>.ts.net so the incoming attachment request appears immediately under Normal Chrome attachments.",
    ],
  },
  {
    id: "native-host-error",
    category: "Chrome Attachments",
    symptom: 'Extension reports "Native host has exited" or "Native messaging host not found"',
    title: "Chrome cannot talk to DeskBridgeNativeHost.exe",
    why: "Chrome generates a different 32-letter Extension ID if you move the chrome-extension folder or load it in a second Chrome profile. The Windows Registry native host manifest must allow that exact ID.",
    steps: [
      "Open chrome://extensions in Chrome and copy the current 32-letter Extension ID on the DeskBridge card.",
      "Open DeskBridge Control Panel → Chrome Bridge, paste the 32-letter ID, and click Register Bridge.",
      "Open Diagnostics & Settings → click Run Readiness Check and verify native_registration shows PASS.",
      "Click the Reload arrow on the extension card in chrome://extensions, then reload your website tab.",
    ],
  },
  {
    id: "port-8765",
    category: "Install & SmartScreen",
    symptom: '"Port 8765 is occupied" or "Connected to running instance"',
    title: "Another DeskBridge or PC Assistant process is already using port 8765",
    why: "If you previously ran DeskBridge via PowerShell (Start.ps1) or an older Windows Scheduled Task, port 8765 is already bound. DeskBridge safely connects to the existing instance instead of killing unknown processes.",
    steps: [
      "If you are upgrading from an older PowerShell/Scheduled Task setup, stop the old task in Task Scheduler (or press Ctrl+C in the old PowerShell window).",
      "Quit DeskBridge from the System Tray and relaunch it so the new version owns port 8765.",
    ],
    command: {
      label: "Check which process is listening on port 8765 (PowerShell)",
      code: "Get-NetTCPConnection -LocalPort 8765 -State Listen | Select-Object LocalAddress, LocalPort, OwningProcess",
    },
  },
  {
    id: "session-lost",
    category: "Pairing & Login",
    symptom: "Phone asks to pair again every time Chrome closes",
    title: "Paired device session does not persist across visits",
    why: "DeskBridge stores your 30-day device session in a secure HttpOnly browser cookie scoped to your exact HTTPS origin.",
    steps: [
      "Open your Tailscale HTTPS URL in a normal Android Chrome tab (never Incognito mode, which wipes cookies when closed).",
      'Tap the Chrome menu → "Add to Home screen" for a dedicated app icon that preserves your session cleanly.',
      "Make sure you aren't clearing site cookies or switching between different hostnames/URLs.",
    ],
  },
  {
    id: "touchpad-uac",
    category: "Touchpad & Input",
    symptom: "Mouse clicks or keyboard typing don't work inside Task Manager or Admin installers",
    title: "Remote input stops working inside elevated Administrator windows",
    why: "Windows UIPI (User Interface Privilege Isolation) intentionally blocks standard non-admin apps from sending mouse or keyboard input into UAC-elevated Administrator windows for OS security.",
    steps: [
      "DeskBridge runs as a standard user by design (no permanent admin privileges required).",
      "Switch focus back to a normal user window (Chrome, VS Code, Explorer, media players) to resume touchpad and keyboard control.",
      "If input timed out after inactivity, tap Acquire Control again in the mobile dashboard.",
    ],
  },
  {
    id: "defender-false-positive",
    category: "Install & SmartScreen",
    symptom: "Antivirus flags DeskBridge.exe or quarantines the installer",
    title: "False positive from Windows Defender or third-party antivirus",
    why: "PyInstaller-bundled Python executables occasionally trigger heuristic false positives in antivirus engines because the bootloader unpacks Python bytecode at runtime.",
    steps: [
      "Verify the file hash matches SHA256SUMS.txt on GitHub Releases so you know the download is authentic.",
      "Inspect the exact GitHub Actions build log that produced that release at github.com/sufi0900/deskbridge/actions.",
      "If you prefer running unbundled, use the Python 3.12 Developer Mode (Setup.ps1 + python -m companion.tray).",
    ],
  },
  {
    id: "reset-data",
    category: "Data & Updates",
    symptom: "Need to reset paired devices, change data folder, or fix permission errors",
    title: "Resetting or relocating DeskBridge local data",
    why: "All pairing keys, device sessions, approved folders, and extension registrations live in %LOCALAPPDATA%\\PC-Assistant-Data, isolated from the app binaries.",
    steps: [
      "Open DeskBridge Control Panel → Diagnostics & Settings → Open Data Folder to inspect or back up your configuration.",
      "To completely reset pairings, quit DeskBridge from the tray, delete state.sqlite3 inside that folder, and relaunch DeskBridge.",
      "To store data on another drive (e.g. D:), set the Windows environment variable PC_ASSISTANT_DATA before launching DeskBridge.",
    ],
  },
];

export function TroubleshootingClient() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = ISSUES.filter((issue) => {
    const matchesCat = category === "All" || issue.category === category;
    const q = query.trim().toLowerCase();
    if (!q) return matchesCat;
    const haystack = `${issue.title} ${issue.symptom} ${issue.why} ${issue.steps.join(" ")} ${issue.category}`.toLowerCase();
    return matchesCat && haystack.includes(q);
  });

  return (
    <div>
      {/* Search + Filters */}
      <div className="rounded-2xl border border-[#222938] bg-[#11141B] p-4 sm:p-5 space-y-4">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#647087]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search an error message (e.g. SmartScreen, invalid code, Tailscale, ChatGPT, port 8765)..."
            className="w-full rounded-xl border border-[#222938] bg-[#090B0E] py-3 pl-10 pr-4 text-sm text-[#F4F6FA] placeholder-[#647087] focus:border-[#B5F26B] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                  active
                    ? "bg-[#B5F26B] font-bold text-[#090B0E]"
                    : "border border-[#222938] bg-[#090B0E] text-[#94A0B8] hover:border-[#38BDF8]/40 hover:text-[#F4F6FA]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results */}
      <div className="mt-8 space-y-5">
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-[#222938] bg-[#11141B] p-8 text-center text-sm text-[#94A0B8]">
            No matching troubleshooting guides for &ldquo;{query}&rdquo;. Try clearing your filter or
            opening an issue on GitHub.
          </div>
        ) : (
          filtered.map((issue) => (
            <article
              key={issue.id}
              id={issue.id}
              className="scroll-mt-24 rounded-2xl border border-[#222938] bg-[#11141B] p-6 sm:p-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-3 py-0.5 font-mono text-[11px] font-semibold text-[#38BDF8]">
                  {issue.category}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#F59E0B]">
                  <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                  {issue.symptom}
                </span>
              </div>

              <h2 className="mt-3 font-display text-xl font-bold text-[#F4F6FA]">{issue.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#94A0B8]">
                <strong className="text-[#F4F6FA]">Why it happens: </strong>
                {issue.why}
              </p>

              <div className="mt-4 rounded-xl border border-[#222938] bg-[#090B0E] p-4">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#B5F26B]">
                  Step-by-Step Fix
                </p>
                <ol className="mt-2.5 space-y-2 text-sm text-[#F4F6FA]">
                  {issue.steps.map((step, i) => (
                    <li key={step} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B5F26B]" />
                      <span className="text-[#94A0B8]">
                        <span className="font-mono text-xs text-[#647087] mr-1">{i + 1}.</span>
                        {step}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              {issue.command && (
                <div className="mt-4">
                  <CopyCommand label={issue.command.label} command={issue.command.code} />
                </div>
              )}
            </article>
          ))
        )}
      </div>
    </div>
  );
}
