import type { ComponentProps } from "react";

import { cn } from "@/lib/cn";

export type BadgeVariant = "neutral" | "accent" | "danger";

const VARIANTS: Record<BadgeVariant, string> = {
  neutral: "border border-line bg-canvas text-body",
  accent: "bg-accent-soft text-accent",
  danger: "bg-danger-soft text-danger",
};

export type BadgeProps = ComponentProps<"span"> & {
  variant?: BadgeVariant;
  /** Show a small coloured dot before the text. */
  dot?: boolean;
};

/** A short, non-interactive status or label. */
export function Badge({
  variant = "neutral",
  dot = false,
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-2.5 py-0.5 text-xs font-medium",
        VARIANTS[variant],
        className,
      )}
      {...props}
    >
      {dot && (
        <span
          aria-hidden="true"
          className={cn(
            "size-1.5 rounded-full",
            variant === "danger" ? "bg-danger" : "bg-accent",
          )}
        />
      )}
      {children}
    </span>
  );
}
