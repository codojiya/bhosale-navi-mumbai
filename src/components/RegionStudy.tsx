"use client";
import { GalleryButton } from "./GalleryButton";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { company } from "@/data/site";
import { useGallery } from "./useGallery";

// Composition anchors within the conceptual model, never geographic coordinates.
const points = [
  [30, 27],
  [79, 34],
  [29, 75],
  [79, 72],
];
export function RegionStudy({ counts }: { counts: number[] }) {
  const { index, select, gestures } = useGallery(company.regions.length);
  const region = company.regions[index];
  const [x, y] = points[index];
  return (
    <section className="regional" aria-label="Developments by region">
      <header>
        <p className="kicker">Our presence</p>
        <h2 className="display">
          Across <em>Maharashtra</em>
        </h2>
      </header>
      <figure {...gestures}>
        <div className="model">
          <div
            className="model-plane"
            style={{
              transform:
                "translate(" +
                (50 - x) * 0.14 +
                "%," +
                (50 - y) * 0.14 +
                "%) scale(1.14)",
            }}
          >
            <Image
              src="/images/editorial/maquette.webp"
              alt="Conceptual scale model of four groups of buildings"
              fill
              sizes="(max-width:760px) 115vw, 72vw"
            />
            {company.regions.map((r, i) => (
              <GalleryButton
                key={r.name}
                style={{ left: points[i][0] + "%", top: points[i][1] + "%" }}
                onClick={() => select(i)}
                aria-label={r.name + ", " + counts[i] + " listed projects"}
                aria-pressed={i === index}
              >
                0{i + 1}
              </GalleryButton>
            ))}
          </div>
        </div>
        <figcaption>Conceptual model · Locations are illustrative</figcaption>
      </figure>
      <div className="region-info">
        <div className="region-list">
          {company.regions.map((r, i) => (
            <GalleryButton
              key={r.name}
              aria-pressed={i === index}
              onClick={() => select(i)}
            >
              <small>0{i + 1}</small>
              {r.name}
            </GalleryButton>
          ))}
        </div>
        <div aria-live="polite">
          <p>{region.description}</p>
          <Link
            href={"/projects?region=" + encodeURIComponent(region.name)}
            className="line-link"
          >
            View {counts[index]} {counts[index] === 1 ? "project" : "projects"}{" "}
            <ArrowUpRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
