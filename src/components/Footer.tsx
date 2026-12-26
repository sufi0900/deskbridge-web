import Link from "next/link";
import { Github, ShieldCheck } from "lucide-react";
import { ISSUES_URL, RELEASES_URL, REPO_URL } from "@/lib/release";

export function Footer() {
  return (
    <footer className="border-t border-[#222938] bg-[#07080B]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <img src="/logo.svg" alt="DeskBridge logo" className="h-8 w-8 rounded-lg" />
              <span className="font-display text-lg font-bold tracking-tight text-[#F4F6FA]">
                Desk<span className="text-[#B5F26B]">Bridge</span>
              </span>
            </Link>
            <p className="mt-3.5 max-w-sm text-sm leading-relaxed text-[#94A0B8]">
              Free, open-source, local-first remote control and browser attachment bridge between
              your Android phone and Windows PC. Zero cloud relays.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#B5F26B]/25 bg-[#B5F26B]/10 px-3 py-1 font-mono text-[11px] font-medium text-[#B5F26B]">
              <ShieldCheck className="h-3.5 w-3.5" />
              127.0.0.1:8765 • MIT Open Source
            </div>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#F4F6FA]">
              Product
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm text-[#94A0B8]">
              <li><Link href="/download" className="hover:text-[#B5F26B] transition">Download Windows</Link></li>
              <li><Link href="/features" className="hover:text-[#B5F26B] transition">All Features</Link></li>
              <li><Link href="/chrome-extension" className="hover:text-[#B5F26B] transition">Chrome Bridge</Link></li>
              <li><Link href="/use-cases/phone-to-pc-remote" className="hover:text-[#B5F26B] transition">Android Remote</Link></li>
              <li><Link href="/compare" className="hover:text-[#B5F26B] transition">Compare Tools</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#F4F6FA]">
              Resources
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm text-[#94A0B8]">
              <li><Link href="/docs" className="hover:text-[#B5F26B] transition">Setup Guide</Link></li>
              <li><Link href="/troubleshooting" className="hover:text-[#B5F26B] transition">Troubleshooting</Link></li>
              <li><Link href="/security" className="hover:text-[#B5F26B] transition">Security Model</Link></li>
              <li><Link href="/changelog" className="hover:text-[#B5F26B] transition">Changelog</Link></li>
              <li><Link href="/about" className="hover:text-[#B5F26B] transition">About &amp; Brand Kit</Link></li>
              <li><Link href="/privacy" className="hover:text-[#B5F26B] transition">Privacy Policy</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#F4F6FA]">
              Open Source
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm text-[#94A0B8]">
              <li>
                <a href={REPO_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-[#B5F26B] transition">
                  <Github className="h-3.5 w-3.5" /> GitHub Repo
                </a>
              </li>
              <li><a href={RELEASES_URL} target="_blank" rel="noopener noreferrer" className="hover:text-[#B5F26B] transition">GitHub Releases</a></li>
              <li><a href={ISSUES_URL} target="_blank" rel="noopener noreferrer" className="hover:text-[#B5F26B] transition">Report a Bug</a></li>
              <li><a href={`${REPO_URL}/blob/main/LICENSE`} target="_blank" rel="noopener noreferrer" className="hover:text-[#B5F26B] transition">MIT License</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#222938] pt-6 text-xs text-[#647087] sm:flex-row">
          <p>© {new Date().getFullYear()} DeskBridge Contributors. Free &amp; Open Source under MIT.</p>
          <p className="font-mono">Loopback-only • Private HTTPS via Tailscale • Zero Telemetry</p>
        </div>
      </div>
    </footer>
  );
}
