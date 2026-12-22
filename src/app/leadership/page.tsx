import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { leaders } from "@/data/site";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { JsonLd } from "@/components/JsonLd";

export const metadata = buildMetadata({
  title: "Leadership & Founders",
  description:
    "Meet Shri Babasaheb Mahadev Bhosale and Shri Prashant Prabhakar Patekar, the founding directors guiding Bhosale Patekar Group since 2003.",
  path: "/leadership",
});

export default function LeadershipPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
          { name: "Leadership & Founders", path: "/leadership" },
        ])}
      />

      <PageHero
        title="Our"
        italicTitle="founders"
        description="Over 25 years of combined leadership across real estate development, civil engineering, and institutional partnerships."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About", href: "/about" },
          { label: "Leadership" },
        ]}
      />

      <section className="bg-paper py-20 lg:py-28">
        <div className="container-arch space-y-24">
          {leaders.map((leader, idx) => (
            <article
              key={leader.slug}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start pb-20 border-b border-rule-light last:border-b-0 last:pb-0"
            >
              <div
                className={`lg:col-span-5 ${idx % 2 === 1 ? "lg:order-2" : ""}`}
              >
                <div className="portrait relative aspect-[627/600] w-full max-w-md overflow-hidden border border-rule-light bg-[#555559]">
                  <Image
                    src={leader.image}
                    alt={`${leader.name}, ${leader.role} at Bhosale Patekar Group`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 440px"
                    className="object-cover object-top"
                  />
                </div>
                
              </div>

              <div
                className={`lg:col-span-7 space-y-6 ${
                  idx % 2 === 1 ? "lg:order-1" : ""
                }`}
              >
                <p className="eyebrow text-brand">{leader.role}</p>
                <h2 className="text-[clamp(1.9rem,3.6vw,3rem)] font-light tracking-tight leading-tight">
                  {leader.name}
                </h2>
                <div className="space-y-4 text-sm sm:text-base text-ink-muted leading-relaxed max-w-2xl">
                  {leader.bio.map((para) => (
                    <p key={para.slice(0, 30)}>{para}</p>
                  ))}
                </div>
                <div className="pt-4">
                  <Link
                    href="/contact#enquiry"
                    className="inline-flex items-center gap-2 border border-ink px-6 py-3 text-xs uppercase tracking-[0.12em] hover:bg-obsidian hover:text-inverse transition-colors"
                  >
                    <span>Connect With Corporate Office</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
