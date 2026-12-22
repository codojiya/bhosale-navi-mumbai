import { company } from "@/data/site";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { JsonLd } from "@/components/JsonLd";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description: `Privacy policy describing how ${company.name} handles personal information submitted through this website.`,
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy-policy" },
        ])}
      />
      <PageHero
        title="Privacy"
        italicTitle="policy"
        description="Effective date: 22 December 2026"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy" },
        ]}
      />
      <section className="bg-paper py-16 lg:py-24">
        <div className="container-arch max-w-3xl space-y-8 text-sm sm:text-base text-ink-muted leading-relaxed">
          <div className="space-y-3">
            <h2 className="text-xl font-medium text-ink">
              1. Information We Collect
            </h2>
            <p>
              When you submit an enquiry, site-visit request, brochure request,
              or career application on this website, {company.name} may collect
              contact details such as your name, email address, phone number,
              project preference, and optional message or resume PDF. Technical
              attribution parameters (page URL, referrer, and UTM campaign tags)
              may accompany form submissions to help us understand how visitors
              discovered our developments.
            </p>
          </div>
          <div className="space-y-3">
            <h2 className="text-xl font-medium text-ink">
              2. Use of Information
            </h2>
            <p>
              Information is used solely to respond to your enquiry, coordinate
              site visits, share requested project documentation, evaluate
              recruitment applications, and maintain accurate corporate
              communication records. We do not sell personal data to third
              parties.
            </p>
          </div>
          <div className="space-y-3">
            <h2 className="text-xl font-medium text-ink">
              3. Consent &amp; Communication
            </h2>
            <p>
              By checking the authorization box on an enquiry or career form,
              you consent to being contacted by {company.name} and its
              authorized representatives via call, SMS, email, or WhatsApp
              regarding your request. You may withdraw consent at any time by
              emailing{" "}
              <a
                href={`mailto:${company.email}`}
                className="text-ink underline underline-offset-4 hover:text-brand"
              >
                {company.email}
              </a>
              .
            </p>
          </div>
          <div className="space-y-3">
            <h2 className="text-xl font-medium text-ink">
              4. Data Security &amp; Retention
            </h2>
            <p>
              We apply reasonable technical and organizational safeguards to
              protect submitted information against unauthorized access, and
              retain records only as long as necessary to fulfil the stated
              purpose or satisfy applicable Indian legal requirements.
            </p>
          </div>
          <div className="space-y-3">
            <h2 className="text-xl font-medium text-ink">5. Contact</h2>
            <p>
              For privacy-related questions, please write to{" "}
              <a
                href={`mailto:${company.email}`}
                className="text-ink underline underline-offset-4 hover:text-brand"
              >
                {company.email}
              </a>{" "}
              or visit our corporate office at {company.address.full}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
