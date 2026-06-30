import Image from "next/image";
import type { ReactNode } from "react";
import type { HeroCardSlotId } from "@/data/hero-layout";
import {
  heroLead,
  heroNarrativeCards,
  heroProperty,
  HERO_SCENE_CARD_IDS,
} from "../data/hero-conversation";
import { heroMobileCardMotionTarget } from "./hero-mobile-motion-config";
import { ChatImage } from "../phone/ChatImage";
import {
  CardIconBadge,
  HERO_ICON_SIZE,
  IconAutomationCheck,
  IconCalendar,
  IconCheck,
  IconFlowPerson,
  IconHouseListing,
  IconSparkle,
  IconUser,
  StatusDot,
} from "../cards/icons";

function CardShell({ children }: { children: ReactNode }) {
  return (
    <article className="rounded-[var(--hl-radius-xl)] border border-hl-border bg-hl-surface-raised px-4 py-3 shadow-hl-sm">
      {children}
    </article>
  );
}

function NewLeadCard() {
  const copy = heroNarrativeCards["new-lead"];

  return (
    <CardShell>
      <div className="flex gap-3">
        <CardIconBadge size={38}>
          <IconUser size={HERO_ICON_SIZE.badgeLarge} />
        </CardIconBadge>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <p className="font-hl-mono text-[9px] font-medium uppercase tracking-[var(--hl-tracking-wide)] text-hl-subtle">
              {copy.title}
            </p>
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-hl-success-bg px-2 py-0.5 font-hl-mono text-[8px] font-semibold uppercase text-hl-green-dark">
              <IconSparkle size={9} className="size-[9px]" />
              Novo
            </span>
          </div>
          <p className="mt-1.5 font-hl-body text-[15px] font-semibold leading-none text-hl-foreground">
            {heroLead.name}
          </p>
          <p className="mt-2 font-hl-body text-[11px] font-medium text-hl-muted">
            {copy.line2}
          </p>
        </div>
      </div>
    </CardShell>
  );
}

function PropertyCard() {
  const copy = heroNarrativeCards.property;

  return (
    <CardShell>
      <div className="flex items-center gap-2">
        <CardIconBadge size={26}>
          <IconHouseListing size={14} className="size-[14px]" />
        </CardIconBadge>
        <p className="font-hl-body text-[11px] font-semibold text-hl-foreground">
          {copy.title}
        </p>
      </div>
      <div className="mt-2.5 flex gap-2.5">
        <div className="relative h-[64px] w-[80px] shrink-0 overflow-hidden rounded-[var(--hl-radius-md)] bg-hl-surface">
          <ChatImage imageKey="propertyExterior" alt="" objectPosition="center center" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-hl-body text-[13px] font-bold text-hl-foreground">{copy.line1}</p>
          <p className="mt-1 font-hl-body text-[10px] font-medium text-hl-muted">{copy.line2}</p>
          <p className="mt-1.5 font-hl-body text-[13px] font-bold text-hl-foreground">
            {heroProperty.price}
          </p>
        </div>
      </div>
    </CardShell>
  );
}

function AiActiveCard() {
  return (
    <CardShell>
      <p className="font-hl-mono text-[9px] font-medium uppercase tracking-[var(--hl-tracking-wide)] text-hl-subtle">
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
          <p className="font-hl-body text-[14px] font-semibold text-hl-foreground">Ana IA ativa</p>
          <p className="mt-1 font-hl-body text-[10px] font-medium text-hl-muted">
            Resposta em 4s
          </p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-hl-success-bg px-2 py-1 font-hl-mono text-[8px] font-semibold text-hl-green-dark">
          <StatusDot className="size-1.5 bg-hl-green-dark" />
          Ativo
        </span>
      </div>
    </CardShell>
  );
}

