import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import {
  getProjectBySlug,
  getRelatedProjects,
  projects,
  statusMeta,
} from "@/data/projects";
import { company } from "@/data/site";
import { breadcrumbJsonLd, buildMetadata, projectJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { EnquiryForm } from "@/components/EnquiryForm";

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  return buildMetadata({
    title: `${project.name} — ${project.locationLabel}`,
    description: project.summary,
    path: `/projects/${project.slug}`,
    image: `/images/og/${project.slug}.jpg`,
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const meta = statusMeta[project.status];
  const position = projects.indexOf(project);
  const next = projects[(position + 1) % projects.length];
  const previous = projects[(position + projects.length - 1) % projects.length];
  const related = getRelatedProjects(project, 3);
  const regionInfo = company.regions.find((r) => r.name === project.region);

  return (
    <>
      <JsonLd
        data={[
          projectJsonLd(project),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Projects", path: "/projects" },
            { name: meta.shortLabel, path: `/projects/${project.status}` },
            { name: project.name, path: `/projects/${project.slug}` },
          ]),
        ]}
      />

      <section className="property">
        <div>
          <Link className="kicker" href={"/projects/" + project.status}>
            <ArrowLeft size={16} />
            {meta.shortLabel} projects
          </Link>
          <h1>{project.name}</h1>
          {project.alternateName && (
            <small>Also known as {project.alternateName}</small>
          )}
          <p className="capitalize">
            {project.locationLabel} · {project.category}
          </p>
          <p>{project.summary}</p>
          <a className="line-link" href="#enquire">
            Enquire about this project <ArrowUpRight />
          </a>
        </div>
        <figure>
          <Image
            priority
            width={473}
            height={550}
            alt={project.imageAlt}
            src={project.image}
            sizes="(max-width:700px) 90vw, 473px"
          />
          <figcaption>
            <nav className="folio" aria-label="Browse projects">
              <Link
                href={"/projects/" + previous.slug}
                aria-label={"Previous project, " + previous.name}
              >
                <ArrowLeft size={20} />
              </Link>
              <span>
                Render &nbsp; {String(position + 1).padStart(2, "0")} /{" "}
                {projects.length}
              </span>
              <Link
                href={"/projects/" + next.slug}
                aria-label={"Next project, " + next.name}
              >
                <ArrowLeft size={20} className="rotate-180" />
              </Link>
            </nav>
          </figcaption>
        </figure>
      </section>
      <section className="record" id="enquire">
        <div className="notes">
          <h2>Architecture</h2>
          <p>{project.architecturalNote}</p>
          <h2>{regionInfo?.name}</h2>
          <p>{regionInfo?.description}</p>
          <h2>Project documents</h2>
          <p>{project.inquiryNote}</p>
          <a
            href={company.whatsappHref(
              "Please send details for " +
                project.name +
                " in " +
                project.locationLabel,
            )}
            className="line-link"
          >
            Ask on WhatsApp <ArrowUpRight />
          </a>
        </div>
        <EnquiryForm
          defaultType={
            project.status === "ongoing" ? "brochure-request" : "project"
          }
          projectName={project.name}
          heading="Make an enquiry"
          subtitle="Ask about availability, floor plans or a site visit."
        />
      </section>
      {related.length > 0 && (
        <section className="related">
          <p className="kicker">Related developments</p>
          {related.map((p) => (
            <Link key={p.slug} className="entry" href={"/projects/" + p.slug}>
              <Image width={85} height={99} alt="" src={p.image} />
              <span>
                {p.name}
                <small>{p.locationLabel}</small>
              </span>
              <ArrowUpRight />
            </Link>
          ))}
        </section>
      )}
    </>
  );
}
