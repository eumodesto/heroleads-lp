import Image from "next/image";
import type { HeroConversationMessage } from "../data/hero-conversation";
import {
  heroAdCardCopy,
  heroLead,
  heroProperty,
  heroPropertyPreviewCopy,
} from "../data/hero-conversation";
import { heroMobileMessageMotionTarget } from "./hero-mobile-motion-config";
import { ChatImage } from "../phone/ChatImage";
import { PropertyHeroImage } from "../phone/PropertyHeroImage";

const ICON_PATH = "/icons/whatsapp-screen";

function DoubleCheckIcon() {
  return (
    <Image
      src={`${ICON_PATH}/double-check.svg`}
      alt=""
      width={14}
      height={9}
      className="h-[9px] w-[14px] opacity-80"
    />
  );
}

function MessageMeta({ time, outgoing = false }: { time: string; outgoing?: boolean }) {
  return (
    <div className="mt-1.5 flex items-center justify-end gap-1">
      <span className="font-hl-mono text-[10px] font-medium leading-none text-hl-subtle opacity-[var(--hl-opacity-subtle)]">
        {time}
      </span>
      {outgoing ? <DoubleCheckIcon /> : null}
    </div>
  );
}

function MobilePropertyAdCard() {
  return (
    <div className="mt-2 overflow-hidden rounded-[var(--hl-radius-md)] border border-hl-border bg-hl-surface-raised shadow-hl-xs">
      <div className="relative h-[72px] w-full overflow-hidden bg-hl-surface">
        <PropertyHeroImage variant="exterior" />
      </div>
      <div className="space-y-1 px-2.5 py-2">
        <p className="font-hl-body text-[12px] font-semibold leading-[var(--hl-leading-snug)] text-hl-foreground">
          {heroAdCardCopy.title}
        </p>
        <p className="font-hl-body text-[10px] font-medium text-hl-muted">
          {heroAdCardCopy.location}
        </p>
        <div className="flex items-center justify-between gap-2 pt-0.5">
          <p className="font-hl-body text-[12px] font-bold text-hl-green-dark">
            {heroAdCardCopy.price}
          </p>
          <span className="rounded-[var(--hl-radius-sm)] bg-hl-success-bg px-1.5 py-0.5 font-hl-mono text-[9px] font-semibold uppercase tracking-[var(--hl-tracking-wide)] text-hl-green-dark">
            {heroProperty.type}
          </span>
        </div>
      </div>
    </div>
  );
}

function MobilePropertyPreviewCard() {
  return (
    <div className="mt-2 overflow-hidden rounded-[var(--hl-radius-md)] border border-hl-green-muted-border bg-hl-surface-raised shadow-hl-xs">
      <div className="relative h-[68px] w-full overflow-hidden bg-hl-surface">
        <PropertyHeroImage variant="preview" />
      </div>
      <div className="space-y-1 border-t border-hl-border px-2.5 py-2">
        <p className="font-hl-mono text-[9px] font-semibold uppercase tracking-[var(--hl-tracking-wide)] text-hl-green-dark">
          {heroPropertyPreviewCopy.code}
        </p>
        <p className="font-hl-body text-[12px] font-semibold leading-[var(--hl-leading-snug)] text-hl-foreground">
          {heroPropertyPreviewCopy.title}
        </p>
        <p className="font-hl-body text-[10px] font-medium text-hl-muted">
          {heroPropertyPreviewCopy.specs}
        </p>
        <p className="font-hl-body text-[12px] font-bold text-hl-foreground">
          {heroPropertyPreviewCopy.price}
        </p>
      </div>
    </div>
  );
}

function MobileCondoImage() {
  return (
    <div className="relative mb-2 h-[80px] w-full overflow-hidden rounded-[var(--hl-radius-md)] bg-hl-surface">
      <ChatImage imageKey="condominiumHero" alt="" objectPosition="center center" />
    </div>
  );
}

