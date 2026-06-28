import { HERO_CARD_SLOTS, HERO_Z_INDEX } from "@/data/hero-layout";

type HeroCardSlotsProps = {
  debug?: boolean;
};

export function HeroCardSlots({ debug = false }: HeroCardSlotsProps) {
  if (!debug) {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {HERO_CARD_SLOTS.map((slot) => (
          <div
            key={slot.id}
            className="absolute"
            style={{
              left: slot.x,
              top: slot.y,
              width: slot.width,
              height: slot.height,
              transform: slot.rotate ? `rotate(${slot.rotate}deg)` : undefined,
              zIndex: HERO_Z_INDEX.slots,
            }}
          />
        ))}
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      style={{ zIndex: HERO_Z_INDEX.slots }}
    >
      {HERO_CARD_SLOTS.map((slot) => (
        <div
          key={slot.id}
          className="absolute border border-dashed border-[rgba(0,223,31,0.45)]"
          style={{
            left: slot.x,
            top: slot.y,
            width: slot.width,
            height: slot.height,
            transform: slot.rotate ? `rotate(${slot.rotate}deg)` : undefined,
          }}
        >
          <span className="absolute -top-4 left-0 text-[10px] font-medium text-[#00a015]">
            {slot.id}
          </span>
        </div>
      ))}
    </div>
  );
}
