import type { ReactNode } from "react";

import { AlertIcon, RetryIcon } from "@/components/icons";
import { cn } from "@/lib/cn";

import { Button } from "./button";

export type ErrorStateProps = {
  title?: string;
  description?: ReactNode;
  /** Called by the "Try again" button. The button is only shown when this is
   * set, so never pass a no-op: leave it out if nothing can be retried. */
  onRetry?: () => void;
  retryLabel?: string;
  /** Extra actions, e.g. a link elsewhere. Shown after the retry button. */
  action?: ReactNode;
  /** Heading element for the title. Use h3 when the state sits under an h2. */
  headingAs?: "h2" | "h3";
  className?: string;
};

/** Shown when content failed to load. Announced to screen readers. */
export function ErrorState({
  title = "Something went wrong",
  description = "We couldn't load this content. Please try again in a moment.",
  onRetry,
  retryLabel = "Try again",
  action,
  headingAs: Heading = "h2",
  className,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className={cn(
        "border-line bg-surface flex flex-col items-center rounded-xl border px-6 py-14 text-center",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="bg-danger-soft text-danger grid size-12 place-items-center rounded-xl"
      >
        <AlertIcon className="size-6" />
      </span>
      <Heading className="text-ink mt-5 text-lg font-semibold">{title}</Heading>
      {description && (
        <p className="text-muted mt-2 max-w-sm text-sm leading-relaxed">
          {description}
        </p>
      )}
      {(onRetry || action) && (
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {onRetry && (
            <Button onClick={onRetry}>
              <RetryIcon className="size-4" />
              {retryLabel}
            </Button>
          )}
          {action}
        </div>
      )}
    </div>
  );
}
