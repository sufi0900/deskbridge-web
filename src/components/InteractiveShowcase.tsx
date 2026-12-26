"use client";

import { useState } from "react";
import { Paperclip, MousePointerClick, FolderOpen, Mic, AppWindow, Keyboard, Smartphone, Monitor } from "lucide-react";

const TABS = [
  {
    id: "attachments",
    label: "Phone Attach",
    icon: Paperclip,
    src: "/screenshots/global-attachment.png",
    caption: "Click 'Add file' on ChatGPT on your PC → choose 'From phone' → pick directly from Android.",
  },
  {
    id: "touchpad",
    label: "Touchpad",
    icon: MousePointerClick,
    src: "/screenshots/touchpad.png",
    caption: "Smooth touchpad gestures, scrolling, and instant clicks over your private Tailscale link.",
  },
  {
    id: "files",
    label: "Files & APKs",
    icon: FolderOpen,
    src: "/screenshots/files.png",
    caption: "Browse only owner-approved PC folders and hand off Android APKs up to 256 MiB.",
  },
  {
    id: "voice",
    label: "Site Voice",
    icon: Mic,
    src: "/screenshots/voice.png",
    caption: "Control website microphone capture, mute/unmute, and finish directly from your phone.",
  },
  {
    id: "apps",
    label: "Apps",
    icon: AppWindow,
    src: "/screenshots/apps.png",
    caption: "Inspect open Windows apps and switch active windows without touching your PC.",
  },
  {
    id: "keyboard",
    label: "Keyboard",
    icon: Keyboard,
    src: "/screenshots/keyboard.png",
    caption: "Type into your PC from your phone keyboard with quick shortcut keys.",
  },
];

export function InteractiveShowcase() {
  const [active, setActive] = useState(TABS[0]);

  return (
    <div className="mx-auto mt-14 max-w-5xl">
      <div className="rounded-3xl border border-white/10 bg-[#10121a]/90 p-4 sm:p-6 shadow-2xl shadow-violet-950/30">
        {/* Mode Switcher */}
        <div className="flex flex-wrap items-center justify-center gap-2 pb-6">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isSelected = tab.id === active.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActive(tab)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-medium transition cursor-pointer ${
                  isSelected
                    ? "bg-violet-400 text-slate-950 shadow-sm shadow-violet-400/30"
                    : "border border-white/10 bg-white/[0.03] text-slate-300 hover:bg-white/[0.08] hover:text-white"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="grid items-center gap-6 lg:grid-cols-12">
          {/* Desktop Context Card */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0a0c12]">
              <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                </div>
                <div className="inline-flex items-center gap-1.5 rounded-md bg-white/5 px-3 py-1 text-[11px] font-mono text-slate-400">
                  <Monitor className="h-3 w-3 text-violet-400" />
                  PC Chrome • DeskBridge Extension Active
                </div>
                <div className="w-10" />
              </div>

              <div className="p-5 sm:p-6 space-y-4">
                <div className="rounded-xl border border-white/10 bg-[#121520] p-4">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>ChatGPT / Gemini / Any Upload Site</span>
                    <span className="inline-flex items-center gap-1 text-emerald-400 font-medium">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      Bridge Ready
                    </span>
                  </div>
                  <div className="mt-4 flex items-center justify-between rounded-xl border border-white/10 bg-[#0b0d14] px-3.5 py-2.5">
                    <span className="text-xs sm:text-sm text-slate-400">Message ChatGPT…</span>
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-violet-400/15 border border-violet-400/30 px-2.5 py-1 text-xs font-medium text-violet-300">
                      <Paperclip className="h-3.5 w-3.5" />
                      Add file
                    </span>
                  </div>

                  {/* Popup Choice Preview */}
                  <div className="mt-3 ml-auto max-w-xs rounded-xl border border-violet-400/30 bg-[#171a26] p-3 shadow-lg">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-violet-300">
                      DeskBridge Attachment Source
                    </p>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      <div className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-center text-xs text-slate-300">
                        From PC
                      </div>
                      <div className="rounded-lg bg-emerald-400 px-3 py-2 text-center text-xs font-semibold text-slate-950 shadow-sm shadow-emerald-400/30">
                        From Phone ✓
                      </div>
                    </div>
                  </div>
                </div>

                {/* Live caption + private tunnel status */}
                <div className="flex flex-col gap-2 rounded-xl border border-white/5 bg-white/[0.02] p-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs sm:text-sm leading-relaxed text-slate-300">{active.caption}</p>
                  <span className="shrink-0 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-[11px] font-medium text-emerald-300">
                    <Smartphone className="h-3 w-3" />
                    Private Tailscale HTTPS
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Real Phone Screenshot Frame */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-[260px] sm:w-[280px] rounded-[2rem] border-4 border-slate-800 bg-[#0b0c10] p-2.5 shadow-2xl shadow-black/70">
              <div className="mx-auto mb-2 h-1.5 w-16 rounded-full bg-slate-700" />
              <div className="overflow-hidden rounded-[1.4rem] border border-white/10 bg-[#101116]">
                <img
                  src={active.src}
                  alt={`DeskBridge ${active.label} mobile interface`}
                  className="h-[440px] w-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
