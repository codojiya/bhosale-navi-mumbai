import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { ProjectsExplorer } from "@/components/ProjectsExplorer";
import { JsonLd } from "@/components/JsonLd";

export const metadata = buildMetadata({
  title: "Residential Projects",
  description:
    "Explore Bhosale Patekar Group's residential portfolio across Ulwe, Panvel, Kharghar, Kamothe, Chiplun, Guhaghar, Jaat, and Sangola.",
  path: "/residential",
});

export default function ResidentialPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Residential Projects", path: "/residential" },
        ])}
      />
      <PageHero
        title="Residential"
        italicTitle="projects"
        description="Residential developments built for daylight, enduring construction quality, and multi-generational comfort."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Residential" }]}
      />
      <section className="bg-paper py-16 lg:py-24">
        <div className="container-arch">
          <ProjectsExplorer initialCategory="residential" showStatusTabs />
        </div>
      </section>
    </>
  );
}
