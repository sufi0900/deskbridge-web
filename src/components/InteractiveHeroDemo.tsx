"use client";

import { useState } from "react";
import {
  AppWindow,
  CheckCircle2,
  FolderOpen,
  Image as ImageIcon,
  Keyboard,
  Mic,
  Monitor,
  MousePointerClick,
  Paperclip,
  RotateCcw,
  ShieldCheck,
  Smartphone,
} from "lucide-react";

const PHONE_SCREENS = [
  {
    id: "attachments",
    label: "Phone Attach",
    icon: Paperclip,
    src: "/screenshots/global-attachment.png",
    caption: "Tap Choose phone file on Android and watch it attach straight into ChatGPT on PC.",
  },
  {
    id: "touchpad",
    label: "Touchpad",
    icon: MousePointerClick,
    src: "/screenshots/touchpad.png",
    caption: "Low-latency wireless trackpad, two-finger scroll, and instant clicks.",
  },
  {
    id: "files",
    label: "Files & APKs",
    icon: FolderOpen,
    src: "/screenshots/files.png",
    caption: "Browse only owner-approved folders and transfer APKs up to 256 MiB.",
  },
  {
    id: "voice",
    label: "Site Voice",
    icon: Mic,
    src: "/screenshots/voice.png",
    caption: "Observe and control website mic capture without creating duplicate audio copies.",
  },
  {
    id: "apps",
    label: "Apps",
    icon: AppWindow,
    src: "/screenshots/apps.png",
    caption: "Switch active Windows apps remotely from your phone.",
  },
  {
    id: "keyboard",
    label: "Keyboard",
    icon: Keyboard,
    src: "/screenshots/keyboard.png",
    caption: "Type cleanly into any focused PC input with shortcut keys.",
  },
];

type SimStep = "idle" | "chooser" | "waiting" | "attached";

