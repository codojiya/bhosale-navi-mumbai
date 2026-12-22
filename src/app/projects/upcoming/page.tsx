import { upcomingProjects } from "@/data/projects";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { ProjectCard } from "@/components/ProjectCard";
import { EnquiryForm } from "@/components/EnquiryForm";
import { JsonLd } from "@/components/JsonLd";

export const metadata = buildMetadata({
  title: "Upcoming Projects",
  description:
    "Discover Bhosale Patekar Group's upcoming landmark development at Upper Kharghar (Dharnagaon), Navi Mumbai.",
  path: "/projects/upcoming",
});

export default function UpcomingProjectsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
          { name: "Upcoming Projects", path: "/projects/upcoming" },
        ])}
      />
      <PageHero
        title="Upcoming"
        italicTitle="projects"
        description="Register your interest in Upper Kharghar, Dharnagaon, for updates on the next phase."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Projects", href: "/projects" },
          { label: "Upcoming" },
        ]}
      />
      <section className="bg-paper py-16 lg:py-24">
        <div className="container-arch grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            {upcomingProjects.map((project, idx) => (
              <ProjectCard key={project.slug} project={project} index={idx} />
            ))}
          </div>
          <div className="lg:col-span-7">
            <EnquiryForm
              defaultType="project"
              projectName={upcomingProjects[0]?.name}
              heading="Register Early Interest"
              subtitle="Receive official updates as statutory approvals, floor plans, and launch documentation become available."
            />
          </div>
        </div>
      </section>
    </>
  );
}
