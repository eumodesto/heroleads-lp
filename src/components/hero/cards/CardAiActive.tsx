import Image from "next/image";
import type { HeroCardSlot } from "@/data/hero-layout";
import { HeroCardFrame } from "./HeroCardFrame";
import { CardIconBadge, StatusDot } from "./icons";

export function CardAiActive({ slot }: { slot: HeroCardSlot }) {
  return (
    <HeroCardFrame slot={slot} className="px-3.5 pb-3 pt-2.5">
      <p className="text-[10px] font-medium leading-none tracking-[-0.01em] text-[#1f2937]">
        IA em atendimento
      </p>
      <div className="mt-2 flex items-center gap-2.5">
        <CardIconBadge size={36}>
          <Image
            src="/images/hero/icon-ai-agent.svg"
            alt=""
            width={22}
            height={20}
            className="h-5 w-[22px]"
          />
        </CardIconBadge>
        <div className="min-w-0 flex-1">
          <p className="text-[13px] font-bold leading-none tracking-[-0.02em] text-[#111827]">
            Ana IA ativa
          </p>
          <p className="mt-1 flex items-center gap-1 text-[9px] font-medium text-[#6b7280]">
            <Image
              src="/images/hero/icon-response-gray.svg"
              alt=""
              width={8}
              height={11}
              className="h-[11px] w-2 shrink-0"
            />
            Resposta em 4s
          </p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#ecfdf5] px-2.5 py-1 text-[8px] font-semibold leading-none text-[#15803d]">
          <StatusDot className="size-1.5" />
          Atendimento ativo
        </span>
      </div>
    </HeroCardFrame>
  );
}
