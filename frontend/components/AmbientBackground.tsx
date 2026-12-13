"use client";

import { useEffect, useRef } from "react";

export function AmbientBackground() {
  const background = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hasFinePointer = window.matchMedia("(pointer: fine)").matches;
    const prefersLessMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!background.current || !hasFinePointer || prefersLessMotion) return;

    let frame = 0;
    let hideTimer = 0;
    let x = 0;
    let y = 0;

    function followPointer(event: PointerEvent) {
      if (event.pointerType === "touch") return;

      x = event.clientX;
      y = event.clientY;

      if (!frame) {
        frame = window.requestAnimationFrame(() => {
          const activeLayer = background.current;
          activeLayer?.style.setProperty("--pointer-x", `${x}px`);
          activeLayer?.style.setProperty("--pointer-y", `${y}px`);
          activeLayer?.classList.add("ambient-is-active");
          frame = 0;
        });
      }

      window.clearTimeout(hideTimer);
      hideTimer = window.setTimeout(() => {
        background.current?.classList.remove("ambient-is-active");
      }, 500);
    }

    window.addEventListener("pointermove", followPointer, { passive: true });

    return () => {
      window.removeEventListener("pointermove", followPointer);
      window.cancelAnimationFrame(frame);
      window.clearTimeout(hideTimer);
    };
  }, []);

  return (
    <div className="ambient-background" ref={background} aria-hidden="true">
      <span className="ambient-orb ambient-orb-one" />
      <span className="ambient-orb ambient-orb-two" />
      <span className="ambient-pointer" />
    </div>
  );
}
