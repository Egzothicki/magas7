"use client";

import { useEffect } from "react";
import { MotionConfig } from "framer-motion";

/** Cursor spotlight for `.spot` cards + framer-motion honours prefers-reduced-motion. */
export function Spotlight({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const el = (e.target as HTMLElement | null)?.closest?.(".spot") as HTMLElement | null;
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, []);
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
