import Hero from "../components/home/Hero";
import SocialBar from "../components/home/SocialBar";
import Stats from "../components/home/Stats";
import AboutPreview from "../components/home/AboutPreview";
import SkillsPreview from "../components/home/SkillsPreview";
import ExperiencePreview from "../components/home/ExperiencePreview";
import FeaturedProjects from "../components/home/FeaturedProjects";
import CertificatesPreview from "../components/home/CertificatesPreview";
import QuickCards from "../components/home/QuickCards";
import CTA from "../components/home/CTA";

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Hero />

      <Stats />

      <AboutPreview />

      <SkillsPreview />

      <ExperiencePreview />

      <FeaturedProjects />

      <CertificatesPreview />

      <QuickCards />

      <CTA />

      <SocialBar />
    </main>
  );
}