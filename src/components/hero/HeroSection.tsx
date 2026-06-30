"use client";

import { Suspense } from "react";
import { HeroDesktopSection } from "./HeroDesktopSection";
import { HeroMobileSection } from "./mobile/HeroMobileSection";

export function HeroSection() {
  return (
    <Suspense fallback={null}>
      <HeroMobileSection />
      <HeroDesktopSection />
    </Suspense>
  );
}
