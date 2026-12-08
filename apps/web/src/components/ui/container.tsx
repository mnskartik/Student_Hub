import type { ComponentProps } from "react";

import { cn } from "@/lib/cn";
import { pageWidth } from "@/lib/styles";

/** Centres content at the site width with responsive side padding. Use inside
 * full-width bands (e.g. a coloured hero); for a whole page use
 * `PageContainer`. */
export function Container({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn(pageWidth, className)} {...props} />;
}

/** The outer wrapper of a standard page: site width, vertical padding and a
 * consistent gap between its children (header, sections, cards). */
export function PageContainer({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        pageWidth,
        "animate-fade-in flex flex-col gap-12 py-14 sm:py-20",
        className,
      )}
      {...props}
    />
  );
}
