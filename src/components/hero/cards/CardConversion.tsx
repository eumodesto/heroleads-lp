import Image from "next/image";
import type { HeroCardSlot } from "@/data/hero-layout";
import { HERO_MOTION } from "../motion/hero-motion-config";
import { HeroCardFrame } from "./HeroCardFrame";
import { CardIconBadge } from "./icons";

export function CardConversion({ slot }: { slot: HeroCardSlot }) {
  return (
    <HeroCardFrame slot={slot} className="p-3">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <CardIconBadge size={24}>
              <Image
                src="/images/hero/icon-conversion.svg"
                alt=""
                width={16}
                height={11}
                className="h-[11px] w-4"
              />
            </CardIconBadge>
            <p className="text-[10px] font-bold leading-none tracking-[-0.01em] text-[#111827]">
              Conversão
            </p>
          </div>
          <p
            data-motion={HERO_MOTION.conversionValue}
            className="mt-2 text-[21px] font-bold leading-none tracking-[-0.03em] text-[#111827]"
          >
            +38%
          </p>
          <p className="mt-1 text-[9px] font-medium leading-none text-[#6b7280]">
            visitas agendadas
          </p>
        </div>
        <div
          data-motion={HERO_MOTION.conversionChart}
          className="flex h-[58px] w-[92px] shrink-0 items-end justify-end"
        >
          <Image
            src="/images/hero/icon-chart.svg"
            alt=""
            width={92}
            height={63}
            className="h-[58px] w-[85px] object-contain object-bottom"
          />
        </div>
      </div>
    </HeroCardFrame>
  );
}
