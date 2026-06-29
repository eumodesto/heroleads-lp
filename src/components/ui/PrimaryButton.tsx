"use client";

import Link from "next/link";
import type { ReactNode } from "react";

type PrimaryButtonBaseProps = {
  children: ReactNode;
  className?: string;
  disabled?: boolean;
};

type PrimaryButtonAsLink = PrimaryButtonBaseProps & {
  href: string;
  type?: never;
  onClick?: never;
};

type PrimaryButtonAsButton = PrimaryButtonBaseProps & {
  href?: never;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
};

type PrimaryButtonProps = PrimaryButtonAsLink | PrimaryButtonAsButton;

const buttonClasses = [
  "inline-flex items-center justify-center",
  "rounded-[var(--hl-radius-md)]",
  "bg-hl-primary px-[var(--hl-space-6)] py-[var(--hl-space-3)]",
  "font-hl-body text-[length:var(--hl-text-sm)] font-medium",
  "text-hl-primary-foreground",
  "transition-[background-color,opacity] duration-[var(--hl-duration-normal)] ease-[var(--hl-ease-default)]",
  "hover:bg-hl-foreground",
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hl-foreground",
  "disabled:pointer-events-none disabled:opacity-[var(--hl-opacity-disabled)]",
].join(" ");

export function PrimaryButton({
  children,
  className = "",
  disabled = false,
  ...props
}: PrimaryButtonProps) {
  const classes = [buttonClasses, className].filter(Boolean).join(" ");

  if ("href" in props && props.href) {
    return (
      <Link href={props.href} className={classes}>
        {children}
      </Link>
    );
  }

  const { type = "button", onClick } = props as PrimaryButtonAsButton;

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
    >
      {children}
    </button>
  );
}
