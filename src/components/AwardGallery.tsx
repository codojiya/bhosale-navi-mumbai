"use client";
import Link from "next/link";
import { GalleryButton } from "./GalleryButton";
import { useRef } from "react";
import Image from "next/image";
import { awards } from "@/data/site";
import { ArrowLeft, ArrowRight, Expand, X, ArrowUpRight } from "lucide-react";
import { useGallery } from "./useGallery";

const exhibits = [awards[1], awards[0], awards[2], awards[3]];
export function AwardGallery({ home = false }: { home?: boolean }) {
  const Title = home ? "h2" : "h1";
  const Label = home ? "h3" : "h2";
  const dialog = useRef<HTMLDialogElement>(null);
  const { index, select, step, gestures } = useGallery(exhibits.length);
  const active = exhibits[index];
  return (
    <>
      <section
        id="awards"
        className={home ? "salon exhibition" : "salon"}
        aria-label="Awards"
        aria-roledescription="carousel"
        onKeyDown={gestures.onKeyDown}
      >
        <Title className="display salon-title">
          Awards &amp; <em>recognition</em>
        </Title>
        <div className="cabinet" {...gestures} onKeyDown={undefined}>
          <GalleryButton
            className="plinth"
            onClick={() => dialog.current?.showModal()}
            aria-label={"Enlarge " + active.title}
          >
            <Image
              src="/images/editorial/alcove.webp"
              alt=""
              fill
              sizes="(max-width:760px) 75vw, 460px"
              loading={home ? "lazy" : "eager"}
              fetchPriority={home ? "auto" : "high"}
            />
            {exhibits.map((a, i) => {
              const slot = (i - index + exhibits.length) % exhibits.length;
              return (
                <span
                  key={a.id}
                  className="object-view"
                  data-slot={slot}
                  data-award={a.id}
                  aria-hidden={slot !== 0}
                >
                  <Image
                    width={437}
                    height={663}
                    src={a.image}
                    alt={a.imageAlt}
                    sizes="(max-width:760px) 58vw, 330px"
                    loading={home || i !== 0 ? "lazy" : "eager"}
                  />
                </span>
              );
            })}
            <Expand size={18} />
          </GalleryButton>
          <GalleryButton
            className="disc"
            aria-label="Previous award"
            onClick={() => step(-1)}
          >
            <ArrowLeft />
          </GalleryButton>
          <GalleryButton
            className="disc"
            aria-label="Next award"
            onClick={() => step(1)}
          >
            <ArrowRight />
          </GalleryButton>
        </div>
        <div className="legend">
          {home && (
            <div
              className="catalogue"
              role="group"
              aria-label="Choose an award"
            >
              {exhibits.map((a, i) => (
                <GalleryButton
                  key={a.id}
                  onPointerEnter={(e) => {
                    if (e.pointerType === "mouse") select(i);
                  }}
                  onFocus={() => select(i)}
                  onClick={() => select(i)}
                  aria-pressed={index === i}
                >
                  <small>0{i + 1}</small>
                  <span>
                    {
                      [
                        "Lokmat Trophy",
                        "Lokmat Citation",
                        "BCN Award",
                        "BLL Tribute",
                      ][i]
                    }
                  </span>
                  <small>{a.year === "Recognition" ? "" : a.year}</small>
                </GalleryButton>
              ))}
            </div>
          )}
          <div className="stops">
            {exhibits.map((a, i) => (
              <GalleryButton
                key={a.id}
                aria-label={a.title}
                aria-pressed={i === index}
                onClick={() => select(i)}
              >
                0{i + 1}
              </GalleryButton>
            ))}
          </div>
          <div aria-live="polite" aria-atomic="true">
            {exhibits.map((item, i) => (
              <article hidden={i !== index} key={item.id}>
                <p className="kicker">
                  {item.presenter}
                  {item.year !== "Recognition" && " · " + item.year}
                </p>
                <Label className="award-title">{item.title}</Label>
                <p>{item.category}</p>
                <p className="recipient">{item.recipient}</p>
                {item.date !== "Verified Recognition" && (
                  <p>
                    {item.venue} · {item.date}
                  </p>
                )}
                <p>{item.description}</p>
              </article>
            ))}
          </div>
          {home && (
            <Link href="/awards" className="line-link">
              Awards archive <ArrowUpRight />
            </Link>
          )}
        </div>
      </section>
      <dialog className="zoom" ref={dialog} aria-label={active.title}>
        <button
          aria-label="Close award"
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        <Image
          width={437}
          height={663}
          src={active.image}
          alt={active.imageAlt}
          loading="lazy"
          unoptimized
        />
      </dialog>
    </>
  );
}
