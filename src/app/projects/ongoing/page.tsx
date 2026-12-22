import { jvPartners } from "@/data/site";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { ProjectsExplorer } from "@/components/ProjectsExplorer";
import { JsonLd } from "@/components/JsonLd";

export const metadata = buildMetadata({
  title: "Ongoing Projects",
  description:
    "View Bhosale Patekar Group's 6 ongoing developments across Panvel, Kudave, Ulwe, Chiplun, and Guhaghar, plus ongoing JV works with Hiranandani.",
  path: "/projects/ongoing",
});

export default function OngoingProjectsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
          { name: "Ongoing Projects", path: "/projects/ongoing" },
        ])}
      />
      <PageHero
        title="Ongoing"
        italicTitle="projects"
        description="Six active developments across Navi Mumbai and Konkan alongside ongoing JV contracting partnerships."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Projects", href: "/projects" },
          { label: "Ongoing" },
        ]}
      />
      <section className="bg-paper py-16 lg:py-24 border-b border-rule-light">
        <div className="container-arch">
          <ProjectsExplorer initialStatus="ongoing" showStatusTabs={false} />
        </div>
      </section>
      <section className="bg-surface py-14">
        <div className="container-arch">
          <p className="eyebrow text-brand mb-3">
            Ongoing JV / Civil Contracting
          </p>
          <div className="border-t border-rule-light py-6 flex items-center justify-between max-w-xl">
            <span className="font-medium text-lg">
              {jvPartners.ongoing[0].company}
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.12em] text-ink-muted">
              {jvPartners.ongoing[0].projects} Active Projects
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
