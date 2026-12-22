"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
export function MotionProvider({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  useEffect(() => {
    let stale = false;
    let cleanup = () => {};
    if (
      document.querySelector("[data-depth]") &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
        ([{ gsap }, { ScrollTrigger }]) => {
          if (stale) return;
          gsap.registerPlugin(ScrollTrigger);
          const mm = gsap.matchMedia();
          mm.add("(prefers-reduced-motion: no-preference)", () => {
            document.querySelectorAll("[data-depth]").forEach((frame) => {
              const wide = frame.classList.contains("panorama");
              if (wide) {
                gsap.fromTo(
                  frame,
                  { clipPath: "ellipse(53% 66% at 50% 50%)" },
                  {
                    clipPath: "ellipse(85% 100% at 50% 50%)",
                    ease: "none",
                    scrollTrigger: {
                      trigger: frame,
                      start: "top 94%",
                      end: "center center",
                      scrub: 0.45,
                    },
                  },
                );
              }
              gsap.fromTo(
                frame.querySelector("img"),
                { yPercent: wide ? -3 : -5, scale: wide ? 1.18 : 1.12 },
                {
                  yPercent: wide ? 3 : 5,
                  scale: wide ? 1.07 : 1.12,
                  ease: "none",
                  scrollTrigger: {
                    trigger: frame,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 0.6,
                  },
                },
              );
            });
          });
          cleanup = () => mm.revert();
        },
      );
    }
    return () => {
      stale = true;
      cleanup();
    };
  }, [path]);
  return children;
}
