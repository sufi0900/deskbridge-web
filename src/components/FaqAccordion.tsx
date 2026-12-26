"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    q: "Does DeskBridge send my screen, keystrokes, or files through a cloud server?",
    a: "No. DeskBridge runs strictly on your Windows PC bound to loopback (127.0.0.1:8765). When you connect from your Android phone, traffic goes over your own private Tailscale HTTPS network (tailscale serve) — never through any third-party relay.",
  },
  {
    q: "Do I need to install Python or run PowerShell commands?",
    a: "Not anymore. Starting with v1.1.0, DeskBridge ships as a single Windows installer (DeskBridge-Setup.exe) with a dark-theme System Tray Control Panel. You can generate pairing codes, approve devices, enable Tailscale HTTPS, and register the Chrome extension with simple buttons.",
  },
  {
    q: "Why does Windows SmartScreen show a warning on the installer?",
    a: "DeskBridge is a free, open-source community project and the installer is not yet signed with a paid commercial code-signing certificate. Click 'More info' → 'Run anyway', or inspect the full source code and build it yourself from GitHub.",
  },
  {
    q: "How do I get future updates once DeskBridge is installed?",
    a: "The DeskBridge System Tray app checks GitHub Releases automatically and notifies you whenever a newer version is available. Installing an update never deletes your paired devices or settings because user data is stored separately in %LOCALAPPDATA%\\PC-Assistant-Data.",
  },
  {
    q: "How does Phone-to-ChatGPT / Website Attachment work?",
    a: "Install the included DeskBridge Chrome extension (chrome-extension/) and click 'Register Chrome Extension' in the DeskBridge Control Panel. On any enabled website tab, clicking the site's upload button lets you choose 'From phone' to pick a photo or file directly from Android.",
  },
  {
    q: "Do I need an Android app from the Play Store?",
    a: "No. DeskBridge serves a fast, mobile-friendly PWA dashboard right in Android Chrome over your private Tailscale HTTPS URL. You can tap 'Add to Home screen' in Chrome for a native app-like icon.",
  },
];

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#11131b]">
      {FAQS.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.q} className="px-5 py-4 sm:px-6">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
            >
              <span className="text-sm sm:text-base font-medium text-white">{item.q}</span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${
                  isOpen ? "rotate-180 text-violet-400" : ""
                }`}
              />
            </button>
            {isOpen && (
              <p className="mt-3 text-sm leading-relaxed text-slate-400">{item.a}</p>
            )}
          </div>
        );
      })}
    </div>
  );
}
