import Link from "next/link";
import {
  ArrowRight,
  Check,
  Chrome,
  FolderSync,
  Github,
  KeyRound,
  Layers,
  Lock,
  Mic,
  MonitorSmartphone,
  MousePointerClick,
  Paperclip,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { InteractiveShowcase } from "@/components/InteractiveShowcase";
import { LatestDownloadButton } from "@/components/LatestDownloadButton";
import { FaqAccordion } from "@/components/FaqAccordion";
import { REPO_URL } from "@/lib/release";

const FEATURES = [
  {
    icon: Paperclip,
    accent: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
    title: "Phone-to-Browser Attachments",
    desc: "Click 'Add file' on ChatGPT, Gemini, or WhatsApp Web on your PC and choose 'From phone' to pick a photo or PDF straight from Android — transferred and attached automatically.",
  },
  {
    icon: MousePointerClick,
    accent: "text-violet-400 bg-violet-400/10 border-violet-400/20",
    title: "Precision Touchpad & Keyboard",
    desc: "Move the cursor, scroll, right-click, and type from your phone's mobile composer with instant feedback and keyboard fallback shortcuts.",
  },
  {
    icon: FolderSync,
    accent: "text-sky-400 bg-sky-400/10 border-sky-400/20",
    title: "Scoped Files & APK Transfers",
    desc: "Browse only owner-approved folders on your PC, upload or download documents, and transfer Android APK packages up to 256 MiB.",
  },
  {
    icon: Mic,
    accent: "text-amber-400 bg-amber-400/10 border-amber-400/20",
    title: "Direct Website Voice Controls",
    desc: "Trigger, mute/unmute, finish, or cancel website microphone capture directly from your phone without creating duplicate local audio recordings.",
  },
  {
    icon: Layers,
    accent: "text-fuchsia-400 bg-fuchsia-400/10 border-fuchsia-400/20",
    title: "System Tray Control Panel",
    desc: "Clean dark-theme Windows Control Panel with 1-click pairing codes, device approval, per-device tools toggles, Tailscale setup, and GitHub update alerts.",
  },
  {
    icon: Lock,
    accent: "text-teal-400 bg-teal-400/10 border-teal-400/20",
    title: "Loopback + Tailscale Privacy",
    desc: "Binds exclusively to 127.0.0.1:8765. No open router ports, no public exposure, and no third-party relay servers ever touch your data.",
  },
];

const STEPS = [
  {
    step: "01",
    title: "Install DeskBridge on Windows",
    desc: "Run DeskBridge-Setup.exe (no admin prompt or Python required). DeskBridge launches cleanly in your Windows System Tray.",
  },
  {
    step: "02",
    title: "Connect Privately via Tailscale",
    desc: "Click 'Setup Tailscale' in the Control Panel to create your private HTTPS link (https://<your-pc>.ts.net) accessible only on your own devices.",
  },
  {
    step: "03",
    title: "Pair Once & Control Everything",
    desc: "Generate a single-use 8-digit pairing code, enter it on Android Chrome, click Approve — and start controlling your PC or attaching phone files directly into PC websites.",
  },
];

const COMPARISON = [
  {
    feature: "Phone → PC ChatGPT / Website File Attach",
    deskbridge: true,
    traditional: false,
  },
  {
    feature: "Zero Third-Party Cloud Relay",
    deskbridge: true,
    traditional: false,
  },
  {
    feature: "Mobile-First Touchpad & Composer (No Tiny Desktop Zoom)",
    deskbridge: true,
    traditional: false,
  },
  {
    feature: "Works in Android Chrome (No Play Store App Needed)",
    deskbridge: true,
    traditional: false,
  },
  {
    feature: "Free & MIT Open Source (No Commercial Limits)",
    deskbridge: true,
    traditional: false,
  },
];

export default function HomePage() {
  return (
    <div className="relative overflow-hidden">
      {/* HERO */}
      <section className="relative border-b border-white/10 bg-grid">
        <div className="hero-glow pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-16 sm:px-6 sm:pt-24">
          <div className="mx-auto max-w-3xl text-center">
            <Link
              href="/changelog"
              className="inline-flex items-center gap-2 rounded-full border border-violet-400/25 bg-violet-400/10 px-4 py-1.5 text-xs font-medium text-violet-300 transition hover:bg-violet-400/15"
            >
              <Sparkles className="h-3.5 w-3.5" />
              New: Windows .exe Installer &amp; System Tray Control Panel (v1.1.0)
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-6xl leading-[1.08]">
              Control your Windows PC{" "}
              <span className="bg-gradient-to-r from-violet-400 via-fuchsia-300 to-emerald-300 bg-clip-text text-transparent">
                privately from your phone.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-300">
              Touchpad, keyboard, approved file &amp; APK transfers, website voice controls, and{" "}
              <strong className="font-semibold text-white">
                direct phone-to-Chrome attachments
              </strong>{" "}
              for ChatGPT, Gemini, and more — running 100% locally on your PC over private
              Tailscale HTTPS.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <LatestDownloadButton size="lg" />
              <a
                href={REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-base font-medium text-white transition hover:border-white/25 hover:bg-white/10"
              >
                <Github className="h-5 w-5" />
                Star on GitHub
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-emerald-400" /> Local-first &amp; Private
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MonitorSmartphone className="h-4 w-4 text-violet-400" /> Windows 10/11 + Android Chrome
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Chrome className="h-4 w-4 text-sky-400" /> Chrome Extension Included
              </span>
            </div>
          </div>

          <InteractiveShowcase />
        </div>
      </section>

      {/* FEATURES BENTO */}
      <section id="features" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-violet-400">
            Built for Everyday Workflows
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Everything you need between your phone and PC
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-400">
            Designed for speed, security, and real daily use — especially sending phone photos into
            PC web apps without emailing yourself or opening messaging apps.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-[#11131b] p-6 transition hover:border-violet-400/30 hover:bg-[#141722]"
              >
                <div className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${item.accent}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="border-y border-white/10 bg-[#0b0d13]">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
              2-Minute Setup
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              From download to connected in three steps
            </h2>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {STEPS.map((s) => (
              <div
                key={s.step}
                className="relative rounded-2xl border border-white/10 bg-[#11131b] p-6"
              >
                <span className="font-mono text-xs font-bold tracking-widest text-violet-400">
                  STEP {s.step}
                </span>
                <h3 className="mt-3 text-lg font-semibold text-white">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{s.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/docs"
              className="inline-flex items-center gap-2 text-sm font-medium text-violet-400 hover:text-violet-300 transition"
            >
              Read the complete Setup &amp; Chrome Extension Guide
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* COMPARISON */}
      <section className="mx-auto max-w-5xl px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-violet-400">
            Why DeskBridge?
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Built for phone-to-PC productivity, not clunky screen-pinching
          </h2>
        </div>

        <div className="mt-12 overflow-hidden rounded-2xl border border-white/10 bg-[#11131b]">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 bg-white/[0.03]">
                <th className="px-5 py-4 font-semibold text-slate-300">Capability</th>
                <th className="px-5 py-4 text-center font-semibold text-violet-300">DeskBridge</th>
                <th className="px-5 py-4 text-center font-semibold text-slate-400">
                  Traditional Remote Desktop
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {COMPARISON.map((row) => (
                <tr key={row.feature} className="hover:bg-white/[0.02]">
                  <td className="px-5 py-4 text-slate-200">{row.feature}</td>
                  <td className="px-5 py-4 text-center">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-400">
                      <Check className="h-4 w-4" />
                    </span>
                  </td>
                  <td className="px-5 py-4 text-center">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/5 text-slate-500">
                      <X className="h-4 w-4" />
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* SECURITY */}
      <section id="security" className="border-y border-white/10 bg-[#0b0d13]">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
                Security by Architecture
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Your PC stays under your lock and key
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-400">
                Every design choice in DeskBridge prioritizes explicit owner consent and minimal
                attack surface — no wildcards, no open LAN ports, and no third-party accounts.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {[
                {
                  icon: Lock,
                  title: "Loopback-Only Server",
                  text: "Listens strictly on 127.0.0.1:8765 with strict Origin & Host allowlists.",
                },
                {
                  icon: KeyRound,
                  title: "Single-Use 8-Digit Codes",
                  text: "Codes expire in 5 minutes and require explicit approval directly on your PC.",
                },
                {
                  icon: ShieldCheck,
                  title: "Per-Device Tools Control",
                  text: "Enable or revoke file, app, and attachment permissions per device instantly.",
                },
                {
                  icon: FolderSync,
                  title: "Protected Local Data",
                  text: "Keys and SQLite session state live locally in %LOCALAPPDATA% with ACL protection.",
                },
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="rounded-xl border border-white/10 bg-[#11131b] p-5"
                  >
                    <Icon className="h-5 w-5 text-emerald-400" />
                    <h3 className="mt-3 text-sm font-semibold text-white">{card.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{card.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-4xl px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-2xl text-center mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-violet-400">FAQ</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white">
            Frequently asked questions
          </h2>
        </div>
        <FaqAccordion />
      </section>

      {/* FINAL CTA */}
      <section className="mx-auto max-w-5xl px-4 pb-24 sm:px-6">
        <div className="rounded-3xl border border-violet-400/25 bg-gradient-to-br from-violet-500/15 via-[#12141f] to-emerald-500/10 p-8 sm:p-12 text-center">
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white">
            Ready to bridge your phone and Windows PC?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base text-slate-300">
            Free, open source, and private forever. Download the Windows installer and pair your
            Android phone in under two minutes.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <LatestDownloadButton size="lg" />
            <Link
              href="/docs"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-base font-medium text-white transition hover:bg-white/10"
            >
              Read Setup Guide
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
