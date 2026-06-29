import type { HeroCardSlot } from "@/data/hero-layout";
import { heroNarrativeCards } from "../data/hero-conversation";
import { HERO_MOTION } from "../motion/hero-motion-config";
import { HeroCardFrame } from "./HeroCardFrame";
import {
  CardIconBadge,
  HERO_ICON_SIZE,
  IconCalendar,
  IconCheck,
} from "./icons";

export function CardAppointment({ slot }: { slot: HeroCardSlot }) {
  const copy = heroNarrativeCards.appointment;

  return (
    <HeroCardFrame slot={slot} className="p-3">
      <div className="flex items-center justify-between">
        <p className="text-[10px] font-semibold leading-none tracking-[-0.01em] text-[#111827]">
          {copy.title}
        </p>
        <CardIconBadge size={28}>
          <IconCalendar size={HERO_ICON_SIZE.badgeSmall} />
        </CardIconBadge>
      </div>

      <div className="mt-2.5 flex items-center gap-2.5">
        <CardIconBadge size={36}>
          <IconCheck size={HERO_ICON_SIZE.badgeLarge} />
        </CardIconBadge>
        <div className="min-w-0">
          <p className="text-[15px] font-bold leading-none tracking-[-0.02em] text-[#111827]">
            {copy.line1}
          </p>
          <p
            data-motion={HERO_MOTION.appointmentStatus}
            className="mt-1 text-[9px] font-semibold leading-none text-[#16a34a]"
          >
            {copy.line2}
          </p>
        </div>
      </div>
    </HeroCardFrame>
  );
}
