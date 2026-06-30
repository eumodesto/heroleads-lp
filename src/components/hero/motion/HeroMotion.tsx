"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { RefObject } from "react";
import { HERO_MOTION } from "./hero-motion-config";
import { dataMotionSelector } from "./hero-selectors";
import {
  appendScrollNarrativeToTimeline,
  hideScenePeripherals,
  playFirstMessageEntrance,
  preparePostIntroScrollState,
  resetScrollNarrative,
  setupStaticNarrative,
} from "./hero-scroll-narrative";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type HeroMotionProps = {
  scope: RefObject<HTMLElement | null>;
};

const INTRO_TIMING = {
  glowFirstPulse: 0.78,
  glowSettle: 0.36,
  glowSecondPulse: 0.52,
  glowFinalSettle: 0.46,
  phoneEnterDuration: 1.18,
  phoneSwayDuration: 0.26,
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
      const setHeroMotionState = (state: "preload" | "running" | "complete") => {
        if (scope.current) {
          scope.current.dataset.heroMotionState = state;
        }
      };

      const glow = dataMotionSelector(HERO_MOTION.glow);
      const phoneStage = dataMotionSelector(HERO_MOTION.phoneStage);
      let scrollTimeline: gsap.core.Timeline | null = null;
      let desktopScrollMedia: gsap.MatchMedia | null = null;

      const killScrollStory = () => {
        scrollTimeline?.scrollTrigger?.kill();
        scrollTimeline?.kill();
        scrollTimeline = null;
        desktopScrollMedia?.revert();
        desktopScrollMedia = null;
        if (scope.current) {
          resetScrollNarrative(scope.current);
        }
        gsap.set([phoneStage, glow], {
          clearProps: "transform,opacity,visibility,filter",
        });
      };

      const finishIntroAndStartStory = () => {
        const root = scope.current;
        if (!root) {
          return;
        }

        setHeroMotionState("complete");

        gsap.set([glow, phoneStage], {
          clearProps: "opacity,visibility,transform,filter",
        });

        preparePostIntroScrollState(root);
        playFirstMessageEntrance(root);
        setupScrollStory();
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

          appendScrollNarrativeToTimeline(scrollTimeline, root);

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

        media.add("(min-width: 1024px)", () => {
          media.add(
            {
              motion: "(prefers-reduced-motion: no-preference)",
              reduce: "(prefers-reduced-motion: reduce)",
            },
            (context) => {
              if (context.conditions?.reduce) {
                killScrollStory();
                setHeroMotionState("complete");
                if (scope.current) {
                  setupStaticNarrative(scope.current);
                }
                return;
              }

              gsap.set(glow, {
                autoAlpha: 0.48,
                scale: 0.86,
                transformOrigin: "50% 60%",
              });
              gsap.set(phoneStage, {
                autoAlpha: 0,
                y: 42,
                rotate: -2.5,
                scale: 0.96,
                transformOrigin: "50% 72%",
              });

              if (scope.current) {
                hideScenePeripherals(scope.current);
              }

              setHeroMotionState("running");

              const timeline = gsap.timeline({
                defaults: { ease: "power3.out" },
                onComplete: finishIntroAndStartStory,
              });

              timeline
                .to(
                  glow,
                  {
                    autoAlpha: 1,
                    scale: 1.34,
                    duration: INTRO_TIMING.glowFirstPulse,
                    ease: "sine.inOut",
                  },
                  0,
                )
                .to(
                  glow,
                  {
                    scale: 0.9,
                    duration: INTRO_TIMING.glowSettle,
                    ease: "sine.inOut",
                  },
                  0.78,
                )
                .to(
                  glow,
                  {
                    scale: 1.28,
                    duration: INTRO_TIMING.glowSecondPulse,
                    ease: "sine.inOut",
                  },
                  1.14,
                )
                .to(
                  glow,
                  {
                    scale: 1,
                    duration: INTRO_TIMING.glowFinalSettle,
                    ease: "sine.inOut",
                  },
                  1.66,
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
                  0.12,
                )
                .to(
                  phoneStage,
                  {
                    rotate: 1.15,
                    duration: INTRO_TIMING.phoneSwayDuration,
                    ease: "sine.inOut",
                  },
                  1.08,
                )
                .to(
                  phoneStage,
                  {
                    rotate: -0.62,
                    duration: INTRO_TIMING.phoneSwayDuration,
                    ease: "sine.inOut",
                  },
                  1.34,
                )
                .to(
                  phoneStage,
                  {
                    rotate: 0.28,
                    duration: INTRO_TIMING.phoneSwayDuration * 0.85,
                    ease: "sine.inOut",
                  },
                  1.6,
                )
                .to(
                  phoneStage,
                  {
                    rotate: 0,
                    duration: INTRO_TIMING.phoneSwayDuration * 0.75,
                    ease: "sine.inOut",
                  },
                  1.82,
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
          };
        });

        return () => {
          media.revert();
        };
      } catch {
        killScrollStory();
      }
    },
    { scope },
  );

  return null;
}
