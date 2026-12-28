import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { AboutEducationSection } from "@/components/sections/AboutEducationSection";
import { BusinessBuddySection } from "@/components/sections/BusinessBuddySection";
import { BeyondScreenSection } from "@/components/sections/BeyondScreenSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { FeaturedProjectSection } from "@/components/sections/FeaturedProjectSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { JourneyAheadSection } from "@/components/sections/JourneyAheadSection";
import { SkillsSection } from "@/components/sections/SkillsSection";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-bg-primary text-text-primary">
      <Navbar />
      <main id="main-content" className="flex-1">
        <HeroSection />
        <AboutEducationSection />
        <SkillsSection />
        <div id="project" className="scroll-mt-16">
          <FeaturedProjectSection />
          <BusinessBuddySection />
        </div>
        <JourneyAheadSection />
        <BeyondScreenSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

