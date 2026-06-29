import {
  heroAdCardCopy,
  heroProperty,
} from "../data/hero-conversation";
import { PropertyHeroImage } from "./PropertyHeroImage";

export function PropertyAdCard() {
  return (
    <div className="mt-[6px] overflow-hidden rounded-[8px] border border-[#e3ebe6] bg-white shadow-[0_1px_3px_rgba(0,0,0,0.08)]">
      <div className="relative h-[72px] w-full overflow-hidden bg-[#e5e7eb]">
        <PropertyHeroImage variant="exterior" />
      </div>
      <div className="space-y-[4px] px-[8px] py-[8px]">
        <p className="text-[9px] font-bold leading-[1.22] text-[#111827]">
          {heroAdCardCopy.title}
        </p>
        <p className="text-[8px] font-medium leading-none text-[#6b7280]">
          {heroAdCardCopy.location}
        </p>
        <div className="flex items-center justify-between gap-2">
          <p className="text-[10px] font-bold leading-none text-[#15803d]">
            {heroAdCardCopy.price}
          </p>
          <span className="rounded-[4px] bg-[#ecfdf5] px-[5px] py-[2px] text-[7px] font-bold uppercase tracking-[0.03em] text-[#15803d]">
            {heroProperty.type}
          </span>
        </div>
      </div>
    </div>
  );
}
