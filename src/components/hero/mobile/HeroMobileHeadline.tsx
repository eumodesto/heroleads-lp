import type { ReactNode } from "react";
import { HERO_MOBILE_COPY } from "@/data/hero-mobile-layout";
import { HERO_MOBILE_MOTION } from "./hero-mobile-motion-config";

function HeadlineLine({ children }: { children: ReactNode }) {
  return (
    <span
      data-motion={HERO_MOBILE_MOTION.headlineLine}
      className="block overflow-hidden"
    >
      <span
        data-motion={HERO_MOBILE_MOTION.headlineLineInner}
        className="block will-change-transform"
      >
        {children}
      </span>
    </span>
  );
}

export function HeroMobileHeadline() {
  const copy = HERO_MOBILE_COPY.headline;

  return (
    <h1
      data-motion={HERO_MOBILE_MOTION.headline}
      className="relative z-20 mx-auto max-w-[min(340px,calc(100vw-40px))] px-1 text-center font-hl-display text-[clamp(2.25rem,9.2vw,2.625rem)] font-bold leading-[1.08] tracking-[var(--hl-tracking-tight)] text-hl-black"
      style={{ maxWidth: copy.maxWidth }}
    >
      <HeadlineLine>
        {copy.line1}{" "}
        <span className="text-hl-green-bright">{copy.highlight}</span>
      </HeadlineLine>
      <HeadlineLine>{copy.line2}</HeadlineLine>
      <HeadlineLine>{copy.line3}</HeadlineLine>
    </h1>
  );
}
