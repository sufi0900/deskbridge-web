import Link from "next/link";
import { Chrome, Download, KeyRound, ShieldCheck, Smartphone, Wrench } from "lucide-react";
import { CopyCommand } from "@/components/CopyCommand";

export const metadata = {
  title: "Setup Guide — DeskBridge",
  description:
    "Step-by-step guide to install DeskBridge on Windows, pair your Android phone privately with Tailscale, and enable Chrome phone-to-PC attachments.",
};

export default function DocsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20">
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-violet-400">
          Documentation
        </p>
        <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
          DeskBridge Setup Guide
        </h1>
        <p className="mt-4 text-sm sm:text-base text-slate-400">
          Follow these steps to install DeskBridge on Windows, pair your Android phone over private
          Tailscale HTTPS, and enable direct phone-to-Chrome attachments.
        </p>
      </div>

      <div className="mt-12 space-y-10">
        {/* Section 1 */}
        <section className="rounded-2xl border border-white/10 bg-[#11131b] p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-400/15 text-violet-300">
              <Download className="h-5 w-5" />
            </div>
            <h2 className="text-xl font-bold text-white">1. Install &amp; Launch on Windows</h2>
          </div>
          <ol className="mt-5 list-decimal space-y-3 pl-5 text-sm leading-relaxed text-slate-300">
            <li>
              Download{" "}
              <Link href="/download" className="font-medium text-violet-400 hover:underline">
                DeskBridge-Setup.exe
              </Link>{" "}
              and run the installer (no admin prompt required).
            </li>
            <li>
              Optionally check <strong>Start DeskBridge automatically when Windows starts</strong>{" "}
              so it stays quietly ready in your Windows System Tray.
            </li>
            <li>
              When the <strong>DeskBridge Control Panel</strong> opens, confirm the status reads{" "}
              <span className="font-semibold text-emerald-400">● Online</span> on{" "}
              <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs">http://127.0.0.1:8765</code>.
            </li>
          </ol>
        </section>

        {/* Section 2 */}
        <section className="rounded-2xl border border-white/10 bg-[#11131b] p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-400/15 text-emerald-300">
              <Smartphone className="h-5 w-5" />
            </div>
            <h2 className="text-xl font-bold text-white">
              2. Connect Your Android Phone Privately (Tailscale)
            </h2>
          </div>
          <p className="mt-3 text-sm text-slate-400">
            DeskBridge never opens public router ports. Instead, it uses your private Tailscale
            network so only your signed-in devices can reach your PC over HTTPS.
          </p>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-relaxed text-slate-300">
            <li>
              Install{" "}
              <a
                href="https://tailscale.com/download"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-emerald-400 hover:underline"
              >
                Tailscale
              </a>{" "}
              on both your Windows PC and Android phone, and sign in to the same account.
            </li>
            <li>
              In the DeskBridge Control Panel, click <strong>Setup Tailscale</strong>. DeskBridge
              configures private <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs">tailscale serve</code>{" "}
              and displays your private phone URL (e.g.{" "}
              <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs">https://your-pc.ts.net</code>).
            </li>
            <li>
              Open that HTTPS URL in <strong>Chrome on your Android phone</strong> (with Tailscale
              turned on, not Incognito).
            </li>
          </ol>
        </section>

        {/* Section 3 */}
        <section className="rounded-2xl border border-white/10 bg-[#11131b] p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-400/15 text-violet-300">
              <KeyRound className="h-5 w-5" />
            </div>
            <h2 className="text-xl font-bold text-white">3. Pair Your Phone (8-Digit Code)</h2>
          </div>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-relaxed text-slate-300">
            <li>
              Click <strong>Generate 8-Digit Code</strong> in the DeskBridge Control Panel (codes
              are single-use and valid for 5 minutes).
            </li>
            <li>
              Enter the code on your phone dashboard and tap <strong>Request connection →</strong>.
            </li>
            <li>
              <strong>Keep the &ldquo;Waiting for approval&rdquo; screen open on your phone</strong>{" "}
              while you click <strong>Approve</strong> in the DeskBridge Control Panel on your PC.
            </li>
            <li>
              Keep <strong>Automatically enable Tools permission on approve</strong> checked so file
              transfers and phone-to-Chrome attachments work immediately.
            </li>
          </ol>
        </section>

        {/* Section 4 */}
        <section className="rounded-2xl border border-white/10 bg-[#11131b] p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-400/15 text-sky-300">
              <Chrome className="h-5 w-5" />
            </div>
            <h2 className="text-xl font-bold text-white">
              4. Enable Phone-to-PC Chrome Attachments &amp; Voice
            </h2>
          </div>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-relaxed text-slate-300">
            <li>
              In the DeskBridge Control Panel, click <strong>Register Chrome Extension</strong> and
              open the bundled <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs">chrome-extension</code> folder.
            </li>
            <li>
              In Google Chrome on your PC, go to{" "}
              <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs">chrome://extensions</code>,
              enable <strong>Developer mode</strong>, click <strong>Load unpacked</strong>, and
              select <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs">chrome-extension</code>.
            </li>
            <li>
              Copy the 32-letter <strong>Extension ID</strong> shown on the card and paste it into
              DeskBridge&apos;s prompt to register the Native Messaging host automatically.
            </li>
            <li>
              Visit a website (like ChatGPT or Gemini), click the{" "}
              <strong>DeskBridge - Phone Attachments</strong> icon in Chrome&apos;s toolbar →{" "}
              <strong>Enable this website</strong>, and reload the tab.
            </li>
            <li>
              Now click the website&apos;s <strong>Add file / Upload</strong> button → select{" "}
              <strong>From phone</strong> → tap <strong>Choose phone file</strong> on your Android
              dashboard.
            </li>
          </ol>
        </section>

        {/* Section 5 */}
        <section className="rounded-2xl border border-white/10 bg-[#11131b] p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300">
              <Wrench className="h-5 w-5" />
            </div>
            <h2 className="text-xl font-bold text-white">5. CLI Commands (Developer Mode)</h2>
          </div>
          <p className="mt-3 text-sm text-slate-400">
            If you run DeskBridge from source instead of the installer, you can also manage pairing
            and readiness from PowerShell:
          </p>
          <div className="mt-4 space-y-3">
            <CopyCommand
              label="Owner pairing & device commands"
              command={`.\\Owner.ps1 code\n.\\Owner.ps1 pending\n.\\Owner.ps1 approve REQUEST_ID\n.\\Owner.ps1 devices\n.\\Owner.ps1 tools-on DEVICE_ID\n.\\Owner.ps1 revoke DEVICE_ID`}
            />
            <CopyCommand label="Run local readiness check" command={`.\\Test-Readiness.ps1`} />
          </div>
        </section>

        {/* Privacy reminder */}
        <div className="flex items-start gap-3 rounded-2xl border border-emerald-400/20 bg-emerald-400/5 p-5 text-sm text-emerald-200/90">
          <ShieldCheck className="h-5 w-5 shrink-0 text-emerald-400 mt-0.5" />
          <p>
            <strong>Where is my data stored?</strong> All pairing keys, device sessions, and
            approved folder settings are kept strictly on your PC in{" "}
            <code className="rounded bg-black/30 px-1.5 py-0.5 text-xs">%LOCALAPPDATA%\PC-Assistant-Data</code>.
            Updating DeskBridge never erases your paired devices.
          </p>
        </div>
      </div>
    </div>
  );
}
