import { company } from "@/data/site";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { JsonLd } from "@/components/JsonLd";

export const metadata = buildMetadata({
  title: "Terms & Conditions",
  description: `Terms governing use of the ${company.name} corporate website and informational disclosures.`,
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Terms & Conditions", path: "/terms-and-conditions" },
        ])}
      />
      <PageHero
        title="Terms &"
        italicTitle="conditions"
        description="Effective date: 22 December 2026"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Terms & Conditions" },
        ]}
      />
      <section className="bg-paper py-16 lg:py-24">
        <div className="container-arch max-w-3xl space-y-8 text-sm sm:text-base text-ink-muted leading-relaxed">
          <div className="space-y-3">
            <h2 className="text-xl font-medium text-ink">
              1. Informational Purpose
            </h2>
            <p>
              This website is operated by {company.name} to present verified
              corporate information and project portfolios. Content does not
              constitute an offer, solicitation, or contract for sale of any
              real estate unit.
            </p>
          </div>
          <div className="space-y-3">
            <h2 className="text-xl font-medium text-ink">
              2. Visual Representations
            </h2>
            <p>
              Architectural renders displayed on individual project pages
              originate from verified client archives. Select brand and hero
              visuals marked as &ldquo;conceptual imagery&rdquo; are editorial
              illustrations of materiality and atmosphere and do not represent
              specific completed or ongoing client buildings.
            </p>
          </div>
          <div className="space-y-3">
            <h2 className="text-xl font-medium text-ink">
              3. Regulatory Verification
            </h2>
            <p>
              Prospective buyers are encouraged to request verified phase-wise
              specifications, floor plans, pricing, and applicable MahaRERA
              registration details directly from our corporate office before
              making any purchase decision.
            </p>
          </div>
          <div className="space-y-3">
            <h2 className="text-xl font-medium text-ink">
              4. Intellectual Property
            </h2>
            <p>
              All trademarks, logos, editorial photography, project renders, and
              written content remain the property of {company.name} or their
              respective licensors and may not be reproduced without written
              permission.
            </p>
          </div>
          <div className="space-y-3">
            <h2 className="text-xl font-medium text-ink">5. Jurisdiction</h2>
            <p>
              These terms are governed by the laws of India, with corporate
              operations headquartered in Navi Mumbai, Maharashtra.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
