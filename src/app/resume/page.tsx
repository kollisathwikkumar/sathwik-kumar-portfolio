import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  CONTACT_DATA,
  EDUCATION_LIST,
  PHILOSOPHY_PRINCIPLES,
  SITE_META,
  SKILL_GROUPS,
} from "@/data/portfolio";
import { FEATURED_PROJECTS } from "@/data/projects";
import { PrintResumeButton } from "@/components/resume/PrintResumeButton";

export const metadata: Metadata = {
  title: "Resume",
  description: `Engineering resume for ${SITE_META.name} — AI Systems, Agentic Workflows, and Backend Engineering.`,
};

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-[#08090B] text-[#F4F5F7] py-10 px-4 sm:px-8 print:bg-white print:text-black print:p-0">
      <div className="mx-auto max-w-4xl">
        {/* Top Action Bar (hidden when printing) */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 print:hidden">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-xs text-[#98A0AD] hover:text-[#F4F5F7] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>

          <div className="flex items-center gap-2.5">
            <PrintResumeButton />
            <a
              href="/Sathwik_Kumar_Kolli_Resume.pdf"
              download
              className="inline-flex items-center gap-2 px-4 py-2 rounded bg-[#F4F5F7] text-[#08090B] text-xs font-medium hover:bg-[#22D3EE] transition-colors"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </a>
          </div>
        </div>

        {/* Resume Sheet */}
        <article className="rounded-lg border border-white/[0.1] bg-[#0C0E13] p-7 sm:p-10 space-y-8 print:border-0 print:bg-white print:p-0">
          <header className="border-b border-white/[0.1] pb-6 print:border-neutral-300">
            <h1 className="text-3xl font-semibold tracking-tight text-[#F4F5F7] print:text-black">
              {SITE_META.name}
            </h1>
            <p className="mt-1 font-mono text-xs uppercase tracking-[0.14em] text-[#22D3EE] print:text-neutral-700">
              AI Systems Engineer &amp; Software Developer
            </p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 font-mono text-xs text-[#98A0AD] print:text-neutral-700">
              <a href={`mailto:${CONTACT_DATA.email}`}>{CONTACT_DATA.email}</a>
              <a href={CONTACT_DATA.github} target="_blank" rel="noopener noreferrer">
                github.com/kollisathwikkumar
              </a>
              <a href={CONTACT_DATA.linkedin} target="_blank" rel="noopener noreferrer">
                linkedin.com/in/kolli-sathwik-kumar
              </a>
            </div>
          </header>

          {/* Education */}
          <section>
            <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-[#22D3EE] print:text-neutral-800 mb-3">
              Education
            </h2>
            <div className="space-y-3">
              {EDUCATION_LIST.map((entry) => (
                <div
                  key={entry.id}
                  className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1"
                >
                  <div>
                    <p className="text-sm font-medium text-[#F4F5F7] print:text-black">
                      {entry.institution}
                    </p>
                    <p className="text-sm text-[#98A0AD] print:text-neutral-700">
                      {entry.degree}
                      {entry.score ? `; ${entry.score}` : ""}
                    </p>
                  </div>
                  <div className="sm:text-right">
                    <p className="font-mono text-xs text-[#98A0AD] print:text-neutral-700">
                      {entry.location}
                    </p>
                    <p className="font-mono text-xs text-[#98A0AD] print:text-neutral-700">
                      {entry.period}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Engineering Projects */}
          <section>
            <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-[#22D3EE] print:text-neutral-800 mb-4">
              Selected Engineering Systems
            </h2>
            <div className="space-y-5">
              {FEATURED_PROJECTS.map((project) => (
                <div key={project.id} className="space-y-1.5">
                  <h3 className="text-sm font-semibold text-[#F4F5F7] print:text-black">
                    {project.name} —{" "}
                    <span className="font-normal text-[#98A0AD] print:text-neutral-700">
                      {project.positioning}
                    </span>
                  </h3>
                  <p className="font-mono text-[11px] text-[#646C79] print:text-neutral-600">
                    {project.technologies.join(" · ")}
                  </p>
                  <p className="text-xs sm:text-[13px] text-[#CBD5E1] print:text-neutral-800 leading-relaxed">
                    {project.description}
                  </p>
                  <p className="text-xs text-[#98A0AD] print:text-neutral-700">
                    Highlights: {project.technicalHighlights.join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Technical Capabilities */}
          <section>
            <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-[#22D3EE] print:text-neutral-800 mb-3">
              Technical Capabilities
            </h2>
            <div className="space-y-2">
              {SKILL_GROUPS.map((group) => (
                <p
                  key={group.id}
                  className="text-xs sm:text-[13px] text-[#CBD5E1] print:text-neutral-800"
                >
                  <strong className="font-medium text-[#F4F5F7] print:text-black">
                    {group.title}:
                  </strong>{" "}
                  {group.items.map((i) => i.name).join(", ")}
                </p>
              ))}
            </div>
          </section>

          {/* Achievements & Certifications */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-[#22D3EE] print:text-neutral-800 mb-3">
                Achievements
              </h2>
              {ACHIEVEMENTS.map((a) => (
                <div key={a.id} className="text-xs sm:text-[13px]">
                  <p className="font-medium text-[#F4F5F7] print:text-black">
                    {a.url ? (
                      <a
                        href={a.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-white/25 underline-offset-4 hover:text-[#22D3EE] print:no-underline"
                      >
                        {a.title} — {a.distinction}
                      </a>
                    ) : (
                      <>
                        {a.title} — {a.distinction}
                      </>
                    )}
                  </p>
                  <p className="mt-1 text-[#98A0AD] print:text-neutral-700">
                    Project: {a.project}
                  </p>
                </div>
              ))}
            </div>
            <div>
              <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-[#22D3EE] print:text-neutral-800 mb-3">
                Certifications
              </h2>
              <ul className="space-y-1.5 text-xs sm:text-[13px] text-[#CBD5E1] print:text-neutral-800">
                {CERTIFICATIONS.map((c) => (
                  <li key={c.title} className="flex items-baseline justify-between gap-2">
                    {c.url ? (
                      <a
                        href={c.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-white/25 underline-offset-4 hover:text-[#22D3EE] print:no-underline"
                      >
                        {c.title} — {c.issuer}
                      </a>
                    ) : (
                      <span>
                        {c.title} — {c.issuer}
                      </span>
                    )}
                    {c.date && (
                      <span className="shrink-0 font-mono text-[11px] text-[#98A0AD] print:text-neutral-600">
                        {c.date}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Principles summary */}
          <section className="border-t border-white/[0.08] pt-5 print:border-neutral-300">
            <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-[#22D3EE] print:text-neutral-800 mb-2">
              Engineering Principles
            </h2>
            <p className="text-xs text-[#98A0AD] print:text-neutral-700 leading-relaxed">
              {PHILOSOPHY_PRINCIPLES.map((p) => p.title).join(" ")}
            </p>
          </section>
        </article>
      </div>
    </div>
  );
}
