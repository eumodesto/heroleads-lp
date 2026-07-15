import Image from "next/image";
import type { HeroConversationMessage } from "../data/hero-conversation";
import { heroLead } from "../data/hero-conversation";
import { whatsappMessageMotionTarget } from "../motion/hero-motion-config";
import { GoogleMapsLocationCard } from "./GoogleMapsLocationCard";
import { PropertyAdCard } from "./PropertyAdCard";
import { PropertyPreviewCard } from "./PropertyPreviewCard";
import { ChatImage } from "./ChatImage";

const ICON_PATH = "/icons/whatsapp-screen";

function WhatsAppIcon({
  name,
  className,
  size,
}: {
  name: string;
  className?: string;
  size: number;
}) {
  return (
    <Image
      src={`${ICON_PATH}/${name}.svg`}
      alt=""
      width={size}
      height={size}
      className={className}
    />
  );
}

type WhatsAppMessageProps = {
  message: HeroConversationMessage;
  motionTarget?: (messageId: string) => string;
  variant?: "phone" | "mobile";
};

export function WhatsAppMessage({
  message,
  motionTarget = whatsappMessageMotionTarget,
  variant = "phone",
}: WhatsAppMessageProps) {
  const isMobile = variant === "mobile";
  const incoming = message.sender === "amanda";
  const authorColor = isMobile ? "text-hl-green-accent" : "text-[#00a884]";
  const wideBubble =
    message.kind === "lead-ad" ||
    message.kind === "ana-property" ||
    message.kind === "condo-image" ||
    message.kind === "maps-location";

  const bubbleClasses = isMobile
    ? `whitespace-pre-line px-3.5 py-3 shadow-hl-xs font-hl-body text-[length:var(--hl-text-sm)] leading-[var(--hl-leading-snug)] ${
        wideBubble ? "max-w-[min(92%,18.5rem)]" : "max-w-[min(88%,17rem)]"
      } ${
        incoming
          ? "rounded-[var(--hl-radius-lg)] rounded-tl-[var(--hl-radius-sm)] bg-hl-surface-raised text-hl-foreground"
          : "rounded-[var(--hl-radius-lg)] rounded-tr-[var(--hl-radius-sm)] bg-hl-success-bg text-hl-foreground"
      }`
    : `relative whitespace-pre-line px-[10px] pb-[6px] pt-[8px] text-[10px] leading-[1.32] shadow-[0_1px_2px_rgba(0,0,0,0.12)] ${
        wideBubble ? "max-w-[93%]" : "max-w-[90%]"
      } ${wideBubble ? "overflow-visible" : ""} ${
        incoming
          ? "rounded-[9px] rounded-tl-[2px] bg-white text-[#202c24]"
          : "rounded-[9px] rounded-tr-[2px] bg-[#d9fdd3] text-[#1f2c24]"
      }`;

  return (
    <div
      data-motion={motionTarget(message.id)}
      data-whatsapp-message={message.id}
      data-scroll-step={message.step}
      className={`relative z-10 flex ${incoming ? "justify-start" : "justify-end"}`}
    >
      <div className={bubbleClasses}>
        {!isMobile && incoming ? (
          <span className="absolute -left-[4px] top-0 h-0 w-0 border-y-[5px] border-r-[6px] border-y-transparent border-r-white" />
        ) : null}
        {!isMobile && !incoming ? (
          <span className="absolute -right-[4px] top-0 h-0 w-0 border-l-[6px] border-y-[5px] border-l-[#d9fdd3] border-y-transparent" />
        ) : null}

        {incoming && message.kind === "lead-ad" ? (
          <p
            className={
              isMobile
                ? `mb-1 font-hl-body text-[12px] font-semibold ${authorColor}`
                : `mb-[4px] text-[9.5px] font-bold leading-none ${authorColor}`
            }
          >
            {heroLead.name}
          </p>
        ) : null}

        {message.kind === "lead-ad" ? (
          <>
            <p className={isMobile ? "font-medium" : "mb-[5px] font-medium"}>
              {message.text}
            </p>
            <PropertyAdCard />
          </>
        ) : null}

        {message.kind === "ana-property" ? (
          <>
            <p className={isMobile ? "font-medium" : "mb-[5px]"}>{message.text}</p>
            <PropertyPreviewCard />
          </>
        ) : null}

        {message.kind === "maps-location" ? (
          <>
            <p className={isMobile ? "font-medium" : "mb-[5px]"}>{message.text}</p>
            <GoogleMapsLocationCard />
          </>
        ) : null}

        {message.kind === "condo-image" ? (
          <>
            <div
              className={
                isMobile
                  ? "relative mb-2 h-[80px] w-full overflow-hidden rounded-[var(--hl-radius-md)] bg-hl-surface"
                  : "relative mb-[6px] h-[72px] w-full overflow-hidden rounded-[7px] bg-[#e5e7eb]"
              }
            >
              <ChatImage imageKey="condominiumHero" alt="" objectPosition="center center" />
            </div>
            <p>{message.text}</p>
          </>
        ) : null}

        {message.kind === "text-incoming" || message.kind === "text-outgoing" ? (
          <p className={isMobile ? "font-medium" : undefined}>{message.text}</p>
        ) : null}

        <div
          className={
            isMobile
              ? "mt-1.5 flex items-center justify-end gap-1"
              : "mt-[4px] flex items-center justify-end gap-[4px]"
          }
        >
          <span
            className={
              isMobile
                ? "font-hl-mono text-[10px] font-medium leading-none text-hl-subtle opacity-[var(--hl-opacity-subtle)]"
                : "text-[7.5px] font-medium leading-none text-[#7d8981]"
            }
          >
            {message.time}
          </span>
          {!incoming ? (
            <WhatsAppIcon
              name="double-check"
              size={11}
              className={isMobile ? "h-[9px] w-[14px] opacity-80" : "h-[7px] w-[11px]"}
            />
          ) : null}
        </div>
      </div>
    </div>
  );
}
