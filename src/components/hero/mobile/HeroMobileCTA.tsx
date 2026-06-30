import { HERO_MOBILE_COPY } from "@/data/hero-mobile-layout";
import { PrimaryButton } from "@/components/ui/PrimaryButton";

export function HeroMobileCTA() {
  return (
    <div className="relative z-20 mx-auto w-[calc(100%-40px)] max-w-[390px] pb-[max(20px,env(safe-area-inset-bottom))] pt-2">
      <PrimaryButton
        href="#contato"
        className="h-[54px] w-full rounded-[var(--hl-radius-lg)] text-[length:var(--hl-text-base)] font-semibold"
      >
        {HERO_MOBILE_COPY.cta}
      </PrimaryButton>
    </div>
  );
}
