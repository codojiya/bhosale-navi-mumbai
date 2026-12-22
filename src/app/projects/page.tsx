import { allRegions } from "@/data/projects";
import { jvPartners } from "@/data/site";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { ProjectsExplorer } from "@/components/ProjectsExplorer";
import { JsonLd } from "@/components/JsonLd";

export const metadata = buildMetadata({
  title: "Projects Portfolio",
  description:
    "Explore Bhosale Patekar Group's complete verified portfolio of ongoing, completed, and upcoming developments across Navi Mumbai, Ratnagiri, Solapur, and Sangli.",
  path: "/projects",
});

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ region?: string }>;
}) {
  const query = await searchParams;
  const region = allRegions.find((r) => r === query.region);
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
        ])}
      />

      <PageHero
        title="Project"
        italicTitle="portfolio"
        description="Browse 33 residential, mixed-use, and institutional developments across ongoing, completed, and upcoming phases."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Projects" }]}
      />

      <section className="bg-paper py-16 lg:py-24 border-b border-rule-light">
        <div className="container-arch">
          <ProjectsExplorer
            key={region}
            region={region}
            initialStatus="all"
            showStatusTabs
          />
        </div>
      </section>

      {/* JV & Civil Contracting Record */}
      <section className="bg-surface py-16 lg:py-24">
        <div className="container-arch">
          <div className="max-w-2xl mb-10">
            <p className="eyebrow text-brand mb-3">
              Civil Contracting &amp; JVs
            </p>
            <h2 className="text-3xl font-light tracking-tight">
              Joint ventures &amp; civil works
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="border-t border-rule-light">
              <div className="text-brand py-5 eyebrow">
                Ongoing JV / Civil Contracting
              </div>
              <table className="w-full text-sm">
                <tbody className="divide-y divide-rule-light">
                  {jvPartners.ongoing.map((row) => (
                    <tr key={row.company}>
                      <td className="py-4 font-medium">{row.company}</td>
                      <td className="py-4 text-right font-mono text-xs text-ink-muted">
                        {row.projects}{" "}
                        {Number(row.projects) === 1 ? "Project" : "Projects"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="border-t border-rule-light">
              <div className="text-brand py-5 eyebrow">
                Completed JV / Civil Contracting
              </div>
              <table className="w-full text-sm">
                <tbody className="divide-y divide-rule-light">
                  {jvPartners.completed.map((row) => (
                    <tr key={row.company}>
                      <td className="py-4 font-medium">{row.company}</td>
                      <td className="py-4 text-right font-mono text-xs text-ink-muted">
                        {row.projects}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
