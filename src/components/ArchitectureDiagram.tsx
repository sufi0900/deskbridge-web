import { Chrome, Lock, Monitor, ShieldCheck, Smartphone } from "lucide-react";

const NODES = [
  {
    icon: Smartphone,
    tag: "ANDROID CHROME",
    title: "Mobile PWA Dashboard",
    detail: "Touchpad, keyboard, files & phone picker. Zero Play Store app required.",
    accent: "text-[#B5F26B] border-[#B5F26B]/30 bg-[#B5F26B]/10",
  },
  {
    icon: Lock,
    tag: "ENCRYPTED TUNNEL",
    title: "Tailscale Private HTTPS",
    detail: "End-to-end WireGuard mesh. Only your signed-in tailnet devices can reach your PC.",
    accent: "text-[#38BDF8] border-[#38BDF8]/30 bg-[#38BDF8]/10",
  },
  {
    icon: Monitor,
    tag: "WINDOWS PC LOOPBACK",
    title: "DeskBridge (127.0.0.1:8765)",
    detail: "Local FastAPI engine + System Tray Control Panel. Never exposed to public internet.",
    accent: "text-[#F4F6FA] border-[#222938] bg-[#171C26]",
  },
  {
    icon: Chrome,
    tag: "NATIVE MESSAGING",
    title: "Chrome Extension Bridge",
    detail: "Opt-in per website. Injects phone files & voice controls directly into active tabs.",
    accent: "text-[#B5F26B] border-[#B5F26B]/30 bg-[#B5F26B]/10",
  },
];

export function ArchitectureDiagram() {
  return (
    <div className="rounded-3xl border border-[#222938] bg-[#11141B] p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#222938] pb-5 mb-6">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#38BDF8]">
            Zero-Cloud Data Path
          </p>
          <h3 className="mt-1 font-display text-xl font-bold text-[#F4F6FA]">
            Your files and inputs never touch a third-party server
          </h3>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B5F26B]/30 bg-[#B5F26B]/10 px-3 py-1 font-mono text-xs text-[#B5F26B]">
          <ShieldCheck className="h-3.5 w-3.5" />
          No Cloud Relay • No Port Forwarding
        </span>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        {NODES.map((node, i) => {
          const Icon = node.icon;
          return (
            <div
              key={node.tag}
              className="relative flex flex-col rounded-2xl border border-[#222938] bg-[#090B0E] p-5"
            >
              <div className="flex items-center justify-between">
                <div className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${node.accent}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <span className="font-mono text-[11px] font-bold text-[#647087]">0{i + 1}</span>
              </div>
              <p className="mt-4 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#38BDF8]">
                {node.tag}
              </p>
              <h4 className="mt-1 font-display text-base font-bold text-[#F4F6FA]">{node.title}</h4>
              <p className="mt-2 text-xs leading-relaxed text-[#94A0B8]">{node.detail}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
