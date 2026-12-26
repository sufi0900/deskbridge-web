import type { Metadata } from "next";
import Link from "next/link";
import {
  AppWindow,
  ArrowRight,
  FolderOpen,
  Keyboard,
  Layers,
  Mic,
  MousePointerClick,
  Paperclip,
} from "lucide-react";
import { LatestDownloadButton } from "@/components/LatestDownloadButton";

export const metadata: Metadata = {
  title: "Features — Touchpad, Phone-to-Chrome Attachments, Files & Voice",
  description:
    "Explore all 6 DeskBridge modules: direct phone-to-PC Chrome attachments, precision wireless touchpad & keyboard, scoped file & 256 MiB APK transfers, website voice controls, and System Tray Control Panel.",
};

const MODULES = [
  {
    icon: Paperclip,
    tag: "BROWSER BRIDGE",
    title: "Phone-to-PC Chrome Attachments",
    desc: "Intercepts file uploads on opt-in websites in your everyday Chrome browser (ChatGPT, Gemini, WhatsApp Web, CMS dashboards). Choose 'From Phone' to pull an image or PDF straight from Android without emailing yourself or leaving your tab.",
    bullets: [
      "Up to 20 MiB per instant browser attachment (2-minute expiring requests)",
      "Opt-in per domain — disabled everywhere else by default",
      "Physical Up/Down/Enter/Escape keyboard fallback for nested menus",
      "Backed by a narrow Windows Native Messaging host (no arbitrary shell access)",
    ],
    img: "/screenshots/global-attachment.png",
    link: { href: "/chrome-extension", label: "Deep dive into Chrome Bridge" },
  },
  {
    icon: MousePointerClick,
    tag: "DESKTOP INPUT",
    title: "Wireless Touchpad & Keyboard Composer",
    desc: "Designed for one-handed phone control rather than pinching a microscopic desktop stream. Move the cursor smoothly, scroll pages, click targets, and compose text cleanly on your phone before sending it to the focused PC window.",
    bullets: [
      "Dedicated mobile touchpad with bounded gestures and right-click",
      "Live control ownership lock with automatic watchdog expiry",
      "Instant emergency Stop Control button from PC or phone",
    ],
    img: "/screenshots/touchpad.png",
    link: { href: "/use-cases/phone-to-pc-remote", label: "Explore Android Remote Control" },
  },
  {
    icon: FolderOpen,
    tag: "SCOPED STORAGE",
    title: "Approved File Explorer & Android APK Transfers",
    desc: "Grant access only to specific folders you explicitly approve on your PC. Browse, upload, download, and send Android APK packages up to 256 MiB straight to your phone with clear Android installation handoff.",
    bullets: [
      "Strict folder-grant allowlist — zero arbitrary disk traversal",
      "Dedicated APK recognition & 256 MiB transfer limit",
      "Works over encrypted Tailscale HTTPS from anywhere",
    ],
    img: "/screenshots/files.png",
    link: { href: "/security", label: "See File Scoping Security" },
  },
  {
    icon: Mic,
    tag: "WEBSITE VOICE",
    title: "Direct Website Voice Controls",
    desc: "Trigger and control website microphone capture on your PC directly from your phone. Observe live measured speech levels, mute/unmute, finish, or cancel without creating duplicate local recordings.",
    bullets: [
      "Observes existing website microphone streams (scalar levels only)",
      "Target-isolated commands prevent accidental input to other tabs",
      "Clean mute/resume and safe disabled cancel states",
    ],
    img: "/screenshots/voice.png",
    link: { href: "/chrome-extension", label: "See Extension Requirements" },
  },
  {
    icon: AppWindow,
    tag: "WINDOW MANAGEMENT",
    title: "PC App Switcher & Dedicated Browser",
    desc: "View open Windows application windows, focus what you need remotely, and manage your keyboard targets effortlessly from your Android browser.",
    bullets: [
      "Live list of open Windows apps",
      "Quick focus switching before typing or attaching",
      "Keyboard shortcuts panel built right into the mobile UI",
    ],
    img: "/screenshots/apps.png",
    link: { href: "/docs", label: "Read Setup Guide" },
  },
  {
    icon: Layers,
    tag: "WINDOWS TRAY APP",
    title: "System Tray Control Panel & Auto-Update Alerts",
    desc: "Runs quietly in your Windows System Tray with a dark-theme Control Panel. Generate pairing codes, approve requests with auto-enabled Tools permissions, configure Tailscale HTTPS, and check GitHub Releases for updates in one click.",
    bullets: [
      "Optional Start on Windows Login (--minimized)",
      "Zero PowerShell required for everyday use",
      "Automatic GitHub Release update notifications",
    ],
    img: "/screenshots/keyboard.png",
    link: { href: "/download", label: "Download DeskBridge-Setup.exe" },
  },
];

export default function FeaturesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-3xl text-center">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#B5F26B]">
          Product Capabilities
        </p>
        <h1 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#F4F6FA]">
          Every tool you need between Android and Windows
        </h1>
        <p className="mt-4 text-sm sm:text-base text-[#94A0B8]">
          Built from the ground up as a private, local-first companion — no cloud accounts, no
          subscriptions, and no bloat.
        </p>
      </div>

      <div className="mt-16 space-y-12">
        {MODULES.map((mod, idx) => {
          const Icon = mod.icon;
          const reversed = idx % 2 === 1;
          return (
            <section
              key={mod.title}
              className="grid items-center gap-8 rounded-3xl border border-[#222938] bg-[#11141B] p-6 sm:p-10 lg:grid-cols-12"
            >
              <div className={`lg:col-span-7 ${reversed ? "lg:order-2" : ""}`}>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#222938] bg-[#090B0E] px-3 py-1 font-mono text-[11px] text-[#38BDF8]">
                  <Icon className="h-3.5 w-3.5 text-[#B5F26B]" />
                  {mod.tag}
                </div>
                <h2 className="mt-4 font-display text-2xl sm:text-3xl font-bold text-[#F4F6FA]">
                  {mod.title}
                </h2>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#94A0B8]">
                  {mod.desc}
                </p>
                <ul className="mt-5 space-y-2 text-sm text-[#F4F6FA]">
                  {mod.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#B5F26B] shrink-0" />
                      <span className="text-[#94A0B8]">{b}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={mod.link.href}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#B5F26B] hover:underline"
                >
                  {mod.link.label} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className={`lg:col-span-5 flex justify-center ${reversed ? "lg:order-1" : ""}`}>
                <div className="w-[230px] rounded-[2rem] border-4 border-[#222938] bg-[#090B0E] p-2 shadow-2xl">
                  <div className="overflow-hidden rounded-[1.4rem] border border-[#222938]">
                    <img
                      src={mod.img}
                      alt={mod.title}
                      className="h-[380px] w-full object-cover object-top"
                    />
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <div className="mt-16 rounded-3xl border border-[#B5F26B]/30 bg-[#11141B] p-8 sm:p-10 text-center">
        <Keyboard className="mx-auto h-7 w-7 text-[#B5F26B]" />
        <h2 className="mt-4 font-display text-2xl sm:text-3xl font-bold text-[#F4F6FA]">
          Ready to try all six modules for free?
        </h2>
        <div className="mt-6 flex justify-center">
          <LatestDownloadButton size="lg" showMeta />
        </div>
      </div>
    </div>
  );
}
