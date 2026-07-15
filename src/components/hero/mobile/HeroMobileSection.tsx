"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { HERO_MOBILE_SCROLL_STORY, computeMobileChatScrollOffsets } from "@/data/hero-mobile-scroll";
import { HeroMobileCTA } from "./HeroMobileCTA";
import { HeroMobileChat } from "./HeroMobileChat";
import { HeroMobileHeadline } from "./HeroMobileHeadline";
import { HeroMobileHeader } from "./HeroMobileHeader";
import { HeroMobileNarrativeCards } from "./HeroMobileNarrativeCards";
import { HERO_MOBILE_MOTION } from "./hero-mobile-motion-config";
import {
  appendMobileScrollNarrativeToTimeline,
  setMobileScrollBaseline,
  setupMobileStaticNarrative,
} from "./hero-mobile-scroll-narrative";
import {
  playMobileHeadlineReveal,
  resetMobileHeadline,
  showMobileHeadlineStatic,
} from "./hero-mobile-headline-motion";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const MOBILE_BREAKPOINT = "(max-width: 1023px)";

export function HeroMobileSection() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) {
        return;
      }

      const chat = root.querySelector(`[data-motion="${HERO_MOBILE_MOTION.chat}"]`);
      const glow = root.querySelector(`[data-motion="${HERO_MOBILE_MOTION.glow}"]`);
      let scrollTimeline: gsap.core.Timeline | null = null;
      let cleanupHeadline: (() => void) | void;

      const killScrollStory = () => {
        scrollTimeline?.scrollTrigger?.kill();
        scrollTimeline?.kill();
        scrollTimeline = null;
      };

      const buildScrollStory = () => {
        killScrollStory();
        setMobileScrollBaseline(root);

        const offsets = computeMobileChatScrollOffsets(root);
        scrollTimeline = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: root,
            pin: root,
            pinSpacing: true,
            start: "top top",
            end: `+=${HERO_MOBILE_SCROLL_STORY.distance}`,
            scrub: HERO_MOBILE_SCROLL_STORY.scrub,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });

        appendMobileScrollNarrativeToTimeline(scrollTimeline, root, offsets);
      };

      const scheduleScrollStory = () => {
        requestAnimationFrame(() => {
          buildScrollStory();
          ScrollTrigger.refresh();
        });
      };

      const media = gsap.matchMedia();

      media.add(MOBILE_BREAKPOINT, () => {
        root.dataset.heroMobileMotionState = "complete";
        gsap.set(chat, { autoAlpha: 1, y: 0, visibility: "visible" });
        gsap.set(glow, { autoAlpha: 1, scale: 1, visibility: "visible" });

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          showMobileHeadlineStatic(root);
          setupMobileStaticNarrative(root);
          return () => {
            killScrollStory();
            resetMobileHeadline(root);
            delete root.dataset.heroMobileMotionState;
          };
        }

        cleanupHeadline = playMobileHeadlineReveal(root);
        scheduleScrollStory();

        const handleLoad = () => {
          buildScrollStory();
          ScrollTrigger.refresh();
        };

        window.addEventListener("load", handleLoad);
        void document.fonts?.ready.then(handleLoad);

        return () => {
          window.removeEventListener("load", handleLoad);
          cleanupHeadline?.();
          killScrollStory();
          resetMobileHeadline(root);
          delete root.dataset.heroMobileMotionState;
        };
      });

      return () => {
        media.revert();
      };
    },
    { scope: rootRef },
  );

  return (
    <section
      ref={rootRef}
      data-motion={HERO_MOBILE_MOTION.root}
      data-hero-mobile-motion-state="preload"
      className="relative bg-hl-white lg:hidden"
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
    </section>
  );
}
