"use client";
import Image from "next/image";
import { GalleryButton } from "./GalleryButton";
import { useGallery } from "./useGallery";

const studies = [
  {
    name: "Light",
    file: "legacy-concrete",
    alt: "Sunlight crossing a concrete arcade",
    copy: "Deep openings let daylight reach a room while keeping the afternoon sun off its walls.",
  },
  {
    name: "Material",
    file: "material-palette",
    alt: "A study of stone, wood, glass and woven fabric",
    copy: "The coolness of stone underfoot and the grain of a timber door are details people encounter every day.",
  },
  {
    name: "Space",
    file: "hero-interiors",
    alt: "Living room opening to a planted courtyard",
    copy: "A shaded threshold gives a family room privacy while keeping the garden in view.",
  },
];
export function Principles() {
  const { shown, select, reveal, gestures } = useGallery(studies.length);
  return (
    <>
      <div className="arcade studies" {...gestures}>
        {studies.map((study, i) => (
          <div
            className="leaf"
            key={study.file}
            data-current={shown === i}
            aria-hidden={shown !== i}
          >
            <Image
              src={"/images/editorial/" + study.file + ".webp"}
              fill
              sizes="(max-width:760px) 83vw, 40vw"
              onLoad={() => reveal(i)}
              alt={"Concept study — " + study.alt}
            />
          </div>
        ))}
      </div>
      <div className="words">
        <p className="kicker">Design philosophy</p>
        <div
          className="study-words"
          role="group"
          aria-label="Design studies"
          onKeyDown={gestures.onKeyDown}
        >
          {studies.map((s, i) => (
            <GalleryButton
              key={s.name}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") select(i);
              }}
              onFocus={() => select(i)}
              onClick={() => select(i)}
              aria-pressed={i === shown}
            >
              {s.name}
            </GalleryButton>
          ))}
        </div>
        <div aria-live="polite" className="study-caption">
          <p key={shown}>{studies[shown].copy}</p>
        </div>
      </div>
    </>
  );
}
