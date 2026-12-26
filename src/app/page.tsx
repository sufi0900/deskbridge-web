import Link from "next/link";
import {
  ArrowRight,
  Check,
  Chrome,
  FolderSync,
  Github,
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
import { InteractiveHeroDemo } from "@/components/InteractiveHeroDemo";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { LatestDownloadButton } from "@/components/LatestDownloadButton";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HOME_FAQS } from "@/lib/faqs";
import { JsonLd } from "@/components/JsonLd";
import { faqSchema, softwareApplicationSchema } from "@/lib/schema";
import { REPO_URL } from "@/lib/release";

const BENTO_FEATURES = [
  {
    span: "lg:col-span-2",
    icon: Paperclip,
    badge: "FLAGSHIP FEATURE",
    accent: "text-[#B5F26B] border-[#B5F26B]/30 bg-[#B5F26B]/10",
    title: "Direct Phone-to-Browser Attachments",
    desc: "Stop emailing yourself photos or opening WhatsApp just to upload a picture to ChatGPT on your PC. Click any supported website's upload button, select 'From Phone', pick from Android's gallery, and watch it attach automatically.",
    href: "/chrome-extension",
    cta: "Explore Chrome Bridge",
  },
  {
    span: "",
    icon: MousePointerClick,
    badge: "LOW LATENCY",
    accent: "text-[#38BDF8] border-[#38BDF8]/30 bg-[#38BDF8]/10",
    title: "Precision Touchpad & Keyboard",
    desc: "Responsive wireless trackpad, gestures, scrolling, and mobile composer typing without awkward tiny desktop screen-pinching.",
    href: "/use-cases/phone-to-pc-remote",
    cta: "See Remote Control",
  },
  {
    span: "",
    icon: FolderSync,
    badge: "UP TO 256 MIB",
    accent: "text-[#38BDF8] border-[#38BDF8]/30 bg-[#38BDF8]/10",
    title: "Scoped Files & APK Transfers",
    desc: "Browse strictly owner-approved Windows folders, upload/download documents, and transfer Android APK packages up to 256 MiB.",
    href: "/features",
    cta: "View All Features",
  },
  {
    span: "",
    icon: Mic,
    badge: "ZERO DUPLICATE RECORDINGS",
    accent: "text-[#B5F26B] border-[#B5F26B]/30 bg-[#B5F26B]/10",
    title: "Direct Website Voice Controls",
    desc: "Observe live speech meters and control website microphone mute, resume, finish, and cancel straight from your phone.",
    href: "/chrome-extension",
    cta: "How Voice Bridge Works",
  },
  {
    span: "",
    icon: Layers,
    badge: "ZERO POWERSHELL",
    accent: "text-[#F59E0B] border-[#F59E0B]/30 bg-[#F59E0B]/10",
    title: "Windows System Tray Control Panel",
    desc: "1-click 8-digit pairing codes, instant device approval, per-device tools permissions, Tailscale setup, and automatic GitHub update alerts.",
    href: "/download",
    cta: "Get the Windows Installer",
  },
];

const QUICK_COMPARE = [
  { label: "Direct Phone → ChatGPT / PC Chrome File Attach", db: true, other: false },
  { label: "Zero Third-Party Cloud Relay (Loopback + Tailscale)", db: true, other: false },
  { label: "Works in Android Chrome (Zero Play Store App)", db: true, other: false },
  { label: "Per-Device Tools Permission & Instant Revocation", db: true, other: false },
  { label: "100% Free & MIT Open Source Forever", db: true, other: false },
];

