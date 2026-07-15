import gsap from "gsap";
import {
  computeMobileChatScrollOffsets,
  getHeroMobileChatScrollY,
  HERO_MOBILE_FIRST_CARD_ID,
  HERO_MOBILE_SCENE_CARD_REVEALS,
} from "@/data/hero-mobile-scroll";
import { heroConversationMessages } from "../data/hero-conversation";
import {
  HERO_MOBILE_MOTION,
  heroMobileCardMotionTarget,
  heroMobileMessageMotionTarget,
} from "./hero-mobile-motion-config";

const MESSAGE_ENTER_Y = 12;
const CARD_ENTER_Y = 10;
const CARD_ENTER_SCALE = 0.96;

const FIRST_MESSAGE_ID = heroConversationMessages[0]?.id ?? "lead-ad";

function motionEl(scope: ParentNode, target: string): HTMLElement | null {
  return scope.querySelector<HTMLElement>(`[data-motion="${target}"]`);
}

function motionEls(scope: ParentNode, targets: string[]): HTMLElement[] {
  return targets.flatMap((target) =>
    Array.from(scope.querySelectorAll<HTMLElement>(`[data-motion="${target}"]`)),
  );
}

function allMessageTargets(): string[] {
  return heroConversationMessages.map((message) =>
    heroMobileMessageMotionTarget(message.id),
  );
}

function allCardTargets(): string[] {
  return HERO_MOBILE_SCENE_CARD_REVEALS.map(({ id }) => heroMobileCardMotionTarget(id));
}

/** Estado inicial da narrativa: 1ª mensagem + card novo lead visíveis; resto oculto. */
export function setMobileScrollBaseline(scope: ParentNode) {
  const chatStream = motionEl(scope, HERO_MOBILE_MOTION.chatStream);
  const firstMessage = motionEl(
    scope,
    heroMobileMessageMotionTarget(FIRST_MESSAGE_ID),
  );
  const datePill = motionEl(scope, HERO_MOBILE_MOTION.datePill);
  const firstCard = motionEl(
    scope,
    heroMobileCardMotionTarget(HERO_MOBILE_FIRST_CARD_ID),
  );

  if (datePill) {
    gsap.set(datePill, { autoAlpha: 1, y: 0, visibility: "visible" });
  }

  if (firstMessage) {
    gsap.set(firstMessage, {
      autoAlpha: 1,
      y: 0,
      scale: 1,
      opacity: 1,
      visibility: "visible",
    });
  }

  if (firstCard) {
    gsap.set(firstCard, {
      autoAlpha: 1,
      y: 0,
      scale: 1,
      visibility: "visible",
    });
  }

  if (chatStream) {
    gsap.set(chatStream, { y: 0 });
  }

  motionEls(scope, allMessageTargets()).forEach((el) => {
    if (el === firstMessage) {
      return;
    }
    gsap.set(el, {
      autoAlpha: 0,
      y: MESSAGE_ENTER_Y,
      scale: 1,
      visibility: "hidden",
      transformOrigin: "50% 100%",
    });
  });

  motionEls(scope, allCardTargets()).forEach((el) => {
    if (el === firstCard) {
      return;
    }
    gsap.set(el, {
      autoAlpha: 0,
      y: CARD_ENTER_Y,
      scale: CARD_ENTER_SCALE,
      visibility: "hidden",
      transformOrigin: "50% 50%",
    });
  });
}

export function appendMobileScrollNarrativeToTimeline(
  timeline: gsap.core.Timeline,
  scope: ParentNode,
  scrollOffsets?: Record<string, number>,
) {
  const chatStream = motionEl(scope, HERO_MOBILE_MOTION.chatStream);
  const offsets = scrollOffsets ?? computeMobileChatScrollOffsets(scope);

  heroConversationMessages.forEach((message, index) => {
    if (index === 0) {
      return;
    }

    const messageEl = motionEl(scope, heroMobileMessageMotionTarget(message.id));
    if (!messageEl) {
      return;
    }

    const segmentDuration = message.scrollEnd - message.scrollStart;
    const chatScrollY = getHeroMobileChatScrollY(message.id, offsets);

    timeline.to(
      messageEl,
      {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        visibility: "visible",
        duration: segmentDuration * 0.55,
        ease: "power2.out",
      },
      message.scrollStart,
    );

    if (chatStream) {
      timeline.to(
        chatStream,
        {
          y: chatScrollY,
          duration: segmentDuration,
          ease: "none",
        },
        message.scrollStart,
      );
    }
  });

  HERO_MOBILE_SCENE_CARD_REVEALS.forEach(({ id, scrollStart }, index) => {
    if (index === 0) {
      return;
    }

    const previousId = HERO_MOBILE_SCENE_CARD_REVEALS[index - 1]!.id;
    const previousCard = motionEl(scope, heroMobileCardMotionTarget(previousId));
    if (previousCard) {
      timeline.to(
        previousCard,
        { autoAlpha: 0, duration: 0.05, ease: "none" },
        scrollStart,
      );
    }

    const cardEl = motionEl(scope, heroMobileCardMotionTarget(id));
    if (!cardEl) {
      return;
    }

    timeline.to(
      cardEl,
      {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        visibility: "visible",
        duration: 0.12,
        ease: "power2.out",
      },
      scrollStart,
    );
  });
}

export function setupMobileStaticNarrative(scope: ParentNode) {
  const offsets = computeMobileChatScrollOffsets(scope);

  motionEls(scope, [
    HERO_MOBILE_MOTION.datePill,
    ...allMessageTargets(),
  ]).forEach((el) => {
    gsap.set(el, {
      autoAlpha: 1,
      y: 0,
      scale: 1,
      opacity: 1,
      visibility: "visible",
      clearProps: "transform,opacity,visibility,scale",
    });
  });

  motionEls(scope, allCardTargets()).forEach((el) => {
    gsap.set(el, {
      autoAlpha: 1,
      y: 0,
      scale: 1,
      visibility: "visible",
      clearProps: "transform,opacity,visibility,scale",
    });
  });

  const chatStream = motionEl(scope, HERO_MOBILE_MOTION.chatStream);
  const lastMessage = heroConversationMessages.at(-1);
  if (chatStream && lastMessage) {
    gsap.set(chatStream, {
      y: getHeroMobileChatScrollY(lastMessage.id, offsets),
    });
  }
}

export function resetMobileScrollNarrative(scope: ParentNode) {
  const chatStream = motionEl(scope, HERO_MOBILE_MOTION.chatStream);

  motionEls(scope, [
    HERO_MOBILE_MOTION.datePill,
    ...allMessageTargets(),
  ]).forEach((el) => {
    gsap.set(el, { clearProps: "opacity,visibility,transform,scale" });
  });

  motionEls(scope, allCardTargets()).forEach((el) => {
    gsap.set(el, { clearProps: "opacity,visibility,transform,scale" });
  });

  if (chatStream) {
    gsap.set(chatStream, { clearProps: "transform" });
  }
}
