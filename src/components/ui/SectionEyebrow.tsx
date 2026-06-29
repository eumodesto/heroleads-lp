import type { ReactNode } from "react";

type SectionEyebrowProps = {
  children: ReactNode;
  className?: string;
};

export function SectionEyebrow({ children, className = "" }: SectionEyebrowProps) {
  return (
    <p
      className={[
        "font-hl-mono text-[length:var(--hl-text-xs)] font-medium uppercase",
        "leading-[var(--hl-leading-snug)] tracking-[var(--hl-tracking-wider)]",
        "text-hl-subtle",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </p>
  );
}
