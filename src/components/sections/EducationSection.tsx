import { EDUCATION_LIST } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";

export function EducationSection() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="relative z-20 -mb-10 md:-mb-12 rounded-b-[2.5rem] md:rounded-b-[3.5rem] bg-white text-[#141414]"
    >
      <div className="mx-auto max-w-4xl px-6 sm:px-12 py-20 sm:py-28">
        <Reveal>
          <h2
            id="education-heading"
            className="text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-[#141414]"
          >
            Education
          </h2>
        </Reveal>

        <div className="mt-10 space-y-9">
          {EDUCATION_LIST.map((entry, idx) => (
            <Reveal
              key={entry.id}
              delay={idx * 0.05}
              className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1.5 sm:gap-6"
            >
              <div className="space-y-1">
                <h3 className="text-xl sm:text-2xl font-medium tracking-tight text-[#141414]">
                  {entry.institution}
                </h3>
                <p className="text-base sm:text-lg font-light text-[#525252]">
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
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
