import Image from "next/image";
import type { ReactNode } from "react";
import type { HeroCardSlotId } from "@/data/hero-layout";
import {
  getHeroSceneCardRevealOrder,
  heroLead,
  heroNarrativeCards,
  heroProperty,
} from "../data/hero-conversation";
import { heroMobileCardMotionTarget } from "./hero-mobile-motion-config";
import { ChatImage } from "../phone/ChatImage";
import {
  CardIconBadge,
  IconAutomationCheck,
  IconCalendar,
  IconCheck,
  IconFlowPerson,
  IconHouseListing,
  IconSparkle,
  IconUser,
  StatusDot,
} from "../cards/icons";

/** Slot fixo dos cards narrativos no mobile (largura do chat). */
export const MOBILE_NARRATIVE_CARD_SLOT = {
  height: 108,
  width: "calc(100% - 40px)",
  maxWidth: 390,
} as const;

/** Tipografia compartilhada entre os 6 cards. */
const MOBILE_CARD_TYPE = {
  eyebrow:
    "font-hl-mono text-[9px] font-medium uppercase leading-none tracking-[var(--hl-tracking-wide)] text-hl-subtle",
  title: "font-hl-body text-[11px] font-semibold leading-none text-hl-foreground",
  body: "font-hl-body text-[13px] font-bold leading-tight text-hl-foreground",
  meta: "font-hl-body text-[10px] font-medium leading-tight text-hl-muted",
  metric: "font-hl-display text-[20px] font-bold leading-none text-hl-foreground",
  flowLabel: "font-hl-body text-[9px] font-medium leading-none text-hl-muted",
  footer: "font-hl-body text-[9px] font-medium leading-none text-hl-muted",
  pill: "font-hl-mono text-[8px] font-semibold uppercase leading-none",
} as const;

/** Ícones e miniaturas — mesma escala em todos os cards. */
const MOBILE_CARD_ICON = {
  badgePrimary: 32,
  badgeHeader: 24,
  badgeFooter: 14,
  iconPrimary: 18,
  iconHeader: 14,
  iconFooter: 9,
  thumbnailH: 48,
  thumbnailW: 62,
  flowCircle: 28,
  flowStepWidth: 36,
  flowArrowWidth: 18,
  iconFlow: 14,
  chartH: 44,
  chartW: 64,
} as const;

function MobileCardShell({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <article
      className={`flex h-full w-full flex-col overflow-hidden rounded-[var(--hl-radius-xl)] border border-hl-border bg-hl-surface-raised px-[var(--hl-space-3)] py-[var(--hl-space-2)] shadow-hl-sm ${className}`}
    >
      {children}
    </article>
  );
}

function CardHeaderRow({
  icon,
  title,
  trailing,
  centered = false,
}: {
  icon?: ReactNode;
  title: string;
  trailing?: ReactNode;
  centered?: boolean;
}) {
  return (
    <div
      className={`flex min-h-[24px] shrink-0 items-center gap-[var(--hl-space-2)] ${
        centered ? "justify-center" : "justify-between"
      }`}
    >
      <div className={`flex min-w-0 items-center gap-[var(--hl-space-2)] ${centered ? "" : "flex-1"}`}>
        {icon}
        <p className={`${MOBILE_CARD_TYPE.title} ${centered ? "" : "truncate"}`}>{title}</p>
      </div>
      {!centered && trailing ? <div className="shrink-0">{trailing}</div> : null}
    </div>
  );
}

function NewLeadCard() {
  const copy = heroNarrativeCards["new-lead"];

  return (
    <MobileCardShell>
      <div className="flex min-h-0 flex-1 items-center gap-[var(--hl-space-3)]">
        <CardIconBadge size={MOBILE_CARD_ICON.badgePrimary} className="shrink-0">
          <IconUser size={MOBILE_CARD_ICON.iconPrimary} />
        </CardIconBadge>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-[var(--hl-space-2)]">
            <p className={MOBILE_CARD_TYPE.eyebrow}>{copy.title}</p>
            <span className="inline-flex shrink-0 items-center gap-0.5 rounded-full bg-hl-success-bg px-1.5 py-0.5 text-hl-green-dark">
              <IconSparkle size={MOBILE_CARD_ICON.iconFooter} className="size-[9px]" />
              <span className={MOBILE_CARD_TYPE.pill}>Novo</span>
            </span>
          </div>
          <p className={`mt-1 ${MOBILE_CARD_TYPE.body} truncate`}>{heroLead.name}</p>
          <p className={`mt-1 ${MOBILE_CARD_TYPE.meta} line-clamp-2`}>{copy.line2}</p>
        </div>
      </div>
    </MobileCardShell>
  );
}

