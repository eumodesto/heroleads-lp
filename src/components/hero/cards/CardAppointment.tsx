import Image from "next/image";
import type { HeroCardSlot } from "@/data/hero-layout";
import { HERO_MOTION } from "../motion/hero-motion-config";
import { HeroCardFrame } from "./HeroCardFrame";
import {
  CardIconBadge,
  HERO_ICON_SIZE,
  IconHome,
  IconUser,
} from "./icons";

export function CardAppointment({ slot }: { slot: HeroCardSlot }) {
  return (
    <HeroCardFrame slot={slot} className="p-3">
      <div className="flex items-center justify-between">
        <p className="text-[10px] font-semibold leading-none tracking-[-0.01em] text-[#111827]">
          Agendamento de visita
        </p>
        <CardIconBadge size={28}>
          <Image
            src="/images/hero/icon-calendar.svg"
            alt=""
            width={16}
            height={16}
            className="size-4"
          />
        </CardIconBadge>
      </div>

      <div className="mt-2 flex items-center gap-2.5">
        <CardIconBadge size={36}>
          <IconUser size={HERO_ICON_SIZE.badgeLarge} />
        </CardIconBadge>
        <p className="text-[15px] font-bold leading-none tracking-[-0.02em] text-[#111827]">
          Amanda
        </p>
      </div>

      <div className="mt-2.5 flex items-stretch gap-2.5 border-t border-[#eef2ee] pt-2.5">
        <div className="min-w-0 flex-1 space-y-1.5">
          <p className="flex items-center gap-1 text-[8.5px] font-medium leading-tight text-[#6b7280]">
            <Image
              src="/images/hero/icon-map-gray.svg"
              alt=""
              width={10}
              height={12}
              className="h-3 w-2.5 shrink-0"
            />
            Sorocaba
          </p>
          <p className="flex items-start gap-1 text-[8.5px] font-medium leading-tight text-[#6b7280]">
            <IconHome size={12} className="mt-0.5 shrink-0 text-[#9ca3af]" />
            <span className="line-clamp-2">Sobrado Condomínio De France</span>
          </p>
        </div>
        <div className="w-px shrink-0 bg-[#e5ebe6]" />
        <div className="shrink-0 pr-0.5 text-right">
          <p className="text-[14px] font-bold leading-none tracking-[-0.02em] text-[#111827]">
            29 Jun
          </p>
          <p
            data-motion={HERO_MOTION.appointmentStatus}
            className="mt-1 text-[8.5px] font-semibold leading-none text-[#16a34a]"
          >
            Daqui a 2 dias
          </p>
        </div>
      </div>
    </HeroCardFrame>
  );
}
