import Hero from "../about/Hero";
import AboutPreview from "./home/AboutPreview";
import Education from "../about/Education";
import Journey from "../about/Journey";
import ProfileCard from "../about/ProfileCard";

export default function About() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <ProfileCard />
      <Education />
      <Journey />
    </>
  );
}