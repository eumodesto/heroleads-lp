import { HERO_MOBILE_COPY } from "@/data/hero-mobile-layout";

export function HeroMobileHeadline() {
  const copy = HERO_MOBILE_COPY.headline;

  return (
    <h1
      className="relative z-20 mx-auto max-w-[min(340px,calc(100vw-40px))] px-1 text-center font-hl-display text-[clamp(2.25rem,9.2vw,2.625rem)] font-bold leading-[1.08] tracking-[var(--hl-tracking-tight)] text-hl-black"
      style={{ maxWidth: copy.maxWidth }}
    >
      {copy.line1}{" "}
      <span className="text-hl-green-bright">{copy.highlight}</span>
      <br />
      {copy.line2}
      <br />
      {copy.line3}
    </h1>
  );
}
