import Hero from "../about/Hero";
import AboutPreview from "./home/AboutPreview";
import ProfileCard from "../about/ProfileCard";
import Education from "../about/Education";
import Journey from "../about/Journey";
import CTA from "./home/CTA";

export default function About() {
  return (
    <main className="overflow-x-hidden">
      <Hero />

      <AboutPreview />

      <ProfileCard />

      <Education />

      <Journey />

      <CTA />
    </main>
  );
}