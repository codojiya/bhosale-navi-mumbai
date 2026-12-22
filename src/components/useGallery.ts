"use client";
import {
  useRef,
  useState,
  type TouchEvent,
  type KeyboardEvent,
  type MouseEvent,
} from "react";

export function useGallery(count: number) {
  const [requested, request] = useState(0);
  const [shown, setShown] = useState(0);
  const ready = useRef(new Set([0]));
  function reveal(i: number) {
    ready.current.add(i);
    if (requested === i) setShown(i);
  }
  const origin = useRef<{ x: number; y: number } | null>(null);
  const moved = useRef(false);
  function select(i: number) {
    request(i);
    if (ready.current.has(i)) setShown(i);
  }
  const step = (delta: number) => select((requested + delta + count) % count);
  const gestures = {
    onTouchStart(e: TouchEvent) {
      moved.current = false;
      origin.current =
        e.touches.length === 1
          ? { x: e.touches[0].clientX, y: e.touches[0].clientY }
          : null;
    },
    onTouchEnd(e: TouchEvent) {
      const start = origin.current;
      origin.current = null;
      if (!start || !e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - start.x;
      const dy = e.changedTouches[0].clientY - start.y;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.6) {
        moved.current = true;
        step(dx < 0 ? 1 : -1);
      }
    },
    onTouchCancel() {
      origin.current = null;
    },
    onClickCapture(e: MouseEvent) {
      if (moved.current && e.detail) {
        e.preventDefault();
        e.stopPropagation();
      }
      moved.current = false;
    },
    onPointerDown() {
      moved.current = false;
    },
    onKeyDown(e: KeyboardEvent) {
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        step(e.key === "ArrowLeft" ? -1 : 1);
      }
    },
  };
  return { index: requested, select, step, gestures, shown, reveal };
}