function AutomationCard() {
  return (
    <CardShell>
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
        <p className="font-hl-body text-[12px] font-bold text-hl-foreground">Automação</p>
      </div>
      <div className="mt-3 flex items-center justify-center gap-2">
        <div className="flex flex-col items-center gap-1">
          <CardIconBadge size={40}>
            <IconFlowPerson size={HERO_ICON_SIZE.flow} />
          </CardIconBadge>
          <span className="font-hl-body text-[10px] font-medium text-hl-muted">Lead</span>
        </div>
        <Image
          src="/images/hero/icon-arrow.svg"
          alt=""
          width={24}
          height={12}
          className="h-2 w-6 object-contain opacity-70"
        />
        <div className="flex flex-col items-center gap-1">
          <CardIconBadge size={40}>
            <Image
              src="/images/hero/icon-ai-agent.svg"
              alt=""
              width={22}
              height={20}
              className="h-5 w-[22px]"
            />
          </CardIconBadge>
          <span className="font-hl-body text-[10px] font-medium text-hl-muted">IA</span>
        </div>
        <Image
          src="/images/hero/icon-arrow.svg"
          alt=""
          width={24}
          height={12}
          className="h-2 w-6 object-contain opacity-70"
        />
        <div className="flex flex-col items-center gap-1">
          <CardIconBadge size={40}>
            <IconCalendar size={HERO_ICON_SIZE.badgeSmall} />
          </CardIconBadge>
          <span className="font-hl-body text-[10px] font-medium text-hl-muted">Agenda</span>
        </div>
      </div>
      <p className="mt-2 flex items-center justify-center gap-1.5 font-hl-body text-[10px] text-hl-muted">
        <CardIconBadge size={16}>
          <IconAutomationCheck size={10} />
        </CardIconBadge>
        Processo automatizado
      </p>
    </CardShell>
  );
}

function AppointmentCard() {
  const copy = heroNarrativeCards.appointment;

  return (
    <CardShell>
      <div className="flex items-center justify-between">
        <p className="font-hl-body text-[11px] font-semibold text-hl-foreground">{copy.title}</p>
        <CardIconBadge size={28}>
          <IconCalendar size={HERO_ICON_SIZE.badgeSmall} />
        </CardIconBadge>
      </div>
      <div className="mt-2.5 flex items-center gap-2.5">
        <CardIconBadge size={36}>
          <IconCheck size={HERO_ICON_SIZE.badgeLarge} />
        </CardIconBadge>
        <div>
          <p className="font-hl-body text-[15px] font-bold text-hl-foreground">{copy.line1}</p>
          <p className="mt-1 font-hl-body text-[10px] font-semibold text-hl-green-dark">
            {copy.line2}
          </p>
        </div>
      </div>
    </CardShell>
  );
}

function ConversionCard() {
  return (
    <CardShell>
      <div className="flex items-start justify-between gap-2">
        <div>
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
            <p className="font-hl-body text-[11px] font-bold text-hl-foreground">Conversão</p>
          </div>
          <p className="mt-2 font-hl-display text-[22px] font-bold text-hl-foreground">+38%</p>
          <p className="mt-1 font-hl-body text-[10px] font-medium text-hl-muted">
            visitas agendadas
          </p>
        </div>
        <Image
          src="/images/hero/icon-chart.svg"
          alt=""
          width={80}
          height={52}
          className="h-[52px] w-[72px] object-contain object-bottom"
        />
      </div>
    </CardShell>
  );
}

const CARD_CONTENT: Record<HeroCardSlotId, () => ReactNode> = {
  "new-lead": NewLeadCard,
  property: PropertyCard,
  "ai-active": AiActiveCard,
  automation: AutomationCard,
  appointment: AppointmentCard,
  conversion: ConversionCard,
};

function HeroMobileNarrativeCard({ id }: { id: HeroCardSlotId }) {
  const Card = CARD_CONTENT[id];
  return <Card />;
}

export function HeroMobileNarrativeCards() {
  return (
    <div className="relative mx-auto h-[108px] w-[calc(100%-40px)] max-w-[390px]">
      {HERO_SCENE_CARD_IDS.map((id) => (
        <div
          key={id}
          data-motion={heroMobileCardMotionTarget(id)}
          className="absolute inset-0"
        >
          <HeroMobileNarrativeCard id={id} />
        </div>
      ))}
    </div>
  );
}
