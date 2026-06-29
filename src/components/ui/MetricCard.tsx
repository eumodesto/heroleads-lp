import type { ReactNode } from "react";
import { SystemLabel } from "./SystemLabel";

type TrendDirection = "up" | "down" | "neutral";

type MetricTrend = {
  value: string;
  direction: TrendDirection;
  label?: string;
};

type MetricCardProps = {
  label: string;
  value: ReactNode;
  description?: string;
  trend?: MetricTrend;
  className?: string;
};

const trendColorClasses: Record<TrendDirection, string> = {
  up: "text-hl-success",
  down: "text-hl-muted",
  neutral: "text-hl-subtle",
};

const trendPrefix: Record<TrendDirection, string> = {
  up: "↑",
  down: "↓",
  neutral: "→",
};

export function MetricCard({
  label,
  value,
  description,
  trend,
  className = "",
}: MetricCardProps) {
  return (
    <article
      className={[
        "flex flex-col gap-[var(--hl-space-4)]",
        "rounded-[var(--hl-radius-xl)] border border-hl-border",
        "bg-hl-surface-raised p-[var(--hl-space-6)]",
        "shadow-hl-xs",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <SystemLabel variant="neutral">{label}</SystemLabel>

      <div className="flex flex-wrap items-end gap-[var(--hl-space-3)]">
        <p
          className={[
            "font-hl-display text-[length:var(--hl-text-4xl)] font-semibold",
            "leading-[var(--hl-leading-tight)] tracking-[var(--hl-tracking-tight)]",
            "text-hl-foreground",
          ].join(" ")}
        >
          {value}
        </p>

        {trend ? (
          <p
            className={[
              "font-hl-mono text-[length:var(--hl-text-sm)] font-medium",
              "leading-none tracking-[var(--hl-tracking-normal)]",
              trendColorClasses[trend.direction],
            ].join(" ")}
            aria-label={trend.label ?? `Trend ${trend.direction}`}
          >
            <span aria-hidden="true">{trendPrefix[trend.direction]} </span>
            {trend.value}
          </p>
        ) : null}
      </div>

      {description ? (
        <p
          className={[
            "font-hl-body text-[length:var(--hl-text-sm)]",
            "leading-[var(--hl-leading-relaxed)] text-hl-muted",
          ].join(" ")}
        >
          {description}
        </p>
      ) : null}
    </article>
  );
}
