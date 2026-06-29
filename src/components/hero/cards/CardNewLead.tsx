import type { HeroCardSlot } from "@/data/hero-layout";
import { heroNarrativeCards } from "../data/hero-conversation";
import { HeroCardFrame } from "./HeroCardFrame";
import {
  CardIconBadge,
  HERO_ICON_SIZE,
  IconSparkle,
  IconUser,
  StatusDot,
} from "./icons";

export function CardNewLead({ slot }: { slot: HeroCardSlot }) {
  const copy = heroNarrativeCards["new-lead"];

  return (
    <HeroCardFrame slot={slot} className="px-3.5 py-3">
      <div className="flex gap-3">
        <CardIconBadge size={38}>
          <IconUser size={HERO_ICON_SIZE.badgeLarge} />
        </CardIconBadge>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <p className="text-[10px] font-medium leading-none text-[#1f2937]">
              {copy.title}
            </p>
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#ecfdf5] px-2 py-0.5 text-[7.5px] font-semibold uppercase leading-none tracking-[0.02em] text-[#15803d]">
              <IconSparkle size={9} className="size-[9px]" />
              Novo contato
            </span>
          </div>
          <p className="mt-1 text-[13px] font-bold leading-[1.15] tracking-[-0.02em] text-[#111827]">
            {copy.line1}
          </p>
          <div className="mt-1.5 flex items-center justify-between gap-2">
            <p className="text-[9px] font-medium text-[#6b7280]">{copy.line2}</p>
            <p className="flex items-center gap-1 text-[8px] font-medium text-[#9ca3af]">
              <StatusDot className="size-1 bg-[#9ca3af]" />
              Agora
            </p>
          </div>
        </div>
      </div>
    </HeroCardFrame>
  );
}
