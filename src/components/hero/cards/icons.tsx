import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & {
  size?: number;
};

const crisp = {
  shapeRendering: "geometricPrecision" as const,
};

const strokeBold = {
  fill: "none" as const,
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const strokeMed = {
  ...strokeBold,
  strokeWidth: 1.75,
};

/** Tamanhos em px do canvas (antes do scale do HeroCanvas) */
export const HERO_ICON_SIZE = {
  flow: 28,
  badgeLarge: 22,
  badgeSmall: 16,
  inline: 13,
} as const;

function iconProps(size: number | undefined, className?: string) {
  const px = size ?? 24;
  return {
    width: px,
    height: px,
    className,
    ...crisp,
    "aria-hidden": true as const,
  };
}

export function CardIconBadge({
  children,
  size = 36,
  className = "",
}: {
  children: React.ReactNode;
  size?: number;
  className?: string;
}) {
  return (
    <div
      className={`grid shrink-0 place-items-center rounded-full bg-[#f0fdf4] text-[#22c55e] ${className}`}
      style={{ width: size, height: size }}
    >
      {children}
    </div>
  );
}

export function StatusDot({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-block shrink-0 rounded-full bg-[#22c55e] ${className}`}
      aria-hidden="true"
    />
  );
}

export function IconSparkle({ size, className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" {...iconProps(size, className)} {...props}>
      <path
        d="M8 1.2 8.8 4.6 12.2 5.4 8.8 6.2 8 9.6 7.2 6.2 3.8 5.4 7.2 4.6 8 1.2Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function IconRobot({ size, className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...iconProps(size ?? HERO_ICON_SIZE.badgeLarge, className)} {...props}>
      <rect x="6" y="7.5" width="12" height="10" rx="3" {...strokeMed} />
      <path d="M12 4.5V7" {...strokeMed} />
      <circle cx="9.5" cy="12" r="1.25" fill="currentColor" stroke="none" />
      <circle cx="14.5" cy="12" r="1.25" fill="currentColor" stroke="none" />
      <path d="M10 15h4" {...strokeMed} />
      <path
        d="M16.2 8.2 17.2 7.2 17.8 8.4 19 8.8 17.8 9.2 17.2 10.4 16.2 9.4 15.2 9.2 15.8 8.4 16.2 8.2Z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

export function IconBolt({ size, className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 12 12" {...iconProps(size ?? 11, className)} {...props}>
      <path d="M6.6 1.2 3.2 6.4H6l-.9 4.4L9.4 5.6H6.6V1.2Z" fill="currentColor" />
    </svg>
  );
}

export function IconUser({ size, className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...iconProps(size ?? HERO_ICON_SIZE.badgeLarge, className)} {...props}>
      <circle cx="12" cy="8" r="3.25" {...strokeMed} />
      <path d="M5.5 19c1.2-2.8 3.2-4.2 6.5-4.2s5.3 1.4 6.5 4.2" {...strokeMed} />
    </svg>
  );
}

export function IconInstagram({ size, className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" {...iconProps(size ?? 12, className)} {...props}>
      <rect x="2.5" y="2.5" width="11" height="11" rx="3" stroke="currentColor" strokeWidth="1.4" fill="none" />
      <circle cx="8" cy="8" r="2.5" stroke="currentColor" strokeWidth="1.4" fill="none" />
      <circle cx="11.5" cy="4.5" r="0.75" fill="currentColor" />
    </svg>
  );
}

export function IconCalendar({ size, className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...iconProps(size ?? HERO_ICON_SIZE.badgeSmall, className)} {...props}>
      <path d="M8 4.5V7.5M16 4.5V7.5" {...strokeMed} />
      <rect x="5" y="7" width="14" height="13" rx="2.5" {...strokeMed} />
      <path d="M5 11.5h14" {...strokeMed} />
      <circle cx="9.5" cy="14.5" r="1" fill="currentColor" />
      <circle cx="14.5" cy="14.5" r="1" fill="currentColor" />
      <circle cx="9.5" cy="17.5" r="1" fill="currentColor" />
      <circle cx="14.5" cy="17.5" r="1" fill="currentColor" />
    </svg>
  );
}

export function IconCheck({ size, className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 12 12" {...iconProps(size ?? 10, className)} {...props}>
      <path d="M2.2 6.1 4.8 8.7 9.8 3.3" {...strokeBold} strokeWidth="2" />
    </svg>
  );
}

export function IconHome({ size, className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...iconProps(size ?? 12, className)} {...props}>
      <path d="M4.5 11.5 12 5l7.5 6.5" {...strokeMed} />
      <path d="M7 11V19h10V11" {...strokeMed} />
    </svg>
  );
}

export function IconHouseListing({ size, className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...iconProps(size ?? HERO_ICON_SIZE.badgeSmall, className)} {...props}>
      <path d="M5.5 12.5 12 7l6.5 5.5" {...strokeMed} />
      <path d="M8 11.5V18h8V11.5" {...strokeMed} />
      <path d="M10.5 18v-3.5h3V18" {...strokeMed} />
      <path d="M16 8.2 16.5 7.5 17.2 8.4 16.5 9.3 16 10 15.5 9.3 14.8 8.4 15.5 7.5Z" fill="currentColor" />
    </svg>
  );
}

