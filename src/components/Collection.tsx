"use client";
import { GalleryButton } from "./GalleryButton";
import { useGallery } from "./useGallery";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
export function Collection({ exhibits }: { exhibits: Project[] }) {
  const {
    shown: index,
    select,
    step,
    gestures,
    reveal,
  } = useGallery(exhibits.length);
  const p = exhibits[index];
  return (
    <section
      id="selected-projects"
      className="collection"
      aria-label="Selected projects"
      aria-roledescription="carousel"
      {...gestures}
    >
      <div>
        <p className="kicker">Selected developments</p>
        {exhibits.map((item, i) => (
          <GalleryButton
            key={item.slug}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") select(i);
            }}
            onFocus={() => select(i)}
            onClick={() => select(i)}
            aria-pressed={index === i}
          >
            <small>0{i + 1}</small>
            {item.name}
          </GalleryButton>
        ))}
        <Link href="/projects" className="line-link">
          All projects <ArrowUpRight />
        </Link>
      </div>
      <Link className="plate" href={"/projects/" + p.slug} aria-live="polite">
        <div className="print-stack">
          {exhibits.map((item, i) => (
            <Image
              data-current={index === i}
              aria-hidden={index !== i}
              onLoad={() => reveal(i)}
              key={item.slug}
              src={item.image}
              width={473}
              height={550}
              alt={item.imageAlt}
              sizes="(max-width:700px) 90vw, 440px"
            />
          ))}{" "}
        </div>
        <span>
          <strong>{p.name}</strong>
          {p.locationLabel} · {p.status} <ArrowUpRight />
        </span>
      </Link>
      <div className="collection-controls">
        <GalleryButton
          className="disc"
          aria-label="Previous development"
          onClick={() => step(-1)}
        >
          <ArrowLeft />
        </GalleryButton>
        <span>
          0{index + 1} / 0{exhibits.length}
        </span>
        <GalleryButton
          className="disc"
          aria-label="Next development"
          onClick={() => step(1)}
        >
          <ArrowRight />
        </GalleryButton>
      </div>
    </section>
  );
}
