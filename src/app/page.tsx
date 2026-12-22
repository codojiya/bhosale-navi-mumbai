import { Principles } from "@/components/Principles";
import { AwardGallery } from "@/components/AwardGallery";
import { RegionStudy } from "@/components/RegionStudy";
import { projects } from "@/data/projects";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import {
  company,
  portfolioMetrics,
  buyerFaqs,
  testimonials,
} from "@/data/site";
import {
  ongoingProjects,
  completedProjects,
  upcomingProjects,
} from "@/data/projects";
import { buildMetadata, faqJsonLd } from "@/lib/seo";
import { HeroShowcase } from "@/components/HeroShowcase";
import { EnquiryForm } from "@/components/EnquiryForm";
import { JsonLd } from "@/components/JsonLd";
import { Collection } from "@/components/Collection";

export const metadata = buildMetadata({
  title: "Real Estate Developer in Navi Mumbai & Maharashtra",
  description: company.summary,
  path: "/",
});
export default function Home() {
  return (
    <>
      <JsonLd data={faqJsonLd()} />
      <HeroShowcase />
      <section id="group" className="spread">
        <p className="kicker">Bhosale Patekar Group</p>
        <h2 className="display">
          From Navi Mumbai
          <br /> to the <em>Konkan coast.</em>
        </h2>
        <Principles />
        <div className="founding">
          <p>
            Shri Babasaheb Mahadev Bhosale and Shri Prashant Prabhakar Patekar
            founded the group in 2003. Today our work spans homes, shops,
            schools and healthcare facilities across Maharashtra.
          </p>
          <Link className="line-link" href="/about">
            About the group <ArrowUpRight />
          </Link>
        </div>
      </section>
      <Collection
        exhibits={[
          ongoingProjects[0],
          ongoingProjects[2],
          completedProjects[0],
          upcomingProjects[0],
        ]}
      />
      <section className="record">
        <div>
          <p className="kicker">Since 2003</p>
          <h2 className="display">
            Our <em>legacy</em>
          </h2>
          <Link className="line-link" href="/legacy">
            View timeline <ArrowUpRight />
          </Link>
        </div>
        <dl>
          {portfolioMetrics.map((m) => (
            <div key={m.id}>
              <dt>
                {m.label}
                <br />
                <small>{m.unit}</small>
              </dt>
              <dd>{m.value}</dd>
            </div>
          ))}
        </dl>
      </section>
      <div className="panorama" data-depth>
        <Image
          src="/images/editorial/courtyard.webp"
          alt="Conceptual interior study with a shaded garden"
          fill
          sizes="100vw"
        />
      </div>
      <RegionStudy
        counts={company.regions.map(
          (r) => projects.filter((p) => p.region === r.name).length,
        )}
      />
      <AwardGallery home />
      <section className="honour">
        <p className="kicker">Client perspective</p>
        <blockquote>
          “{testimonials[0].quote.split(". ").slice(0, 2).join(". ")}.”
        </blockquote>
        <p>
          {testimonials[0].author} · {testimonials[0].role}
        </p>
      </section>
      <section className="record questions" id="contact">
        <div>
          <h2 className="display">Questions</h2>
          {buyerFaqs.map((f) => (
            <details key={f.question}>
              <summary>
                {f.question}
                <Plus />
              </summary>
              <p>{f.answer}</p>
            </details>
          ))}
        </div>
        <EnquiryForm defaultType="general" heading="Make an enquiry" />
      </section>
    </>
  );
}
