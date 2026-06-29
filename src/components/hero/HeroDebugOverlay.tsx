import Image from "next/image";
import { HERO_CANVAS, HERO_Z_INDEX } from "@/data/hero-layout";

type HeroDebugOverlayProps = {
  enabled?: boolean;
};

export function HeroDebugOverlay({ enabled = false }: HeroDebugOverlayProps) {
  if (!enabled) {
    return null;
  }

  return (
    <div
      className="pointer-events-none absolute inset-0 mix-blend-multiply"
      style={{ zIndex: HERO_Z_INDEX.debug, opacity: 0.4 }}
      aria-hidden="true"
    >
      <Image
        src="/dev/hero-reference.webp"
        alt=""
        width={HERO_CANVAS.width}
        height={HERO_CANVAS.height}
        className="h-full w-full object-fill"
        priority
      />
    </div>
  );
}
