import gsap from "gsap";
import type { HeroCardSlotId } from "@/data/hero-layout";
import { getHeroMobileChatScrollY } from "@/data/hero-mobile-scroll";
import {
  heroConversationMessages,
  heroSceneCardReveals,
  HERO_SCENE_CARD_IDS,
} from "../data/hero-conversation";
import {
  HERO_MOBILE_MOTION,
  heroMobileCardMotionTarget,
  heroMobileMessageMotionTarget,
} from "./hero-mobile-motion-config";

const MESSAGE_ENTER_Y = 12;
const FIRST_MESSAGE_ENTER_Y = 18;
const FIRST_MESSAGE_ENTER_SCALE = 0.96;
const CARD_ENTER_Y = 10;
const CARD_ENTER_SCALE = 0.96;

const FIRST_MESSAGE_ID = heroConversationMessages[0]?.id ?? "lead-ad";

function dataMotionSelector(target: string) {
  return `[data-motion="${target}"]`;
}

export function getMobileChatHiddenSelectors() {
  return [
    dataMotionSelector(HERO_MOBILE_MOTION.datePill),
    ...heroConversationMessages.map((message) =>
      dataMotionSelector(heroMobileMessageMotionTarget(message.id)),
    ),
  ];
}

export function getMobileSceneCardSelectors() {
  return HERO_SCENE_CARD_IDS.map((cardId) =>
    dataMotionSelector(heroMobileCardMotionTarget(cardId)),
  );
}

export function hideMobileScenePeripherals(_scope: ParentNode) {
  gsap.set(getMobileSceneCardSelectors(), { autoAlpha: 0 });
  gsap.set(getMobileChatHiddenSelectors(), { autoAlpha: 0 });
}

export function prepareMobilePostIntroScrollState(scope: ParentNode) {
  const chatStream = scope.querySelector<HTMLElement>(
    dataMotionSelector(HERO_MOBILE_MOTION.chatStream),
  );
  const messageSelectors = getMobileChatHiddenSelectors().filter((selector) =>
    selector.includes("hero-mobile-message"),
  );
  const firstMessageSelector = dataMotionSelector(
    heroMobileMessageMotionTarget(FIRST_MESSAGE_ID),
  );
  const upcomingMessageSelectors = messageSelectors.filter(
    (selector) => selector !== firstMessageSelector,
  );

  gsap.set(getMobileSceneCardSelectors(), {
    autoAlpha: 0,
    y: CARD_ENTER_Y,
    scale: CARD_ENTER_SCALE,
    transformOrigin: "50% 50%",
  });

  gsap.set(upcomingMessageSelectors, {
    autoAlpha: 0,
    y: MESSAGE_ENTER_Y,
    scale: 1,
    transformOrigin: "50% 100%",
  });

  gsap.set(firstMessageSelector, {
    autoAlpha: 0,
    y: FIRST_MESSAGE_ENTER_Y,
    scale: FIRST_MESSAGE_ENTER_SCALE,
    transformOrigin: "50% 100%",
  });

  gsap.set(dataMotionSelector(HERO_MOBILE_MOTION.datePill), {
    autoAlpha: 0,
    y: 8,
  });

  if (chatStream) {
    gsap.set(chatStream, { y: 0 });
  }
}

export function playMobileFirstMessageEntrance(_scope: ParentNode) {
  const firstMessageSelector = dataMotionSelector(
    heroMobileMessageMotionTarget(FIRST_MESSAGE_ID),
  );
  const datePill = dataMotionSelector(HERO_MOBILE_MOTION.datePill);

  gsap
    .timeline({ defaults: { ease: "power3.out" } })
    .to(datePill, { autoAlpha: 1, y: 0, duration: 0.36 }, 0)
    .to(
      firstMessageSelector,
      { autoAlpha: 1, y: 0, scale: 1, opacity: 1, duration: 0.62 },
      0.06,
    );
}

export function appendMobileScrollNarrativeToTimeline(
  timeline: gsap.core.Timeline,
  scope: ParentNode,
) {
  const chatStream = scope.querySelector<HTMLElement>(
    dataMotionSelector(HERO_MOBILE_MOTION.chatStream),
  );

  heroConversationMessages.forEach((message, index) => {
    if (index === 0) {
      return;
    }

    const messageSelector = dataMotionSelector(
      heroMobileMessageMotionTarget(message.id),
    );
    const segmentDuration = message.scrollEnd - message.scrollStart;
    const chatScrollY = getHeroMobileChatScrollY(message.id);

    timeline.to(
      messageSelector,
      {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        duration: segmentDuration * 0.55,
        ease: "power2.out",
      },
      message.scrollStart,
    );

    if (chatStream && chatScrollY !== 0) {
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

  heroSceneCardReveals.forEach(({ id, scrollStart }) => {
    timeline.to(
      dataMotionSelector(heroMobileCardMotionTarget(id)),
      {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        duration: 0.1,
        ease: "power2.out",
      },
      scrollStart,
    );
  });
}

export function setupMobileStaticNarrative(scope: ParentNode) {
  gsap.set(getMobileChatHiddenSelectors(), {
    autoAlpha: 1,
    y: 0,
    scale: 1,
    opacity: 1,
    clearProps: "transform,opacity,visibility,scale",
  });
  gsap.set(getMobileSceneCardSelectors(), {
    autoAlpha: 1,
    y: 0,
    scale: 1,
    clearProps: "transform,opacity,visibility,scale",
  });

  const chatStream = scope.querySelector<HTMLElement>(
    dataMotionSelector(HERO_MOBILE_MOTION.chatStream),
  );
  const lastMessage = heroConversationMessages.at(-1);
  if (chatStream && lastMessage) {
    gsap.set(chatStream, {
      y: getHeroMobileChatScrollY(lastMessage.id),
      clearProps: "transform",
    });
  }
}

export function resetMobileScrollNarrative(scope: ParentNode) {
  const chatStream = scope.querySelector<HTMLElement>(
    dataMotionSelector(HERO_MOBILE_MOTION.chatStream),
  );

  gsap.set(getMobileChatHiddenSelectors(), {
    clearProps: "opacity,visibility,transform,scale",
  });
  gsap.set(getMobileSceneCardSelectors(), {
    clearProps: "opacity,visibility,transform,scale",
  });

  if (chatStream) {
    gsap.set(chatStream, { clearProps: "transform" });
  }
}

export function isMobileSceneCardId(
  cardId: HeroCardSlotId,
): cardId is (typeof HERO_SCENE_CARD_IDS)[number] {
  return HERO_SCENE_CARD_IDS.includes(
    cardId as (typeof HERO_SCENE_CARD_IDS)[number],
  );
}
