import { HERO_CANVAS, HERO_COPY, HERO_Z_INDEX } from "@/data/hero-layout";
import { HERO_MOTION } from "./motion/hero-motion-config";

export function HeroCopy() {
  return (
    <>
      <h1
        data-motion={HERO_MOTION.title}
        className="absolute -translate-x-1/2 text-center font-semibold tracking-[-0.02em] text-black"
        style={{
          left: HERO_CANVAS.width / 2,
          top: HERO_COPY.headline.y,
          width: HERO_COPY.headline.maxWidth,
          fontSize: HERO_COPY.headline.fontSize,
          lineHeight: HERO_COPY.headline.lineHeight,
          zIndex: HERO_Z_INDEX.chrome,
        }}
      >
        Não Perca <span className="text-[#00df1f]">Leads</span>
        <br />
        por falta de atendimento
      </h1>

      <p
        data-motion={HERO_MOTION.subtitle}
        className="absolute -translate-x-1/2 text-center font-medium text-[#4f4f52]"
        style={{
          left: HERO_CANVAS.width / 2,
          top: HERO_COPY.subtitle.y,
          width: HERO_COPY.subtitle.maxWidth,
          fontSize: HERO_COPY.subtitle.fontSize,
          lineHeight: HERO_COPY.subtitle.lineHeight,
          zIndex: HERO_Z_INDEX.chrome,
        }}
      >
        Ofereça um atendimento padronizado e disponível 24 horas por dia, para
        não perder nenhuma oportunidade por falta das respostas certas e uma
        apresentação de qualidade.
      </p>
    </>
  );
}