export function InteractiveHeroDemo() {
  const [screen, setScreen] = useState(PHONE_SCREENS[0]);
  const [simStep, setSimStep] = useState<SimStep>("chooser");

  return (
    <div className="mx-auto mt-14 max-w-6xl">
      <div className="rounded-3xl border border-[#222938] bg-[#11141B]/95 p-4 sm:p-6 shadow-2xl shadow-black/60">
        {/* Mode Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#222938] pb-4 mb-6">
          <div className="flex flex-wrap items-center gap-1.5">
            {PHONE_SCREENS.map((tab) => {
              const Icon = tab.icon;
              const isSelected = tab.id === screen.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setScreen(tab)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                    isSelected
                      ? "bg-[#B5F26B] text-[#090B0E] font-bold"
                      : "border border-[#222938] bg-[#090B0E]/70 text-[#94A0B8] hover:border-[#38BDF8]/40 hover:text-[#F4F6FA]"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/25 bg-[#38BDF8]/10 px-3 py-1 font-mono text-[11px] text-[#38BDF8]">
            <span className="h-2 w-2 rounded-full bg-[#B5F26B] animate-signal" />
            127.0.0.1:8765 ⇄ Tailscale HTTPS
          </div>
        </div>

        <div className="grid items-center gap-6 lg:grid-cols-12">
          {/* Interactive Desktop Chrome Simulator */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-[#222938] bg-[#090B0E]">
              {/* Chrome bar */}
              <div className="flex items-center justify-between border-b border-[#222938] bg-[#141821] px-4 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#2b3447]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#2b3447]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#2b3447]" />
                </div>
                <div className="inline-flex items-center gap-2 rounded-md border border-[#222938] bg-[#090B0E] px-3 py-1 font-mono text-[11px] text-[#94A0B8]">
                  <Monitor className="h-3 w-3 text-[#B5F26B]" />
                  chatgpt.com • DeskBridge Active
                </div>
                <button
                  type="button"
                  onClick={() => setSimStep("idle")}
                  title="Reset interactive demo"
                  className="inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] text-[#647087] hover:text-[#F4F6FA] cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" /> Reset
                </button>
              </div>

              <div className="p-5 sm:p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#94A0B8]">
                    Interactive Demo — Try the Phone Attachment Flow
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#B5F26B]">
                    <ShieldCheck className="h-3.5 w-3.5" /> Local Bridge
                  </span>
                </div>

                {/* ChatGPT-like Composer */}
                <div className="rounded-2xl border border-[#222938] bg-[#11141B] p-4 space-y-3">
                  {simStep === "attached" && (
                    <div className="inline-flex items-center gap-2.5 rounded-xl border border-[#B5F26B]/40 bg-[#B5F26B]/10 px-3 py-2 text-xs text-[#F4F6FA]">
                      <ImageIcon className="h-4 w-4 text-[#B5F26B]" />
                      <div>
                        <p className="font-semibold">whiteboard-notes.jpg</p>
                        <p className="font-mono text-[10px] text-[#B5F26B]">
                          Attached from Android Phone • 1.4 MB • 0.6s
                        </p>
                      </div>
                      <CheckCircle2 className="h-4 w-4 text-[#B5F26B] ml-1" />
                    </div>
                  )}

                  <div className="flex items-center justify-between gap-3 rounded-xl border border-[#222938] bg-[#090B0E] px-3.5 py-2.5">
                    <span className="text-xs sm:text-sm text-[#647087]">
                      {simStep === "attached"
                        ? "Summarize the action items from this whiteboard photo..."
                        : "Ask anything or attach a photo from your phone..."}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSimStep("chooser")}
                      className="shrink-0 inline-flex items-center gap-1.5 rounded-lg border border-[#B5F26B]/40 bg-[#B5F26B]/15 px-3 py-1.5 text-xs font-semibold text-[#B5F26B] transition hover:bg-[#B5F26B] hover:text-[#090B0E] cursor-pointer"
                    >
                      <Paperclip className="h-3.5 w-3.5" />
                      Add file
                    </button>
                  </div>

                  {/* Step 2: DeskBridge Chooser */}
                  {simStep === "chooser" && (
                    <div className="ml-auto max-w-xs rounded-xl border border-[#B5F26B]/35 bg-[#171C26] p-3.5 shadow-xl">
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#B5F26B]">
                        DeskBridge Attachment Source
                      </p>
                      <p className="mt-1 text-xs text-[#94A0B8]">
                        Pick from this PC or pull straight from your paired Android phone:
                      </p>
                      <div className="mt-3 grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setSimStep("idle")}
                          className="rounded-lg border border-[#222938] bg-[#11141B] px-3 py-2 text-xs font-medium text-[#94A0B8] hover:text-white cursor-pointer"
                        >
                          From PC
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setScreen(PHONE_SCREENS[0]);
                            setSimStep("waiting");
                          }}
                          className="rounded-lg bg-[#B5F26B] px-3 py-2 text-xs font-bold text-[#090B0E] hover:bg-[#c6f789] cursor-pointer"
                        >
                          From Phone →
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Step 3: Waiting for Android picker tap */}
                  {simStep === "waiting" && (
                    <div className="flex flex-col gap-3 rounded-xl border border-[#38BDF8]/35 bg-[#38BDF8]/10 p-3.5 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-center gap-2.5 text-xs text-[#F4F6FA]">
                        <Smartphone className="h-4 w-4 text-[#38BDF8] shrink-0" />
                        <span>
                          Request sent to <strong>My Android Phone</strong> — tap to pick photo:
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSimStep("attached")}
                        className="shrink-0 rounded-lg bg-[#38BDF8] px-3 py-1.5 text-xs font-bold text-[#090B0E] hover:bg-[#7dd3fc] cursor-pointer"
                      >
                        Simulate Phone Pick ✓
                      </button>
                    </div>
                  )}
                </div>

                {/* Caption bar */}
                <div className="flex flex-col gap-2 rounded-xl border border-[#222938] bg-[#11141B]/70 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs leading-relaxed text-[#94A0B8]">{screen.caption}</p>
                  <span className="shrink-0 font-mono text-[11px] text-[#647087]">
                    Real DeskBridge UI →
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Real Mobile UI Preview */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-[262px] sm:w-[278px] rounded-[2.2rem] border-[4px] border-[#222938] bg-[#090B0E] p-2.5 shadow-2xl shadow-black">
              <div className="mx-auto mb-2 flex items-center justify-center gap-1.5">
                <span className="h-1.5 w-14 rounded-full bg-[#222938]" />
              </div>
              <div className="overflow-hidden rounded-[1.5rem] border border-[#222938] bg-[#101116]">
                <img
                  src={screen.src}
                  alt={`DeskBridge ${screen.label} Android interface`}
                  className="h-[446px] w-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
