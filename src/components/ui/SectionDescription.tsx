import type { ReactNode } from "react";

type SectionAlign = "left" | "center";

type SectionDescriptionProps = {
  children: ReactNode;
  align?: SectionAlign;
  className?: string;
};

const alignClasses: Record<SectionAlign, string> = {
  left: "text-left",
  center: "mx-auto text-center",
};

export function SectionDescription({
  children,
  align = "left",
  className = "",
}: SectionDescriptionProps) {
  return (
    <p
      className={[
        "max-w-[var(--hl-container-prose)] font-hl-body",
        "text-[length:var(--hl-text-base)] leading-[var(--hl-leading-relaxed)]",
        "text-hl-muted md:text-[length:var(--hl-text-lg)]",
        alignClasses[align],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </p>
  );
}
