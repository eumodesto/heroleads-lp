import { HERO_CANVAS, HERO_HEADER, HERO_Z_INDEX } from "@/data/hero-layout";

export function HeroHeader() {
  return (
    <>
      <a
        href="#"
        className="absolute flex items-center gap-3"
        style={{
          left: HERO_HEADER.logo.x,
          top: HERO_HEADER.logo.y,
          zIndex: HERO_Z_INDEX.chrome,
        }}
        aria-label="Heroleads"
      >
        <span className="relative grid size-9 place-items-center">
          <span className="absolute left-1/2 top-0 h-4 w-5 -translate-x-1/2 rounded-[6px] bg-[#00d919]" />
          <span className="absolute bottom-0 left-1/2 h-4 w-5 -translate-x-1/2 rounded-[6px] bg-[#00d919]" />
          <span className="absolute left-0 top-1/2 h-5 w-4 -translate-y-1/2 rounded-[6px] bg-[#00d919]" />
          <span className="absolute right-0 top-1/2 h-5 w-4 -translate-y-1/2 rounded-[6px] bg-[#00d919]" />
          <span className="relative size-3 rounded-full bg-white" />
        </span>
        <span className="text-[34px] font-medium leading-none text-black">
          heroleads
        </span>
      </a>

      <nav
        className="absolute flex -translate-x-1/2 items-center gap-8 text-[15px] font-medium text-[#44464b]"
        style={{
          left: HERO_CANVAS.width / 2,
          top: HERO_HEADER.nav.y,
          zIndex: HERO_Z_INDEX.chrome,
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
        href="#contato"
        className="absolute rounded-full bg-black px-6 py-3 text-[14px] font-semibold text-white shadow-[0_12px_30px_rgba(0,0,0,0.12)] transition hover:bg-[#151515]"
        style={{
          left: HERO_HEADER.cta.x,
          top: HERO_HEADER.cta.y,
          zIndex: HERO_Z_INDEX.chrome,
        }}
      >
        Fale com a gente
      </a>
    </>
  );
}
