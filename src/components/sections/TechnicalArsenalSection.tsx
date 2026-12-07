import { SKILL_GROUPS } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";

export function TechnicalArsenalSection() {
  return (
    <section
      id="arsenal"
      aria-labelledby="arsenal-heading"
      className="bg-white text-[#141414]"
    >
      <div className="mx-auto max-w-4xl px-6 sm:px-12 py-20 sm:py-28">
        <Reveal>
          <h2
            id="arsenal-heading"
            className="text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-[#141414]"
          >
            Technical Arsenal
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-10">
          {SKILL_GROUPS.map((group, idx) => (
            <Reveal key={group.id} delay={idx * 0.04} className="space-y-2.5">
              <h3 className="text-sm font-medium uppercase tracking-[0.12em] text-[#737373]">
                {group.title}
              </h3>
              <p className="text-base sm:text-lg font-light leading-relaxed text-[#141414]">
                {group.items.map((item) => item.name).join(" · ")}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
