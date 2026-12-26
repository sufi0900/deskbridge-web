import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy — Zero Telemetry Pledge",
  description:
    "DeskBridge Privacy Policy for the Windows desktop application, Chrome extension, and public website: zero telemetry, zero tracking, zero cloud file relay.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20">
      <div className="inline-flex items-center gap-2 rounded-full border border-[#B5F26B]/30 bg-[#B5F26B]/10 px-3 py-1 font-mono text-xs text-[#B5F26B]">
        <ShieldCheck className="h-3.5 w-3.5" /> ZERO TELEMETRY PLEDGE
      </div>
      <h1 className="mt-4 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#F4F6FA]">
        Privacy Policy
      </h1>
      <p className="mt-2 font-mono text-xs text-[#647087]">Effective Date: December 2026</p>

      <div className="mt-8 space-y-8 text-sm leading-relaxed text-[#94A0B8]">
        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-[#F4F6FA]">1. DeskBridge Windows App</h2>
          <p>
            DeskBridge runs exclusively on your local Windows computer (bound to{" "}
            <code className="font-mono text-[#38BDF8]">127.0.0.1:8765</code>). We do not operate
            cloud relay servers, user accounts, analytics endpoints, or crash telemetry collectors.
            Your pairing keys, device sessions, approved folder list, and transferred files remain
            solely on your own hardware in{" "}
            <code className="font-mono text-[#38BDF8]">%LOCALAPPDATA%\PC-Assistant-Data</code>.
          </p>
          <p>
            The only optional outbound network request DeskBridge makes is a read-only check to
            GitHub&apos;s public Releases API (
            <code className="font-mono text-[#38BDF8]">api.github.com/repos/sufi0900/deskbridge/releases/latest</code>
            ) to notify you when a newer version is available.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-[#F4F6FA]">
            2. DeskBridge Chrome Extension (&ldquo;DeskBridge - Phone Attachments&rdquo;)
          </h2>
          <p>
            The Chrome extension is strictly opt-in per website domain via{" "}
            <code className="font-mono text-[#38BDF8]">optional_host_permissions</code>. It
            communicates exclusively with your local Windows DeskBridge companion through Chrome
            Native Messaging over loopback. It never transmits browsing history, cookies, website
            contents, microphone audio, or attached files to any external server.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-[#F4F6FA]">3. Private Remote Transport (Tailscale)</h2>
          <p>
            If you choose to connect your Android phone remotely using Tailscale, encrypted
            peer-to-peer transport is governed by your own Tailscale account and Tailscale&apos;s
            privacy policy. DeskBridge never receives or stores your Tailscale credentials.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-[#F4F6FA]">4. Public Website</h2>
          <p>
            This website is a static site with zero advertising trackers and zero third-party
            cookies. Download and changelog pages fetch public release metadata directly from
            GitHub&apos;s public REST API.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-[#F4F6FA]">5. Contact</h2>
          <p>
            Privacy questions or security disclosures can be opened anytime on our GitHub
            repository at{" "}
            <a
              href="https://github.com/sufi0900/deskbridge/issues"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#B5F26B] hover:underline"
            >
              github.com/sufi0900/deskbridge/issues
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
