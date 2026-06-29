"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { computeHeroScale, HERO_CANVAS } from "@/data/hero-layout";
import { HERO_MOTION } from "./motion/hero-motion-config";

type HeroCanvasProps = {
  children: React.ReactNode;
};

export function HeroCanvas({ children }: HeroCanvasProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) {
      return;
    }

    const updateScale = () => {
      setScale(
        computeHeroScale(viewport.clientWidth, window.innerHeight),
      );
    };

    updateScale();

    const resizeObserver = new ResizeObserver(updateScale);
    resizeObserver.observe(viewport);
    window.addEventListener("resize", updateScale);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", updateScale);
    };
  }, []);

  const scaledWidth = HERO_CANVAS.width * scale;
  const scaledHeight = HERO_CANVAS.height * scale;

  return (
    <section className="relative w-full overflow-hidden bg-white text-black">
      <div
        ref={viewportRef}
        className="mx-auto flex w-full justify-center"
        style={{ height: scaledHeight }}
      >
        <div
          className="relative shrink-0"
          style={{
            width: scaledWidth,
            height: scaledHeight,
          }}
        >
          <div
            data-motion={HERO_MOTION.canvas}
            className="absolute left-0 top-0 origin-top-left bg-white"
            style={{
              width: HERO_CANVAS.width,
              height: HERO_CANVAS.height,
              transform: `scale(${scale})`,
            }}
          >
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
