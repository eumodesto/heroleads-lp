import type { ReactNode } from "react";

type SystemLabelVariant = "default" | "success" | "neutral";

type SystemLabelProps = {
  children: ReactNode;
  variant?: SystemLabelVariant;
  className?: string;
};

const variantClasses: Record<SystemLabelVariant, string> = {
  default:
    "border-hl-border bg-hl-surface text-hl-foreground",
  success:
    "border-hl-green-muted-border bg-hl-success-bg text-hl-success",
  neutral:
    "border-hl-border bg-hl-white text-hl-muted",
};

export function SystemLabel({
  children,
  variant = "default",
  className = "",
}: SystemLabelProps) {
  return (
    <span
      className={[
        "inline-flex items-center",
        "rounded-[var(--hl-radius-full)] border",
        "px-[var(--hl-space-3)] py-[var(--hl-space-1)]",
        "font-hl-mono text-[length:var(--hl-text-xs)] font-medium uppercase",
        "leading-none tracking-[var(--hl-tracking-wide)]",
        variantClasses[variant],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </span>
  );
}
