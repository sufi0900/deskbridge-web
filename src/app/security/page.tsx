import type { Metadata } from "next";
import Link from "next/link";
import { Chrome, FolderLock, KeyRound, Lock, ShieldAlert, ShieldCheck } from "lucide-react";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { REPO_URL } from "@/lib/release";

export const metadata: Metadata = {
  title: "Security & Local-First Privacy Architecture",
  description:
    "How DeskBridge protects your Windows PC: loopback-only binding, strict Origin/Host allowlists, single-use 8-digit pairing codes, per-device tools toggles, and ACL-protected storage.",
};

const GUARANTEES = [
  {
    icon: Lock,
    title: "Loopback-Only Listening (127.0.0.1:8765)",
    desc: "DeskBridge never binds to 0.0.0.0 or opens Windows Firewall LAN ports. Remote phone traffic only reaches it through your private Tailscale Serve HTTPS proxy.",
  },
  {
    icon: KeyRound,
    title: "Single-Use 8-Digit Codes + Explicit PC Approval",
    desc: "Pairing codes expire after 5 minutes and are invalidated immediately on first attempt. Every phone request still requires explicit owner approval on your PC.",
  },
  {
    icon: ShieldCheck,
    title: "Per-Device Tools Permission & Instant Revocation",
    desc: "Newly paired devices cannot access files, apps, or phone-to-Chrome attachments unless Tools permission is granted. Revoking a device terminates HTTP & WebSocket access immediately.",
  },
  {
    icon: FolderLock,
    title: "Strict Folder Scoping & Windows ACL Protection",
    desc: "File operations are confined strictly to owner-granted directories (blocking path traversal and symlink escapes). Local keys and SQLite state in %LOCALAPPDATA% are protected with Windows icacls ACLs.",
  },
  {
    icon: Chrome,
    title: "Narrow Chrome Native Messaging Host",
    desc: "The extension bridge accepts only a fixed set of attachment and voice operations over loopback using a local secret that never enters page JavaScript. No shell commands or arbitrary file reads are exposed.",
  },
  {
    icon: ShieldAlert,
    title: "Strict Origin, Host & CSRF Enforcement",
    desc: "Wildcard origins are never used. Every mutating API and WebSocket command validates exact allowed Origin, Host header, HttpOnly session cookie, and per-device CSRF token.",
  },
];

export default function SecurityPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-3xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#B5F26B]/30 bg-[#B5F26B]/10 px-3.5 py-1 font-mono text-xs text-[#B5F26B]">
          <ShieldCheck className="h-3.5 w-3.5" /> LOCAL-FIRST SECURITY MODEL
        </span>
        <h1 className="mt-4 font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#F4F6FA]">
          Built to keep your PC strictly yours
        </h1>
        <p className="mt-4 text-sm sm:text-base text-[#94A0B8]">
          Giving your phone control over your PC demands serious security defaults. DeskBridge is
          100% open source so you can audit every line of authentication, input control, and file
          scoping yourself.
        </p>
      </div>

      <div className="mt-12">
        <ArchitectureDiagram />
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {GUARANTEES.map((g) => {
          const Icon = g.icon;
          return (
            <div key={g.title} className="rounded-2xl border border-[#222938] bg-[#11141B] p-6">
              <Icon className="h-5 w-5 text-[#B5F26B]" />
              <h2 className="mt-4 font-display text-lg font-bold text-[#F4F6FA]">{g.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#94A0B8]">{g.desc}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-12 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#222938] bg-[#11141B] p-6 sm:flex-row">
        <div>
          <h2 className="font-display text-lg font-bold text-[#F4F6FA]">
            Inspect the source code &amp; automated security tests
          </h2>
          <p className="mt-1 text-sm text-[#94A0B8]">
            Review <code className="font-mono text-[#38BDF8]">companion/app.py</code>,{" "}
            <code className="font-mono text-[#38BDF8]">tests/test_pairing.py</code>, and{" "}
            <code className="font-mono text-[#38BDF8]">tests/test_pc_tools.py</code> directly on GitHub.
          </p>
        </div>
        <div className="flex gap-3 shrink-0">
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-[#B5F26B] px-4 py-2.5 text-sm font-bold text-[#090B0E] hover:bg-[#c6f789]"
          >
            Audit on GitHub
          </a>
          <Link
            href="/privacy"
            className="rounded-xl border border-[#222938] bg-[#090B0E] px-4 py-2.5 text-sm font-semibold text-[#F4F6FA] hover:border-[#38BDF8]/50"
          >
            Privacy Policy
          </Link>
        </div>
      </div>
    </div>
  );
}
