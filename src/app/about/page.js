import AboutHero from "@/components/about/AboutHero";
import CompanyStory from "@/components/about/CompanyStory";
import Team from "@/components/about/Team";
import TrustReasons from "@/components/about/TrustReasons";
import Achievements from "@/components/about/Achievements";
import WorkingProcess from "@/components/about/WorkingProcess";
import Timeline from "@/components/about/Timeline";
import FinalCta from "@/components/home/FinalCta";

export const metadata = {
  title: "About Us",
  description:
    "Learn about ProTouch Website Services — our story, our team, and why startups, enterprises, and government agencies trust us to build their digital products.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <CompanyStory />
      <Team />
      <TrustReasons />
      <Achievements />
      <WorkingProcess />
      <Timeline />
      <FinalCta />
    </>
  );
}
