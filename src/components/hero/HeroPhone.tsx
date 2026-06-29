import Image from "next/image";
import { HERO_PHONE, HERO_Z_INDEX } from "@/data/hero-layout";
import { HERO_MOTION } from "./motion/hero-motion-config";
import { PhoneWhatsAppChat } from "./phone/PhoneWhatsAppChat";

export function HeroPhone() {
  return (
    <div
      data-motion={HERO_MOTION.phoneStage}
      className="absolute"
      style={{
        left: HERO_PHONE.x,
        top: HERO_PHONE.y,
        width: HERO_PHONE.width,
        height: HERO_PHONE.height,
        zIndex: HERO_Z_INDEX.chrome + 5,
      }}
    >
      <PhoneWhatsAppChat />
      <Image
        data-motion={HERO_MOTION.phone}
        src="/images/hero/mao-celular-fundo-transparente.webp"
        alt="Mão segurando celular Heroleads"
        width={HERO_PHONE.width}
        height={HERO_PHONE.height}
        priority
        className="relative z-20 block h-full w-full select-none"
      />
    </div>
  );
}
