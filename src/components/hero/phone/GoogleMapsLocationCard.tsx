import Image from "next/image";
import { heroProperty } from "../data/hero-conversation";

export function GoogleMapsLocationCard() {
  return (
    <div className="mt-[6px] shrink-0 overflow-hidden rounded-[8px] border border-[#dce5ec] bg-white shadow-[0_1px_3px_rgba(0,0,0,0.08)]">
      <div className="relative h-[64px] w-full overflow-hidden bg-[#e8edf2]">
        <div
          className="absolute inset-0 opacity-90"
          style={{
            backgroundImage:
              "linear-gradient(#dfe6ec 1px, transparent 1px), linear-gradient(90deg, #dfe6ec 1px, transparent 1px)",
            backgroundSize: "14px 14px",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#f4f7fa]/30 to-[#d8e2ea]/55" />
        <div className="absolute left-1/2 top-[42%] flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
          <Image
            src="/images/hero/icon-map-gray.svg"
            alt=""
            width={22}
            height={26}
            className="h-[26px] w-[22px] drop-shadow-[0_2px_4px_rgba(0,0,0,0.18)]"
          />
          <span className="mt-[2px] h-[5px] w-[5px] rounded-full bg-[#ea4335]/75" />
        </div>
      </div>
      <div className="space-y-[3px] px-[8px] py-[7px]">
        <p className="text-[9px] font-bold leading-[1.2] text-[#111827]">
          {heroProperty.condominium}
        </p>
        <p className="text-[8px] font-medium leading-none text-[#6b7280]">
          {heroProperty.city}, SP • {heroProperty.neighborhood}
        </p>
        <p className="text-[8px] font-semibold leading-none text-[#1a73e8]">
          Ver no Google Maps
        </p>
      </div>
    </div>
  );
}
