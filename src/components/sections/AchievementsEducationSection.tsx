"use client";

import Link from "next/link";
import { ArrowUpRight, Trophy } from "lucide-react";
import { ACHIEVEMENTS, CERTIFICATIONS } from "@/data/portfolio";
import { CardDeal, type DealCard } from "@/components/ui/card-deal";
import { Reveal } from "@/components/ui/Reveal";

const CERTIFICATION_CARDS: DealCard[] = CERTIFICATIONS.map((cert, index) => ({
  label: `Verify ${cert.title} certificate issued by ${cert.issuer}${cert.date ? ` (${cert.date})` : ""}`,
  href: cert.url,
  content: (
    <div className="h-full w-full bg-[var(--deal-bg,#ffffff)] text-[var(--deal-ink,#141414)] border border-neutral-200/90 shadow-[0_16px_40px_-20px_rgba(0,0,0,0.16)] [container-type:size]">
      <div className="flex h-full flex-col justify-between p-[6.5cqw]">
        <span className="font-mono text-[3.5cqw] uppercase tracking-[0.14em] text-[var(--deal-mute,#737373)]">
          Certification · {cert.date ?? String(index + 1).padStart(2, "0")}
        </span>
        <span className="text-[6cqw] leading-[1.16] font-medium tracking-[-0.025em]">
          {cert.title}
        </span>
        <span className="flex items-center justify-between gap-2 font-mono text-[3.4cqw] uppercase tracking-[0.1em] text-[var(--deal-mute,#737373)]">
          <span>Issued by {cert.issuer}</span>
          {cert.url && (
            <span
              className="inline-flex items-center gap-0.5 font-semibold"
              style={{ color: "var(--deal-accent, #0038FF)" }}
            >
              Verify ↗
            </span>
          )}
        </span>
      </div>
    </div>
  ),
}));

export function AchievementsEducationSection() {
  const featured = ACHIEVEMENTS[0];

  return (
    <div id="recognition" className="bg-white text-[#141414]">
      {/* Highlighted NASSCOM Hackathon Achievement Spotlight */}
      {featured && (
        <section
          aria-labelledby="achievements-heading"
          className="mx-auto max-w-4xl px-6 sm:px-12 pt-16 sm:pt-24 pb-8"
        >
          <Reveal className="space-y-8">
            <h2
              id="achievements-heading"
              className="text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-[#141414]"
            >
              Achievements
            </h2>

            <div className="relative overflow-hidden rounded-3xl bg-[#0038FF] text-white p-7 sm:p-10 shadow-[0_26px_64px_-22px_rgba(0,56,255,0.48)] border border-[#001A99]/40">
              {/* Blueprint grid texture */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff14_1px,transparent_1px),linear-gradient(to_bottom,#ffffff14_1px,transparent_1px)] bg-[size:3rem_3rem]"
              />

              {/* Subtle lime corner glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#CCFF00]/18 blur-3xl"
              />

              <div className="relative z-10 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#CCFF00] px-4 py-1.5 font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-[#141414] shadow-[0_4px_0_#001A99]">
                    <Trophy className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>
                      {featured.distinction} • {featured.year}
                    </span>
                  </span>

                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-white/75">
                    National Hackathon Recognition
                  </span>
                </div>

                <div className="space-y-3">
                  <h3 className="text-2xl sm:text-4xl font-bold tracking-[-0.03em] leading-[1.08] text-white">
                    NASSCOM Agentic AI Hackathon{" "}
                    <span className="text-[#CCFF00]">{featured.year}</span>
                  </h3>

                  <div className="inline-flex flex-wrap items-center gap-2 rounded-xl border border-white/20 bg-[#001A99]/55 px-4 py-2 font-mono text-xs sm:text-sm text-white">
                    <span className="font-semibold uppercase tracking-[0.1em] text-[#CCFF00]">
                      Project:
                    </span>
                    <span>{featured.project}</span>
                  </div>
                </div>

                <p className="max-w-2xl text-base sm:text-lg font-light leading-relaxed text-white/90">
                  {featured.context}
                </p>

                <div className="pt-1 flex flex-wrap items-center gap-4 sm:gap-6">
                  {featured.url && (
                    <a
                      href={featured.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#CCFF00] px-4 py-2 font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.1em] text-[#141414] hover:bg-white transition-colors shadow-[0_4px_0_#001A99]"
                    >
                      <span>View Certificate</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                  <Link
                    href="/projects/incidentops-ai"
                    className="inline-flex items-center gap-1.5 font-mono text-xs sm:text-sm font-semibold uppercase tracking-[0.1em] text-[#CCFF00] hover:text-white transition-colors"
                  >
                    <span>Inspect Ticket Routing System</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      )}

      {/* Certifications Deal Stage */}
      <CardDeal
        id="certifications"
        cards={CERTIFICATION_CARDS}
        columns={2}
        aspect={0.56}
        radius={18}
        maxCardWidth={290}
        maxGridWidth={640}
        headroom={0.22}
        footroom={0.22}
        tint="#0038FF"
        tintInk="#ffffff"
        shade="rgba(0, 26, 153, 0.22)"
        curl={100}
        length={1.85}
      >
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-5 pb-[6svh] text-center">
          <h2
            className="text-[clamp(2.2rem,5.5vw,4.25rem)] leading-[1.04] font-medium tracking-[-0.035em] text-[#141414] text-balance"
            style={{
              opacity: "clamp(0, 1 - (var(--p) - 0.01) * 11, 1)",
              translate: "0 calc(clamp(0, var(--p) - 0.01, 0.1) * -60svh)",
              filter: "blur(calc(clamp(0, var(--p) - 0.01, 0.1) * 60px))",
            }}
          >
            <span className="block">Certifications.</span>
            <span className="block text-[#737373]">Scroll to Deal Them.</span>
          </h2>
        </div>
      </CardDeal>
    </div>
  );
}