export default function HomePage() {
  return (
    <div className="relative overflow-hidden">
      <JsonLd data={softwareApplicationSchema()} />
      <JsonLd data={faqSchema(HOME_FAQS)} />

      {/* HERO */}
      <section className="relative border-b border-[#222938] bg-architectural-grid">
        <div className="hero-atmosphere pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-14 sm:px-6 sm:pt-22">
          <div className="mx-auto max-w-3xl text-center">
            <Link
              href="/changelog"
              className="inline-flex items-center gap-2 rounded-full border border-[#B5F26B]/30 bg-[#11141B]/90 px-4 py-1.5 font-mono text-xs font-medium text-[#B5F26B] transition hover:border-[#B5F26B]/60"
            >
              <Sparkles className="h-3.5 w-3.5" />
              v1.1.0 Live — Windows .exe Installer &amp; System Tray App
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>

            <h1 className="mt-6 font-display text-4xl font-bold tracking-[-0.03em] text-[#F4F6FA] sm:text-6xl leading-[1.06]">
              Control your Windows PC{" "}
              <span className="text-[#B5F26B]">privately</span> from your phone.
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#94A0B8]">
              Wireless touchpad, keyboard, approved file &amp; APK transfers, website voice
              controls, and{" "}
              <strong className="font-semibold text-[#F4F6FA]">
                direct phone-to-Chrome attachments for ChatGPT &amp; Gemini
              </strong>{" "}
              — running 100% locally on Windows over your private Tailscale HTTPS network.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <LatestDownloadButton size="lg" />
              <a
                href={REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#222938] bg-[#11141B] px-6 py-3.5 text-base font-semibold text-[#F4F6FA] transition hover:border-[#38BDF8]/50 hover:bg-[#171C26]"
              >
                <Github className="h-5 w-5" />
                View Source on GitHub
              </a>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-xs text-[#94A0B8]">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#B5F26B]" /> Free &amp; MIT Open Source
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Lock className="h-4 w-4 text-[#38BDF8]" /> Zero Cloud Relay
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MonitorSmartphone className="h-4 w-4 text-[#B5F26B]" /> Windows 10/11 + Android Chrome
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Chrome className="h-4 w-4 text-[#38BDF8]" /> Chrome Bridge Included
              </span>
            </div>
          </div>

          <InteractiveHeroDemo />
        </div>
      </section>

      {/* BENTO FEATURES */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#B5F26B]">
              Core Capabilities
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.02em] text-[#F4F6FA] sm:text-4xl">
              Built for real phone-to-PC workflows
            </h2>
          </div>
          <Link
            href="/features"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B5F26B] hover:underline"
          >
            Explore all 6 modules <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BENTO_FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className={`group flex flex-col justify-between rounded-2xl border border-[#222938] bg-[#11141B] p-6 transition hover:border-[#B5F26B]/40 hover:bg-[#141821] ${f.span}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${f.accent}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#647087]">
                      {f.badge}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-[#F4F6FA]">{f.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#94A0B8]">{f.desc}</p>
                </div>
                <Link
                  href={f.href}
                  className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#B5F26B] group-hover:translate-x-0.5 transition"
                >
                  {f.cta} <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* ZERO-CLOUD ARCHITECTURE */}
      <section className="border-y border-[#222938] bg-[#0C0E13]">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <ArchitectureDiagram />
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-[#94A0B8]">
              Want the full threat model, origin allowlists, and pairing lifecycle?
            </p>
            <Link
              href="/security"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#38BDF8] hover:underline"
            >
              Read the Security Architecture <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3-STEP QUICK START */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#38BDF8]">
            3-Minute Setup
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.02em] text-[#F4F6FA] sm:text-4xl">
            Download, pair once, stay connected privately
          </h2>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {[
            {
              n: "01",
              title: "Run DeskBridge-Setup.exe",
              desc: "Per-user Windows 10/11 installer — no admin prompt or Python required. Launches cleanly into your Windows System Tray.",
            },
            {
              n: "02",
              title: "Click Setup Tailscale",
              desc: "Creates your private https://<your-pc>.ts.net URL using tailscale serve — reachable only from your own signed-in devices.",
            },
            {
              n: "03",
              title: "Pair With an 8-Digit Code",
              desc: "Generate a single-use code in the Control Panel, submit on Android Chrome, click Approve — Tools & Chrome attachments unlock immediately.",
            },
          ].map((s) => (
            <div key={s.n} className="rounded-2xl border border-[#222938] bg-[#11141B] p-6">
              <span className="font-mono text-xs font-bold text-[#B5F26B]">STEP {s.n}</span>
              <h3 className="mt-3 font-display text-lg font-bold text-[#F4F6FA]">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#94A0B8]">{s.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/docs"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#B5F26B] hover:underline"
          >
            Open the full Setup &amp; Chrome Extension Guide <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* COMPARISON SNAPSHOT */}
      <section className="border-y border-[#222938] bg-[#0C0E13]">
        <div className="mx-auto max-w-5xl px-4 py-20 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#B5F26B]">
                Why Switch
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.02em] text-[#F4F6FA]">
                DeskBridge vs. traditional remote tools
              </h2>
            </div>
            <Link
              href="/compare"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#38BDF8] hover:underline"
            >
              See full comparison (Phone Link, Unified Remote, KDE Connect, RustDesk)
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 overflow-hidden rounded-2xl border border-[#222938] bg-[#11141B]">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#222938] bg-[#171C26]">
                  <th className="px-5 py-4 font-display font-semibold text-[#F4F6FA]">Capability</th>
                  <th className="px-5 py-4 text-center font-display font-bold text-[#B5F26B]">
                    DeskBridge
                  </th>
                  <th className="px-5 py-4 text-center font-display font-semibold text-[#94A0B8]">
                    Typical Remote Apps
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#222938]">
                {QUICK_COMPARE.map((row) => (
                  <tr key={row.label} className="hover:bg-white/[0.02]">
                    <td className="px-5 py-4 text-[#F4F6FA]">{row.label}</td>
                    <td className="px-5 py-4 text-center">
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#B5F26B]/15 text-[#B5F26B]">
                        <Check className="h-4 w-4" />
                      </span>
                    </td>
                    <td className="px-5 py-4 text-center">
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/5 text-[#647087]">
                        <X className="h-4 w-4" />
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-2xl text-center mb-10">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#B5F26B]">
            FAQ
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.02em] text-[#F4F6FA]">
            Common questions
          </h2>
        </div>
        <FaqAccordion items={HOME_FAQS} />
      </section>

      {/* FINAL DOWNLOAD CTA */}
      <section className="mx-auto max-w-5xl px-4 pb-24 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl border border-[#B5F26B]/30 bg-[#11141B] p-8 sm:p-14 text-center">
          <div className="hero-atmosphere pointer-events-none absolute inset-0" />
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#B5F26B]/30 bg-[#B5F26B]/10 px-3.5 py-1 font-mono text-xs text-[#B5F26B]">
              100% Free • MIT Open Source • No Account Required
            </span>
            <h2 className="mt-5 font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#F4F6FA]">
              Bridge your Android phone and Windows PC today.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base text-[#94A0B8]">
              Download the Windows installer, pair privately over Tailscale HTTPS, and stop
              sending files to yourself forever.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <LatestDownloadButton size="lg" />
              <Link
                href="/docs"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#222938] bg-[#090B0E] px-6 py-3.5 text-base font-semibold text-[#F4F6FA] transition hover:border-[#38BDF8]/50"
              >
                Read Setup Guide
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
