
import Hero from "../components/home/Hero";
import SocialBar from "../components/home/SocialBar";
import Stats from "../components/home/Stats";
import FeaturedProjects from "../components/home/FeaturedProjects";
import QuickCards from "../components/home/QuickCards";

import AboutPreview from "../components/home/AboutPreview";
import SkillsPreview from "../components/home/SkillsPreview";
import ExperiencePreview from "../components/home/ExperiencePreview";
import CertificatesPreview from "../components/home/CertificatesPreview";
export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <AboutPreview />
      <SkillsPreview />
      <ExperiencePreview />
      <FeaturedProjects />
      <CertificatesPreview />
      <SocialBar />
      <QuickCards />
       
    </>
  );
}

