"use client";

import { useRef } from "react";
import { HeroMobileCTA } from "./HeroMobileCTA";
import { HeroMobileChat } from "./HeroMobileChat";
import { HeroMobileHeadline } from "./HeroMobileHeadline";
import { HeroMobileHeader } from "./HeroMobileHeader";
import { HeroMobileMotion } from "./HeroMobileMotion";
import { HeroMobileNarrativeCards } from "./HeroMobileNarrativeCards";
import { HERO_MOBILE_MOTION } from "./hero-mobile-motion-config";

export function HeroMobileSection() {
  const rootRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={rootRef}
      data-motion={HERO_MOBILE_MOTION.root}
      className="relative overflow-x-clip bg-hl-white lg:hidden"
      aria-label="Hero mobile"
    >
      <div
        data-motion={HERO_MOBILE_MOTION.pin}
        className="relative flex min-h-[100svh] flex-col gap-4 pb-2"
      >
        <HeroMobileHeader />
        <HeroMobileHeadline />
        <div className="flex flex-1 flex-col justify-center gap-3 px-0 pt-1">
          <HeroMobileChat />
          <HeroMobileNarrativeCards />
        </div>
        <HeroMobileCTA />
      </div>
      <HeroMobileMotion scope={rootRef} />
    </section>
  );
}
