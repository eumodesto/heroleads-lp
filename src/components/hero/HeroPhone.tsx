import Image from "next/image";
import { HERO_PHONE, HERO_Z_INDEX } from "@/data/hero-layout";
import { PhoneWhatsAppChat } from "./PhoneWhatsAppChat";

export function HeroPhone() {
  return (
    <div
      className="absolute"
      style={{
        left: HERO_PHONE.x,
        top: HERO_PHONE.y,
        width: HERO_PHONE.width,
        height: HERO_PHONE.height,
        zIndex: HERO_Z_INDEX.phone,
      }}
    >
      <PhoneWhatsAppChat />
      <Image
        src="/images/hero/mao-celular-fundo-transparente.png"
        alt="Mão segurando celular Heroleads"
        width={HERO_PHONE.width}
        height={HERO_PHONE.height}
        priority
        className="relative z-20 block h-full w-full select-none"
      />
    </div>
  );
}
