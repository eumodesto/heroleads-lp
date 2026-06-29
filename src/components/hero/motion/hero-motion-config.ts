import type { HeroCardSlotId } from "@/data/hero-layout";

export const HERO_MOTION = {
  root: "hero-root",
  canvas: "hero-canvas",
  glow: "hero-glow",
  circles: "hero-circles",
  phoneStage: "hero-phone-stage",
  phone: "hero-phone",
  title: "hero-title",
  subtitle: "hero-subtitle",
  header: "hero-header",
  cardAiActive: "hero-card-ai-active",
  cardNewLead: "hero-card-new-lead",
  cardAutomation: "hero-card-automation",
  cardProperty: "hero-card-property",
  cardAppointment: "hero-card-appointment",
  cardConversion: "hero-card-conversion",
  whatsappHeader: "whatsapp-header",
  whatsappComposer: "whatsapp-composer",
  whatsappChatStream: "whatsapp-chat-stream",
  whatsappChatViewport: "whatsapp-chat-viewport",
  whatsappDatePill: "whatsapp-date-pill",
  conversionChart: "conversion-chart",
  conversionValue: "conversion-value",
  automationFlow: "automation-flow",
  appointmentStatus: "appointment-status",
} as const;

export type HeroMotionTarget =
  (typeof HERO_MOTION)[keyof typeof HERO_MOTION];

export const HERO_CARD_MOTION: Record<HeroCardSlotId, HeroMotionTarget> = {
  "ai-active": HERO_MOTION.cardAiActive,
  "new-lead": HERO_MOTION.cardNewLead,
  automation: HERO_MOTION.cardAutomation,
  property: HERO_MOTION.cardProperty,
  appointment: HERO_MOTION.cardAppointment,
  conversion: HERO_MOTION.cardConversion,
} as const;

export const HERO_NARRATIVE_STAGES = {
  leadArrival: "lead-arrival",
  automationDetection: "automation-detection",
  aiResponse: "ai-response",
  propertyPresentation: "property-presentation",
  visitInterest: "visit-interest",
  appointmentConfirmation: "appointment-confirmation",
  conversion: "conversion",
} as const;

export type HeroNarrativeStage =
  (typeof HERO_NARRATIVE_STAGES)[keyof typeof HERO_NARRATIVE_STAGES];

export type WhatsAppMessageMotionTarget<TMessageId extends string = string> =
  `whatsapp-message-${TMessageId}`;

export function whatsappMessageMotionTarget<TMessageId extends string>(
  messageId: TMessageId,
): WhatsAppMessageMotionTarget<TMessageId> {
  return `whatsapp-message-${messageId}`;
}

export function narrativeStageMotionTarget(
  stage: HeroNarrativeStage,
): HeroNarrativeStage {
  return stage;
}
