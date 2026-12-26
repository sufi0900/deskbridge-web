"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyCommand({ command, label }: { command: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="overflow-hidden rounded-xl border border-[#222938] bg-[#090B0E]">
      {label && (
        <div className="flex items-center justify-between border-b border-[#222938] bg-[#11141B] px-4 py-2 text-xs text-[#94A0B8]">
          <span className="font-mono text-[11px]">{label}</span>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-[#94A0B8] transition hover:bg-[#171C26] hover:text-[#F4F6FA] cursor-pointer"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-[#B5F26B]" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
      )}
      <div className="flex items-center justify-between gap-3 px-4 py-3 font-mono text-xs sm:text-[13px] text-[#F4F6FA] overflow-x-auto">
        <pre className="whitespace-pre-wrap break-all">{command}</pre>
        {!label && (
          <button
            type="button"
            onClick={handleCopy}
            aria-label="Copy command"
            className="shrink-0 rounded-md p-1.5 text-[#94A0B8] transition hover:bg-[#171C26] hover:text-[#F4F6FA] cursor-pointer"
          >
            {copied ? <Check className="h-4 w-4 text-[#B5F26B]" /> : <Copy className="h-4 w-4" />}
          </button>
        )}
      </div>
    </div>
  );
}
