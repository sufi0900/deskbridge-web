import Link from "next/link";
import { Github, ShieldCheck } from "lucide-react";
import { ISSUES_URL, RELEASES_URL, REPO_URL } from "@/lib/release";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#07080c]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2.5">
              <img src="/logo.svg" alt="DeskBridge logo" className="h-8 w-8 rounded-lg" />
              <span className="text-lg font-bold tracking-tight text-white">
                Desk<span className="text-violet-400">Bridge</span>
              </span>
            </Link>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-400">
              Private, local-first phone-to-PC remote control and browser attachment bridge for
              Windows 10 &amp; 11. Built for fast mobile-to-desktop workflows with zero third-party
              cloud relays.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              MIT Open Source • Loopback-Only Architecture
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300">Product</h3>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-400">
              <li>
                <Link href="/download" className="hover:text-white transition">
                  Download for Windows
                </Link>
              </li>
              <li>
                <Link href="/docs" className="hover:text-white transition">
                  Setup &amp; Pairing Guide
                </Link>
              </li>
              <li>
                <Link href="/changelog" className="hover:text-white transition">
                  Release Notes
                </Link>
              </li>
              <li>
                <Link href="/#security" className="hover:text-white transition">
                  Security Model
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300">Community</h3>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-400">
              <li>
                <a href={REPO_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white transition inline-flex items-center gap-1.5">
                  <Github className="h-3.5 w-3.5" /> GitHub Repository
                </a>
              </li>
              <li>
                <a href={RELEASES_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white transition">
                  GitHub Releases
                </a>
              </li>
              <li>
                <a href={ISSUES_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white transition">
                  Report an Issue
                </a>
              </li>
              <li>
                <a href={`${REPO_URL}/blob/main/LICENSE`} target="_blank" rel="noopener noreferrer" className="hover:text-white transition">
                  MIT License
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} DeskBridge Contributors. Released under the MIT License.</p>
          <p>Runs locally on 127.0.0.1:8765 • Private HTTPS via Tailscale</p>
        </div>
      </div>
    </footer>
  );
}
