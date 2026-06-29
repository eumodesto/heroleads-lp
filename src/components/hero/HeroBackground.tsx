import { HERO_CIRCLES, HERO_GLOW, HERO_Z_INDEX } from "@/data/hero-layout";
import { HERO_MOTION } from "./motion/hero-motion-config";

export function HeroBackground() {
  const glowBackground = `radial-gradient(circle ${HERO_GLOW.radius}px at ${HERO_GLOW.cx}px ${HERO_GLOW.cy}px, ${HERO_GLOW.inner} 0%, ${HERO_GLOW.mid} 42%, ${HERO_GLOW.outer} 72%)`;

  return (
    <div
      className="pointer-events-none absolute inset-0 bg-white"
      style={{ zIndex: HERO_Z_INDEX.background }}
      aria-hidden="true"
    >
      <div
        data-motion={HERO_MOTION.glow}
        className="absolute inset-0"
        style={{ background: glowBackground }}
      />

      {HERO_CIRCLES.map((circle) => (
        <div
          key={circle.radius}
          data-motion={HERO_MOTION.circles}
          className="absolute rounded-full border border-[#dde8df]"
          style={{
            left: circle.cx - circle.radius,
            top: circle.cy - circle.radius,
            width: circle.radius * 2,
            height: circle.radius * 2,
          }}
        />
      ))}
    </div>
  );
}
