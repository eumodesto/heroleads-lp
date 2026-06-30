import Image from "next/image";

function MenuIcon() {
  return (
    <svg
      width="22"
      height="16"
      viewBox="0 0 22 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M1 1.5H21M1 8H21M1 14.5H21"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HeroMobileHeader() {
  return (
    <header className="relative z-20 flex items-center justify-between bg-hl-white px-5 pb-1 pt-[max(12px,env(safe-area-inset-top))] sm:px-6">
      <a href="#" className="flex items-center" aria-label="Heroleads">
        <Image
          src="/images/hero/logotipo-heroleads-horizontal.svg"
          alt="Heroleads"
          width={148}
          height={26}
          priority
          className="h-[26px] w-auto"
        />
      </a>
      <button
        type="button"
        className="grid size-10 place-items-center text-hl-foreground"
        aria-label="Abrir menu"
      >
        <MenuIcon />
      </button>
    </header>
  );
}
