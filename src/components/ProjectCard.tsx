import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";
import { ArrowUpRight } from "lucide-react";
export function ProjectCard({
  project: p,
}: {
  project: Project;
  index?: number;
}) {
  return (
    <Link className="plate" href={"/projects/" + p.slug}>
      <Image
        src={p.image}
        width={473}
        height={550}
        alt={p.imageAlt}
        sizes="(max-width:700px) 90vw, 440px"
      />
      <span>
        {p.name} · {p.locationLabel}
        <ArrowUpRight />
      </span>
    </Link>
  );
}
