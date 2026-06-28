"use client";

import { useSearchParams } from "next/navigation";
import { HERO_CANVAS, isHeroDebugEnabled } from "@/data/hero-layout";
import { HeroBackground } from "./HeroBackground";
import { HeroCanvas } from "./HeroCanvas";
import { HeroCards } from "./HeroCards";
import { HeroCardSlots } from "./HeroCardSlots";
import { HeroCopy } from "./HeroCopy";
import { HeroDebugOverlay } from "./HeroDebugOverlay";
import { HeroHeader } from "./HeroHeader";
import { HeroPhone } from "./HeroPhone";

export function HeroSection() {
  const searchParams = useSearchParams();
  const debug = isHeroDebugEnabled(searchParams);

  return (
    <HeroCanvas>
      <div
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
    </HeroCanvas>
  );
}
