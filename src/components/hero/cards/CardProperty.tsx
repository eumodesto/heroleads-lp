import Image from "next/image";
import type { HeroCardSlot } from "@/data/hero-layout";
import {
  heroNarrativeCards,
  heroProperty,
} from "../data/hero-conversation";
import { HeroCardFrame } from "./HeroCardFrame";
import { ChatImage } from "../phone/ChatImage";
import { CardIconBadge, IconHouseListing } from "./icons";

export function CardProperty({ slot }: { slot: HeroCardSlot }) {
  const copy = heroNarrativeCards.property;

  return (
    <HeroCardFrame slot={slot} className="p-3">
      <div className="flex items-center gap-2">
        <CardIconBadge size={26}>
          <IconHouseListing size={14} className="size-[14px]" />
        </CardIconBadge>
        <p className="text-[10px] font-semibold leading-none tracking-[-0.01em] text-[#111827]">
          {copy.title}
        </p>
      </div>

      <div className="mt-2.5 flex gap-2.5">
        <div className="relative h-[88px] w-[114px] shrink-0 overflow-hidden rounded-[11px] bg-[#e5e7eb] ring-1 ring-[#eef2ee]">
          <ChatImage imageKey="propertyExterior" alt="" objectPosition="center center" />
        </div>

        <div className="flex min-w-0 flex-1 flex-col">
          <p className="text-[13px] font-bold leading-none tracking-[-0.02em] text-[#111827]">
            {copy.line1}
          </p>
          <p className="mt-2 flex items-center gap-1 text-[9px] font-medium text-[#6b7280]">
            <Image
              src="/images/hero/icon-bedroom-gray.svg"
              alt=""
              width={13}
              height={10}
              className="h-2.5 w-[13px] shrink-0"
            />
            {heroProperty.bedrooms} quartos
          </p>
          <p className="mt-1 text-[9px] font-medium leading-tight text-[#6b7280]">
            {copy.line2}
          </p>
          <p className="mt-auto text-[14px] font-bold leading-none tracking-[-0.02em] text-[#111827]">
            {heroProperty.price}
          </p>
          <span className="mt-1.5 self-end rounded-[6px] bg-[#ecfdf5] px-1.5 py-0.5 text-[7px] font-bold leading-none tracking-[0.04em] text-[#15803d]">
            {heroProperty.code}
          </span>
        </div>
      </div>
    </HeroCardFrame>
  );
}
