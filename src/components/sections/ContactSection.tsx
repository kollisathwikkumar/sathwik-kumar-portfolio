"use client";

import * as React from "react";
import { ArrowUpRight, Mail, FileText, X } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { CONTACT_DATA } from "@/data/portfolio";
import LazyFloatPool from "@/components/ui/lazy-float-pool";
import {
  PaperPlane,
  type PaperPlaneData,
  type PaperPlaneSubmitResult,
} from "@/components/ui/paper-plane";

export function ContactSection() {
  const [composerOpen, setComposerOpen] = React.useState(false);

  React.useEffect(() => {
    if (!composerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setComposerOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [composerOpen]);

  const handleSendMail = async (
    payload: PaperPlaneData
  ): Promise<PaperPlaneSubmitResult> => {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const json = (await res.json()) as {
      ok?: boolean;
      delivered?: boolean;
      mailtoUrl?: string;
      error?: string;
    };

    if (!res.ok || !json.ok) {
      throw new Error(
        json.error || "Could not send message. Please try again."
      );
    }

    return {
      delivered: Boolean(json.delivered),
      mailtoUrl: json.mailtoUrl,
    };
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative w-full min-h-[100svh] overflow-hidden"
    >
      <LazyFloatPool height="100%" className="min-h-[100svh]" touch="scroll">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(6,40,48,0.34),transparent_72%)]"
        />

        <div className="pointer-events-none relative z-10 flex min-h-[100svh] items-center justify-center px-6 sm:px-12 py-24 pb-32">
          <div className="mx-auto max-w-3xl text-center space-y-8">
            <h2
              id="contact-heading"
              className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-white text-balance"
              style={{ textShadow: "0 2px 24px rgba(4, 30, 38, 0.55)" }}
            >
              {CONTACT_DATA.headline}
            </h2>

            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => setComposerOpen(true)}
                className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-[#0c3f49] shadow-[0_12px_32px_-8px_rgba(0,0,0,0.35)] transition-transform duration-150 hover:scale-[1.02] hover:bg-[#f0fdfe] cursor-pointer"
              >
                <Mail className="h-4 w-4 text-[#0d7384]" aria-hidden="true" />
                <span>{CONTACT_DATA.email}</span>
              </button>

              <a
                href={CONTACT_DATA.github}
                target="_blank"
                rel="noopener noreferrer"
                className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/15 px-5 py-3 text-sm font-medium text-white backdrop-blur-md shadow-sm transition-colors duration-150 hover:bg-white hover:text-[#0c3f49]"
              >
                <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
              </a>

              <a
                href={CONTACT_DATA.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/15 px-5 py-3 text-sm font-medium text-white backdrop-blur-md shadow-sm transition-colors duration-150 hover:bg-white hover:text-[#0c3f49]"
              >
                <LinkedInIcon className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
              </a>

              <a
                href="/Sathwik_Kumar_Kolli_Resume.pdf"
                download
                className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/15 px-5 py-3 text-sm font-medium text-white backdrop-blur-md shadow-sm transition-colors duration-150 hover:bg-white hover:text-[#0c3f49]"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Resume</span>
              </a>
            </div>
          </div>
        </div>
      </LazyFloatPool>

      {composerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Send an email to ${CONTACT_DATA.email}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setComposerOpen(false);
            }
          }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#041e26]/55 backdrop-blur-md p-4 sm:p-6"
        >
          <div className="relative w-full max-w-[440px] max-h-[calc(100svh-2rem)] overflow-y-auto pt-12 pb-2">
            <button
              type="button"
              onClick={() => setComposerOpen(false)}
              aria-label="Close email composer"
              className="absolute right-0 top-0 inline-flex items-center gap-1.5 rounded-full border border-white/50 bg-white/25 px-3.5 py-1.5 font-mono text-xs font-medium text-white backdrop-blur-md transition-colors hover:bg-white hover:text-[#0c3f49] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Close</span>
            </button>

            <PaperPlane
              to="Sathwik"
              accent="#0038FF"
              sentTitle="Delivered to Sathwik"
              placeholder="Write a note about a role, AI system, or collaboration…"
              onSubmit={handleSendMail}
              onClose={() => setComposerOpen(false)}
            />
          </div>
        </div>
      )}
    </section>
  );
}
