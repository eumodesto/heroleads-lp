import type { ReactNode } from "react";

type SectionAlign = "left" | "center";

type SectionTitleProps = {
  children: ReactNode;
  align?: SectionAlign;
  /** When set, wraps the first matching word in green accent styling. */
  highlight?: string;
  as?: "h2" | "h3";
  className?: string;
};

const alignClasses: Record<SectionAlign, string> = {
  left: "text-left",
  center: "text-center",
};

function renderWithHighlight(text: string, highlight: string) {
  const index = text.indexOf(highlight);
  if (index === -1) {
    return text;
  }

  const before = text.slice(0, index);
  const after = text.slice(index + highlight.length);

  return (
    <>
      {before}
      <span className="text-hl-green-bright">{highlight}</span>
      {after}
    </>
  );
}

export function SectionTitle({
  children,
  align = "left",
  highlight,
  as: Tag = "h2",
  className = "",
}: SectionTitleProps) {
  const content =
    typeof children === "string" && highlight
      ? renderWithHighlight(children, highlight)
      : children;

  return (
    <Tag
      className={[
        "font-hl-display text-[length:var(--hl-text-3xl)] font-semibold",
        "leading-[var(--hl-leading-tight)] tracking-[var(--hl-tracking-tight)]",
        "text-hl-foreground md:text-[length:var(--hl-text-4xl)]",
        alignClasses[align],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {content}
    </Tag>
  );
}
