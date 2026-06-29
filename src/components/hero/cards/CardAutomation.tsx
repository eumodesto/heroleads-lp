import Image from "next/image";
import type { HeroCardSlot } from "@/data/hero-layout";
import { HERO_MOTION } from "../motion/hero-motion-config";
import { HeroCardFrame } from "./HeroCardFrame";
import {
  CardIconBadge,
  HERO_ICON_SIZE,
  IconAutomationCheck,
  IconFlowPerson,
} from "./icons";

const FLOW_CIRCLE = 54;

function FlowStep({
  icon,
  label,
}: {
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <div className="flex w-[60px] flex-col items-center">
      <div
        className="grid place-items-center rounded-full bg-[#f0fdf4] text-[#22c55e]"
        style={{ width: FLOW_CIRCLE, height: FLOW_CIRCLE }}
      >
        {icon}
      </div>
      <span className="mt-2 text-[10px] font-medium leading-none text-[#334155]">
        {label}
      </span>
    </div>
  );
}

function FlowArrowRow() {
  return (
    <div className="flex shrink-0 items-center" style={{ height: FLOW_CIRCLE }}>
      <Image
        src="/images/hero/icon-arrow.svg"
        alt=""
        width={36}
        height={23}
        className="h-[10px] w-9 object-contain"
      />
    </div>
  );
}

export function CardAutomation({ slot }: { slot: HeroCardSlot }) {
  return (
    <HeroCardFrame slot={slot} className="px-3.5 pb-3 pt-3">
      <div className="flex items-center justify-center gap-2">
        <CardIconBadge size={24}>
          <Image
            src="/images/hero/icon-automation.svg"
            alt=""
            width={16}
            height={14}
            className="h-3.5 w-4"
          />
        </CardIconBadge>
        <p className="text-[12px] font-bold leading-none tracking-[-0.02em] text-[#0f172a]">
          Automação
        </p>
      </div>

      <div
        data-motion={HERO_MOTION.automationFlow}
        className="mt-3 flex items-start justify-center"
      >
        <FlowStep icon={<IconFlowPerson size={HERO_ICON_SIZE.flow} />} label="Lead" />
        <FlowArrowRow />
        <FlowStep
          icon={
            <Image
              src="/images/hero/icon-ai-agent.svg"
              alt=""
              width={28}
              height={25}
              className="h-[25px] w-7"
            />
          }
          label="IA"
        />
        <FlowArrowRow />
        <FlowStep
          icon={
            <Image
              src="/images/hero/icon-calendar.svg"
              alt=""
              width={28}
              height={29}
              className="h-[29px] w-7"
            />
          }
          label="Agenda"
        />
      </div>

      <div className="mt-3 flex items-center justify-center gap-1.5 text-[9px] font-normal leading-none text-[#64748b]">
        <CardIconBadge size={16}>
          <IconAutomationCheck size={10} />
        </CardIconBadge>
        Processo automatizado
      </div>
    </HeroCardFrame>
  );
}
