"use client";

import { useRef, type ComponentPropsWithoutRef } from "react";

// Some mobile browsers discard the synthetic click after a fast horizontal swipe.
// Activate only a stationary, single-finger release. Native keyboard and mouse
// clicks still flow through the button, and drags bubble up to the carousel.
export function GalleryButton({
  children,
  ...props
}: ComponentPropsWithoutRef<"button">) {
  const start = useRef<{ x: number; y: number } | null>(null);
  return (
    <button
      {...props}
      type="button"
      onTouchStart={(e) => {
        start.current =
          e.touches.length === 1
            ? { x: e.touches[0].clientX, y: e.touches[0].clientY }
            : null;
      }}
      onTouchCancel={() => {
        start.current = null;
      }}
      onTouchEnd={(e) => {
        const first = start.current;
        start.current = null;
        const point = e.changedTouches[0];
        if (!first || !point || !e.cancelable) return;
        if (Math.hypot(point.clientX - first.x, point.clientY - first.y) < 10) {
          e.preventDefault();
          e.currentTarget.click();
        }
      }}
    >
      {children}
    </button>
  );
}
