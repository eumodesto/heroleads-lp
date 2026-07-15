import { heroConversationMessages } from "@/components/hero/data/hero-conversation";
import type { HeroCardSlotId } from "@/data/hero-layout";
import { heroMobileMessageMotionTarget } from "@/components/hero/mobile/hero-mobile-motion-config";
import { HERO_MOBILE_MOTION } from "@/components/hero/mobile/hero-mobile-motion-config";

/** Mesma distância de pin da Hero desktop para manter ritmo narrativo. */
export const HERO_MOBILE_SCROLL_STORY = {
  distance: 1900,
  scrub: 0.85,
} as const;

/**
 * Revelação sequencial no mobile — um card por vez, começando por novo lead.
 */
export const HERO_MOBILE_SCENE_CARD_REVEALS: {
  id: HeroCardSlotId;
  scrollStart: number;
}[] = [
  { id: "new-lead", scrollStart: 0.02 },
  { id: "property", scrollStart: 0.08 },
  { id: "ai-active", scrollStart: 0.2 },
  { id: "automation", scrollStart: 0.28 },
  { id: "appointment", scrollStart: 0.76 },
  { id: "conversion", scrollStart: 0.88 },
];

export const HERO_MOBILE_FIRST_CARD_ID: HeroCardSlotId = "new-lead";

const VIEWPORT_BOTTOM_PADDING = 32;

function fallbackScaledOffsets(): Record<string, number> {
  const scale = 1.05;
  const offsets: Record<string, number> = {};
  let minOffset = 0;

  heroConversationMessages.forEach((message, index) => {
    if (index === 0) {
      offsets[message.id] = 0;
      return;
    }
    const y = Math.round(message.chatScrollY * scale);
    const next = Math.min(y, minOffset);
    offsets[message.id] = next;
    minOffset = next;
  });

  return offsets;
}

function withMeasurableMessages(
  scope: ParentNode,
  measure: () => Record<string, number>,
): Record<string, number> {
  const messageEls = heroConversationMessages
    .map((message) =>
      scope.querySelector<HTMLElement>(
        `[data-motion="${heroMobileMessageMotionTarget(message.id)}"]`,
      ),
    )
    .filter((el): el is HTMLElement => Boolean(el));

  const snapshots = messageEls.map((el) => ({
    el,
    opacity: el.style.opacity,
    visibility: el.style.visibility,
  }));

  messageEls.forEach((el) => {
    el.style.visibility = "visible";
    el.style.opacity = "0.001";
  });

  const offsets = measure();

  snapshots.forEach(({ el, opacity, visibility }) => {
    if (opacity) {
      el.style.opacity = opacity;
    } else {
      el.style.removeProperty("opacity");
    }
    if (visibility) {
      el.style.visibility = visibility;
    } else {
      el.style.removeProperty("visibility");
    }
  });

  return offsets;
}

/** Mede o stream real no mobile para garantir que cada mensagem fique visível até a última. */
export function computeMobileChatScrollOffsets(scope: ParentNode): Record<string, number> {
  return withMeasurableMessages(scope, () => {
    const viewport = scope.querySelector<HTMLElement>(
      `[data-motion="${HERO_MOBILE_MOTION.chatStream}"]`,
    )?.parentElement;
    const stream = scope.querySelector<HTMLElement>(
      `[data-motion="${HERO_MOBILE_MOTION.chatStream}"]`,
    );

    if (!viewport || !stream || viewport.clientHeight === 0) {
      return fallbackScaledOffsets();
    }

    const viewportHeight = viewport.clientHeight;
    const offsets: Record<string, number> = {};
    let minOffset = 0;

    heroConversationMessages.forEach((message, index) => {
      if (index === 0) {
        offsets[message.id] = 0;
        return;
      }

      const messageEl = scope.querySelector<HTMLElement>(
        `[data-motion="${heroMobileMessageMotionTarget(message.id)}"]`,
      );

      if (!messageEl) {
        offsets[message.id] = minOffset;
        return;
      }

      if (messageEl.getBoundingClientRect().height < 4) {
        const y = Math.min(Math.round(message.chatScrollY * 1.05), minOffset);
        offsets[message.id] = y;
        minOffset = y;
        return;
      }

      const messageBottom = messageEl.offsetTop + messageEl.offsetHeight;
      const targetY = Math.min(0, viewportHeight - VIEWPORT_BOTTOM_PADDING - messageBottom);
      const y = Math.min(targetY, minOffset);
      offsets[message.id] = y;
      minOffset = y;
    });

    return offsets;
  });
}

export function getHeroMobileChatScrollY(
  messageId: string,
  offsets?: Record<string, number>,
): number {
  if (offsets && messageId in offsets) {
    return offsets[messageId]!;
  }
  const message = heroConversationMessages.find((item) => item.id === messageId);
  if (!message) {
    return 0;
  }
  return Math.round(message.chatScrollY * 1.05);
}
