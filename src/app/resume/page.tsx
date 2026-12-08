import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Download } from "lucide-react";
import { SITE_META } from "@/data/portfolio";
import { PillBase } from "@/components/ui/3d-adaptive-navigation-bar";

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume for ${SITE_META.name} — AI Engineer & Software Developer.`,
};

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-white text-[#141414]">
      <main className="mx-auto max-w-5xl px-4 sm:px-10 py-10 sm:py-16 pb-32 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-[#525252] hover:text-[#141414] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <div className="flex items-center gap-2.5">
            <a
              href="/Sathwik_Kumar_Kolli_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 px-4 py-2 font-mono text-xs font-medium text-[#525252] hover:text-[#141414] hover:border-neutral-400 transition-colors"
            >
              <span>Open PDF</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href="/Sathwik_Kumar_Kolli_Resume.pdf"
              download="Sathwik_Kumar_Kolli_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-full bg-[#0038FF] px-5 py-2 font-mono text-xs font-semibold text-white hover:bg-[#0028cc] transition-colors"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-[#f1f3f6] p-3 sm:p-8 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.16)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/resume-page-1.png"
            alt="Sathwik Kumar Kolli — Resume"
            width={1488}
            height={2104}
            className="mx-auto w-full max-w-[820px] h-auto rounded-lg border border-neutral-200/80 bg-white shadow-[0_12px_36px_-10px_rgba(0,0,0,0.16)]"
          />
        </div>
      </main>

      <div className="pointer-events-none fixed inset-x-0 bottom-5 sm:bottom-7 z-50 flex justify-center px-3">
        <div className="pointer-events-auto">
          <PillBase />
        </div>
      </div>
    </div>
  );
}
