"use client";

import { useRef } from "react";
import { useSearchParams } from "next/navigation";
import { HERO_CANVAS, isHeroDebugEnabled } from "@/data/hero-layout";
import { HERO_MOTION } from "./motion/hero-motion-config";
import { HeroMotion } from "./motion/HeroMotion";
import { HeroBackground } from "./HeroBackground";
import { HeroCanvas } from "./HeroCanvas";
import { HeroCards } from "./HeroCards";
import { HeroCardSlots } from "./HeroCardSlots";
import { HeroCopy } from "./HeroCopy";
import { HeroDebugOverlay } from "./HeroDebugOverlay";
import { HeroHeader } from "./HeroHeader";
import { HeroPhone } from "./HeroPhone";

const HERO_PRELOAD_CSS = `
@media (prefers-reduced-motion: no-preference) {
  [data-hero-motion-state="preload"] [data-motion="hero-glow"] {
    opacity: 0.68;
    transform: scale(0.985);
    transform-origin: 50% 60%;
  }

  [data-hero-motion-state="preload"] [data-motion="hero-phone-stage"] {
    opacity: 0;
    visibility: hidden;
    transform: translateY(28px) rotate(-1.05deg) scale(0.985);
    transform-origin: 50% 72%;
  }

  [data-hero-motion-state="preload"] [data-motion="hero-title"] {
    opacity: 0;
    visibility: hidden;
    transform: translateY(18px);
  }

  [data-hero-motion-state="preload"] [data-motion="hero-subtitle"] {
    opacity: 0;
    visibility: hidden;
    transform: translateY(12px);
  }

  [data-hero-motion-state="preload"] [data-motion^="hero-card-"] {
    opacity: 0.22;
    scale: 0.988;
    transform-origin: 50% 50%;
  }
}
`;

export function HeroSection() {
  const searchParams = useSearchParams();
  const rootRef = useRef<HTMLDivElement>(null);
  const debug = isHeroDebugEnabled(searchParams);

  return (
    <HeroCanvas>
      <style>{HERO_PRELOAD_CSS}</style>
      <div
        ref={rootRef}
        data-hero-motion-state="preload"
        data-motion={HERO_MOTION.root}
        className="relative overflow-hidden bg-white"
        style={{
          width: HERO_CANVAS.width,
          height: HERO_CANVAS.height,
        }}
      >
        <HeroBackground />
        <HeroCards />
        {debug ? <HeroCardSlots debug /> : null}
        <HeroPhone />
        <HeroHeader />
        <HeroCopy />
        <HeroDebugOverlay enabled={debug} />
      </div>
      <HeroMotion scope={rootRef} />
    </HeroCanvas>
  );
}
