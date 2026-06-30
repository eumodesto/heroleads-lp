"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { RefObject } from "react";
import { HERO_MOBILE_SCROLL_STORY } from "@/data/hero-mobile-scroll";
import { HERO_MOBILE_MOTION } from "./hero-mobile-motion-config";
import {
  appendMobileScrollNarrativeToTimeline,
  hideMobileScenePeripherals,
  playMobileFirstMessageEntrance,
  prepareMobilePostIntroScrollState,
  resetMobileScrollNarrative,
  setupMobileStaticNarrative,
} from "./hero-mobile-scroll-narrative";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type HeroMobileMotionProps = {
  scope: RefObject<HTMLElement | null>;
};

export function HeroMobileMotion({ scope }: HeroMobileMotionProps) {
  useGSAP(
    () => {
      const root = scope.current;
      if (!root) {
        return;
      }

      const pinTarget = root.querySelector(`[data-motion="${HERO_MOBILE_MOTION.pin}"]`);
      const chat = root.querySelector(`[data-motion="${HERO_MOBILE_MOTION.chat}"]`);
      const glow = root.querySelector(`[data-motion="${HERO_MOBILE_MOTION.glow}"]`);

      let scrollTimeline: gsap.core.Timeline | null = null;
      let scrollMedia: gsap.MatchMedia | null = null;

      const killScrollStory = () => {
        scrollTimeline?.scrollTrigger?.kill();
        scrollTimeline?.kill();
        scrollTimeline = null;
        scrollMedia?.revert();
        scrollMedia = null;
      };

      const setupScrollStory = () => {
        if (!root || scrollMedia) {
          return;
        }

        scrollMedia = gsap.matchMedia();
        scrollMedia.add("(max-width: 1023px)", () => {
          scrollTimeline = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: root,
              pin: pinTarget ?? root,
              pinSpacing: true,
              start: "top top",
              end: `+=${HERO_MOBILE_SCROLL_STORY.distance}`,
              scrub: HERO_MOBILE_SCROLL_STORY.scrub,
              invalidateOnRefresh: true,
              anticipatePin: 1,
            },
          });

          appendMobileScrollNarrativeToTimeline(scrollTimeline, root);
          ScrollTrigger.refresh();

          return () => {
            scrollTimeline?.scrollTrigger?.kill();
            scrollTimeline?.kill();
            scrollTimeline = null;
          };
        });
      };

      const finishIntroAndStartStory = () => {
        if (!root) {
          return;
        }
        prepareMobilePostIntroScrollState(root);
        playMobileFirstMessageEntrance(root);
        setupScrollStory();
      };

      const media = gsap.matchMedia();

      media.add(
        {
          mobile: "(max-width: 1023px)",
          reduce: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          if (!context.conditions?.mobile) {
            return;
          }

          if (context.conditions.reduce) {
            killScrollStory();
            hideMobileScenePeripherals(root);
            setupMobileStaticNarrative(root);
            gsap.set([chat, glow], { autoAlpha: 1, y: 0, scale: 1 });
            return;
          }

          hideMobileScenePeripherals(root);
          gsap.set(glow, { autoAlpha: 0.5, scale: 0.94 });
          gsap.set(chat, { autoAlpha: 0, y: 16 });

          const intro = gsap.timeline({
            defaults: { ease: "power2.out" },
            onComplete: finishIntroAndStartStory,
          });

          intro
            .to(glow, { autoAlpha: 1, scale: 1, duration: 0.45 }, 0)
            .to(chat, { autoAlpha: 1, y: 0, duration: 0.55 }, 0.06);

          return () => {
            intro.kill();
            killScrollStory();
            resetMobileScrollNarrative(root);
            gsap.set([chat, glow], { clearProps: "opacity,visibility,transform" });
          };
        },
      );

      return () => {
        media.revert();
        killScrollStory();
      };
    },
    { scope },
  );

  return null;
}
