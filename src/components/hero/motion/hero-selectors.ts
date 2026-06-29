import type { HeroCardSlotId } from "@/data/hero-layout";
import {
  HERO_CARD_MOTION,
  type HeroMotionTarget,
  type HeroNarrativeStage,
  narrativeStageMotionTarget,
  whatsappMessageMotionTarget,
  type WhatsAppMessageMotionTarget,
} from "./hero-motion-config";

export type DataMotionSelector<TTarget extends string = string> =
  `[data-motion="${TTarget}"]`;

export function dataMotionSelector<TTarget extends string>(
  target: TTarget,
): DataMotionSelector<TTarget> {
  return `[data-motion="${target}"]`;
}

export function cardMotionSelector(
  cardId: HeroCardSlotId,
): DataMotionSelector<HeroMotionTarget> {
  return dataMotionSelector(HERO_CARD_MOTION[cardId]);
}

export function whatsappMessageMotionSelector<TMessageId extends string>(
  messageId: TMessageId,
): DataMotionSelector<WhatsAppMessageMotionTarget<TMessageId>> {
  return dataMotionSelector(whatsappMessageMotionTarget(messageId));
}

export function narrativeStageMotionSelector(
  stage: HeroNarrativeStage,
): DataMotionSelector<HeroNarrativeStage> {
  return dataMotionSelector(narrativeStageMotionTarget(stage));
}
