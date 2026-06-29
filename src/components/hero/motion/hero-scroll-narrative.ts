import gsap from "gsap";
import type { HeroCardSlotId } from "@/data/hero-layout";
import {
  heroConversationMessages,
  heroSceneCardReveals,
  HERO_SCENE_CARD_IDS,
} from "../data/hero-conversation";
import { HERO_MOTION } from "./hero-motion-config";
import {
  cardMotionSelector,
  dataMotionSelector,
  whatsappMessageMotionSelector,
} from "./hero-selectors";

const MESSAGE_ENTER_Y = 14;
const FIRST_MESSAGE_ENTER_Y = 24;
const FIRST_MESSAGE_ENTER_SCALE = 0.9;
const CARD_ENTER_Y = 14;
const CARD_ENTER_SCALE = 0.94;

const FIRST_MESSAGE_ID = heroConversationMessages[0]?.id ?? "lead-ad";

export function getChatHiddenSelectors() {
  return [
    dataMotionSelector(HERO_MOTION.whatsappDatePill),
    ...heroConversationMessages.map((message) =>
      whatsappMessageMotionSelector(message.id),
    ),
  ];
}

export function getAllSceneCardSelectors() {
  return HERO_SCENE_CARD_IDS.map((cardId) => cardMotionSelector(cardId));
}

export function hideScenePeripherals(scope: ParentNode) {
  gsap.set(getAllSceneCardSelectors(), { autoAlpha: 0 });
  gsap.set(getChatHiddenSelectors(), { autoAlpha: 0 });
}

export function preparePostIntroScrollState(scope: ParentNode) {
  const chatStream = scope.querySelector<HTMLElement>(
    dataMotionSelector(HERO_MOTION.whatsappChatStream),
  );
  const messageSelectors = getChatHiddenSelectors().filter((selector) =>
    selector.includes("whatsapp-message"),
  );
  const firstMessageSelector = whatsappMessageMotionSelector(FIRST_MESSAGE_ID);
  const upcomingMessageSelectors = messageSelectors.filter(
    (selector) => selector !== firstMessageSelector,
  );

  gsap.set(getAllSceneCardSelectors(), {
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

  gsap.set(dataMotionSelector(HERO_MOTION.whatsappDatePill), {
    autoAlpha: 0,
    y: 10,
  });

  if (chatStream) {
    gsap.set(chatStream, { y: 0 });
  }
}

export function playFirstMessageEntrance(scope: ParentNode) {
  const firstMessageSelector = whatsappMessageMotionSelector(FIRST_MESSAGE_ID);
  const datePill = dataMotionSelector(HERO_MOTION.whatsappDatePill);

  gsap
    .timeline({ defaults: { ease: "power3.out" } })
    .to(
      datePill,
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.38,
      },
      0,
    )
    .to(
      firstMessageSelector,
      {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        opacity: 1,
        duration: 0.78,
      },
      0.08,
    );
}

export function appendScrollNarrativeToTimeline(
  timeline: gsap.core.Timeline,
  scope: ParentNode,
) {
  const chatStream = scope.querySelector<HTMLElement>(
    dataMotionSelector(HERO_MOTION.whatsappChatStream),
  );

  heroConversationMessages.forEach((message, index) => {
    if (index === 0) {
      return;
    }

    const messageSelector = whatsappMessageMotionSelector(message.id);
    const segmentDuration = message.scrollEnd - message.scrollStart;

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

    if (chatStream) {
      timeline.to(
        chatStream,
        {
          y: message.chatScrollY,
          duration: segmentDuration,
          ease: "none",
        },
        message.scrollStart,
      );
    }
  });

  heroSceneCardReveals.forEach(({ id, scrollStart }) => {
    timeline.to(
      cardMotionSelector(id),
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

export function setupStaticNarrative(scope: ParentNode) {
  gsap.set(getChatHiddenSelectors(), {
    autoAlpha: 1,
    y: 0,
    scale: 1,
    opacity: 1,
    clearProps: "transform,opacity,visibility,scale",
  });
  gsap.set(getAllSceneCardSelectors(), {
    autoAlpha: 1,
    y: 0,
    scale: 1,
    clearProps: "transform,opacity,visibility,scale",
  });

  const chatStream = scope.querySelector<HTMLElement>(
    dataMotionSelector(HERO_MOTION.whatsappChatStream),
  );
  if (chatStream) {
    gsap.set(chatStream, {
      y: heroConversationMessages.at(-1)?.chatScrollY ?? 0,
      clearProps: "transform",
    });
  }
}

export function resetScrollNarrative(scope: ParentNode) {
  const chatStream = scope.querySelector<HTMLElement>(
    dataMotionSelector(HERO_MOTION.whatsappChatStream),
  );

  gsap.set(getChatHiddenSelectors(), {
    clearProps: "opacity,visibility,transform,scale",
  });
  gsap.set(getAllSceneCardSelectors(), {
    clearProps: "opacity,visibility,transform,scale",
  });

  if (chatStream) {
    gsap.set(chatStream, { clearProps: "transform" });
  }
}

export function isSceneCardId(
  cardId: HeroCardSlotId,
): cardId is (typeof HERO_SCENE_CARD_IDS)[number] {
  return HERO_SCENE_CARD_IDS.includes(
    cardId as (typeof HERO_SCENE_CARD_IDS)[number],
  );
}
