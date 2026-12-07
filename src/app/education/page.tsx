import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { EDUCATION, EDUCATION_LIST, SITE_META } from "@/data/portfolio";
import { PillBase } from "@/components/ui/3d-adaptive-navigation-bar";

export const metadata: Metadata = {
  title: "Education",
  description: `Academic background of ${SITE_META.name} — ${EDUCATION.degree} at ${EDUCATION.institution}.`,
};

export default function EducationPage() {
  return (
    <div className="min-h-screen bg-white text-[#141414]">
      <main className="mx-auto max-w-4xl px-6 sm:px-12 py-16 sm:py-24 pb-32 space-y-14">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-[#525252] hover:text-[#141414] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>

        <header className="space-y-4 border-b border-neutral-200 pb-10">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#737373]">
            Academic Foundation
          </p>
          <h1 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#141414]">
            Education
          </h1>
        </header>

        <section className="space-y-10">
          {EDUCATION_LIST.map((entry) => (
            <div
              key={entry.id}
              className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 sm:gap-6"
            >
              <div className="space-y-1.5">
                <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#141414]">
                  {entry.institution}
                </h2>
                <p className="text-base sm:text-xl font-light text-[#262626]">
                  {entry.degree}
                  {entry.score && (
                    <>
                      {" "}
                      · <span className="font-normal text-[#141414]">{entry.score}</span>
                    </>
                  )}
                </p>
              </div>
              <div className="sm:text-right shrink-0 space-y-0.5">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#737373]">
                  {entry.period}
                </p>
                <p className="font-mono text-xs tracking-[0.06em] text-[#737373]">
                  {entry.location}
                </p>
              </div>
            </div>
          ))}
        </section>

        <section className="border-t border-neutral-200 pt-10 flex flex-wrap items-center gap-6 text-sm">
          <Link
            href="/#projects"
            className="font-medium text-[#141414] underline underline-offset-4 decoration-neutral-300 hover:decoration-[#141414]"
          >
            Explore Projects →
          </Link>
          <Link
            href="/#recognition"
            className="text-[#525252] underline underline-offset-4 decoration-neutral-300 hover:text-[#141414] hover:decoration-[#141414]"
          >
            Achievements &amp; Certifications
          </Link>
          <Link
            href="/resume"
            className="text-[#525252] underline underline-offset-4 decoration-neutral-300 hover:text-[#141414] hover:decoration-[#141414]"
          >
            Resume
          </Link>
        </section>
      </main>

      <div className="pointer-events-none fixed inset-x-0 bottom-5 sm:bottom-7 z-50 flex justify-center px-3">
        <div className="pointer-events-auto">
          <PillBase />
        </div>
      </div>
    </div>
  );
}
