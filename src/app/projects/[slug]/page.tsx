import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { FEATURED_PROJECTS } from "@/data/projects";
import { PillBase } from "@/components/ui/3d-adaptive-navigation-bar";

export function generateStaticParams() {
  return FEATURED_PROJECTS.map((project) => ({
    slug: project.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = FEATURED_PROJECTS.find((p) => p.id === slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: project.name,
    description: project.description,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = FEATURED_PROJECTS.findIndex((p) => p.id === slug);
  if (index === -1) {
    notFound();
  }

  const project = FEATURED_PROJECTS[index];
  const prevProject =
    FEATURED_PROJECTS[
      (index - 1 + FEATURED_PROJECTS.length) % FEATURED_PROJECTS.length
    ];
  const nextProject =
    FEATURED_PROJECTS[(index + 1) % FEATURED_PROJECTS.length];

  return (
    <div className="min-h-screen bg-white text-[#141414]">
      <main className="mx-auto max-w-4xl px-6 sm:px-12 py-14 sm:py-24 pb-32 space-y-14">
        {/* Top Navigation Row */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm text-[#525252] hover:text-[#141414] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#141414] text-white text-xs sm:text-sm font-medium hover:bg-[#333333] transition-colors"
          >
            <span>Open GitHub Repository</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Cover + Header */}
        <header className="space-y-8 border-b border-neutral-200 pb-12">
          <div className="overflow-hidden rounded-lg border border-neutral-200 bg-neutral-100 max-w-md aspect-[1.45/1]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.coverImage}
              alt={project.name}
              className="size-full object-cover"
            />
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#141414]">
              {project.name}
            </h1>
            <p className="text-base sm:text-lg text-[#525252]">
              {project.positioning}
            </p>
            <p className="pt-2 text-base sm:text-lg font-light leading-relaxed text-[#262626] max-w-3xl">
              {project.description}
            </p>
          </div>
        </header>

        {/* What We Are Solving */}
        <section className="space-y-3">
          <h2 className="text-sm font-medium uppercase tracking-[0.14em] text-[#737373]">
            What We Are Solving
          </h2>
          <p className="text-base sm:text-lg font-light leading-relaxed text-[#141414]">
            {project.problem}
          </p>
        </section>

        {/* How It Works */}
        <section className="space-y-4 border-t border-neutral-200 pt-10">
          <h2 className="text-sm font-medium uppercase tracking-[0.14em] text-[#737373]">
            How It Works
          </h2>
          <ol className="space-y-3">
            {project.howItWorks.map((step, i) => (
              <li
                key={step}
                className="flex items-baseline gap-4 text-base font-light leading-relaxed text-[#262626]"
              >
                <span className="font-mono text-xs text-[#737373] tabular-nums shrink-0">
                  0{i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* Use Case */}
        <section className="space-y-3 border-t border-neutral-200 pt-10">
          <h2 className="text-sm font-medium uppercase tracking-[0.14em] text-[#737373]">
            Use Case
          </h2>
          <p className="text-base sm:text-lg font-light leading-relaxed text-[#141414]">
            {project.useCase}
          </p>
        </section>

        {/* Tech Stack */}
        <section className="space-y-3 border-t border-neutral-200 pt-10">
          <h2 className="text-sm font-medium uppercase tracking-[0.14em] text-[#737373]">
            Tech Stack
          </h2>
          <p className="text-base sm:text-lg font-light leading-relaxed text-[#141414]">
            {project.technologies.join(" · ")}
          </p>
        </section>

        {/* GitHub Direct Redirect + Prev/Next */}
        <section className="border-t border-neutral-200 pt-10 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.14em] text-[#737373]">
                Source Repository
              </p>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-1.5 font-mono text-sm text-[#141414] underline underline-offset-4 decoration-neutral-300 hover:decoration-[#141414]"
              >
                <span>{project.githubUrl}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-neutral-200 pt-8 text-sm">
            <Link
              href={`/projects/${prevProject.id}`}
              className="text-[#525252] hover:text-[#141414] transition-colors"
            >
              ← {prevProject.name}
            </Link>
            <Link
              href={`/projects/${nextProject.id}`}
              className="text-[#525252] hover:text-[#141414] transition-colors"
            >
              {nextProject.name} →
            </Link>
          </div>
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
