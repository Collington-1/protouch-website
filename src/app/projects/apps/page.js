import ProjectsHero from "@/components/projects/ProjectsHero";
import ProjectsGrid from "@/components/projects/ProjectsGrid";
import FinalCta from "@/components/home/FinalCta";

export const metadata = {
  title: "Apps",
  description:
    "Explore the web applications and SaaS products ProTouch Website Services has built.",
};

export default function AppsPage() {
  return (
    <>
      <ProjectsHero
        eyebrow="Apps"
        titleLead="Apps built to"
        titleAccent="work harder."
        subtitle="Web applications and SaaS products engineered for real workflows, not just demos."
      />
      <ProjectsGrid type="app" />
      <FinalCta />
    </>
  );
}
