"use client";

import { useEffect, useRef, type ReactNode } from "react";

const offsets = [18, -10, 18];

export function PhonePreviews({ children }: { children: ReactNode }) {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const previews = container.current?.querySelectorAll<HTMLElement>(".phone");
    if (!previews) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame: number | undefined;

    function update() {
      frame = undefined;
      const animate = !reducedMotion.matches && window.innerWidth > 900;
      previews?.forEach((preview, index) => {
        if (!animate) {
          preview.style.removeProperty("--par");
          return;
        }
        const { top, height } = preview.getBoundingClientRect();
        const position =
          (top + height / 2 - window.innerHeight / 2) / window.innerHeight;
        preview.style.setProperty(
          "--par",
          (position * offsets[index]).toFixed(1) + "px",
        );
      });
    }

    function scheduleUpdate() {
      if (frame === undefined) frame = window.requestAnimationFrame(update);
    }

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    reducedMotion.addEventListener("change", scheduleUpdate);
    update();

    return () => {
      if (frame !== undefined) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      reducedMotion.removeEventListener("change", scheduleUpdate);
    };
  }, []);

  return (
    <div className="phones" ref={container}>
      {children}
    </div>
  );
}
