import type { HeroCardSlot } from "@/data/hero-layout";
import { HERO_Z_INDEX } from "@/data/hero-layout";
import { HERO_CARD_MOTION } from "../motion/hero-motion-config";

type HeroCardFrameProps = {
  slot: HeroCardSlot;
  children: React.ReactNode;
  className?: string;
};

export function HeroCardFrame({
  slot,
  children,
  className = "",
}: HeroCardFrameProps) {
  return (
    <div
      data-motion={HERO_CARD_MOTION[slot.id]}
      className="absolute antialiased subpixel-antialiased"
      style={{
        left: slot.x,
        top: slot.y,
        width: slot.width,
        transform: slot.rotate ? `rotate(${slot.rotate}deg)` : undefined,
        transformOrigin: "center center",
        zIndex: HERO_Z_INDEX.cards,
      }}
    >
      <div
        className={`overflow-hidden rounded-[15px] border border-[#e8efe9]/90 bg-white shadow-[0_12px_28px_rgba(16,38,22,0.09)] ${className}`}
      >
        {children}
      </div>
    </div>
  );
}
