"use client";
import Image from "next/image";
import { company } from "@/data/site";
import { GalleryButton } from "./GalleryButton";
import { useGallery } from "./useGallery";

const values = [
  { name: "Vision", text: company.vision, image: "courtyard" },
  { name: "Mission", text: company.mission, image: "hero-architecture" },
];
export function Values() {
  const { shown, gestures, select, reveal } = useGallery(values.length);
  return (
    <section className="intentions" aria-label="Our values" {...gestures}>
      {values.map((v, i) => (
        <Image
          key={v.name}
          fill
          alt=""
          sizes="100vw"
          data-current={shown === i}
          src={"/images/editorial/" + v.image + ".webp"}
          onLoad={() => reveal(i)}
        />
      ))}
      <div className="intent-copy">
        <h2 className="kicker">Our values</h2>
        <div className="value-words">
          {values.map((v, i) => (
            <GalleryButton
              key={v.name}
              aria-pressed={i === shown}
              onFocus={() => select(i)}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") select(i);
              }}
              onClick={() => select(i)}
            >
              {v.name}
            </GalleryButton>
          ))}
        </div>
        <div aria-live="polite">
          {values.map((v, i) => (
            <p key={v.name} hidden={shown !== i}>
              {v.text}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
