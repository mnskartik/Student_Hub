import type { ComponentProps } from "react";

import { cn } from "@/lib/cn";

/** A pulsing placeholder block. Size it with `className`. Decorative only:
 * wrap skeletons in `LoadingState` so the wait is announced. */
export function Skeleton({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      aria-hidden="true"
      className={cn("bg-line animate-pulse rounded-md", className)}
      {...props}
    />
  );
}

export type LoadingStateProps = {
  /** Announced to screen readers and shown under the skeleton if `showLabel`. */
  label?: string;
  /** Show the label visibly as well. */
  showLabel?: boolean;
  /** Number of placeholder rows. */
  rows?: number;
  /** "list" for divided rows, "cards" for a grid of cards. */
  layout?: "list" | "cards";
  className?: string;
};

/** A skeleton shown while a list or page is loading. */
export function LoadingState({
  label = "Loading…",
  showLabel = false,
  rows = 3,
  layout = "list",
  className,
}: LoadingStateProps) {
  const items = Array.from({ length: rows }, (_, i) => i);

  return (
    <div role="status" aria-live="polite" className={className}>
      {layout === "list" ? (
        <ul
          aria-hidden="true"
          className="border-line bg-surface divide-line divide-y rounded-xl border"
        >
          {items.map((i) => (
            <li key={i} className="flex items-center gap-4 px-6 py-4">
              <Skeleton className="size-10 shrink-0 rounded-lg" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-2/5" />
                <Skeleton className="h-3 w-3/4" />
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <ul
          aria-hidden="true"
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {items.map((i) => (
            <li
              key={i}
              className="border-line bg-surface rounded-xl border p-6"
            >
              <Skeleton className="size-10 rounded-lg" />
              <Skeleton className="mt-5 h-4 w-3/5" />
              <Skeleton className="mt-3 h-3 w-full" />
              <Skeleton className="mt-2 h-3 w-4/5" />
            </li>
          ))}
        </ul>
      )}
      <p
        className={
          showLabel ? "text-muted mt-4 text-center text-sm" : "sr-only"
        }
      >
        {label}
      </p>
    </div>
  );
}
