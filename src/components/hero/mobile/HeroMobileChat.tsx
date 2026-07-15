import {
  HERO_MOBILE_WALLPAPER,
} from "@/data/hero-mobile-layout";
import { heroConversationMessages } from "../data/hero-conversation";
import { heroMobileMessageMotionTarget, HERO_MOBILE_MOTION } from "./hero-mobile-motion-config";
import { WhatsAppMessage } from "../phone/WhatsAppMessage";

export function HeroMobileChat() {
  return (
    <div className="relative mx-auto w-[calc(100%-40px)] max-w-[390px]">
      <div
        data-motion={HERO_MOBILE_MOTION.glow}
        className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[92%] w-[96%] -translate-x-1/2 -translate-y-[48%] rounded-[var(--hl-radius-2xl)] opacity-90"
        style={{
          background:
            "radial-gradient(ellipse at center, color-mix(in srgb, var(--hl-color-green-bright) 16%, transparent) 0%, color-mix(in srgb, var(--hl-color-green-muted-bg) 30%, transparent) 48%, transparent 72%)",
        }}
        aria-hidden="true"
      />

      <div
        data-motion={HERO_MOBILE_MOTION.chat}
        className="relative z-10 overflow-hidden rounded-[var(--hl-radius-2xl)] border border-hl-border/60 shadow-hl-sm"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${HERO_MOBILE_WALLPAPER.src})` }}
          role="img"
          aria-label="Fundo de conversa WhatsApp"
        />
        <div className="absolute inset-0 bg-hl-white/10" aria-hidden="true" />

        <div className="relative h-[min(52svh,400px)] overflow-hidden">
          <div className="relative h-full overflow-hidden [mask-image:linear-gradient(to_bottom,rgba(0,0,0,0.5)_0%,black_10%,black_92%,black_100%)] [-webkit-mask-image:linear-gradient(to_bottom,rgba(0,0,0,0.5)_0%,black_10%,black_92%,black_100%)]">
            <div
              data-motion={HERO_MOBILE_MOTION.chatStream}
              className="relative flex flex-col gap-3 px-4 pb-10 pt-5 will-change-transform"
            >
              <div className="flex shrink-0 justify-center">
                <span
                  data-motion={HERO_MOBILE_MOTION.datePill}
                  className="rounded-[var(--hl-radius-md)] bg-hl-surface-raised/92 px-3 py-1 font-hl-mono text-[10px] font-semibold uppercase leading-none tracking-[var(--hl-tracking-wide)] text-hl-subtle shadow-hl-xs"
                >
                  Hoje
                </span>
              </div>
              {heroConversationMessages.map((message) => (
                <WhatsAppMessage
                  key={message.id}
                  message={message}
                  motionTarget={heroMobileMessageMotionTarget}
                  variant="mobile"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
