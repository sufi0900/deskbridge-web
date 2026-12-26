"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Download, Github, Menu, X } from "lucide-react";
import { REPO_URL } from "@/lib/release";

const NAV_LINKS = [
  { href: "/features", label: "Features" },
  { href: "/chrome-extension", label: "Chrome Bridge" },
  { href: "/docs", label: "Setup Guide" },
  { href: "/security", label: "Security" },
  { href: "/changelog", label: "Changelog" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-[#222938] bg-[#090B0E]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 group">
          <img
            src="/logo.svg"
            alt="DeskBridge logo"
            className="h-8 w-8 rounded-lg transition-transform duration-200 group-hover:scale-105"
          />
          <span className="font-display text-lg font-bold tracking-tight text-[#F4F6FA]">
            Desk<span className="text-[#B5F26B]">Bridge</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                  active
                    ? "bg-[#171C26] text-[#B5F26B]"
                    : "text-[#94A0B8] hover:bg-white/[0.04] hover:text-[#F4F6FA]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="DeskBridge on GitHub"
            className="inline-flex items-center gap-2 rounded-lg border border-[#222938] bg-[#11141B] px-3 py-2 text-sm font-medium text-[#F4F6FA] transition hover:border-[#38BDF8]/50 hover:bg-[#171C26]"
          >
            <Github className="h-4 w-4" />
            <span>GitHub</span>
          </a>
          <Link
            href="/download"
            className="inline-flex items-center gap-2 rounded-lg bg-[#B5F26B] px-4 py-2 text-sm font-bold text-[#090B0E] transition hover:bg-[#c6f789]"
          >
            <Download className="h-4 w-4" />
            Download Free
          </Link>
        </div>

        <button
          type="button"
          aria-label="Toggle navigation menu"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center justify-center rounded-lg border border-[#222938] bg-[#11141B] p-2 text-[#F4F6FA] md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[#222938] bg-[#0d1016] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-1.5">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#F4F6FA] hover:bg-[#171C26]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/compare"
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-[#94A0B8] hover:bg-[#171C26]"
            >
              Compare Alternatives
            </Link>
            <Link
              href="/about"
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-[#94A0B8] hover:bg-[#171C26]"
            >
              About &amp; Brand Kit
            </Link>
            <div className="mt-3 flex gap-2 border-t border-[#222938] pt-3">
              <a
                href={REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg border border-[#222938] bg-[#11141B] px-3 py-2.5 text-sm font-medium text-[#F4F6FA]"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
              <Link
                href="/download"
                onClick={() => setOpen(false)}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#B5F26B] px-3 py-2.5 text-sm font-bold text-[#090B0E]"
              >
                <Download className="h-4 w-4" />
                Download Free
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
