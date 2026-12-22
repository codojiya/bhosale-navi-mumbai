"use client";
import { GalleryButton } from "./GalleryButton";
import { useGallery } from "./useGallery";
import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { useEffect, useEffectEvent, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Pause,
  Play,
} from "lucide-react";

const slides = [
  [
    "terrace",
    "Innovating Today,",
    "Inspiring Tomorrow.",
    "Sunlit stone terraces and trees against blue sky",
  ],
  [
    "courtyard",
    "Innovating Lifestyles,",
    "Inspiring Happiness.",
    "Daylight in a garden pavilion",
  ],
  [
    "hero-architecture",
    "Innovating Engineering,",
    "Inspiring Excellence.",
    "Bronze and stone facade at dusk",
  ],
];
export function HeroShowcase() {
  const {
    shown: index,
    index: requested,
    step,
    gestures,
    reveal,
  } = useGallery(slides.length);
  const hero = useRef<HTMLElement>(null);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setPlaying(!motion.matches);
    syncMotion();
    motion.addEventListener("change", syncMotion);
    let inView = false;
    const syncVisibility = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.intersectionRatio >= 0.5;
        syncVisibility();
      },
      { threshold: 0.5 },
    );
    observer.observe(hero.current!);
    document.addEventListener("visibilitychange", syncVisibility);
    return () => {
      motion.removeEventListener("change", syncMotion);
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncVisibility);
    };
  }, []);
  const advance = useEffectEvent(() => {
    if (!document.querySelector(".directory[open]")) step(1);
  });
  useEffect(() => {
    if (!playing || !visible || held) return;
    const timer = window.setInterval(() => advance(), 6500);
    return () => window.clearInterval(timer);
  }, [playing, visible, held, requested, index]);
  const [, title, italic, alt] = slides[index];
  return (
    <section
      {...gestures}
      ref={hero}
      onPointerDown={(e) => {
        gestures.onPointerDown();
        (e.target as Element).setPointerCapture(e.pointerId);
        setHeld(true);
      }}
      onLostPointerCapture={() => setHeld(false)}
      onFocus={(e) => {
        if (e.target.matches(":focus-visible:not(.playback)"))
          setPlaying(false);
      }}
      className={"opening scene" + index}
      aria-label="Architectural studies"
      aria-roledescription="carousel"
    >
      {slides.map(([file], i) => (
        <picture className="scene-frame" key={file} data-current={i === index}>
          {i === 0 && (
            <source
              media="(max-aspect-ratio: 4/5)"
              srcSet={
                getImageProps({
                  src: "/images/editorial/terrace-portrait.webp",
                  width: 640,
                  height: 1213,
                  alt: "",
                }).props.srcSet
              }
            />
          )}
          <Image
            className="sky"
            src={"/images/editorial/" + file + ".webp"}
            alt={i === index ? "Concept study — " + alt : ""}
            fill
            sizes={i ? "(max-width:760px) 1050px, 100vw" : "100vw"}
            loading={i === index ? "eager" : "lazy"}
            fetchPriority={i === index ? "high" : "low"}
            onLoad={(event) => {
              event.currentTarget.parentElement?.setAttribute("data-ready", "");
              reveal(i);
            }}
          />
        </picture>
      ))}
      <div className="headline">
        <p className="kicker">Navi Mumbai &nbsp; / &nbsp; Est. 2003</p>
        <h1 key={index} aria-live={playing ? "off" : "polite"}>
          {title}
          <br />
          <em>{italic}</em>
        </h1>
        <Link className="line-link" href="/projects">
          Explore projects <ArrowUpRight />
        </Link>
      </div>
      <div className="rail">
        <span>0{index + 1}</span>
        <div className="track">
          <i style={{ transform: "translateX(" + index * 100 + "%)" }} />
        </div>
        <span>03</span>
        <a href="#group" aria-label="Scroll to group introduction">
          <ArrowDown strokeWidth={1.4} />
        </a>
        <small>Concept imagery</small>
        <GalleryButton
          className="playback"
          aria-label={playing ? "Pause slideshow" : "Play slideshow"}
          onClick={() => setPlaying(!playing)}
        >
          {playing ? <Pause size={16} /> : <Play size={16} />}
        </GalleryButton>
        <GalleryButton aria-label="Previous slide" onClick={() => step(-1)}>
          <ArrowLeft />
        </GalleryButton>
        <GalleryButton aria-label="Next slide" onClick={() => step(1)}>
          <ArrowRight />
        </GalleryButton>
      </div>
    </section>
  );
}
