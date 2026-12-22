import Loader from "@/components/Loader";
import Nav from "@/components/Nav";
import Narrator from "@/components/Narrator";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import Approach from "@/components/Approach";
import ExperienceSection from "@/components/ExperienceSection";

export default function Home() {
  return (
    <>
      <Loader />
      <Nav />
      <main>
        <HeroSection />
        <Narrator />
        <AboutSection />
        <Approach />
        <ExperienceSection />
      </main>
    </>
  );
}
