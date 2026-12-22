import Link from "next/link";
import { ArrowUpRight, Quote } from "lucide-react";
import { projects } from "@/data/projects";
import { testimonials } from "@/data/site";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { ProjectCard } from "@/components/ProjectCard";
import { EnquiryForm } from "@/components/EnquiryForm";
import { JsonLd } from "@/components/JsonLd";

export const metadata = buildMetadata({
  title: "Commercial & Mixed-Use",
  description:
    "Commercial and mixed-use experience by Bhosale Patekar Group across Navi Mumbai and Maharashtra, including Sai Chaityanya in Ulwe.",
  path: "/commercial",
});

export default function CommercialPage() {
  const mixedUse = projects.filter((p) => p.category === "mixed-use");

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Commercial & Mixed-Use", path: "/commercial" },
        ])}
      />
      <PageHero
        title="Commercial"
        italicTitle="spaces"
        description="Bhosale Patekar Group delivers commercial spaces and mixed-use ground-floor retail frontages designed around long-term urban accessibility."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Commercial" }]}
      />

      <section className="bg-paper py-16 lg:py-24 border-b border-rule-light">
        <div className="container-arch grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <p className="eyebrow text-brand">Mixed-use developments</p>
            <h2 className="text-3xl font-light tracking-tight">
              Homes above shops
            </h2>
            <p className="text-sm text-ink-muted leading-relaxed">
              Our development history spans residential and commercial complexes
              across Navi Mumbai, Ratnagiri, Solapur, and Sangli—complemented by
              institutional construction including Laxmidevi School &amp;
              College, Aparant Hospital, and a garments factory.
            </p>
            {mixedUse.map((project, idx) => (
              <ProjectCard key={project.slug} project={project} index={idx} />
            ))}
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.12em] border-b border-ink/30 pb-1 hover:border-brand hover:text-brand"
            >
              <span>View Full Portfolio</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="lg:col-span-7 space-y-10">
            <div className="border border-rule-light bg-surface p-8 space-y-5">
              <div className="flex items-center gap-3">
                <Quote className="w-5 h-5 text-brand" />
                <span className="eyebrow text-ink-muted">
                  Verified Commercial Client Feedback
                </span>
              </div>
              <blockquote className="display-serif italic text-2xl leading-relaxed text-ink">
                &ldquo;{testimonials[0].quote}&rdquo;
              </blockquote>
              <p className="text-sm font-medium text-ink">
                {testimonials[0].author}{" "}
                <span className="font-normal text-ink-muted">
                  — {testimonials[0].role}
                </span>
              </p>
            </div>

            <EnquiryForm
              defaultType="commercial"
              heading="Commercial Space Enquiry"
              subtitle="Speak with our team about current retail or commercial opportunities across Navi Mumbai."
            />
          </div>
        </div>
      </section>
    </>
  );
}
