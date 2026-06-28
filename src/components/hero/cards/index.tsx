import type { HeroCardSlot, HeroCardSlotId } from "@/data/hero-layout";
import { HERO_CARD_SLOTS } from "@/data/hero-layout";
import { CardAiActive } from "./CardAiActive";
import { CardAppointment } from "./CardAppointment";
import { CardAutomation } from "./CardAutomation";
import { CardConversion } from "./CardConversion";
import { CardNewLead } from "./CardNewLead";
import { CardProperty } from "./CardProperty";

const CARD_COMPONENTS: Record<
  HeroCardSlotId,
  React.ComponentType<{ slot: HeroCardSlot }>
> = {
  "ai-active": CardAiActive,
  "new-lead": CardNewLead,
  automation: CardAutomation,
  property: CardProperty,
  appointment: CardAppointment,
  conversion: CardConversion,
};

export function HeroCards() {
  return (
    <>
      {HERO_CARD_SLOTS.map((slot) => {
        const Card = CARD_COMPONENTS[slot.id];
        return <Card key={slot.id} slot={slot} />;
      })}
    </>
  );
}
