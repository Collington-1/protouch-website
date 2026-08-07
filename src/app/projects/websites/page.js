import ProjectsHero from "@/components/projects/ProjectsHero";
import ProjectsGrid from "@/components/projects/ProjectsGrid";
import FinalCta from "@/components/home/FinalCta";

export const metadata = {
  title: "Websites",
  description:
    "Explore ProTouch Website Services website case studies across real estate, retail, travel, nonprofit, government, and technology sectors.",
};

export default function WebsitesPage() {
  return (
    <>
      <ProjectsHero
        eyebrow="Websites"
        titleLead="Websites built to"
        titleAccent="perform."
        subtitle="Real engagements across nonprofit, real estate, retail, travel, government, and technology sectors — filter by category to explore."
      />
      <ProjectsGrid type="website" />
      <FinalCta />
    </>
  );
}
