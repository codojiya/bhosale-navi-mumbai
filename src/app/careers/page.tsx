import { company } from "@/data/site";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { CareerForm } from "@/components/CareerForm";
import { JsonLd } from "@/components/JsonLd";

export const metadata = buildMetadata({
  title: "Careers",
  description:
    "Explore career opportunities with Bhosale Patekar Group across site engineering, project management, architecture, and real estate operations in Navi Mumbai and Maharashtra.",
  path: "/careers",
});

export default function CareersPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Careers", path: "/careers" },
        ])}
      />

      <PageHero
        title="Work"
        italicTitle="with us"
        photo="legacy-concrete"
        description="Join our team in Maharashtra. Tell us about your experience and the role you’re looking for."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Careers" }]}
      />

      <section className="bg-paper py-16 lg:py-24">
        <div className="container-arch grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <p className="eyebrow text-brand">Culture &amp; Values</p>
              <h2 className="text-3xl font-light tracking-tight">
                On site and in the office
              </h2>
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                Our teams work across Maharashtra, from the first site survey to
                the handover of a new home.
              </p>
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                As we continue executing 24,11,900 sq. ft. of ongoing and
                upcoming developments toward our goal of 10,000+ homes, we
                welcome applications from thoughtful engineers, architects,
                project managers, sales specialists, and operations leaders.
              </p>
            </div>

            <div className="border-t border-rule-light pt-6 space-y-3 text-sm">
              <p className="eyebrow text-ink-muted">Email your résumé</p>
              <a
                href={`mailto:${company.email}?subject=Career%20Inquiry`}
                className="text-ink hover:text-brand font-medium transition-colors"
              >
                {company.email}
              </a>
              <p className="text-xs text-ink-muted pt-2">
                Headquarters: {company.address.city}, {company.address.state}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <CareerForm />
          </div>
        </div>
      </section>
    </>
  );
}
