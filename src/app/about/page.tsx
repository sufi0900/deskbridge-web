import type { Metadata } from "next";
import { Download, Github, HeartHandshake, Palette } from "lucide-react";
import { BRAND_COLORS, SOCIAL_LINKS } from "@/lib/site";

export const metadata: Metadata = {
  title: "About DeskBridge & Brand Kit",
  description:
    "Why DeskBridge was built as a free, local-first phone-to-PC remote control and browser bridge, plus official SVG logos and color assets.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20 space-y-12">
      <div>
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#B5F26B]">
          About DeskBridge
        </p>
        <h1 className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#F4F6FA]">
          Built to fix an everyday workflow annoyance
        </h1>
        <div className="mt-6 space-y-4 text-sm sm:text-base leading-relaxed text-[#94A0B8]">
          <p>
            DeskBridge started from a simple frustration: working on a Windows PC with ChatGPT or
            web apps open, snapping a photo or receipt on an Android phone, and having to email it
            to yourself, message it on WhatsApp, download it, and re-upload it — or wrestle with
            heavy cloud remote-desktop tools just to move a cursor or send a file.
          </p>
          <p>
            We built DeskBridge around three non-negotiable principles:{" "}
            <strong className="text-[#F4F6FA]">100% local-first privacy</strong> (loopback-only
            with Tailscale private HTTPS),{" "}
            <strong className="text-[#F4F6FA]">zero mandatory mobile app installs</strong> (runs
            straight in Android Chrome), and{" "}
            <strong className="text-[#F4F6FA]">open-source transparency</strong> under the MIT
            License.
          </p>
        </div>
      </div>

      {/* Community & Social */}
      <section className="rounded-2xl border border-[#222938] bg-[#11141B] p-6 sm:p-8">
        <div className="flex items-center gap-2.5">
          <HeartHandshake className="h-5 w-5 text-[#B5F26B]" />
          <h2 className="font-display text-xl font-bold text-[#F4F6FA]">Open Source &amp; Links</h2>
        </div>
        <p className="mt-2 text-sm text-[#94A0B8]">
          Follow releases, star the repository, report bugs, or contribute improvements directly on
          GitHub:
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-[#B5F26B] px-4 py-2.5 text-sm font-bold text-[#090B0E] hover:bg-[#c6f789]"
          >
            <Github className="h-4 w-4" /> DeskBridge App Repo
          </a>
          <a
            href={SOCIAL_LINKS.webRepo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-[#222938] bg-[#090B0E] px-4 py-2.5 text-sm font-semibold text-[#F4F6FA] hover:border-[#38BDF8]/50"
          >
            <Github className="h-4 w-4" /> Website Repo
          </a>
        </div>
      </section>

      {/* Brand Kit */}
      <section className="rounded-2xl border border-[#222938] bg-[#11141B] p-6 sm:p-8">
        <div className="flex items-center gap-2.5">
          <Palette className="h-5 w-5 text-[#38BDF8]" />
          <h2 className="font-display text-xl font-bold text-[#F4F6FA]">Press &amp; Brand Kit</h2>
        </div>
        <p className="mt-2 text-sm text-[#94A0B8]">
          Official logos, social avatar, OpenGraph card, and palette for reviews, videos, and
          community posts.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            { title: "Emblem Mark (SVG)", preview: "/brand/logo-mark.svg", href: "/brand/logo-mark.svg" },
            { title: "Full Wordmark (SVG)", preview: "/brand/logo-wordmark.svg", href: "/brand/logo-wordmark.svg" },
            { title: "Social Avatar (512px PNG)", preview: "/brand/icon-512.png", href: "/brand/icon-512.png" },
          ].map((asset) => (
            <div key={asset.title} className="rounded-xl border border-[#222938] bg-[#090B0E] p-4 flex flex-col justify-between">
              <div className="flex h-20 items-center justify-center">
                <img src={asset.preview} alt={asset.title} className="max-h-14 max-w-full" />
              </div>
              <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#222938] pt-3">
                <span className="text-xs font-medium text-[#F4F6FA]">{asset.title}</span>
                <a
                  href={asset.href}
                  download
                  className="inline-flex items-center gap-1 font-mono text-[11px] text-[#B5F26B] hover:underline"
                >
                  <Download className="h-3 w-3" /> Save
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-5">
          {BRAND_COLORS.map((c) => (
            <div key={c.hex} className="rounded-xl border border-[#222938] bg-[#090B0E] p-3">
              <div
                className="h-10 w-full rounded-lg border border-white/10"
                style={{ backgroundColor: c.hex }}
              />
              <p className="mt-2 font-mono text-xs font-bold text-[#F4F6FA]">{c.hex}</p>
              <p className="text-[11px] text-[#94A0B8]">{c.name}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
