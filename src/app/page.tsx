import dynamic from "next/dynamic";
import PageTransition from "@/components/layout/PageTransition";
import AboutSection from "@/components/sections/AboutSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import FeaturedProjectsSection from "@/components/sections/FeaturedProjectsSection";
import CertificationsSection from "@/components/sections/CertificationsSection";
import ContactSection from "@/components/sections/ContactSection";
import HeroSection from "@/components/sections/HeroSection";

// Lazy load the 3D scene to prioritize main content loading
// It is client-only by default inside the component
const HeroScene = dynamic(() => import("@/components/3d/HeroScene"));

export default function Home() {
  return (
    <PageTransition>
      <div className="relative">
        <HeroScene />
        <HeroSection />
      </div>
      <AboutSection />
      <ExperienceSection />
      <FeaturedProjectsSection />
      <CertificationsSection />
      <ContactSection />
    </PageTransition>
  );
}