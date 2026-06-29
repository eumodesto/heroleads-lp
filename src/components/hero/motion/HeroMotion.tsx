"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { RefObject } from "react";
import type { HeroCardSlotId } from "@/data/hero-layout";
import { HERO_MOTION } from "./hero-motion-config";
import { cardMotionSelector, dataMotionSelector } from "./hero-selectors";

gsap.registerPlugin(useGSAP, ScrollTrigger);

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
  glowDuration: 0.72,
  glowSettleDuration: 0.42,
  glowSecondPulseDuration: 0.44,
  glowFinalSettleDuration: 0.5,
  phoneEnterDuration: 1.14,
  phoneSettleDuration: 0.22,
  titleDuration: 0.64,
  subtitleDuration: 0.58,
  cardsDuration: 0.86,
  cardStagger: 0.035,
} as const;

const SCROLL_STORY = {
  distance: 1900,
  scrub: 0.85,
  phoneScale: 1.14,
  phoneX: -8,
  phoneY: -42,
  phoneRotate: 0.12,
  glowScale: 1.06,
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
      let scrollTimeline: gsap.core.Timeline | null = null;
      let desktopScrollMedia: gsap.MatchMedia | null = null;

      const killScrollStory = () => {
        scrollTimeline?.scrollTrigger?.kill();
        scrollTimeline?.kill();
        scrollTimeline = null;
        desktopScrollMedia?.revert();
        desktopScrollMedia = null;
        gsap.set([phoneStage, glow], {
          clearProps: "transform,opacity,visibility,filter",
        });
      };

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

      const setupScrollStory = () => {
        const root = scope.current;
        const pinTarget = root?.closest("section");
        if (!root || desktopScrollMedia) {
          return;
        }

        desktopScrollMedia = gsap.matchMedia();
        desktopScrollMedia.add("(min-width: 1024px)", () => {
          scrollTimeline = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: pinTarget ?? root,
              pin: pinTarget ?? root,
              pinSpacing: true,
              start: "top top",
              end: `+=${SCROLL_STORY.distance}`,
              scrub: SCROLL_STORY.scrub,
              invalidateOnRefresh: true,
              anticipatePin: 1,
            },
          });

          scrollTimeline
            .to(
              phoneStage,
              {
                scale: SCROLL_STORY.phoneScale,
                x: SCROLL_STORY.phoneX,
                y: SCROLL_STORY.phoneY,
                rotate: SCROLL_STORY.phoneRotate,
                transformOrigin: "50% 72%",
                duration: 1,
              },
              0,
            )
            .to(
              glow,
              {
                scale: SCROLL_STORY.glowScale,
                transformOrigin: "50% 60%",
                duration: 1,
              },
              0,
            );

          ScrollTrigger.refresh();

          return () => {
            scrollTimeline?.scrollTrigger?.kill();
            scrollTimeline?.kill();
            scrollTimeline = null;
            gsap.set([phoneStage, glow], {
              clearProps: "transform,opacity,visibility,filter",
            });
          };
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
              killScrollStory();
              restoreFinalState(false);
              return;
            }

            gsap.set(glow, {
              autoAlpha: 0.48,
              scale: 0.88,
              transformOrigin: "50% 60%",
            });
            gsap.set(phoneStage, {
              autoAlpha: 0,
              y: 42,
              rotate: -2,
              scale: 0.965,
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
              onComplete: () => {
                restoreFinalState();
                setupScrollStory();
              },
            });

            timeline
              .to(
                glow,
                {
                  autoAlpha: 1,
                  scale: 1.2,
                  duration: INTRO_TIMING.glowDuration,
                  ease: "sine.inOut",
                },
                0,
              )
              .to(
                glow,
                {
                  scale: 1.02,
                  duration: INTRO_TIMING.glowSettleDuration,
                  ease: "sine.inOut",
                },
                0.72,
              )
              .to(
                glow,
                {
                  scale: 1.12,
                  duration: INTRO_TIMING.glowSecondPulseDuration,
                  ease: "sine.inOut",
                },
                1.14,
              )
              .to(
                glow,
                {
                  scale: 1,
                  duration: INTRO_TIMING.glowFinalSettleDuration,
                  ease: "sine.inOut",
                },
                1.58,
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
                  rotate: 0.78,
                  duration: INTRO_TIMING.phoneSettleDuration,
                  ease: "sine.inOut",
                },
                1.1,
              )
              .to(
                phoneStage,
                {
                  rotate: -0.34,
                  duration: INTRO_TIMING.phoneSettleDuration,
                  ease: "sine.inOut",
                },
                1.33,
              )
              .to(
                phoneStage,
                {
                  rotate: 0,
                  duration: INTRO_TIMING.phoneSettleDuration,
                  ease: "sine.inOut",
                },
                1.56,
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

            gsap.ticker.wake();
            timeline.play(0);

            return () => {
              timeline.kill();
              killScrollStory();
            };
          },
        );

        return () => {
          killScrollStory();
          media.revert();
          restoreFinalState();
        };
      } catch {
        killScrollStory();
        restoreFinalState();
      }
    },
    { scope },
  );

  return null;
}
