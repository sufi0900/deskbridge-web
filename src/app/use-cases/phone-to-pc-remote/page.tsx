import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Keyboard, Lock, MousePointerClick, Smartphone, Wifi } from "lucide-react";
import { LatestDownloadButton } from "@/components/LatestDownloadButton";

export const metadata: Metadata = {
  title: "Control Windows PC from Android Phone — Private Touchpad & Keyboard",
  description:
    "Turn your Android phone into a private wireless touchpad, keyboard, app switcher, and file transfer controller for Windows 10 & 11 over local Wi-Fi or Tailscale HTTPS.",
};

export default function PhoneToPcRemotePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
      <div className="grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-3 py-1 font-mono text-xs text-[#38BDF8]">
            <Smartphone className="h-3.5 w-3.5" /> ANDROID CHROME → WINDOWS 10 / 11
          </span>
          <h1 className="mt-4 font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#F4F6FA] leading-[1.08]">
            Control your Windows PC from your Android phone —{" "}
            <span className="text-[#B5F26B]">without screen-pinching.</span>
          </h1>
          <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#94A0B8]">
            Traditional remote desktop apps shrink your 1080p/4K desktop onto a 6-inch phone
            screen. DeskBridge gives you a dedicated, mobile-first touchpad, clean text composer,
            app switcher, and approved file browser directly in Android Chrome.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <LatestDownloadButton size="lg" />
            <Link
              href="/compare"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#222938] bg-[#11141B] px-5 py-3.5 text-sm font-semibold text-[#F4F6FA] hover:border-[#B5F26B]/40"
            >
              Compare Alternatives <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5 flex justify-center">
          <div className="w-[250px] rounded-[2rem] border-4 border-[#222938] bg-[#090B0E] p-2.5 shadow-2xl">
            <div className="overflow-hidden rounded-[1.4rem] border border-[#222938]">
              <img
                src="/screenshots/touchpad.png"
                alt="DeskBridge wireless Android touchpad for Windows"
                className="h-[420px] w-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-16 grid gap-5 sm:grid-cols-2">
        {[
          {
            icon: MousePointerClick,
            title: "Couch & Desk Wireless Touchpad",
            desc: "Move the cursor, click, right-click, and scroll presentations, YouTube, or browser tabs smoothly from anywhere in the room — or away from home over Tailscale.",
          },
          {
            icon: Keyboard,
            title: "Dedicated Mobile Keyboard Composer",
            desc: "Use your phone's swipe keyboard, autocorrect, and voice dictation to draft messages and send clean keystrokes into your active Windows window.",
          },
          {
            icon: Wifi,
            title: "Same Wi-Fi or Mobile Data (Tailscale)",
            desc: "Works across home Wi-Fi or cellular data using Tailscale private Serve HTTPS — zero router port forwarding and zero public IP exposure.",
          },
          {
            icon: Lock,
            title: "Single-Owner Watchdog Safety",
            desc: "Only one device holds desktop input ownership at a time, backed by a heartbeat watchdog and instant Stop Control button.",
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.title} className="rounded-2xl border border-[#222938] bg-[#11141B] p-6">
              <Icon className="h-5 w-5 text-[#B5F26B]" />
              <h2 className="mt-3 font-display text-lg font-bold text-[#F4F6FA]">{card.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#94A0B8]">{card.desc}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
