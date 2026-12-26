"use client";

import Link from "next/link";
import { useState } from "react";
import { Download, Github, Menu, X } from "lucide-react";
import { REPO_URL } from "@/lib/release";

const NAV_LINKS = [
  { href: "/#features", label: "Features" },
  { href: "/#how-it-works", label: "How It Works" },
  { href: "/#security", label: "Security" },
  { href: "/docs", label: "Setup Guide" },
  { href: "/changelog", label: "Changelog" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#08090d]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 group">
          <img src="/logo.svg" alt="DeskBridge logo" className="h-8 w-8 rounded-lg" />
          <span className="text-lg font-bold tracking-tight text-white">
            Desk<span className="text-violet-400">Bridge</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-300 transition hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-sm font-medium text-slate-200 transition hover:border-white/20 hover:bg-white/10"
          >
            <Github className="h-4 w-4" />
            GitHub
          </a>
          <Link
            href="/download"
            className="inline-flex items-center gap-2 rounded-lg bg-violet-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-violet-300"
          >
            <Download className="h-4 w-4" />
            Download
          </Link>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center justify-center rounded-lg border border-white/10 p-2 text-slate-200 md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-[#0d0f16] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-1.5 text-sm font-medium text-slate-200 hover:bg-white/5"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 flex gap-2 pt-2 border-t border-white/10">
              <a
                href={REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm font-medium text-slate-200"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
              <Link
                href="/download"
                onClick={() => setOpen(false)}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-violet-400 px-3 py-2 text-sm font-semibold text-slate-950"
              >
                <Download className="h-4 w-4" />
                Download
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