function PropertyCard() {
  const copy = heroNarrativeCards.property;

  return (
    <MobileCardShell>
      <CardHeaderRow
        icon={
          <CardIconBadge size={MOBILE_CARD_ICON.badgeHeader}>
            <IconHouseListing size={MOBILE_CARD_ICON.iconHeader} />
          </CardIconBadge>
        }
        title={copy.title}
      />
      <div className="mt-[var(--hl-space-2)] flex min-h-0 flex-1 items-center gap-[var(--hl-space-2)]">
        <div
          className="relative shrink-0 overflow-hidden rounded-[var(--hl-radius-md)] bg-hl-surface"
          style={{
            width: MOBILE_CARD_ICON.thumbnailW,
            height: MOBILE_CARD_ICON.thumbnailH,
          }}
        >
          <ChatImage imageKey="propertyExterior" alt="" objectPosition="center center" />
        </div>
        <div className="min-w-0 flex-1">
          <p className={`${MOBILE_CARD_TYPE.body} truncate`}>{copy.line1}</p>
          <p className={`mt-0.5 ${MOBILE_CARD_TYPE.meta} truncate`}>{copy.line2}</p>
          <p className={`mt-0.5 ${MOBILE_CARD_TYPE.body} truncate`}>{heroProperty.price}</p>
        </div>
      </div>
    </MobileCardShell>
  );
}

function AiActiveCard() {
  return (
    <MobileCardShell>
      <p className={MOBILE_CARD_TYPE.eyebrow}>IA em atendimento</p>
      <div className="mt-[var(--hl-space-2)] flex min-h-0 flex-1 items-center gap-[var(--hl-space-2)]">
        <CardIconBadge size={MOBILE_CARD_ICON.badgePrimary} className="shrink-0">
          <Image
            src="/images/hero/icon-ai-agent.svg"
            alt=""
            width={MOBILE_CARD_ICON.iconPrimary}
            height={MOBILE_CARD_ICON.iconPrimary}
            className="size-[18px]"
          />
        </CardIconBadge>
        <div className="min-w-0 flex-1">
          <p className={`${MOBILE_CARD_TYPE.body} truncate`}>Ana IA ativa</p>
          <p className={`mt-0.5 ${MOBILE_CARD_TYPE.meta}`}>Resposta em 4s</p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-0.5 rounded-full bg-hl-success-bg px-1.5 py-0.5 text-hl-green-dark">
          <StatusDot className="size-1.5 bg-hl-green-dark" />
          <span className={MOBILE_CARD_TYPE.pill}>Ativo</span>
        </span>
      </div>
    </MobileCardShell>
  );
}

function AutomationFlowStep({
  icon,
  label,
  stepWidth,
  circleSize,
}: {
  icon: ReactNode;
  label: string;
  stepWidth: number;
  circleSize: number;
}) {
  return (
    <div className="flex flex-col items-center" style={{ width: stepWidth }}>
      <div
        className="grid place-items-center rounded-full bg-hl-success-bg text-hl-green-accent"
        style={{ width: circleSize, height: circleSize }}
      >
        {icon}
      </div>
      <span className={`mt-0.5 w-full text-center ${MOBILE_CARD_TYPE.flowLabel}`}>{label}</span>
    </div>
  );
}

function AutomationFlowArrow({
  arrowWidth,
  circleSize,
}: {
  arrowWidth: number;
  circleSize: number;
}) {
  return (
    <div
      className="flex shrink-0 items-center justify-center"
      style={{ width: arrowWidth, height: circleSize }}
    >
      <Image
        src="/images/hero/icon-arrow.svg"
        alt=""
        width={arrowWidth}
        height={8}
        className="h-2 w-[18px] object-contain opacity-70"
      />
    </div>
  );
}

