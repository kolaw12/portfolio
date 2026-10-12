import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { PortfolioSection } from "@/components/sections/PortfolioSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function Home() {
    return (
        <>
            {/* Section 2: Hero */}
            <HeroSection />

            {/* Section 3: Services */}
            <ServicesSection />

            {/* Section 4: About Me */}
            <AboutSection />

            {/* Section 5: Skills */}
            <SkillsSection />

            {/* Section 6: Portfolio */}
            <PortfolioSection />

            {/* Section 7: Contact Me */}
            <ContactSection />
        </>
    );
}
