"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { HOME_FAQS, type FaqItem } from "@/lib/faqs";

export function FaqAccordion({ items = HOME_FAQS }: { items?: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#222938] rounded-2xl border border-[#222938] bg-[#11141B]">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.q} className="px-5 py-4 sm:px-6">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
            >
              <span className="font-display text-sm sm:text-base font-semibold text-[#F4F6FA]">
                {item.q}
              </span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-[#94A0B8] transition-transform ${
                  isOpen ? "rotate-180 text-[#B5F26B]" : ""
                }`}
              />
            </button>
            {isOpen && (
              <p className="mt-3 text-sm leading-relaxed text-[#94A0B8]">{item.a}</p>
            )}
          </div>
        );
      })}
    </div>
  );
}