export function IconBed({ size, className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" {...iconProps(size ?? 12, className)} {...props}>
      <path d="M3 13V9a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <path d="M3 13v2.5M17 13v2.5M3 10.5h14" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function IconPin({ size, className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" {...iconProps(size ?? 12, className)} {...props}>
      <path d="M8 13.5S11.5 11 11.5 7.8A3.5 3.5 0 1 0 4.5 7.8C4.5 11 8 13.5 8 13.5Z" {...strokeMed} strokeWidth="1.4" />
      <circle cx="8" cy="7.8" r="1.2" {...strokeMed} strokeWidth="1.4" />
    </svg>
  );
}

export function IconTrend({ size, className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" {...iconProps(size ?? HERO_ICON_SIZE.badgeSmall, className)} {...props}>
      <path d="M2.5 14.5 7.5 10l2.8 2.8L17.5 5.5" {...strokeMed} />
      <path d="M13.5 5.5H17.5V9.5" {...strokeMed} />
    </svg>
  );
}

export function FlowArrow() {
  return (
    <svg viewBox="0 0 36 10" width={36} height={10} className="shrink-0" {...crisp} aria-hidden="true">
      <path d="M1 5h24" stroke="#22c55e" strokeWidth="1.75" strokeDasharray="3.5 3" strokeLinecap="round" fill="none" />
      <path d="M25 2.2 31 5 25 7.8" fill="none" stroke="#22c55e" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconAutomationSparkle({ size, className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...iconProps(size ?? HERO_ICON_SIZE.badgeSmall, className)} {...props}>
      <path d="M12 5.2 12.65 9.1 16.55 9.75 12.65 10.4 12 14.3 11.35 10.4 7.45 9.75 11.35 9.1 12 5.2Z" fill="currentColor" />
      <path d="M7.1 7.4 7.55 8.25 8.4 8.7 7.55 9.15 7.1 10 6.65 9.15 5.8 8.7 6.65 8.25 7.1 7.4Z" fill="currentColor" opacity="0.95" />
      <path d="M16.8 6.2 17.05 6.75 17.6 7 17.05 7.25 16.8 7.8 16.55 7.25 16 7 16.55 6.75 16.8 6.2Z" fill="currentColor" opacity="0.9" />
    </svg>
  );
}

export function IconFlowPerson({ size, className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...iconProps(size ?? HERO_ICON_SIZE.flow, className)} {...props}>
      <circle cx="12" cy="8" r="3.25" {...strokeBold} />
      <path d="M6.5 18.5c1.15-2.5 2.9-3.8 5.5-3.8s4.35 1.3 5.5 3.8" {...strokeBold} />
    </svg>
  );
}

export function IconFlowBrain({ size, className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...iconProps(size ?? HERO_ICON_SIZE.flow, className)} {...props}>
      <path
        d="M9.2 6.5C7.8 7 7 8.4 7 10c0 .9.2 1.5-.4 2.5-.45.9.15 2.1 1.4 2.4M14.8 6.5c1.4.5 2.2 1.9 2.2 3.5 0 .9-.2 1.5.4 2.5.45.9-.15 2.1-1.4 2.4"
        {...strokeBold}
      />
      <path d="M10 8c0 1.35.9 2.15 2 2.15s2-.8 2-2.15" {...strokeBold} />
      <path d="M12 10.2v6.3" {...strokeBold} />
    </svg>
  );
}

export function IconFlowCalendar({ size, className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...iconProps(size ?? HERO_ICON_SIZE.flow, className)} {...props}>
      <path d="M8 4.5V7.5M16 4.5V7.5" {...strokeBold} />
      <rect x="5" y="7" width="14" height="13" rx="2.5" {...strokeBold} />
      <path d="M5 11.5h14" {...strokeBold} />
      <circle cx="9.5" cy="14.5" r="1.1" fill="currentColor" />
      <circle cx="14.5" cy="14.5" r="1.1" fill="currentColor" />
      <circle cx="9.5" cy="17.5" r="1.1" fill="currentColor" />
      <circle cx="14.5" cy="17.5" r="1.1" fill="currentColor" />
    </svg>
  );
}

export function IconAutomationCheck({ size, className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 12 12" {...iconProps(size ?? 10, className)} {...props}>
      <path d="M2.2 6.1 4.8 8.7 9.8 3.3" {...strokeBold} strokeWidth="2" />
    </svg>
  );
}

export function ConversionChart() {
  return (
    <svg viewBox="0 0 100 58" width={92} height={58} {...crisp} aria-hidden="true">
      <rect x="6" y="34" width="11" height="18" rx="3" fill="#dcfce7" />
      <rect x="22" y="28" width="11" height="24" rx="3" fill="#dcfce7" />
      <rect x="38" y="22" width="11" height="30" rx="3" fill="#dcfce7" />
      <rect x="54" y="16" width="11" height="36" rx="3" fill="#bbf7d0" />
      <rect x="70" y="10" width="11" height="42" rx="3" fill="#86efac" />
      <path
        d="M9 44 C26 39, 42 26, 78 15"
        fill="none"
        stroke="#16a34a"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M74 15h10M79 10v10"
        fill="none"
        stroke="#16a34a"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
