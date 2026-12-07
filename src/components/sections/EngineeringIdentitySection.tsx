"use client";

import { LayoutGroup, motion, useReducedMotion } from "motion/react";
import { JOURNEY_DATA } from "@/data/portfolio";
import { TextRotate } from "@/components/ui/text-rotate";
import { Reveal } from "@/components/ui/Reveal";

export function EngineeringIdentitySection() {
  const shouldReduceMotion = useReducedMotion();
  const chapterTexts = JOURNEY_DATA.chapters.map((c) => c.text);

  return (
    <section
      id="identity"
      aria-label="About"
      className="relative z-30 -mt-10 md:-mt-14 rounded-t-[2.5rem] md:rounded-t-[3.5rem] bg-white text-[#141414]"
    >
      <div className="mx-auto max-w-4xl px-6 sm:px-12 py-24 sm:py-32">
        <Reveal>
          <div className="w-full min-h-[260px] flex flex-col items-start font-light overflow-hidden text-lg sm:text-2xl md:text-[1.75rem] leading-[1.4] text-[#141414]">
            <LayoutGroup>
              <TextRotate
                texts={chapterTexts}
                staggerFrom="first"
                staggerDuration={shouldReduceMotion ? 0 : 0.01}
                initial={
                  shouldReduceMotion
                    ? { opacity: 1, x: 0 }
                    : { opacity: 0, x: 10 }
                }
                animate={{ opacity: 1, x: 0 }}
                exit={
                  shouldReduceMotion
                    ? { opacity: 1, x: 0 }
                    : { opacity: 0, x: -10 }
                }
                transition={{ type: "spring", damping: 30, stiffness: 400 }}
                rotationInterval={4500}
                auto={!shouldReduceMotion}
                splitBy="words"
                mainClassName="font-light tracking-[-0.01em] text-[#141414]"
              />
              <motion.div
                className="bg-[#ff5941] w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full my-7"
                layout
              />
              <TextRotate
                texts={[JOURNEY_DATA.name, JOURNEY_DATA.subtitle]}
                staggerFrom="first"
                staggerDuration={shouldReduceMotion ? 0 : 0.025}
                initial={
                  shouldReduceMotion
                    ? { opacity: 1, x: 0 }
                    : { opacity: 0, x: 10 }
                }
                animate={{ opacity: 1, x: 0 }}
                exit={
                  shouldReduceMotion
                    ? { opacity: 1, x: 0 }
                    : { opacity: 0, x: -10 }
                }
                transition={{ type: "spring", damping: 30, stiffness: 400 }}
                rotationInterval={4500}
                auto={!shouldReduceMotion}
                splitBy="characters"
                mainClassName="text-sm sm:text-base font-normal tracking-wide text-[#525252]"
              />
            </LayoutGroup>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="mt-12 sm:mt-14">
          <p className="max-w-3xl text-base sm:text-lg font-light leading-[1.75] text-[#525252]">
            {JOURNEY_DATA.staticAbout}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
