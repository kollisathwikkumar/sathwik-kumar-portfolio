import { HeroSection } from "@/components/sections/HeroSection";
import { EngineeringIdentitySection } from "@/components/sections/EngineeringIdentitySection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { TechnicalArsenalSection } from "@/components/sections/TechnicalArsenalSection";
import { AchievementsEducationSection } from "@/components/sections/AchievementsEducationSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { PillBase } from "@/components/ui/3d-adaptive-navigation-bar";

export default function HomePage() {
  return (
    <div className="relative min-h-screen flex flex-col bg-white text-[#141414]">
      <main id="main-content" className="relative z-10 flex-1 bg-white">
        <HeroSection />
        <EngineeringIdentitySection />
        <ProjectsSection />
        <TechnicalArsenalSection />
        <AchievementsEducationSection />
        <EducationSection />
        <ContactSection />
      </main>
      <div className="pointer-events-none fixed inset-x-0 bottom-5 sm:bottom-7 z-50 flex justify-center px-3">
        <div className="pointer-events-auto">
          <PillBase />
        </div>
      </div>
    </div>
  );
}
