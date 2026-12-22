import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  company,
  jvPartners,
  portfolioMetrics,
  timelineMilestones,
} from "@/data/site";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { JsonLd } from "@/components/JsonLd";

export const metadata = buildMetadata({
  title: "Company Legacy",
  description:
    "Explore Bhosale Patekar Group's two-decade journey since 2003, institutional collaborations, JV civil contracting record, and regional growth across Maharashtra.",
  path: "/legacy",
});

export default function LegacyPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Company Legacy", path: "/legacy" },
        ])}
      />

      <PageHero
        title="Building"
        italicTitle="since 2003"
        photo="material-palette"
        description="A documented timeline of real estate delivery, civil contracting execution, institutional partnerships, and social infrastructure."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Company Legacy" },
        ]}
      />

      {/* Metrics */}
      <section className="bg-plum-deep text-inverse py-16 border-b border-rule-dark">
        <div className="container-arch grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:divide-x lg:divide-rule-dark">
          {portfolioMetrics.map((m, idx) => (
            <div key={m.id} className={idx === 0 ? "lg:pr-8" : "lg:px-8"}>
              <p className="eyebrow text-inverse-muted">{m.label}</p>
              <p className="mt-3 text-4xl font-light tabular-nums tracking-tight">
                {m.value}
              </p>
              <p className="mt-1 font-mono text-xs uppercase tracking-[0.12em] text-brand">
                {m.unit}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-paper py-20 lg:py-28 border-b border-rule-light">
        <div className="container-arch">
          <p className="eyebrow text-ink-muted mb-10 flex items-center gap-3">
            <span className="inline-block w-6 h-[1.5px] bg-brand" />
            <span>Chronicle of Growth</span>
          </p>

          <div className="divide-y divide-rule-light border-t border-b border-rule-light">
            {timelineMilestones.map((step, idx) => (
              <div
                key={step.period}
                className="py-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-baseline"
              >
                <div className="md:col-span-3 flex items-baseline gap-4">
                  <span className="font-mono text-xs text-brand">
                    0{idx + 1}
                  </span>
                  <span className="display-serif text-2xl sm:text-3xl text-ink">
                    {step.period}
                  </span>
                </div>
                <div className="md:col-span-4">
                  <h2 className="text-xl font-medium tracking-tight text-ink">
                    {step.title}
                  </h2>
                </div>
                <div className="md:col-span-5">
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Institutional & JV Record */}
      <section className="bg-surface py-20 lg:py-28">
        <div className="container-arch grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <p className="eyebrow text-brand">Partners</p>
            <h2 className="text-3xl font-light tracking-tight">
              Joint Ventures &amp; Civil Contracting
            </h2>
            <p className="text-sm text-ink-muted leading-relaxed">
              Our directors bring over {company.directorsExperienceLabel} years
              of combined experience collaborating with leading construction
              houses and institutional bodies across Maharashtra.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-2">
              {company.collaborations.map((org) => (
                <span
                  key={org}
                  className="pr-4 py-2 font-mono text-xs tracking-[0.14em]"
                >
                  {org}
                </span>
              ))}
            </div>
            <div className="pt-4">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-ink px-6 py-3 text-xs uppercase tracking-[0.12em] hover:bg-brand transition-colors"
              >
                <span>Browse All Projects</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-obsidian text-inverse">
                <tr>
                  <th className="text-left py-4 pr-2 eyebrow font-medium">
                    Partner / Complex
                  </th>
                  <th className="text-left py-4 pr-2 eyebrow font-medium">
                    Projects
                  </th>
                  <th className="text-left py-4 pr-2 eyebrow font-medium">
                    Status &amp; Scope
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-rule-light">
                {[...jvPartners.ongoing, ...jvPartners.completed].map((row) => (
                  <tr key={row.company}>
                    <td className="py-4 pr-2 font-medium text-ink">
                      {row.company}
                    </td>
                    <td className="py-4 pr-2 font-mono text-xs text-ink-muted">
                      {row.projects}
                    </td>
                    <td className="py-4 pr-2 text-xs text-ink-muted">
                      {row.scope}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
