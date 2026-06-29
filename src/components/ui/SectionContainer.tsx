import type { ElementType, ReactNode } from "react";

type SectionAlign = "left" | "center";

type SectionContainerProps = {
  children: ReactNode;
  as?: "section" | "div";
  align?: SectionAlign;
  width?: "default" | "narrow" | "wide";
  className?: string;
  id?: string;
};

const widthClasses = {
  default: "max-w-[var(--hl-container-default)]",
  narrow: "max-w-[var(--hl-container-narrow)]",
  wide: "max-w-[var(--hl-container-wide)]",
} as const;

const alignClasses: Record<SectionAlign, string> = {
  left: "items-start text-left",
  center: "items-center text-center",
};

export function SectionContainer({
  children,
  as: Component = "section",
  align = "left",
  width = "default",
  className = "",
  id,
}: SectionContainerProps) {
  const Tag = Component as ElementType;

  return (
    <Tag
      id={id}
      className={[
        "mx-auto flex w-full flex-col",
        "px-[var(--hl-section-padding-x)]",
        "py-[var(--hl-section-padding-y)]",
        "gap-[var(--hl-section-gap)]",
        widthClasses[width],
        alignClasses[align],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </Tag>
  );
}
