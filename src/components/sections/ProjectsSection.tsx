"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FEATURED_PROJECTS } from "@/data/projects";
import {
  WARP_CAROUSEL_CARDS,
  WarpCarousel,
  type WarpCard,
} from "@/components/ui/warp-carousel";

const PROJECT_DETAILS: Pick<
  WarpCard,
  "detail" | "title" | "footer" | "icon" | "centerText"
>[] = [
  {
    title: "Elevora\nElevation Studio",
    footer: "Depth Anything V2 & ATPRK",
    icon: "/projects/elevora-logo-light.png",
    detail: "none",
  },
  {
    title: "Symora\nClinical Telemetry",
    footer: "FastConformer & RLS",
    icon: "/projects/symora-logo.png",
    detail: "none",
  },
  {
    title: "Wingly\nFlight Engine",
    footer: "NVIDIA NIM & Scrapling",
    icon: "/projects/wingly-logo.png",
    detail: "none",
  },
  {
    title: "Swarm\nCode Workbench",
    footer: "6 Agents & EvidenceGuard",
    icon: "/projects/swarm-logo.png",
    detail: "none",
  },
  {
    title: "IncidentOps\nTicket Pipeline",
    footer: "Go Shield & LangGraph",
    centerText: "IncidentOps AI",
    detail: "none",
  },
  {
    title: "Chrontinal\nCognitive SIEM",
    footer: "Vector, Redpanda & SHAP",
    centerText: "Chrontinal",
    detail: "none",
  },
];

const PROJECT_CARDS: WarpCard[] = FEATURED_PROJECTS.map((project, i) => {
  const palette = WARP_CAROUSEL_CARDS[i % WARP_CAROUSEL_CARDS.length];
  const meta = PROJECT_DETAILS[i];
  return {
    title: meta?.title ?? project.name,
    value: "",
    footer: meta?.footer ?? project.positioning,
    href: `/projects/${project.id}`,
    icon: meta?.icon,
    centerText: meta?.centerText,
    mesh: palette.mesh,
    numeral: palette.numeral,
    glow: palette.glow,
    accent: palette.accent,
    detail: meta?.detail ?? "none",
  };
});

export function ProjectsSection() {
  const router = useRouter();
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProject = FEATURED_PROJECTS[activeIndex] ?? FEATURED_PROJECTS[0];

  return (
    <section
      id="projects"
      aria-label="Systems"
      className="bg-white text-[#141414] overflow-hidden"
    >
      {/* Full-width uncompressed WarpCarousel view */}
      <div className="w-full h-[78svh] min-h-[460px]">
        <WarpCarousel
          cards={PROJECT_CARDS}
          index={activeIndex}
          onIndexChange={setActiveIndex}
          onFrontCardClick={(card) => {
            if (card.href) router.push(card.href);
          }}
          step={1}
          background="#ffffff"
          ariaLabel="Systems projects carousel"
        />
      </div>

      {/* Bottom project navigation & inspect controls */}
      <div className="mx-auto max-w-6xl px-6 sm:px-10 py-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between bg-white">
        <ol
          aria-label="Select project"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm"
        >
          {FEATURED_PROJECTS.map((project, idx) => {
            const isActive = idx === activeIndex;
            return (
              <li key={project.id}>
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-current={isActive ? "true" : undefined}
                  className={`cursor-pointer transition-colors outline-none focus-visible:outline-1 focus-visible:outline-[#141414] ${
                    isActive
                      ? "text-[#141414] font-medium underline underline-offset-4 decoration-[#141414]"
                      : "text-[#737373] hover:text-[#141414]"
                  }`}
                >
                  {project.name}
                </button>
              </li>
            );
          })}
        </ol>

        <div className="flex items-center gap-5 text-sm shrink-0">
          <Link
            href={`/projects/${activeProject.id}`}
            className="font-medium text-[#141414] underline underline-offset-4 decoration-neutral-300 hover:decoration-[#141414] transition-colors"
          >
            Inspect {activeProject.name} →
          </Link>
          <a
            href={activeProject.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-[#737373] underline underline-offset-4 decoration-neutral-300 hover:text-[#141414] hover:decoration-[#141414] transition-colors"
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
