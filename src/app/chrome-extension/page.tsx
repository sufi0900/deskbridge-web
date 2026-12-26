import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Chrome, Mic, Paperclip, ShieldCheck, Smartphone } from "lucide-react";
import { LatestDownloadButton } from "@/components/LatestDownloadButton";

export const metadata: Metadata = {
  title: "Phone-to-PC Chrome Extension — Send Photos Directly to ChatGPT & Websites",
  description:
    "Attach photos, screenshots, and PDFs straight from your Android phone into ChatGPT, Gemini, WhatsApp Web, and other PC Chrome websites using DeskBridge's local Native Messaging bridge.",
};

export default function ChromeExtensionPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-3xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#B5F26B]/30 bg-[#B5F26B]/10 px-3.5 py-1 font-mono text-xs font-semibold text-[#B5F26B]">
          <Chrome className="h-3.5 w-3.5" />
          Manifest V3 Extension + Windows Native Bridge
        </span>
        <h1 className="mt-5 font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#F4F6FA] leading-[1.08]">
          Send photos straight from your phone into{" "}
          <span className="text-[#B5F26B]">ChatGPT on PC.</span>
        </h1>
        <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#94A0B8]">
          Stop emailing pictures to yourself, plugging in USB cables, or cluttering Saved Messages.
          DeskBridge adds a private <strong>From Phone</strong> choice right inside your everyday PC
          Chrome file-upload buttons — plus direct website voice controls.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <LatestDownloadButton size="lg" />
          <Link
            href="/docs#chrome-bridge"
            className="inline-flex items-center gap-2 rounded-xl border border-[#222938] bg-[#11141B] px-5 py-3.5 text-sm font-semibold text-[#F4F6FA] hover:border-[#38BDF8]/50"
          >
            Jump to Extension Setup <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* 3-Step Flow */}
      <div className="mt-16 grid gap-5 md:grid-cols-3">
        {[
          {
            icon: Paperclip,
            step: "01",
            title: "Click Upload on PC Chrome",
            desc: "On any enabled website (ChatGPT, Gemini, WhatsApp Web, forms), click the site's normal Add File / Photo button and pick 'From Phone'.",
          },
          {
            icon: Smartphone,
            step: "02",
            title: "Tap Pick on Android",
            desc: "An instant request appears in your open DeskBridge Android dashboard (expires in 2 minutes). Tap 'Choose phone file' to pick from your gallery or camera.",
          },
          {
            icon: CheckCircle2,
            step: "03",
            title: "Attached Automatically",
            desc: "The file transfers over your private Tailscale HTTPS link into DeskBridge and attaches straight into the PC website input — verify the preview and send.",
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.step} className="rounded-2xl border border-[#222938] bg-[#11141B] p-6">
              <div className="flex items-center justify-between">
                <Icon className="h-6 w-6 text-[#B5F26B]" />
                <span className="font-mono text-xs text-[#647087]">STEP {item.step}</span>
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-[#F4F6FA]">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#94A0B8]">{item.desc}</p>
            </div>
          );
        })}
      </div>

      {/* Voice + Security */}
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-[#222938] bg-[#11141B] p-7">
          <Mic className="h-6 w-6 text-[#38BDF8]" />
          <h2 className="mt-4 font-display text-xl font-bold text-[#F4F6FA]">
            Direct Website Voice Controls
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#94A0B8]">
            Control voice input on PC websites directly from your phone. DeskBridge observes the
            website&apos;s existing microphone stream to animate speech levels without creating a
            second recording or duplicating local audio files.
          </p>
          <ul className="mt-4 space-y-2 text-xs sm:text-sm text-[#94A0B8]">
            <li>• Profile, document, and tab-epoch isolation prevent cross-tab misfires</li>
            <li>• Native website pause/resume &amp; track mute when available</li>
            <li>• Physical keyboard fallback (Up/Down/Enter/Esc) for nested upload menus</li>
          </ul>
        </div>

        <div className="rounded-2xl border border-[#222938] bg-[#11141B] p-7">
          <ShieldCheck className="h-6 w-6 text-[#B5F26B]" />
          <h2 className="mt-4 font-display text-xl font-bold text-[#F4F6FA]">
            Zero Profile Copying &amp; Narrow Native Host
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#94A0B8]">
            Unlike sketchy browser automation tools, DeskBridge works inside your normal signed-in
            Chrome without copying cookies or turning on remote debugging ports.
          </p>
          <ul className="mt-4 space-y-2 text-xs sm:text-sm text-[#94A0B8]">
            <li>• Opt-in per website domain via <code className="font-mono text-[#38BDF8]">optional_host_permissions</code></li>
            <li>• Local Native Messaging secret never enters website JavaScript</li>
            <li>• One file per request (up to 20 MiB), strictly bound to tab identity</li>
            <li>• DeskBridge never auto-clicks Send or Publish on your behalf</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
