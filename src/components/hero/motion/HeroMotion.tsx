"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import type { RefObject } from "react";
import type { HeroCardSlotId } from "@/data/hero-layout";
import { HERO_MOTION } from "./hero-motion-config";
import { cardMotionSelector, dataMotionSelector } from "./hero-selectors";

gsap.registerPlugin(useGSAP);

type HeroMotionProps = {
  scope: RefObject<HTMLElement | null>;
};

const INTRO_CARD_IDS: HeroCardSlotId[] = [
  "ai-active",
  "new-lead",
  "automation",
  "property",
  "appointment",
  "conversion",
];

const INTRO_NON_ROTATED_CARD_IDS: HeroCardSlotId[] = [
  "new-lead",
  "automation",
  "property",
];

const INTRO_TIMING = {
  glowDuration: 1.45,
  phoneEnterDuration: 1.08,
  phoneSettleDuration: 0.2,
  titleDuration: 0.64,
  subtitleDuration: 0.58,
  cardsDuration: 0.86,
  cardStagger: 0.035,
} as const;

export function HeroMotion({ scope }: HeroMotionProps) {
  useGSAP(
    () => {
      const setHeroMotionState = (state: "running" | "complete") => {
        if (scope.current) {
          scope.current.dataset.heroMotionState = state;
        }
      };

      const glow = dataMotionSelector(HERO_MOTION.glow);
      const phoneStage = dataMotionSelector(HERO_MOTION.phoneStage);
      const title = dataMotionSelector(HERO_MOTION.title);
      const subtitle = dataMotionSelector(HERO_MOTION.subtitle);
      const cards = INTRO_CARD_IDS.map(cardMotionSelector);
      const nonRotatedCards = INTRO_NON_ROTATED_CARD_IDS.map(cardMotionSelector);
      const nonCardTargets = [glow, phoneStage, title, subtitle];

      const restoreFinalState = (cardsWereAnimated = true) => {
        setHeroMotionState("complete");

        gsap.set(nonCardTargets, {
          clearProps: "opacity,visibility,transform,filter",
        });

        if (!cardsWereAnimated) {
          gsap.set(cards, {
            clearProps: "opacity,visibility,filter",
          });
          return;
        }

        gsap.set(cards, {
          autoAlpha: 1,
          scale: 1,
          clearProps: "opacity,visibility,filter",
        });
        gsap.set(nonRotatedCards, {
          clearProps: "transform",
        });
      };

      try {
        const media = gsap.matchMedia();

        media.add(
          {
            motion: "(prefers-reduced-motion: no-preference)",
            reduce: "(prefers-reduced-motion: reduce)",
          },
          (context) => {
            if (context.conditions?.reduce) {
              restoreFinalState(false);
              return;
            }

            gsap.set(glow, {
              autoAlpha: 0.68,
              scale: 0.985,
              transformOrigin: "50% 60%",
            });
            gsap.set(phoneStage, {
              autoAlpha: 0,
              y: 28,
              rotate: -1.05,
              scale: 0.985,
              transformOrigin: "50% 72%",
            });
            gsap.set(title, {
              autoAlpha: 0,
              y: 18,
            });
            gsap.set(subtitle, {
              autoAlpha: 0,
              y: 12,
            });
            gsap.set(cards, {
              autoAlpha: 0.22,
              scale: 0.988,
              transformOrigin: "50% 50%",
            });
            setHeroMotionState("running");

            const timeline = gsap.timeline({
              defaults: { ease: "power3.out" },
              onComplete: restoreFinalState,
            });

            timeline
              .to(
                glow,
                {
                  autoAlpha: 1,
                  scale: 1,
                  duration: INTRO_TIMING.glowDuration,
                  ease: "sine.inOut",
                },
                0,
              )
              .to(
                phoneStage,
                {
                  autoAlpha: 1,
                  y: 0,
                  rotate: 0,
                  scale: 1,
                  duration: INTRO_TIMING.phoneEnterDuration,
                },
                0.14,
              )
              .to(
                phoneStage,
                {
                  rotate: 0.42,
                  duration: INTRO_TIMING.phoneSettleDuration,
                  ease: "sine.inOut",
                },
                1.08,
              )
              .to(
                phoneStage,
                {
                  rotate: -0.2,
                  duration: INTRO_TIMING.phoneSettleDuration,
                  ease: "sine.inOut",
                },
                1.28,
              )
              .to(
                phoneStage,
                {
                  rotate: 0,
                  duration: INTRO_TIMING.phoneSettleDuration,
                  ease: "sine.inOut",
                },
                1.48,
              )
              .to(
                title,
                {
                  autoAlpha: 1,
                  y: 0,
                  duration: INTRO_TIMING.titleDuration,
                },
                0.86,
              )
              .to(
                subtitle,
                {
                  autoAlpha: 1,
                  y: 0,
                  duration: INTRO_TIMING.subtitleDuration,
                  ease: "power2.out",
                },
                1.16,
              )
              .to(
                cards,
                {
                  autoAlpha: 1,
                  scale: 1,
                  duration: INTRO_TIMING.cardsDuration,
                  ease: "power2.out",
                  stagger: INTRO_TIMING.cardStagger,
                },
                1.42,
              );

            timeline.play(0);

            return () => {
              timeline.kill();
            };
          },
        );

        return () => {
          media.revert();
          restoreFinalState();
        };
      } catch {
        restoreFinalState();
      }
    },
    { scope },
  );

  return null;
}
