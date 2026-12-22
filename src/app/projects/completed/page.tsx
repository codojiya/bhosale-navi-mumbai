import { jvPartners } from "@/data/site";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { ProjectsExplorer } from "@/components/ProjectsExplorer";
import { JsonLd } from "@/components/JsonLd";

export const metadata = buildMetadata({
  title: "Completed Projects",
  description:
    "26 verified completed landmarks by Bhosale Patekar Group across Ulwe, Kamothe, Kharghar, Chiplun, Jaat, and Sangola, plus JV civil contracting projects.",
  path: "/projects/completed",
});

export default function CompletedProjectsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
          { name: "Completed Projects", path: "/projects/completed" },
        ])}
      />
      <PageHero
        title="Completed"
        italicTitle="projects"
        description="9,27,500 Sq. Ft. delivered across 26 documented residential and institutional landmarks."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Projects", href: "/projects" },
          { label: "Completed" },
        ]}
      />
      <section className="bg-paper py-16 lg:py-24 border-b border-rule-light">
        <div className="container-arch">
          <ProjectsExplorer initialStatus="completed" showStatusTabs={false} />
        </div>
      </section>
      <section className="bg-surface py-16">
        <div className="container-arch">
          <p className="eyebrow text-brand mb-6">
            Completed JV / Civil Contracting Record
          </p>
          <div className="divide-y divide-rule-light">
            {jvPartners.completed.map((row) => (
              <div
                key={row.company}
                className="border-t border-rule-light py-6 flex items-center justify-between gap-3"
              >
                <p className="font-medium text-ink">{row.company}</p>
                <p className="font-mono text-xs uppercase tracking-[0.1em] text-brand">
                  {row.projects}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
