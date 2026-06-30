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
  [data-hero-motion-state="preload"] [data-motion="hero-glow"],
  [data-hero-motion-state="running"] [data-motion="hero-glow"] {
    opacity: 0.48;
    transform: scale(0.86);
    transform-origin: 50% 60%;
  }

  [data-hero-motion-state="preload"] [data-motion="hero-phone-stage"],
  [data-hero-motion-state="running"] [data-motion="hero-phone-stage"] {
    opacity: 0;
    visibility: hidden;
    transform: translateY(42px) rotate(-2.5deg) scale(0.96);
    transform-origin: 50% 72%;
  }

  [data-hero-motion-state="preload"] [data-motion^="hero-card-"],
  [data-hero-motion-state="running"] [data-motion^="hero-card-"],
  [data-hero-motion-state="preload"] [data-motion^="whatsapp-message-"],
  [data-hero-motion-state="running"] [data-motion^="whatsapp-message-"],
  [data-hero-motion-state="preload"] [data-motion="whatsapp-date-pill"],
  [data-hero-motion-state="running"] [data-motion="whatsapp-date-pill"] {
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
  }
}
`;

export function HeroDesktopSection() {
  const searchParams = useSearchParams();
  const rootRef = useRef<HTMLDivElement>(null);
  const debug = isHeroDebugEnabled(searchParams);

  return (
    <div className="hidden lg:block">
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
    </div>
  );
}
