import type { ComponentProps } from "react";

import { cn } from "@/lib/cn";

export type CardProps = ComponentProps<"div"> & {
  /** Remove the inner padding, e.g. for cards holding a divided list. */
  flush?: boolean;
};

/** A bordered white surface that groups related content. */
export function Card({ flush = false, className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "border-line bg-surface rounded-xl border",
        !flush && "p-6",
        className,
      )}
      {...props}
    />
  );
}

/** A header row for a flush card, with a divider below it. */
export function CardHeader({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "border-line flex items-center justify-between gap-4 border-b px-6 py-4",
        className,
      )}
      {...props}
    />
  );
}
