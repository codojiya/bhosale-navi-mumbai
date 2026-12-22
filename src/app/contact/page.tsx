import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { company } from "@/data/site";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { EnquiryForm } from "@/components/EnquiryForm";
import { JsonLd } from "@/components/JsonLd";

export const metadata = buildMetadata({
  title: "Contact Us",
  description:
    "Contact Bhosale Patekar Group's corporate office at V Times Square, CBD Belapur, Navi Mumbai. Phone: +91 70282 44344. Email: info@bhosalepatekargroup.com.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact Us", path: "/contact" },
        ])}
      />

      <PageHero
        title="Get in"
        italicTitle="touch"
        photo="courtyard"
        description="Visit our headquarters in CBD Belapur or send an enquiry for project brochures, site visits, commercial spaces, or civil contracting partnerships."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
      />

      <section className="bg-paper py-16 lg:py-24 border-b border-rule-light">
        <div className="container-arch grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-8">
            <div className=" space-y-6">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-brand shrink-0 mt-0.5" />
                <div>
                  <p className="eyebrow text-ink-muted mb-1">
                    Corporate Office
                  </p>
                  <p className="text-sm text-ink leading-relaxed">
                    {company.address.full}
                  </p>
                </div>
              </div>

              <div className="pt-5 border-t border-rule-light flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-brand shrink-0 mt-0.5" />
                <div>
                  <p className="eyebrow text-ink-muted mb-1">Phone</p>
                  <a
                    href={company.phoneHref}
                    className="text-base font-medium text-ink hover:text-brand transition-colors"
                  >
                    {company.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="pt-5 border-t border-rule-light flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-brand shrink-0 mt-0.5" />
                <div>
                  <p className="eyebrow text-ink-muted mb-1">Email</p>
                  <a
                    href={`mailto:${company.email}`}
                    className="text-sm text-ink hover:text-brand transition-colors break-all"
                  >
                    {company.email}
                  </a>
                </div>
              </div>

              <div className="pt-5 border-t border-rule-light flex items-start gap-3.5">
                <MessageCircle className="w-5 h-5 text-brand shrink-0 mt-0.5" />
                <div>
                  <p className="eyebrow text-ink-muted mb-1">WhatsApp</p>
                  <a
                    href={company.whatsappHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-ink underline underline-offset-4 hover:text-brand transition-colors"
                  >
                    Message Corporate Desk
                  </a>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <p className="eyebrow text-ink-muted">Regional Presence</p>
              <p className="text-sm text-ink-muted leading-relaxed">
                Active across Navi Mumbai (CBD Belapur, Ulwe, Panvel, Kudave,
                Kharghar, Kamothe), Ratnagiri (Chiplun, Guhaghar), Solapur
                (Sangola), and Sangli (Jaat).
              </p>
            </div>
          </div>

          <div id="enquiry" className="lg:col-span-7 scroll-mt-24">
            <EnquiryForm
              defaultType="general"
              heading="Enquiries & site visits"
              subtitle="Share your requirements and our team will respond through your preferred communication channel."
            />
          </div>
        </div>
      </section>

      {/* Verified Google Maps embed from original site */}
      <section className="bg-surface">
        <div className="container-arch py-14">
          <p className="eyebrow text-ink-muted mb-5">
            Location Map · V Times Square, Sector 15, CBD Belapur
          </p>
          <a
            className="line-link mb-6"
            href="https://www.google.com/maps/search/?api=1&query=19.0114764,73.0337174"
          >
            Open in Google Maps ↗
          </a>
          <details>
            <summary>View office map</summary>
            <div className="relative aspect-[16/7] min-h-[340px] w-full border border-rule-light overflow-hidden bg-paper">
              <iframe
                src={company.address.mapEmbedUrl}
                title="Bhosale Patekar Group Corporate Office — V Times Square, CBD Belapur"
                width="100%"
                height="100%"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full border-0 grayscale contrast-[1.06]"
                allowFullScreen
              />
            </div>
          </details>
        </div>
      </section>
    </>
  );
}
