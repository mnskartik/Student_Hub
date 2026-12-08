import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

export type EmptyStateProps = {
  title: string;
  description?: ReactNode;
  /** A decorative icon, shown in a soft accent tile. */
  icon?: ReactNode;
  /** Usually one or two buttons that help the user move on. Only pass actions
   * that work today: leave it out rather than show an inert button. */
  action?: ReactNode;
  /** Heading element for the title. Use h3 when the state sits under an h2. */
  headingAs?: "h2" | "h3";
  className?: string;
};

/** Shown when there is nothing to display yet: no results, no items, 404. */
export function EmptyState({
  title,
  description,
  icon,
  action,
  headingAs: Heading = "h2",
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "border-line-strong flex flex-col items-center rounded-xl border border-dashed px-6 py-14 text-center",
        className,
      )}
    >
      {icon && (
        <span
          aria-hidden="true"
          className="bg-accent-soft text-accent grid size-12 place-items-center rounded-xl"
        >
          {icon}
        </span>
      )}
      <Heading
        className={cn(
          "text-ink text-lg font-semibold",
          icon ? "mt-5" : undefined,
        )}
      >
        {title}
      </Heading>
      {description && (
        <p className="text-muted mt-2 max-w-sm text-sm leading-relaxed">
          {description}
        </p>
      )}
      {action && (
        <div className="mt-6 flex flex-wrap justify-center gap-3">{action}</div>
      )}
    </div>
  );
}