function MobileMapsCard() {
  return (
    <div className="mt-2 overflow-hidden rounded-[var(--hl-radius-md)] border border-hl-border bg-hl-surface-raised shadow-hl-xs">
      <div className="relative h-[64px] w-full overflow-hidden bg-hl-surface">
        <div
          className="absolute inset-0 opacity-90"
          style={{
            backgroundImage:
              "linear-gradient(var(--hl-color-border) 1px, transparent 1px), linear-gradient(90deg, var(--hl-color-border) 1px, transparent 1px)",
            backgroundSize: "14px 14px",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-hl-white/30 to-hl-border/55" />
        <div className="absolute left-1/2 top-[42%] flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
          <Image
            src="/images/hero/icon-map-gray.svg"
            alt=""
            width={22}
            height={26}
            className="h-[26px] w-[22px] drop-shadow-hl-sm"
          />
        </div>
      </div>
      <div className="space-y-0.5 px-2.5 py-2">
        <p className="font-hl-body text-[12px] font-semibold text-hl-foreground">
          {heroProperty.condominium}
        </p>
        <p className="font-hl-body text-[10px] font-medium text-hl-muted">
          {heroProperty.city}, SP • {heroProperty.neighborhood}
        </p>
      </div>
    </div>
  );
}

type HeroMobileChatMessageProps = {
  message: HeroConversationMessage;
};

export function HeroMobileChatMessage({ message }: HeroMobileChatMessageProps) {
  const incoming = message.sender === "amanda";
  const wideBubble =
    message.kind === "lead-ad" ||
    message.kind === "ana-property" ||
    message.kind === "condo-image" ||
    message.kind === "maps-location";

  return (
    <div
      data-motion={heroMobileMessageMotionTarget(message.id)}
      data-whatsapp-message={message.id}
      data-scroll-step={message.step}
      className={`relative z-10 flex ${incoming ? "justify-start" : "justify-end"}`}
    >
      <div
        className={`whitespace-pre-line px-3.5 py-3 shadow-hl-xs ${
          wideBubble ? "max-w-[min(92%,18.5rem)]" : "max-w-[min(88%,17rem)]"
        } ${
          incoming
            ? "rounded-[var(--hl-radius-lg)] rounded-tl-[var(--hl-radius-sm)] bg-hl-surface-raised text-hl-foreground"
            : "rounded-[var(--hl-radius-lg)] rounded-tr-[var(--hl-radius-sm)] bg-hl-success-bg text-hl-foreground"
        }`}
      >
        {incoming && message.kind === "lead-ad" ? (
          <p className="mb-1 font-hl-body text-[12px] font-semibold text-hl-green-accent">
            {heroLead.name}
          </p>
        ) : null}

        {message.kind === "lead-ad" ? (
          <>
            <p className="font-hl-body text-[length:var(--hl-text-sm)] font-medium leading-[var(--hl-leading-snug)]">
              {message.text}
            </p>
            <MobilePropertyAdCard />
          </>
        ) : null}

        {message.kind === "ana-property" ? (
          <>
            <p className="font-hl-body text-[length:var(--hl-text-sm)] font-medium leading-[var(--hl-leading-snug)]">
              {message.text}
            </p>
            <MobilePropertyPreviewCard />
          </>
        ) : null}

        {message.kind === "maps-location" ? (
          <>
            <p className="font-hl-body text-[length:var(--hl-text-sm)] font-medium leading-[var(--hl-leading-snug)]">
              {message.text}
            </p>
            <MobileMapsCard />
          </>
        ) : null}

        {message.kind === "condo-image" ? (
          <>
            <MobileCondoImage />
            <p className="font-hl-body text-[length:var(--hl-text-sm)] font-medium leading-[var(--hl-leading-snug)]">
              {message.text}
            </p>
          </>
        ) : null}

        {message.kind === "text-incoming" || message.kind === "text-outgoing" ? (
          <p className="font-hl-body text-[length:var(--hl-text-sm)] font-medium leading-[var(--hl-leading-snug)]">
            {message.text}
          </p>
        ) : null}

        <MessageMeta time={message.time} outgoing={!incoming} />
      </div>
    </div>
  );
}