function AutomationCard() {
  const { flowCircle, flowStepWidth, flowArrowWidth, iconFlow } = MOBILE_CARD_ICON;

  return (
    <MobileCardShell className="justify-between">
      <CardHeaderRow
        centered
        icon={
          <CardIconBadge size={MOBILE_CARD_ICON.badgeHeader}>
            <Image
              src="/images/hero/icon-automation.svg"
              alt=""
              width={MOBILE_CARD_ICON.iconHeader}
              height={12}
              className="h-3 w-3.5"
            />
          </CardIconBadge>
        }
        title="Automação"
      />
      <div className="flex items-start justify-center">
        <AutomationFlowStep
          stepWidth={flowStepWidth}
          circleSize={flowCircle}
          icon={<IconFlowPerson size={iconFlow} />}
          label="Lead"
        />
        <AutomationFlowArrow arrowWidth={flowArrowWidth} circleSize={flowCircle} />
        <AutomationFlowStep
          stepWidth={flowStepWidth}
          circleSize={flowCircle}
          icon={
            <Image
              src="/images/hero/icon-ai-agent.svg"
              alt=""
              width={iconFlow}
              height={iconFlow}
              className="size-3.5"
            />
          }
          label="IA"
        />
        <AutomationFlowArrow arrowWidth={flowArrowWidth} circleSize={flowCircle} />
        <AutomationFlowStep
          stepWidth={flowStepWidth}
          circleSize={flowCircle}
          icon={
            <Image
              src="/images/hero/icon-calendar.svg"
              alt=""
              width={iconFlow}
              height={iconFlow}
              className="size-3.5"
            />
          }
          label="Agenda"
        />
      </div>
      <div className="flex items-center justify-center gap-[var(--hl-space-1)]">
        <CardIconBadge size={MOBILE_CARD_ICON.badgeFooter}>
          <IconAutomationCheck size={MOBILE_CARD_ICON.iconFooter} />
        </CardIconBadge>
        <span className={MOBILE_CARD_TYPE.footer}>Processo automatizado</span>
      </div>
    </MobileCardShell>
  );
}

function AppointmentCard() {
  const copy = heroNarrativeCards.appointment;

  return (
    <MobileCardShell>
      <CardHeaderRow
        title={copy.title}
        trailing={
          <CardIconBadge size={MOBILE_CARD_ICON.badgeHeader}>
            <IconCalendar size={MOBILE_CARD_ICON.iconHeader} />
          </CardIconBadge>
        }
      />
      <div className="mt-[var(--hl-space-2)] flex min-h-0 flex-1 items-center gap-[var(--hl-space-2)]">
        <CardIconBadge size={MOBILE_CARD_ICON.badgePrimary} className="shrink-0">
          <IconCheck size={MOBILE_CARD_ICON.iconPrimary} />
        </CardIconBadge>
        <div className="min-w-0">
          <p className={`${MOBILE_CARD_TYPE.body} truncate`}>{copy.line1}</p>
          <p className={`mt-0.5 ${MOBILE_CARD_TYPE.meta} font-semibold text-hl-green-dark`}>
            {copy.line2}
          </p>
        </div>
      </div>
    </MobileCardShell>
  );
}

function ConversionCard() {
  return (
    <MobileCardShell>
      <div className="flex min-h-0 flex-1 items-center justify-between gap-[var(--hl-space-2)]">
        <div className="min-w-0">
          <div className="flex items-center gap-[var(--hl-space-2)]">
            <CardIconBadge size={MOBILE_CARD_ICON.badgeHeader}>
              <Image
                src="/images/hero/icon-conversion.svg"
                alt=""
                width={MOBILE_CARD_ICON.iconHeader}
                height={10}
                className="h-2.5 w-3.5"
              />
            </CardIconBadge>
            <p className={MOBILE_CARD_TYPE.title}>Conversão</p>
          </div>
          <p className={`mt-1.5 ${MOBILE_CARD_TYPE.metric}`}>+38%</p>
          <p className={`mt-0.5 ${MOBILE_CARD_TYPE.meta}`}>visitas agendadas</p>
        </div>
        <Image
          src="/images/hero/icon-chart.svg"
          alt=""
          width={MOBILE_CARD_ICON.chartW}
          height={MOBILE_CARD_ICON.chartH}
          className="shrink-0 object-contain object-bottom"
          style={{
            width: MOBILE_CARD_ICON.chartW,
            height: MOBILE_CARD_ICON.chartH,
          }}
        />
      </div>
    </MobileCardShell>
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
  const cardOrder = getHeroSceneCardRevealOrder();

  return (
    <div
      className="relative mx-auto overflow-hidden"
      style={{
        height: MOBILE_NARRATIVE_CARD_SLOT.height,
        width: MOBILE_NARRATIVE_CARD_SLOT.width,
        maxWidth: MOBILE_NARRATIVE_CARD_SLOT.maxWidth,
      }}
    >
      {cardOrder.map((id) => (
        <div
          key={id}
          data-motion={heroMobileCardMotionTarget(id)}
          className="absolute inset-0 h-full w-full"
        >
          <HeroMobileNarrativeCard id={id} />
        </div>
      ))}
    </div>
  );
}
