import ProjectsHero from "@/components/projects/ProjectsHero";
import ProjectsGrid from "@/components/projects/ProjectsGrid";
import FinalCta from "@/components/home/FinalCta";

export const metadata = {
  title: "Projects",
  description:
    "Explore ProTouch Website Services case studies across real estate, retail, travel, nonprofit, government, and technology sectors.",
};

export default function ProjectsPage() {
  return (
    <>
      <ProjectsHero />
      <ProjectsGrid />
      <FinalCta />
    </>
  );
}
