import type { HeroCardSlotId } from "@/data/hero-layout";

export const HERO_MOBILE_MOTION = {
  root: "hero-mobile-root",
  pin: "hero-mobile-pin",
  glow: "hero-mobile-glow",
  chat: "hero-mobile-chat",
  chatStream: "hero-mobile-chat-stream",
  datePill: "hero-mobile-date-pill",
  headline: "hero-mobile-headline",
  headlineLine: "hero-mobile-headline-line",
  headlineLineInner: "hero-mobile-headline-line-inner",
} as const;

export type HeroMobileMessageMotionTarget<TMessageId extends string = string> =
  `hero-mobile-message-${TMessageId}`;

export type HeroMobileCardMotionTarget<TCardId extends string = string> =
  `hero-mobile-card-${TCardId}`;

export function heroMobileMessageMotionTarget<TMessageId extends string>(
  messageId: TMessageId,
): HeroMobileMessageMotionTarget<TMessageId> {
  return `hero-mobile-message-${messageId}`;
}

export function heroMobileCardMotionTarget<TCardId extends HeroCardSlotId>(
  cardId: TCardId,
): HeroMobileCardMotionTarget<TCardId> {
  return `hero-mobile-card-${cardId}`;
}
