import gsap from "gsap";
import { HERO_MOBILE_MOTION } from "./hero-mobile-motion-config";

const HEADLINE_REVEAL = {
  duration: 0.55,
  stagger: 0.1,
  delay: 0.05,
  fromYPercent: 110,
  fallbackMs: 600,
} as const;

function getHeadlineInners(scope: ParentNode): HTMLElement[] {
  const headline = scope.querySelector<HTMLElement>(
    `[data-motion="${HERO_MOBILE_MOTION.headline}"]`,
  );
  if (!headline) {
    return [];
  }
  return Array.from(
    headline.querySelectorAll<HTMLElement>(
      `[data-motion="${HERO_MOBILE_MOTION.headlineLineInner}"]`,
    ),
  );
}

export function showMobileHeadlineStatic(scope: ParentNode) {
  const inners = getHeadlineInners(scope);
  gsap.set(inners, { yPercent: 0, clearProps: "transform" });
}

export function playMobileHeadlineReveal(scope: ParentNode): (() => void) | void {
  const inners = getHeadlineInners(scope);
  if (inners.length === 0) {
    return;
  }

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) {
    showMobileHeadlineStatic(scope);
    return;
  }

  gsap.set(inners, { yPercent: HEADLINE_REVEAL.fromYPercent });

  let fallbackTimer: ReturnType<typeof setTimeout> | null = setTimeout(() => {
    showMobileHeadlineStatic(scope);
    fallbackTimer = null;
  }, HEADLINE_REVEAL.fallbackMs);

  const tween = gsap.to(inners, {
    yPercent: 0,
    duration: HEADLINE_REVEAL.duration,
    ease: "power3.out",
    stagger: HEADLINE_REVEAL.stagger,
    delay: HEADLINE_REVEAL.delay,
    onComplete: () => {
      if (fallbackTimer) {
        clearTimeout(fallbackTimer);
        fallbackTimer = null;
      }
    },
  });

  return () => {
    if (fallbackTimer) {
      clearTimeout(fallbackTimer);
    }
    tween.kill();
    showMobileHeadlineStatic(scope);
  };
}

export function resetMobileHeadline(scope: ParentNode) {
  showMobileHeadlineStatic(scope);
}
