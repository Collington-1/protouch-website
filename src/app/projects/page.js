import ProjectsHero from "@/components/projects/ProjectsHero";
import ProjectsHub from "@/components/projects/ProjectsHub";
import FinalCta from "@/components/home/FinalCta";

export const metadata = {
  title: "Projects",
  description:
    "Explore ProTouch Website Services' work — websites across real estate, retail, travel, nonprofit, government, and technology sectors, plus the apps we've built.",
};

export default function ProjectsPage() {
  return (
    <>
      <ProjectsHero
        eyebrow="Our Work"
        titleLead="Explore our"
        titleAccent="work."
        subtitle="Two kinds of craft, one standard of quality — browse the websites we've launched or the apps we've built."
      />
      <ProjectsHub />
      <FinalCta />
    </>
  );
}
