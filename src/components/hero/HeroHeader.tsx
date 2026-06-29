import Image from "next/image";

import { HERO_CANVAS, HERO_HEADER, HERO_Z_INDEX } from "@/data/hero-layout";
import { HERO_MOTION } from "./motion/hero-motion-config";

const HERO_HEADER_INTERACTIVE_Z_INDEX = HERO_Z_INDEX.debug + 10;

export function HeroHeader() {
  return (
    <>
      <a
        data-motion={HERO_MOTION.header}
        href="#"
        className="absolute flex items-center gap-3"
        style={{
          left: HERO_HEADER.logo.x,
          top: HERO_HEADER.logo.y,
          zIndex: HERO_HEADER_INTERACTIVE_Z_INDEX,
        }}
        aria-label="Heroleads"
      >
        <Image
          src="/images/hero/logotipo-heroleads-horizontal.svg"
          alt="Heroleads"
          width={202}
          height={35}
          priority
        />
      </a>

      <nav
        data-motion={HERO_MOTION.header}
        className="absolute flex -translate-x-1/2 items-center gap-8 font-hl-body text-[15px] font-medium text-[#44464b]"
        style={{
          left: HERO_CANVAS.width / 2,
          top: HERO_HEADER.nav.y,
          zIndex: HERO_HEADER_INTERACTIVE_Z_INDEX,
        }}
      >
        <a className="transition hover:text-black" href="#quem-somos">
          Quem Somos
        </a>
        <a className="transition hover:text-black" href="#como-funciona">
          Como Funciona
        </a>
        <a className="transition hover:text-black" href="#preco">
          Preço
        </a>
        <a className="transition hover:text-black" href="#blog">
          Blog
        </a>
        <a className="transition hover:text-black" href="#contato">
          Contato
        </a>
      </nav>

      <a
        data-motion={HERO_MOTION.header}
        href="#contato"
        className="absolute rounded-full bg-black px-6 py-3 font-hl-body text-[14px] font-semibold text-white shadow-[0_12px_30px_rgba(0,0,0,0.12)] transition hover:bg-[#151515]"
        style={{
          left: HERO_HEADER.cta.x,
          top: HERO_HEADER.cta.y,
          zIndex: HERO_HEADER_INTERACTIVE_Z_INDEX,
        }}
      >
        Fale com a gente
      </a>
    </>
  );
}
