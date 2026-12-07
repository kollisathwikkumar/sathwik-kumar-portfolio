"use client";

import { Printer } from "lucide-react";

export function PrintResumeButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 px-3.5 py-2 rounded border border-white/[0.12] bg-[#0E1015] font-mono text-xs text-[#F4F5F7] hover:border-white/[0.24] transition-colors"
    >
      <Printer className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
      <span>Print / Save PDF</span>
    </button>
  );
}
