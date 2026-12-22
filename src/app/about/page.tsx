import { Values } from "@/components/Values";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { csrInitiatives, leaders, portfolioMetrics } from "@/data/site";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { JsonLd } from "@/components/JsonLd";

export const metadata = buildMetadata({
  title: "About Us",
  description:
    "Founded in 2003 in Navi Mumbai, Bhosale Patekar Group builds residential, commercial, educational, and healthcare landmarks across Maharashtra.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
        ])}
      />

      <PageHero
        title="About"
        italicTitle="the group"
        photo="hero-architecture"
        description="Founded in 2003 by Shri Babasaheb Mahadev Bhosale and Shri Prashant Prabhakar Patekar with a commitment to enduring engineering and trust."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      {/* Story */}
      <section className="bg-paper py-20 lg:py-28 border-b border-rule-light">
        <div className="container-arch grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-6 space-y-6">
            <p className="eyebrow text-brand">Since 2003</p>
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight leading-tight">
              A Story of Success for Two Decades
            </h2>
            <div className="space-y-4 text-sm sm:text-base text-ink-muted leading-relaxed">
              <p>
                Shri Babasaheb Mahadev Bhosale and Shri Prashant Prabhakar
                Patekar, with their vision and integrity, founded the Bhosale
                Patekar Group in 2003. For over 22 years, the group has enriched
                the lives of satisfied customers by helping them realize their
                dreams of owning a home or commercial property.
              </p>
              <p>
                They have meticulously planned and developed sought-after
                residential and commercial complexes in Navi Mumbai, Solapur,
                Sangli, and Ratnagiri.
              </p>
              <p>
                With over 25 years of combined experience, the group&apos;s
                directors have successfully collaborated with leading Indian
                construction companies, professionals, and government
                organizations like{" "}
                <strong className="text-ink font-medium">
                  AWHO, BARC, AFNHB, and CIDCO
                </strong>
                . Their expertise drives their ambitious goal of constructing
                more than{" "}
                <strong className="text-ink font-medium">10,000 homes</strong>{" "}
                in the next five years.
              </p>
              <p>
                Quality and trust are the cornerstones of Bhosale Patekar
                Group&apos;s success. Their portfolio extends beyond housing to
                include hospitals, schools, and a garments factory, reinforcing
                an exceptional reputation across sectors.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="cloister relative aspect-[4/3] w-full overflow-hidden border border-rule-light bg-surface">
              <Image
                src="/images/editorial/legacy-concrete.webp"
                alt="Conceptual architectural colonnade study"
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
            </div>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
              Architectural study · Conceptual brand imagery
            </p>

            <div className="grid grid-cols-2 gap-px ">
              {portfolioMetrics.map((m) => (
                <div key={m.id} className="bg-paper py-5">
                  <p className="eyebrow text-ink-muted">{m.label}</p>
                  <p className="mt-2 text-2xl sm:text-3xl font-light tracking-tight tabular-nums">
                    {m.value}
                  </p>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.1em] text-brand">
                    {m.unit}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Values />

      {/* Directors Preview */}
      <section className="bg-paper py-20 lg:py-28 border-b border-rule-light">
        <div className="container-arch">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <p className="eyebrow text-ink-muted mb-3">Leadership</p>
              <h2 className="text-3xl sm:text-4xl font-light tracking-tight">
                Our Founding Directors
              </h2>
            </div>
            <Link
              href="/leadership"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.12em] font-mono border-b border-ink/30 pb-1 hover:border-brand hover:text-brand"
            >
              <span>Full Profiles</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {leaders.map((leader) => (
              <Link
                key={leader.slug}
                href="/leadership"
                className="group grid grid-cols-1 sm:grid-cols-5 overflow-hidden hover:border-ink/40 transition-colors"
              >
                <div className="relative sm:col-span-2 aspect-[627/600] sm:aspect-auto min-h-[260px] bg-[#555559]">
                  <Image
                    src={leader.image}
                    alt={leader.name}
                    fill
                    sizes="(max-width: 640px) 100vw, 280px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="sm:col-span-3 p-6 lg:p-8 flex flex-col justify-between gap-4">
                  <div>
                    <p className="eyebrow text-brand">{leader.role}</p>
                    <h3 className="mt-2 text-xl font-medium tracking-tight">
                      {leader.name}
                    </h3>
                    <p className="mt-3 text-sm text-ink-muted leading-relaxed">
                      {leader.summary}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.1em] text-ink group-hover:text-brand">
                    Read Biography <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CSR */}
      <section className="bg-surface py-20 lg:py-28">
        <div className="container-arch space-y-12">
          <div className="max-w-3xl">
            <p className="eyebrow text-brand mb-3">
              Corporate Social Responsibility
            </p>
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight">
              {csrInitiatives.headline}
            </h2>
            <p className="mt-4 text-sm sm:text-base text-ink-muted leading-relaxed">
              {csrInitiatives.intro}
            </p>
          </div>

          <div className="relative aspect-[1477/454] w-full overflow-hidden border border-rule-light">
            <Image
              src={csrInitiatives.image}
              alt={csrInitiatives.imageAlt}
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
            {csrInitiatives.initiatives.map((item, idx) => (
              <div key={item.title} className="border-t border-rule-light pt-6">
                <span className="font-mono text-xs text-brand">0{idx + 1}</span>
                <h3 className="mt-2 text-lg font-medium">{item.title}</h3>
                <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
